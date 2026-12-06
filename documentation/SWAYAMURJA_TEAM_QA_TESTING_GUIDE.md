# SwayamUrja Renewable Energy — Website Overview, Links, Credentials & Team QA Testing Guide

**Prepared For:** QA & Internal Testing Team  
**Project:** SwayamUrja Renewable Energy Pvt. Ltd. (`swayamurja.com`)  
**Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Prisma ORM · PostgreSQL  
**Languages:** 100% Bilingual — **English (`EN`)** & **Formal Marathi (`मराठी` / `स्वयम्ऊर्जा`)**  
**Commercial License Status:** 100% Permissive (`MIT` / `Apache-2.0` / `ISC` / `SIL OFL 1.1` / `PostgreSQL`) — Zero recurring API or software licensing fees.

---

## 1. What We Built (Website Summary)

The SwayamUrja platform is a full-stack, bilingual clean-energy website + Lead CRM + Content Management System (CMS) built for **Residential (PM Surya Ghar)**, **Commercial & Industrial (C&I)**, **Ground-Mounted Solar Parks**, **Wind-Solar Hybrid**, **Battery Energy Storage (BESS)**, **Drone & GIS**, **Energy Audits**, and **Saur Gram** projects.

It consists of **3 layers**:
1. **Public Visitor Website:** Homepage, Executive `/about-us`, SolarSquare-inspired `/solar-guide`, DPDP-compliant `/privacy-policy`, and `/terms-and-conditions`.
2. **Staff Admin Portal (`/admin`):** Day-to-day CRM & CMS management for SwayamUrja staff (Leads, Projects, Testimonials, Careers, Clients, Blog/Solar Guide, EPC Services & EV toggle, FAQs, PDF Brochures, 30s Popup, Tariffs, Theme).
3. **SK Softech Super Admin Portal (`/super-admin`):** Master governance panel (User RBAC, instant session revocation on freeze/delete, Layout Section order/visibility, Video Banner, Audit Logs, Database Backups, and full CMS control).

---

## 2. All Links (Local Full-Stack & GitHub Static Demo)

> **Important:** Full-Stack Testing (Admin, Super Admin, Lead Saving, File/PDF Uploads) must be tested on the **Local Server (`http://localhost:3000`)** or your deployed Node.js + PostgreSQL server.  
> **GitHub Pages (`gh-pages`)** is a **static frontend preview** for client sharing (Admin & API routes are intentionally excluded on static GitHub Pages).

### A. Local Full-Stack Links (Testing Public + Admin + Super Admin + DB)
| Module | URL |
|---|---|
| **Homepage** | `http://localhost:3000/` |
| **About Us (Executive Dossier & PDFs)** | `http://localhost:3000/about-us` |
| **Company Profile & Brochure Downloads** | `http://localhost:3000/about-us#about-downloads` |
| **Solar Guide & Knowledge Hub** | `http://localhost:3000/solar-guide` |
| **Privacy Policy (DPDP Act 2023)** | `http://localhost:3000/privacy-policy` |
| **Terms & Conditions** | `http://localhost:3000/terms-and-conditions` |
| **XML Sitemap (SEO)** | `http://localhost:3000/sitemap.xml` |
| **Company Profile PDF (28 Pages)** | `http://localhost:3000/downloads/SwayamUrja-Company-Profile.pdf` |
| **Company Brochure PDF (2 Pages)** | `http://localhost:3000/downloads/SwayamUrja-Brochure.pdf` |
| **Staff Admin Portal (CRM & CMS)** | `http://localhost:3000/admin` |
| **Super Admin Master Portal** | `http://localhost:3000/super-admin` |

### B. Shareable GitHub Pages Static Demo (Client Preview Only)
| Module | URL |
|---|---|
| **Live Demo Homepage** | `https://sksoftech02-hub.github.io/Swayamurja-Production/` |
| **Live Demo About Us** | `https://sksoftech02-hub.github.io/Swayamurja-Production/about-us/` |
| **Live Demo Downloads** | `https://sksoftech02-hub.github.io/Swayamurja-Production/about-us/#about-downloads` |
| **Live Demo Solar Guide** | `https://sksoftech02-hub.github.io/Swayamurja-Production/solar-guide/` |
| **Live Demo Privacy Policy** | `https://sksoftech02-hub.github.io/Swayamurja-Production/privacy-policy/` |
| **Live Demo Terms & Conditions** | `https://sksoftech02-hub.github.io/Swayamurja-Production/terms-and-conditions/` |

---

## 3. Admin & Super Admin Accounts

