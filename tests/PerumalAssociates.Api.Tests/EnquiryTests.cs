using System.Net;
using System.Net.Http.Json;
using ClosedXML.Excel;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using PerumalAssociates.Api.Configuration;
using PerumalAssociates.Api.Models;
using PerumalAssociates.Api.Storage;
using PerumalAssociates.Api.Validators;

namespace PerumalAssociates.Api.Tests;

public class ValidatorTests
{
    private readonly EnquiryValidator _v = new();

    internal static EnquiryRequest Valid(string mobile = "9444736254", string loanType = "Home Loan") => new()
    {
        FullName = "Test Customer",
        MobileNumber = mobile,
        Email = "test@example.com",
        City = "hosur",
        LoanType = loanType,
        LoanAmount = 2500000,
        EmploymentType = "Salaried",
        PreferredContactMethod = "WhatsApp",
        Message = "Please call after 6 PM.",
    };

    [Fact]
    public void Accepts_and_normalises_valid_request()
    {
        var r = _v.Validate(Valid("+91 94447-36254"));
        Assert.True(r.IsValid);
        Assert.Equal("9444736254", r.Enquiry!.MobileNumber);
        Assert.Equal("Hosur", r.Enquiry.City);
    }

    [Theory]
    [InlineData("12345")]
    [InlineData("5444736254")]
    [InlineData("94447362540")]
    public void Rejects_invalid_mobile(string mobile) =>
        Assert.Contains("MobileNumber", _v.Validate(Valid(mobile)).Errors.Keys);

    [Fact]
    public void Reports_all_missing_fields()
    {
        var r = _v.Validate(new EnquiryRequest());
        Assert.False(r.IsValid);
        foreach (var f in new[] { "FullName", "MobileNumber", "Email", "City", "LoanType", "LoanAmount", "EmploymentType", "PreferredContactMethod" })
            Assert.Contains(f, r.Errors.Keys);
    }

    [Fact]
    public void Rejects_unknown_loan_type_and_bad_email()
    {
        var r = _v.Validate(Valid() with { LoanType = "Crypto", Email = "nope" });
        Assert.Contains("LoanType", r.Errors.Keys);
        Assert.Contains("Email", r.Errors.Keys);
    }
}

public sealed class RepositoryTests : IDisposable
{
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pa-tests-" + Guid.NewGuid().ToString("N"));

    private ExcelEnquiryRepository Repo() => new(
        Options.Create(new EnquiryStorageOptions { FilePath = Path.Combine(_dir, "Enquiries.xlsx") }),
        new FakeEnv(_dir), NullLogger<ExcelEnquiryRepository>.Instance, TimeProvider.System);

    private static Enquiry E(string mobile, string loanType = "Home Loan") => new EnquiryValidator().Validate(ValidatorTests.Valid(mobile, loanType)).Enquiry!;

    [Fact]
    public async Task Concurrent_writes_get_unique_sequential_ids()
    {
        using var repo = Repo();
        var tasks = Enumerable.Range(0, 40).Select(i => repo.AddIfNotDuplicateAsync(E($"9{i:000000000}"), DateTimeOffset.UtcNow.AddMinutes(-30)));
        var results = await Task.WhenAll(tasks);

        Assert.All(results, r => Assert.False(r.IsDuplicate));
        var ids = results.Select(r => r.Enquiry.EnquiryId).ToList();
        Assert.Equal(40, ids.Distinct().Count());
        Assert.All(ids, id => Assert.Matches(@"^PA-\d{8}-\d{4}$", id));

        using var wb = new XLWorkbook(Path.Combine(_dir, "Enquiries.xlsx"));
        var ws = wb.Worksheet("Enquiries");
        Assert.Equal(41, ws.LastRowUsed()!.RowNumber());
        Assert.Equal(ExcelEnquiryRepository.Columns, Enumerable.Range(1, 12).Select(c => ws.Cell(1, c).GetString()));
        Assert.Equal("New", ws.Cell(2, 12).GetString());
    }

    [Fact]
    public async Task Detects_duplicates_within_window()
    {
        using var repo = Repo();
        var first = await repo.AddIfNotDuplicateAsync(E("9876543210"), DateTimeOffset.UtcNow.AddMinutes(-30));
        var again = await repo.AddIfNotDuplicateAsync(E("9876543210"), DateTimeOffset.UtcNow.AddMinutes(-30));
        var otherLoan = await repo.AddIfNotDuplicateAsync(E("9876543210", "Personal Loan"), DateTimeOffset.UtcNow.AddMinutes(-30));

        Assert.True(again.IsDuplicate);
        Assert.Equal(first.Enquiry.EnquiryId, again.Enquiry.EnquiryId);
        Assert.False(otherLoan.IsDuplicate);
    }

    public void Dispose()
    {
        if (Directory.Exists(_dir)) Directory.Delete(_dir, true);
    }

    private sealed class FakeEnv(string root) : IHostEnvironment
    {
        public string EnvironmentName { get; set; } = "Testing";
        public string ApplicationName { get; set; } = "Tests";
        public string ContentRootPath { get; set; } = root;
        public Microsoft.Extensions.FileProviders.IFileProvider ContentRootFileProvider { get; set; } = null!;
    }
}

public sealed class ApiTests : IClassFixture<ApiTests.Factory>
{
    public sealed class Factory : WebApplicationFactory<Program>
    {
        public string Dir { get; } = Path.Combine(Path.GetTempPath(), "pa-api-" + Guid.NewGuid().ToString("N"));

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseEnvironment("Testing");
            builder.UseSetting("EnquiryStorage:FilePath", Path.Combine(Dir, "Enquiries.xlsx"));
            builder.UseSetting("RateLimiting:PermitLimit", "3");
            builder.UseSetting("RateLimiting:WindowSeconds", "60");
        }
    }

    private readonly Factory _f;
    public ApiTests(Factory f) => _f = f;

    [Fact]
    public async Task Post_flow_validation_duplicate_and_rate_limit()
    {
        var client = _f.CreateClient();

        var created = await client.PostAsJsonAsync("/api/enquiries", ValidatorTests.Valid("9000000001"));
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var body = await created.Content.ReadFromJsonAsync<EnquiryResponse>();
        Assert.StartsWith("PA-", body!.EnquiryId);
        Assert.DoesNotContain(_f.Dir, await created.Content.ReadAsStringAsync());

        var dup = await client.PostAsJsonAsync("/api/enquiries", ValidatorTests.Valid("9000000001"));
        Assert.Equal(HttpStatusCode.OK, dup.StatusCode);
        Assert.True((await dup.Content.ReadFromJsonAsync<EnquiryResponse>())!.Duplicate);

        var bad = await client.PostAsJsonAsync("/api/enquiries", new { fullName = "" });
        Assert.Equal(HttpStatusCode.BadRequest, bad.StatusCode);
        Assert.Contains("mobileNumber", await bad.Content.ReadAsStringAsync(), StringComparison.OrdinalIgnoreCase);

        var limited = await client.PostAsJsonAsync("/api/enquiries", ValidatorTests.Valid("9000000002"));
        Assert.Equal((HttpStatusCode)429, limited.StatusCode);

        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/health")).StatusCode);
    }
}
