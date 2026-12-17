namespace PerumalAssociates.Api.Models;

/// <summary>Incoming enquiry payload from the website (POST /api/enquiries).</summary>
public sealed record EnquiryRequest
{
    public string? FullName { get; init; }
    public string? MobileNumber { get; init; }
    public string? Email { get; init; }
    public string? City { get; init; }
    public string? LoanType { get; init; }
    public decimal? LoanAmount { get; init; }
    public string? EmploymentType { get; init; }
    public string? PreferredContactMethod { get; init; }
    public string? Message { get; init; }

    /// <summary>Honeypot. Real visitors never see or fill this field.</summary>
    public string? Website { get; init; }
}

/// <summary>A validated, normalised enquiry, independent of how it is stored.</summary>
public sealed record Enquiry
{
    public string EnquiryId { get; init; } = string.Empty;
    public required string CustomerName { get; init; }
    public required string MobileNumber { get; init; }
    public required string Email { get; init; }
    public required string City { get; init; }
    public required string LoanType { get; init; }
    public required decimal LoanAmount { get; init; }
    public required string EmploymentType { get; init; }
    public required string PreferredContactMethod { get; init; }
    public string Message { get; init; } = string.Empty;
    public DateTimeOffset EnquiryDate { get; init; }
    public string EnquiryStatus { get; init; } = EnquiryStatuses.New;
}

public static class EnquiryStatuses
{
    public const string New = "New";
    public const string Contacted = "Contacted";
    public const string InProgress = "In Progress";
    public const string Closed = "Closed";
}

public sealed record EnquiryResponse(string EnquiryId, bool Duplicate, string Message);

public static class EnquiryOptions
{
    public static readonly string[] LoanTypes =
    [
        "Home Loan", "Mortgage Loan", "Loan Against Property", "Personal Loan", "Business Loan",
        "Property Purchase Loan", "Balance Transfer", "Home Loan Top-Up", "Commercial Property Loan",
        "Construction Loan", "Car Loan", "Insurance / Health Insurance", "Other",
    ];

    public static readonly string[] EmploymentTypes =
    [
        "Salaried", "Self-employed professional", "Self-employed business", "Retired / Pensioner", "Other",
    ];

    public static readonly string[] ContactMethods = ["Phone call", "WhatsApp", "Email"];
}
