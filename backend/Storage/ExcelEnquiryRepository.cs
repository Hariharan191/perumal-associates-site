using System.Globalization;
using ClosedXML.Excel;
using Microsoft.Extensions.Options;
using PerumalAssociates.Api.Configuration;
using PerumalAssociates.Api.Models;

namespace PerumalAssociates.Api.Storage;

/// <summary>
/// Stores enquiries in an Excel workbook using ClosedXML.
/// All reads and writes are serialised with a semaphore (register as a singleton), and the workbook is
/// saved to a temporary file first and then moved into place, so a crash never leaves a half-written file.
/// Suitable for a single API instance; move to <see cref="IEnquiryRepository"/> on SQL Server to scale out.
/// </summary>
public sealed class ExcelEnquiryRepository : IEnquiryRepository, IDisposable
{
    public static readonly string[] Columns =
    [
        "Enquiry ID", "Customer Name", "Mobile Number", "Email", "City", "Loan Type", "Loan Amount",
        "Employment Type", "Preferred Contact Method", "Message", "Enquiry Date", "Enquiry Status",
    ];

    private readonly SemaphoreSlim _gate = new(1, 1);
    private readonly EnquiryStorageOptions _options;
    private readonly string _path;
    private readonly ILogger<ExcelEnquiryRepository> _logger;
    private readonly TimeZoneInfo _tz;
    private readonly TimeProvider _time;

    public ExcelEnquiryRepository(IOptions<EnquiryStorageOptions> options, IHostEnvironment env, ILogger<ExcelEnquiryRepository> logger, TimeProvider time)
    {
        _options = options.Value;
        _path = Path.GetFullPath(Path.IsPathRooted(_options.FilePath) ? _options.FilePath : Path.Combine(env.ContentRootPath, _options.FilePath));
        _logger = logger;
        _time = time;
        _tz = ResolveTimeZone(_options.TimeZone);
    }

    public async Task<AddEnquiryResult> AddIfNotDuplicateAsync(Enquiry enquiry, DateTimeOffset duplicateSince, CancellationToken ct = default)
    {
        await _gate.WaitAsync(ct);
        try
        {
            using var wb = OpenOrCreate();
            var ws = wb.Worksheet(_options.WorksheetName);
            var now = TimeZoneInfo.ConvertTime(_time.GetUtcNow(), _tz);

            // Duplicate check: same mobile + loan type within the window.
            var lastRow = ws.LastRowUsed()?.RowNumber() ?? 1;
            var sinceLocal = TimeZoneInfo.ConvertTime(duplicateSince, _tz).DateTime;
            for (var r = lastRow; r >= 2; r--)
            {
                var row = ws.Row(r);
                var date = ReadDate(row.Cell(11));
                if (date is null) continue;
                if (date < sinceLocal) break; // rows are appended in time order
                if (row.Cell(3).GetString() == enquiry.MobileNumber &&
                    string.Equals(row.Cell(6).GetString(), enquiry.LoanType, StringComparison.OrdinalIgnoreCase))
                {
                    var existing = enquiry with { EnquiryId = row.Cell(1).GetString(), EnquiryDate = new DateTimeOffset(date.Value, _tz.GetUtcOffset(date.Value)) };
                    return new AddEnquiryResult(existing, true);
                }
            }

            // Reference number: PREFIX-yyyyMMdd-NNNN, sequential per day.
            var dayPrefix = $"{_options.ReferencePrefix}-{now:yyyyMMdd}-";
            var seq = 0;
            for (var r = lastRow; r >= 2; r--)
            {
                var id = ws.Cell(r, 1).GetString();
                if (!id.StartsWith(dayPrefix, StringComparison.Ordinal)) break; // rows are in time order
                if (int.TryParse(id[dayPrefix.Length..], NumberStyles.None, CultureInfo.InvariantCulture, out var n)) seq = Math.Max(seq, n);
            }
            var saved = enquiry with { EnquiryId = $"{dayPrefix}{seq + 1:0000}", EnquiryDate = now, EnquiryStatus = EnquiryStatuses.New };

            WriteRow(ws.Row(lastRow + 1), saved);
            Save(wb);
            _logger.LogInformation("Stored enquiry {EnquiryId} ({LoanType})", saved.EnquiryId, saved.LoanType);
            return new AddEnquiryResult(saved, false);
        }
        finally
        {
            _gate.Release();
        }
    }