| Portal | Role | Username | Email | Status |
|---|---|---|---|---|
| **`/admin`** | Staff Admin (`ADMIN`) | `swayamurja_admin` | `admin@swayamurja.com` | Active |
| **`/super-admin`** | Master (`SUPER_ADMIN`) | `sksoftech_master` | `superadmin@sksoftech.in` | Active |

> **Security Note:** Passwords are stored securely in PostgreSQL as salted `scrypt` cryptographic hashes (not plaintext). Share passwords privately via your internal password manager — never commit passwords to Git. Rotate both passwords and `SESSION_SECRET` in `.env` before production Go-Live.

---

## 4. Complete Team QA Testing Checklist

### Part A — Global Header, Footer, Bilingual & Navigation
- [ ] **Logo Visibility:** Verify the enlarged SwayamUrja logo (`240×52` Navbar, `248×52` Footer) is crisp and uncropped on desktop and mobile.
- [ ] **Top Navbar Links:** Test `Home`, `About Us` (and dropdown links including `Company Profile & Brochures`), `Services`, `Projects`, `Solar Guide`, `Blogs` (opens LinkedIn in new tab), `Careers`, and `Contact`.
- [ ] **Single Active Underline:** Visit `/`, `/about-us`, and `/solar-guide` — confirm only a **single** green active underline appears (no double line).
- [ ] **Careers Anchor Scroll:** Click `Careers` from the top of Homepage, from `/about-us`, and from `/solar-guide` — verify it lands directly on `#careers` with compact vertical height.
- [ ] **Bilingual Switch (`EN` / `मराठी`):** Toggle language on every page — verify all headings, buttons, forms, FAQs, and guides switch cleanly with zero broken characters (``) and correct spelling `स्वयम्ऊर्जा`.
- [ ] **Footer Quick Navigation:** Confirm **`13 MW` is completely removed** from Quick Navigation and footer bio; confirm `Solar Guide`, `Company Profile & Brochures`, `Privacy Policy (DPDP)`, and `Terms & Conditions` all work.
- [ ] **Google Maps Redirect:** Click the **Pune Headquarters** address in both Footer and Contact section — verify it opens the Pune HQ pin on Google Maps in a new tab.

### Part B — Homepage Sections & 30-Second Consultation Popup
- [ ] **Aerial Video Banner & Hero:** Video plays smoothly with WebP poster fallback (zero layout jump / CLS).
- [ ] **30-Second Consultation Popup:** Wait 30 seconds on Homepage — confirm popup appears once per load with solar image + form (*Full Name*, *PIN Code*, *WhatsApp Number*, *Monthly Electricity Bill*). Test validation, submit a test lead, verify it appears in `/admin` → **Inbound Leads CRM**, and test closing via `×`, backdrop click, and `Esc`.
- [ ] **EPC Solutions Section:**
  - [ ] Confirm **9 active service cards** render with clearly visible portfolio background photos (not overly dark): Residential, C&I, Ground-Mounted Solar Parks, Solar-Wind Hybrid, BESS, O&M, **Drone & GIS Services**, **Energy Audits & Power Quality**, and **Saur Gram Implementation**.
  - [ ] Confirm **EV Charging Stations** is **hidden** by default.
- [ ] **Projects Gallery:** Confirm **`13 MW` is removed** from filter pills and replaced with **`Ground-Mounted Solar Park`**. Confirm **PRD Foods** hides location and **Elpro International School** shows `Institutional Rooftop`.
- [ ] **Pan-India Presence Map:** Test interactive state pins across Maharashtra, Goa, Karnataka, Telangana, Andhra Pradesh, Gujarat, and Rajasthan.
- [ ] **Solar Savings Calculator:** Enter a monthly bill, verify kW sizing, PM Surya Ghar subsidy (`₹30,000` / `₹60,000` / `₹78,000`), and PDF Feasibility Report download.
- [ ] **600+ Happy Customers Slider:** Confirm it renders in a compact horizontal carousel (2 cards/slide desktop, 1 mobile) with Prev/Next arrows, dots, and a **default profile avatar** whenever a customer has no photo.
- [ ] **Interactive FAQ Accordion:** Test all 4 category tabs (*Residential & PM Surya Ghar*, *Commercial & Industrial*, *MSEDCL Net Metering*, *BESS, Audits & O&M*) and expand/collapse questions.
- [ ] **Contact / Inquiry Form:** Confirm **`13 MW` is removed** from the service dropdown and replaced with **`Ground-Mounted Solar Park`** + new EPC services. Submit a test inquiry and verify it lands in `/admin` CRM.

