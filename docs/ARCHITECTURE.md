# Perumal Associates website: sitemap, design and architecture

## 1. What was analysed (Phase 1)

The original static site (`index`, `about`, `services`, `partners`, `contact` HTML pages, `style.css`, `script.js` and four images) supplied all business facts used here:

| Item | Source value |
|---|---|
| Business | Perumal Associates, "A unit of Home Loans" |
| Founder | Dr. R. Perumal Samy |
| Role | Authorised DSA for Thawa Financial Service Pvt Ltd |
| Phones | 94447 36254 · 63836 62235 (WhatsApp: 91 63836 62235) |
| Email | rperumal1967@gmail.com |
| Address | #1 Gunam Hospital Back Side, Shanthi Nagar, Hosur – 635109, Krishnagiri Dt., Tamil Nadu |
| Hours | Monday – Saturday, 9:30 AM – 7:00 PM |
| Lender panel | 38 institutions (14 banks, 12 housing finance companies, 12 NBFCs), listed verbatim |
| Services | Home, business, personal and car loans; insurance and health insurance |
| Branding | Navy `#0F2C47`, deep navy `#081826`, gold `#B4924F`, maroon `#6E1F2A`, paper `#F7F5F1`; slab-serif headings; logo, founder photo, house illustration, Thawa logo |

Nothing was invented: no registrations, licences, awards, testimonials, interest rates or approval claims. The mission and vision statements are written from the original site's own wording ("one contact, the whole panel", "never has to queue at one branch") and should be reviewed by the owner. The original three-theme switcher was dropped in favour of the single "Classic" brand palette.

## 2. Sitemap

```
/                                   Home
├── /about                          About Us (story, mission & vision, why choose us, approach, benefits, commitment)
│   └── /partners                   Our lender partners (38)
├── /services                       Our Services (all loans + car loans + insurance, process)
├── /loans                          Loan Products
│   ├── /loans/home-loans
│   ├── /loans/mortgage-loans
│   ├── /loans/loan-against-property
│   ├── /loans/personal-loans
│   ├── /loans/business-loans
│   ├── /loans/property-purchase-loans
│   ├── /loans/balance-transfer
│   ├── /loans/home-loan-top-up
│   ├── /loans/commercial-property-loans
│   └── /loans/construction-loans
├── /tools                          Financial Tools
│   ├── /tools/home-loan-emi-calculator
│   ├── /tools/mortgage-loan-emi-calculator
│   ├── /tools/loan-against-property-emi-calculator
│   ├── /tools/personal-loan-emi-calculator
│   ├── /tools/business-loan-emi-calculator
│   ├── /tools/loan-eligibility-calculator
│   ├── /tools/loan-prepayment-calculator
│   ├── /tools/interest-rate-calculator
│   ├── /tools/balance-transfer-savings-calculator
│   └── /tools/stamp-duty-registration-calculator
├── /resources                      Knowledge centre (category filter + search)
│   └── /resources/:slug            9 articles across 7 categories
├── /faqs                           FAQ accordion, 7 categories
├── /contact                        Contact details, WhatsApp, enquiry form / Google Form, map
├── /disclaimer
└── /privacy-policy
```

Each loan page has: introduction, what is it, who can apply, eligibility, documents, benefits, application process, factors affecting interest rates, FAQs, enquiry + WhatsApp buttons and the lender disclaimer. Each calculator has sliders + number inputs, instant results, principal/interest pie chart, yearly bar chart (where it applies), reset, Enquire Now (prefilled loan type + amount) and WhatsApp (prefilled with the entered figures), plus the "indicative estimate" disclaimer.

## 3. Design direction

- **Look:** premium private-banking feel built on the original navy + gold palette. Deep navy hero bands with a faint grid and soft gold glow; light paper background for reading sections; white cards with soft shadows.
- **Type:** Roboto Slab (headings, echoing the original Rockwell) + Inter (body), self-hosted for performance and privacy.
- **Motion (Framer Motion, `LazyMotion` + `domAnimation`):** page transitions, scroll-reveal once per element, animated counters, mega-menu and accordion transitions, hover lifts, floating WhatsApp pulse, partner marquee. All motion respects `prefers-reduced-motion`.
- **Navigation:** sticky header with top contact bar; mega menus for Loan Products and Financial Tools; dropdowns for About Us and Resources; full-screen mobile drawer.
- **Accessibility:** semantic landmarks, skip link, visible focus rings, labelled form fields with inline errors, `aria-expanded` on menus/accordions, charts with text equivalents.

