using Microsoft.Extensions.Options;
using PerumalAssociates.Api.Configuration;
using PerumalAssociates.Api.Models;
using PerumalAssociates.Api.Storage;
using PerumalAssociates.Api.Validators;

namespace PerumalAssociates.Api.Services;

public interface IEnquiryService
{
    Task<SubmitEnquiryResult> SubmitAsync(EnquiryRequest request, CancellationToken ct = default);
}

public abstract record SubmitEnquiryResult
{
    public sealed record Created(Enquiry Enquiry) : SubmitEnquiryResult;
    public sealed record Duplicate(Enquiry Existing) : SubmitEnquiryResult;
    public sealed record Invalid(IDictionary<string, string[]> Errors) : SubmitEnquiryResult;
    /// <summary>Honeypot tripped: pretend success, store nothing.</summary>
    public sealed record Ignored : SubmitEnquiryResult;
}

/// <summary>Business logic for enquiries: validation, spam/duplicate handling and storage.</summary>
public sealed class EnquiryService(IEnquiryValidator validator, IEnquiryRepository repository, IOptions<EnquiryStorageOptions> options, TimeProvider time, ILogger<EnquiryService> logger) : IEnquiryService
{
    public async Task<SubmitEnquiryResult> SubmitAsync(EnquiryRequest request, CancellationToken ct = default)
    {
        if (!string.IsNullOrWhiteSpace(request.Website))
        {
            logger.LogWarning("Enquiry ignored: honeypot field was filled");
            return new SubmitEnquiryResult.Ignored();
        }

        var outcome = validator.Validate(request);
        if (!outcome.IsValid) return new SubmitEnquiryResult.Invalid(outcome.Errors);

        var since = time.GetUtcNow().AddMinutes(-options.Value.DuplicateWindowMinutes);
        var result = await repository.AddIfNotDuplicateAsync(outcome.Enquiry!, since, ct);
        return result.IsDuplicate
            ? new SubmitEnquiryResult.Duplicate(result.Enquiry)
            : new SubmitEnquiryResult.Created(result.Enquiry);
    }
}