### Part C — Dedicated Subpages
- [ ] **`/about-us`:**
  - [ ] Official motto `॥ स्वयम्ऊर्जा – शाश्वत ऊर्जा ॥` + `ISO 9001:2015 (TÜV SÜD)` + 6-metric proof strip (`25+ Yrs`, `610+`, `1,750+ MW`, `35+ MW`, `65+ MW`, `60+ MWh`).
  - [ ] **3-Tab MD & CEO Dossier (`Mr. Rahul Nalawade`):** Switch all 3 tabs (*Gratitude Message*, *Qualifications & 2,400+ MW Career*, *Academic & Social Impact*). **Critical Check:** Confirm **ZERO personal phone (`96043...`) or personal email (`rahul.nalawade@...`)** appears anywhere.
  - [ ] Verify Empanelments (6), Expanded Purpose/Vision/Mission, 9 Engineering Strengths + `SwayamUrja × PEC Power` Synergy, 4-Tab Track Record Explorer, 2021–2026 Awards Timeline, MITRA Values, and 4-Slide **`65+` Team Photo Carousel**.
  - [ ] **Downloads (`#about-downloads`):** Confirm only **2 cards** exist (**Company Profile** & **Company Brochure** — Pamphlet removed). Test **View** and **Download** on both PDFs.
- [ ] **`/solar-guide`:**
  - [ ] Test all 6 category filter pills + live search input.
  - [ ] Open a guide — verify Key Takeaways box, sticky Table of Contents, comparison table, Free Site Survey CTA, and `Back to All Solar Guides`.
  - [ ] Verify **Follow on LinkedIn** banner opens SwayamUrja’s LinkedIn page.
- [ ] **`/terms-and-conditions` & `/privacy-policy`:**
  - [ ] Verify sticky Table of Contents, Print/Save PDF button, cross-links between both legal pages, and full EN/मराठी switching.

### Part D — Admin Portal (`/admin`) Full CRUD Testing
- [ ] **Login & Security:** Test invalid password (rejected + rate-limited after repeated failures) and valid login (`swayamurja_admin`).
- [ ] **Inbound Leads CRM:** Verify test leads from Contact Form & 30s Popup appear; test status update (`New → Contacted → Site Survey Scheduled`), search, CSV export, and delete.
- [ ] **Services, FAQs & PDFs Tab (`NEW`):**
  - [ ] **EV Charging Toggle:** Click the Eye icon on `EV Charging Stations` to set it `LIVE` → refresh Homepage and confirm card appears → toggle back to `HIDDEN` and confirm it disappears.
  - [ ] **EPC Service Edit/Add/Delete:** Edit a service title or upload a new background image → verify live update on Homepage.
  - [ ] **FAQ CRUD:** Add a test FAQ → verify it appears in Homepage FAQ → delete test FAQ.
  - [ ] **PDF Downloads CRUD:** Test uploading a test PDF (up to 20 MB) → verify it appears in `/about-us#about-downloads` → remove test PDF.
  - [ ] **30s Popup Controls:** Change delay (e.g. `10s`) or toggle OFF → verify on Homepage → restore to `30s` & `Enabled`.
- [ ] **Testimonials CRUD + Avatar Upload:** Edit a review, upload a customer photo → verify avatar displays on Homepage slider → clear photo → verify default avatar returns.
- [ ] **Blog Articles CRUD → `/solar-guide` Sync:** Create a test article in Blog CRUD → visit `/solar-guide` and verify it appears live → delete test article.
- [ ] **Projects, Careers, Clients, About Us, Tariffs, Contact & Theme Tabs:** Perform at least 1 edit/save per tab and verify persistence across page refresh.

### Part E — Super Admin Portal (`/super-admin`) Governance Testing
- [ ] **Login:** Sign in with `sksoftech_master`.
- [ ] **User RBAC & Instant Revocation:** Create a temporary test admin user, log in as them in an Incognito window, then **Freeze** that user in Super Admin → verify their active session is **immediately revoked** on next request → delete test user.
- [ ] **Visitor Content CRUD Tab:** Confirm the dark-themed **EPC Services / FAQs / PDFs / 30s Popup** manager works identically from Super Admin.
- [ ] **Layout Manager, Video Banner, Theme, Audit Logs & DB Backup:** Verify section reordering/toggling, audit trail entries for recent logins/edits, and JSON database export.

---

## 5. Pre-Go-Live Sign-Off Reminders
1. Rotate `swayamurja_admin` & `sksoftech_master` passwords and set a fresh 64-character `SESSION_SECRET` in production `.env`.
2. Confirm with SwayamUrja management whether to keep or update the `AHAsolar Technologies Limited` reference inside `/terms-and-conditions`.
3. When the client shares design references for the **MITRA section (#11)**, apply the creative redesign.
