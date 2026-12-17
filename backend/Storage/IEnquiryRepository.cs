using PerumalAssociates.Api.Models;

namespace PerumalAssociates.Api.Storage;

/// <summary>
/// Storage abstraction for enquiries. The Excel implementation is used today; a SQL Server
/// implementation (e.g. EF Core) can be registered in Program.cs later without touching
/// controllers or services.
/// </summary>
public interface IEnquiryRepository
{
    /// <summary>
    /// Atomically checks for a recent duplicate (same mobile and loan type since <paramref name="duplicateSince"/>)
    /// and, if none exists, assigns a new reference number and stores the enquiry.
    /// </summary>
    Task<AddEnquiryResult> AddIfNotDuplicateAsync(Enquiry enquiry, DateTimeOffset duplicateSince, CancellationToken ct = default);
}

public sealed record AddEnquiryResult(Enquiry Enquiry, bool IsDuplicate);

/// <summary>Thrown when the storage cannot be written (e.g. the workbook is open and locked).</summary>
public sealed class StorageUnavailableException(string message, Exception? inner = null) : Exception(message, inner);
