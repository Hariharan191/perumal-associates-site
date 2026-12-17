# Perumal Associates – financial services website

A multi-page, static-first website for **Perumal Associates** (Hosur, Tamil Nadu – authorised DSA for Thawa Financial Service Pvt Ltd): loan product information, 10 financial calculators, a knowledge centre, FAQs and enquiry capture via WhatsApp, Google Forms and an ASP.NET Core API that stores enquiries in Excel.

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide icons. Every page is prerendered to static HTML for SEO.
- **Backend:** ASP.NET Core Web API (.NET 10) + ClosedXML, only for secure enquiry storage.
- **Integrations:** WhatsApp Click-to-Chat, Google Forms (→ Google Sheets → Excel), Google Maps, optional Google Analytics 4.

Sitemap, design direction and architecture: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

---

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | 20.19+ or 22+ |
| .NET SDK | 10.0 |

## Installation

```bash
git clone https://github.com/Hariharan191/perumal-associates-site.git
cd perumal-associates-site

# frontend
cd frontend
npm install
cp .env.example .env.local      # then edit values (see Configuration)
cd ..

# backend
dotnet restore PerumalAssociates.slnx
```

## Local development

Run the API and the website in two terminals:

```bash
# Terminal 1 – API on http://localhost:5080
cd backend
dotnet run

# Terminal 2 – website on http://localhost:5173
cd frontend
npm run dev
```

The Vite dev server proxies `/api/*` to `http://localhost:5080`, so the enquiry form works locally with no CORS setup. Submitted enquiries appear in `data/Enquiries.xlsx` (created automatically).

Useful commands:

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm test` | Calculator maths + form validation unit tests (Vitest) |
| `npm run build` | Type-check, build, prerender all pages, write `sitemap.xml` / `robots.txt` into `frontend/dist` |
| `npm run preview` | Serve the production build locally |
| `dotnet test PerumalAssociates.slnx` | API tests: validation, concurrent Excel writes, duplicates, rate limiting |

## Configuration

### Frontend (`frontend/.env.local` or `.env.production`)

All `VITE_*` values are compiled into public JavaScript. Do **not** put secrets here.

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Public URL, e.g. `https://www.perumalassociates.in`. Used for canonical links, Open Graph and `sitemap.xml`. **Set before building for production.** |
| `VITE_WHATSAPP_NUMBER` | WhatsApp business number, digits only with country code (default `916383662235`). |
| `VITE_GOOGLE_FORM_URL` | Google Form "viewform" URL. Blank = Google Form option hidden. |
| `VITE_GOOGLE_FORM_ENTRY_LOAN_TYPE` / `..._LOAN_AMOUNT` | Entry IDs used to prefill the form (see below). |
| `VITE_ENQUIRY_API_ENABLED` | `true` = on-site form posts to the API. `false` = the form hands details over to WhatsApp instead. |
| `VITE_ENQUIRY_API_BASE_URL` | API origin if it is on a different domain, e.g. `https://api.example.com`. Blank when served on the same domain. |
| `VITE_GA_MEASUREMENT_ID` | Optional GA4 ID (`G-XXXX`). Blank = no analytics script is loaded. |

Business details (phones, email, address, hours) live in `frontend/src/config/site.ts`.

### Backend (`backend/appsettings.json`, overridable with environment variables)

| Setting | Env variable | Default |
|---|---|---|
| `EnquiryStorage:FilePath` | `EnquiryStorage__FilePath` | `../data/Enquiries.xlsx` (relative to the API folder) |
| `EnquiryStorage:DuplicateWindowMinutes` | `EnquiryStorage__DuplicateWindowMinutes` | `30` |
| `EnquiryStorage:TimeZone` | `EnquiryStorage__TimeZone` | `Asia/Kolkata` |
| `Cors:AllowedOrigins` | `Cors__AllowedOrigins__0`, `__1`… | none in production; localhost in Development |
| `RateLimiting:PermitLimit` / `WindowSeconds` | `RateLimiting__PermitLimit` … | 5 requests / 60 s per IP |

In production, point `EnquiryStorage__FilePath` at a folder **outside** the web root that only the API's app-pool / service account can write to.

## Enquiries

### Option B – custom form → Excel (`POST /api/enquiries`)

Request body (JSON): `fullName, mobileNumber, email, city, loanType, loanAmount, employmentType, preferredContactMethod, message`.

| Response | Meaning |
|---|---|
| `201 { enquiryId, duplicate: false, message }` | Stored. `enquiryId` looks like `PA-20261217-0001`. |
| `200 { enquiryId, duplicate: true, … }` | Same mobile + loan type within the duplicate window; existing ID returned, nothing new written. |
| `400` problem details with `errors` per field | Validation failed. |
| `429` | Rate limit hit. |
| `503` | Workbook locked (e.g. open in Excel). Close it; the form offers WhatsApp meanwhile. |

