using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using PerumalAssociates.Api.Models;
using PerumalAssociates.Api.Services;

namespace PerumalAssociates.Api.Controllers;

[ApiController]
[Route("api/enquiries")]
[Produces("application/json")]
public sealed class EnquiriesController(IEnquiryService service) : ControllerBase
{
    /// <summary>Receives a website enquiry and stores it. Returns the enquiry reference number.</summary>
    [HttpPost]
    [EnableRateLimiting(RateLimitPolicies.Enquiries)]
    [RequestSizeLimit(16 * 1024)]
    [ProducesResponseType<EnquiryResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType<EnquiryResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status503ServiceUnavailable)]
    public async Task<IActionResult> Create([FromBody] EnquiryRequest request, CancellationToken ct)
    {
        var result = await service.SubmitAsync(request, ct);
        return result switch
        {
            SubmitEnquiryResult.Created c => StatusCode(StatusCodes.Status201Created,
                new EnquiryResponse(c.Enquiry.EnquiryId, false, "Thank you. Our team will contact you shortly.")),
            SubmitEnquiryResult.Duplicate d => Ok(
                new EnquiryResponse(d.Existing.EnquiryId, true, "We already have your recent enquiry and will contact you shortly.")),
            SubmitEnquiryResult.Invalid i => ValidationProblem(new ValidationProblemDetails(i.Errors) { Title = "Please correct the highlighted fields." }),
            SubmitEnquiryResult.Ignored => StatusCode(StatusCodes.Status201Created,
                new EnquiryResponse(string.Empty, false, "Thank you. Our team will contact you shortly.")),
            _ => Problem(statusCode: 500),
        };
    }
}

public static class RateLimitPolicies
{
    public const string Enquiries = "enquiries";
}
