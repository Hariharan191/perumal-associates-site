using System.ComponentModel.DataAnnotations;

namespace PerumalAssociates.Api.Configuration;

/// <summary>Where and how enquiries are stored. Bound from the "EnquiryStorage" section.</summary>
public sealed class EnquiryStorageOptions
{
    public const string Section = "EnquiryStorage";

    /// <summary>Path to Enquiries.xlsx. Relative paths resolve from the content root. Never exposed to clients.</summary>
    [Required]
    public string FilePath { get; set; } = "../data/Enquiries.xlsx";

    [Required]
    public string WorksheetName { get; set; } = "Enquiries";

    /// <summary>Same mobile + loan type within this window is treated as a duplicate.</summary>
    [Range(0, 10080)]
    public int DuplicateWindowMinutes { get; set; } = 30;

    /// <summary>IANA time zone used for the Enquiry Date column and reference numbers.</summary>
    public string TimeZone { get; set; } = "Asia/Kolkata";

    /// <summary>Prefix of generated reference numbers, e.g. PA-20260101-0001.</summary>
    public string ReferencePrefix { get; set; } = "PA";
}

public sealed class CorsSettings
{
    public const string Section = "Cors";
    public string[] AllowedOrigins { get; set; } = [];
}

public sealed class RateLimitSettings
{
    public const string Section = "RateLimiting";

    [Range(1, 1000)]
    public int PermitLimit { get; set; } = 5;

    [Range(1, 86400)]
    public int WindowSeconds { get; set; } = 60;
}