## 4. Architecture

```
perumal-associates-site/
├── frontend/                 React 19 + TypeScript + Vite + Tailwind CSS 4
│   ├── src/
│   │   ├── components/       Header (mega menu), Footer, PageHero, cards, FAQ accordion,
│   │   │                     EnquiryForm, GoogleFormEmbed, WhatsApp buttons, charts, Seo
│   │   ├── layouts/          MainLayout (header, page transitions, footer, floating actions)
│   │   ├── pages/            One file per route; detail pages read from /data by slug
│   │   ├── calculators/      math.ts (pure, unit-tested), registry, UI, stamp duty rates
│   │   ├── services/         enquiry API client, Google Forms URLs, WhatsApp links, analytics
│   │   ├── data/             loans, articles, FAQs, partners (static content, CMS-ready shape)
│   │   ├── config/           site.ts (business details + env config), schema.ts (JSON-LD)
│   │   ├── assets/           optimised WebP images
│   │   ├── styles/           Tailwind theme + component classes
│   │   ├── App.tsx           routes (lazy-loaded) + route list for prerendering
│   │   ├── main.tsx          browser entry (hydrates prerendered HTML)
│   │   └── entry-server.tsx  build-time renderer
│   └── scripts/prerender.mjs writes 40 static HTML pages, 404.html, sitemap.xml, robots.txt
├── backend/                  ASP.NET Core Web API (.NET 10)
│   ├── Controllers/          EnquiriesController  POST /api/enquiries
│   ├── Services/             EnquiryService (honeypot, validation, duplicate handling)
│   ├── Validators/           EnquiryValidator (server-side rules)
│   ├── Storage/              IEnquiryRepository + ExcelEnquiryRepository (ClosedXML)
│   ├── Models/               request/domain/response records
│   ├── Configuration/        strongly-typed options
│   └── Program.cs            DI, CORS, rate limiting, problem details, health check
├── tests/                    xUnit: validator, concurrent Excel writes, API flow
├── data/                     Enquiries.xlsx is created here on first enquiry (git-ignored)
└── docs/
```

### Static-first rendering

`npm run build` compiles the SPA, renders every route at build time and writes real HTML with page-specific `<title>`, meta description, canonical, Open Graph and JSON-LD (Organization/FinancialService, BreadcrumbList, FAQPage, Service, Article, WebApplication). The result is a folder of plain static files that any web host can serve, fully indexable without JavaScript; React then hydrates for interactivity. Routes are code-split.

### Enquiry flow

```
Browser ──POST /api/enquiries──▶ EnquiriesController
                                   │ rate limiter (per IP), 16 KB body limit
                                   ▼
                                EnquiryService ── honeypot → silently ignored
                                   │ EnquiryValidator → 400 with field errors
                                   ▼
                                IEnquiryRepository (ExcelEnquiryRepository)
                                   • single semaphore: dedupe check + ID + append are atomic
                                   • ID: PA-yyyyMMdd-NNNN (IST)
                                   • same mobile + loan type within 30 min → returns existing ID
                                   • save to temp .xlsx then atomic move
                                   ▼
                                data/Enquiries.xlsx (path only in server config)
```

The browser never sees the file path; errors are returned as generic problem details. If the workbook is open and locked in Excel, the API returns 503 and the form offers WhatsApp as a fallback.

Option A (Google Forms) and Option B (custom API) are independent: `VITE_GOOGLE_FORM_URL` turns on the embedded Google Form; `VITE_ENQUIRY_API_ENABLED` turns the on-site form's API submission on or off (when off, the form hands the details to WhatsApp). When both are on, the Contact page shows a "Quick enquiry / Google Form" switch.

### Future migration (not implemented)

- **SQL Server:** add `SqlEnquiryRepository : IEnquiryRepository` (EF Core) and change one line in `Program.cs`. Controllers, services, validation and the frontend are unchanged. A one-off import from `Enquiries.xlsx` can reuse `ExcelEnquiryRepository.Columns`.
- **Admin / lead dashboard, CRM, notifications:** add endpoints behind authentication to the same API; status values already exist (`New`, `Contacted`, `In Progress`, `Closed`).
- **CMS content:** `src/data/*` already has the shape of API responses; swap imports for fetches.