    private XLWorkbook OpenOrCreate()
    {
        try
        {
            if (File.Exists(_path))
            {
                var existing = new XLWorkbook(_path);
                if (!existing.TryGetWorksheet(_options.WorksheetName, out _)) CreateSheet(existing);
                return existing;
            }
        }
        catch (IOException ex)
        {
            throw new StorageUnavailableException("The enquiry workbook is locked or unavailable.", ex);
        }

        Directory.CreateDirectory(Path.GetDirectoryName(_path)!);
        var wb = new XLWorkbook();
        CreateSheet(wb);
        return wb;
    }

    private void CreateSheet(XLWorkbook wb)
    {
        var ws = wb.Worksheets.Add(_options.WorksheetName);
        for (var i = 0; i < Columns.Length; i++) ws.Cell(1, i + 1).Value = Columns[i];
        var header = ws.Range(1, 1, 1, Columns.Length);
        header.Style.Font.Bold = true;
        header.Style.Font.FontColor = XLColor.White;
        header.Style.Fill.BackgroundColor = XLColor.FromHtml("#0F2C47");
        ws.SheetView.FreezeRows(1);
        ws.Column(7).Style.NumberFormat.Format = "#,##0";
        ws.Column(11).Style.NumberFormat.Format = "dd-mmm-yyyy hh:mm AM/PM";
        int[] widths = [18, 26, 15, 30, 16, 26, 14, 24, 22, 50, 22, 14];
        for (var i = 0; i < widths.Length; i++) ws.Column(i + 1).Width = widths[i];
        ws.Range(1, 1, 1, Columns.Length).SetAutoFilter();
    }

    private static void WriteRow(IXLRow row, Enquiry e)
    {
        // Text values are written as strings (never formulas), which also prevents spreadsheet formula injection.
        row.Cell(1).SetValue(e.EnquiryId);
        row.Cell(2).SetValue(e.CustomerName);
        row.Cell(3).SetValue(e.MobileNumber);
        row.Cell(4).SetValue(e.Email);
        row.Cell(5).SetValue(e.City);
        row.Cell(6).SetValue(e.LoanType);
        row.Cell(7).SetValue(e.LoanAmount);
        row.Cell(8).SetValue(e.EmploymentType);
        row.Cell(9).SetValue(e.PreferredContactMethod);
        row.Cell(10).SetValue(e.Message);
        row.Cell(10).Style.Alignment.WrapText = true;
        row.Cell(11).SetValue(e.EnquiryDate.DateTime);
        row.Cell(12).SetValue(e.EnquiryStatus);
    }

    private void Save(XLWorkbook wb)
    {
        // ClosedXML requires an Excel extension, so the temp file ends in .xlsx too.
        var tmp = Path.Combine(Path.GetDirectoryName(_path)!, $"~{Path.GetFileNameWithoutExtension(_path)}.{Guid.NewGuid():N}.tmp.xlsx");
        try
        {
            wb.SaveAs(tmp);
            for (var attempt = 1; ; attempt++)
            {
                try
                {
                    File.Move(tmp, _path, overwrite: true);
                    return;
                }
                catch (IOException) when (attempt < 5)
                {
                    Thread.Sleep(100 * attempt); // e.g. briefly locked by antivirus or a sync client
                }
            }
        }
        catch (IOException ex)
        {
            throw new StorageUnavailableException("Could not save the enquiry workbook. Is it open in Excel?", ex);
        }
        finally
        {
            if (File.Exists(tmp)) File.Delete(tmp);
        }
    }

    private static DateTime? ReadDate(IXLCell cell)
    {
        if (cell.IsEmpty()) return null;
        if (cell.DataType == XLDataType.DateTime) return cell.GetDateTime();
        return DateTime.TryParse(cell.GetString(), CultureInfo.InvariantCulture, DateTimeStyles.None, out var d) ? d : null;
    }

    private static TimeZoneInfo ResolveTimeZone(string id)
    {
        try { return TimeZoneInfo.FindSystemTimeZoneById(id); }
        catch (Exception) { return TimeZoneInfo.CreateCustomTimeZone("IST", TimeSpan.FromMinutes(330), "India Standard Time", "IST"); }
    }

    public void Dispose() => _gate.Dispose();
}
