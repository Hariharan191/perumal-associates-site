using System.Net;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Mvc;
using PerumalAssociates.Api.Configuration;
using PerumalAssociates.Api.Controllers;
using PerumalAssociates.Api.Services;
using PerumalAssociates.Api.Storage;
using PerumalAssociates.Api.Validators;

var builder = WebApplication.CreateBuilder(args);

// ---------- configuration (appsettings.json, environment variables, user secrets) ----------
builder.Services.AddOptions<EnquiryStorageOptions>().Bind(builder.Configuration.GetSection(EnquiryStorageOptions.Section)).ValidateDataAnnotations().ValidateOnStart();
builder.Services.AddOptions<RateLimitSettings>().Bind(builder.Configuration.GetSection(RateLimitSettings.Section)).ValidateDataAnnotations().ValidateOnStart();
var cors = builder.Configuration.GetSection(CorsSettings.Section).Get<CorsSettings>() ?? new CorsSettings();
var rate = builder.Configuration.GetSection(RateLimitSettings.Section).Get<RateLimitSettings>() ?? new RateLimitSettings();

// ---------- services ----------
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<IEnquiryValidator, EnquiryValidator>();
// Swap this single line for a SQL Server repository when moving off Excel.
builder.Services.AddSingleton<IEnquiryRepository, ExcelEnquiryRepository>();
builder.Services.AddScoped<IEnquiryService, EnquiryService>();

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks();

builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
{
    if (cors.AllowedOrigins.Length > 0)
        p.WithOrigins(cors.AllowedOrigins).WithMethods("POST").WithHeaders("Content-Type", "Accept");
}));

// Basic per-IP rate limiting for the enquiry endpoint.
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy(RateLimitPolicies.Enquiries, ctx =>
        RateLimitPartition.GetFixedWindowLimiter(
            ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = rate.PermitLimit, Window = TimeSpan.FromSeconds(rate.WindowSeconds), QueueLimit = 0 }));
    o.OnRejected = async (ctx, ct) =>
    {
        ctx.HttpContext.Response.ContentType = "application/problem+json";
        await ctx.HttpContext.Response.WriteAsJsonAsync(new ProblemDetails { Status = 429, Title = "Too many requests. Please try again shortly." }, ct);
    };
});

// Honour X-Forwarded-For when hosted behind IIS / nginx / a load balancer, so rate limiting sees the real client IP.
builder.Services.Configure<ForwardedHeadersOptions>(o =>
{
    o.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    foreach (var proxy in builder.Configuration.GetSection("ForwardedHeaders:KnownProxies").Get<string[]>() ?? [])
        if (IPAddress.TryParse(proxy, out var ip)) o.KnownProxies.Add(ip);
});

var app = builder.Build();

app.UseForwardedHeaders();

// Map storage failures to 503 and everything else to a generic 500, never leaking paths or stack traces.
app.UseExceptionHandler(handler => handler.Run(async ctx =>
{
    var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;
    var logger = ctx.RequestServices.GetRequiredService<ILoggerFactory>().CreateLogger("Errors");
    var (status, title) = ex is StorageUnavailableException
        ? (StatusCodes.Status503ServiceUnavailable, "We could not save your enquiry right now. Please try again or contact us on WhatsApp.")
        : (StatusCodes.Status500InternalServerError, "Something went wrong. Please try again or contact us on WhatsApp.");
    logger.LogError(ex, "Unhandled error for {Path}", ctx.Request.Path);
    ctx.Response.StatusCode = status;
    ctx.Response.ContentType = "application/problem+json";
    await ctx.Response.WriteAsJsonAsync(new ProblemDetails { Status = status, Title = title });
}));

if (app.Environment.IsDevelopment()) app.MapOpenApi();

app.UseCors();
app.UseRateLimiter();
app.MapControllers();
app.MapHealthChecks("/api/health");

app.Run();

public partial class Program;