`Enquiries.xlsx` columns: Enquiry ID, Customer Name, Mobile Number, Email, City, Loan Type, Loan Amount, Employment Type, Preferred Contact Method, Message, Enquiry Date, Enquiry Status (`New` on creation; update it manually as you follow up). Writes are serialised and saved atomically. The file contains personal data and is git-ignored; back it up securely.

Tip: to read the file while the API is running, copy it rather than opening it in place, so the API is never blocked by Excel's file lock.

### Option A – Google Forms → Google Sheets → Excel

1. Create a Google Form with questions matching the fields above (use a dropdown for Loan Type with the same options as the website: Home Loan, Mortgage Loan, Loan Against Property, Personal Loan, Business Loan, Property Purchase Loan, Balance Transfer, Home Loan Top-Up, Commercial Property Loan, Construction Loan, Car Loan, Insurance / Health Insurance, Other).
2. **Responses → Link to Sheets** to store responses in Google Sheets. Download any time with **File → Download → Microsoft Excel (.xlsx)**.
3. Copy the form's link (it ends in `/viewform`) into `VITE_GOOGLE_FORM_URL`.
4. For prefill: **⋮ → Get pre-filled link**, fill Loan Type and Amount with dummy values, click **Get link**, and copy the `entry.123456789` numbers from the URL into `VITE_GOOGLE_FORM_ENTRY_LOAN_TYPE` and `VITE_GOOGLE_FORM_ENTRY_LOAN_AMOUNT`.
5. Rebuild. The Contact page now embeds the form; "Enquire now" buttons prefill the loan type.

### WhatsApp

The floating button, every loan page, every calculator and the Contact page open `https://wa.me/<VITE_WHATSAPP_NUMBER>` with a prefilled message, e.g. *"Hello, I am interested in Home Loan services. I would like to know more about eligibility, interest rates and the application process."* Calculator messages include the entered loan amount and calculated EMI.

## Deployment

### 1. Website (static files)

```bash
cd frontend
VITE_SITE_URL=https://www.yourdomain.in npm run build
```

Upload the contents of `frontend/dist/` to any static host: shared hosting / cPanel (`public_html`), Netlify, Vercel, Cloudflare Pages, Azure Static Web Apps, IIS or nginx. Each page is a real `index.html` in its own folder, so no rewrite rules are needed. Configure the host's 404 page as `/404.html`. Set long cache headers for `/assets/*` (file names are content-hashed).

Then submit `https://www.yourdomain.in/sitemap.xml` in Google Search Console.

### 2. API

```bash
dotnet publish backend -c Release -o publish/api
```

- **Windows / IIS:** install the .NET 10 Hosting Bundle, create a site pointing at `publish/api`, set `EnquiryStorage__FilePath` (e.g. `D:\PerumalData\Enquiries.xlsx`) and give the app-pool identity modify rights on that folder only.
- **Azure App Service:** deploy `publish/api`; set the app settings above. Use a path under `/home/data` (Linux) or `D:\home\data` (Windows) so the file survives restarts.
- **Linux + nginx:** run as a systemd service (`dotnet PerumalAssociates.Api.dll --urls http://127.0.0.1:5080`) and reverse-proxy `/api/` to it. Add the proxy's IP to `ForwardedHeaders:KnownProxies` if it is not on localhost.

Run a **single instance** while Excel is the store (the file lock is per process).

### 3. Connect them

- **Same domain (recommended):** proxy `https://www.yourdomain.in/api/*` to the API. Leave `VITE_ENQUIRY_API_BASE_URL` blank; no CORS needed.
- **Separate domain:** set `VITE_ENQUIRY_API_BASE_URL=https://api.yourdomain.in` and add the site origin to `Cors__AllowedOrigins__0`.
- **Static only, no API yet:** set `VITE_ENQUIRY_API_ENABLED=false`; enquiries go via Google Form and WhatsApp.

Health check: `GET /api/health`.

## Content and compliance notes

- All business information comes from the original website. No registrations, licences, awards, partnerships beyond the listed lender panel, testimonials or rates were added.
- Loan pages and calculators carry disclaimers that eligibility, rates and approval are decided by the lending institution and that calculator results are indicative.
- Stamp duty rates in `frontend/src/calculators/stampDuty.ts` are indicative reference values and are editable in the tool; users are told to verify with the state authority. Review them periodically.
- Please review the drafted mission and vision text on the About page, and the articles in `frontend/src/data/articles.ts`.

## Project structure

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#4-architecture).
