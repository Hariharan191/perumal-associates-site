using System.Globalization;
using System.Text.RegularExpressions;
using PerumalAssociates.Api.Models;

namespace PerumalAssociates.Api.Validators;

public interface IEnquiryValidator
{
    /// <summary>Validates the request. Returns field errors (empty when valid) and the normalised enquiry when valid.</summary>
    ValidationOutcome Validate(EnquiryRequest request);
}

public sealed record ValidationOutcome(IDictionary<string, string[]> Errors, Enquiry? Enquiry)
{
    public bool IsValid => Errors.Count == 0 && Enquiry is not null;
}

/// <summary>Server-side validation. Mirrors the frontend rules; the server is the source of truth.</summary>
public sealed partial class EnquiryValidator : IEnquiryValidator
{
    public const decimal MinLoanAmount = 10_000m;
    public const decimal MaxLoanAmount = 1_000_000_000m;

    [GeneratedRegex(@"^[\p{L}][\p{L} .'\-]*$")]
    private static partial Regex NameRegex();

    [GeneratedRegex(@"^[6-9]\d{9}$")]
    private static partial Regex MobileRegex();

    [GeneratedRegex(@"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")]
    private static partial Regex EmailRegex();

    [GeneratedRegex(@"[\s\-]")]
    private static partial Regex SeparatorRegex();

    [GeneratedRegex(@"[\p{Cc}-[\r\n\t]]")]
    private static partial Regex ControlCharRegex();

    public ValidationOutcome Validate(EnquiryRequest r)
    {
        var errors = new Dictionary<string, List<string>>();
        void Add(string field, string msg)
        {
            if (!errors.TryGetValue(field, out var list)) errors[field] = list = [];
            list.Add(msg);
        }

        var name = Clean(r.FullName);
        if (name.Length == 0) Add(nameof(r.FullName), "Full name is required.");
        else if (name.Length is < 2 or > 100) Add(nameof(r.FullName), "Full name must be 2 to 100 characters.");
        else if (!NameRegex().IsMatch(name)) Add(nameof(r.FullName), "Full name can contain letters, spaces, dots, apostrophes and hyphens only.");

        var mobile = NormaliseMobile(r.MobileNumber);
        if (string.IsNullOrWhiteSpace(r.MobileNumber)) Add(nameof(r.MobileNumber), "Mobile number is required.");
        else if (mobile is null) Add(nameof(r.MobileNumber), "Enter a valid 10-digit Indian mobile number.");

        var email = Clean(r.Email);
        if (email.Length == 0) Add(nameof(r.Email), "Email address is required.");
        else if (email.Length > 254 || !EmailRegex().IsMatch(email)) Add(nameof(r.Email), "Enter a valid email address.");

        var city = Clean(r.City);
        if (city.Length == 0) Add(nameof(r.City), "City is required.");
        else if (city.Length > 80) Add(nameof(r.City), "City must be 80 characters or fewer.");

        var loanType = Match(r.LoanType, EnquiryOptions.LoanTypes);
        if (loanType is null) Add(nameof(r.LoanType), "Select a valid loan type.");

        if (r.LoanAmount is null) Add(nameof(r.LoanAmount), "Loan amount is required.");
        else if (r.LoanAmount < MinLoanAmount || r.LoanAmount > MaxLoanAmount)
            Add(nameof(r.LoanAmount), "Loan amount must be between ₹10,000 and ₹100 crore.");

        var employment = Match(r.EmploymentType, EnquiryOptions.EmploymentTypes);
        if (employment is null) Add(nameof(r.EmploymentType), "Select a valid employment type.");

        var contact = Match(r.PreferredContactMethod, EnquiryOptions.ContactMethods);
        if (contact is null) Add(nameof(r.PreferredContactMethod), "Select a valid contact method.");

        var message = Clean(r.Message, keepNewLines: true);
        if (message.Length > 1000) Add(nameof(r.Message), "Message must be 1000 characters or fewer.");

        var final = errors.ToDictionary(e => e.Key, e => e.Value.ToArray());
        if (final.Count > 0) return new ValidationOutcome(final, null);

        return new ValidationOutcome(final, new Enquiry
        {
            CustomerName = name,
            MobileNumber = mobile!,
            Email = email.ToLowerInvariant(),
            City = CultureInfo.InvariantCulture.TextInfo.ToTitleCase(city.ToLowerInvariant()),
            LoanType = loanType!,
            LoanAmount = decimal.Round(r.LoanAmount!.Value, 0),
            EmploymentType = employment!,
            PreferredContactMethod = contact!,
            Message = message,
        });
    }

    /// <summary>Accepts +91 / 91 / 0 prefixes, spaces and dashes; returns the bare 10-digit number.</summary>
    public static string? NormaliseMobile(string? value)
    {
        if (string.IsNullOrWhiteSpace(value)) return null;
        var digits = SeparatorRegex().Replace(value.Trim(), "");
        if (digits.StartsWith("+91")) digits = digits[3..];
        else if (digits.Length == 12 && digits.StartsWith("91")) digits = digits[2..];
        else if (digits.Length == 11 && digits.StartsWith('0')) digits = digits[1..];
        return MobileRegex().IsMatch(digits) ? digits : null;
    }

    private static string Clean(string? value, bool keepNewLines = false)
    {
        if (string.IsNullOrWhiteSpace(value)) return string.Empty;
        var v = ControlCharRegex().Replace(value, "");
        if (!keepNewLines) v = v.Replace('\r', ' ').Replace('\n', ' ').Replace('\t', ' ');
        return v.Trim();
    }

    private static string? Match(string? value, string[] allowed) =>
        allowed.FirstOrDefault(a => string.Equals(a, value?.Trim(), StringComparison.OrdinalIgnoreCase));
}
