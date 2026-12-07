# SwayamUrja Renewable Energy Pvt. Ltd. — Complete Platform Documentation & Client Handover Guide

**Prepared By:** SK Softech Digital (Engineering & QA Team)  
**Prepared For:** Management & Stakeholders, SwayamUrja Renewable Energy Pvt. Ltd.  
**Platform:** Enterprise Bilingual Solar & Renewable Energy Platform + Lead CRM + Dual-Tier Admin CMS  
**Tech Stack:** Next.js 16.4.5 (App Router & Turbopack) · React 19 · TypeScript 5.7 · Tailwind CSS v4 · Prisma ORM 6.4 · PostgreSQL  
**Languages:** 100% Bilingual — **English (`EN`)** & **Formal Marathi (`मराठी` / `स्वयम्ऊर्जा`)**  
**Commercial License Status:** 100% Permissive Open-Source Stack (`MIT` / `Apache-2.0` / `ISC` / `PostgreSQL`) — **Zero recurring third-party CMS or API license fees.**

---

## 1. Executive Summary

The new **SwayamUrja Digital Platform** transforms the legacy static WordPress brochure site into a **high-conversion, enterprise-grade renewable energy web application** engineered specifically for Indian residential (PM Surya Ghar), Commercial & Industrial (C&I), utility-scale Ground-Mounted Solar Parks, Wind & Advisory, BESS, O&M, Drone & GIS, Energy Audits, and Saur Gram customers.

The platform is architected into **three tightly integrated layers**:
1. **Public Visitor Experience (`/`, `/about-us`, `/solar-guide`, `/privacy-policy`, `/terms-and-conditions`)** — Built for lead generation, executive credibility, interactive ROI calculation, and senior-friendly bilingual readability across mobile and desktop.
2. **Staff Admin Portal (`/admin`)** — Self-service Lead CRM (with DPDP Act 2023 consent timestamps and Right-to-Erasure deletion) and full day-to-day CMS management without touching code.
3. **SK Softech Root Super Admin Portal (`/super-admin`)** — Enterprise governance console with Role-Based Access Control (RBAC), instant session revocation, homepage layout management, immutable PostgreSQL security audit logs, and full database telemetry.

---

## 2. Before vs. After Transformation Comparison

| Dimension | Before (Legacy WordPress Website) | After (New SwayamUrja Enterprise Platform) | Business Impact |
| :--- | :--- | :--- | :--- |
| **Platform Architecture** | Monolithic WordPress + plugins; vulnerable to plugin CVEs & slow PHP rendering | **Next.js 16 (App Router) + React 19 + PostgreSQL + Prisma ORM** | Instant page transitions, zero plugin bloat, 0 production npm CVEs |
| **Bilingual Experience** | English-only static pages | **100% Bilingual (English + Formal Marathi `स्वयम्ऊर्जा`)** with instant navbar toggle across every page, form, calculator, FAQ, and legal page | Reaches homeowners, farmers, housing societies & gram panchayats across Maharashtra |
| **EPC Solutions Showcase** | Text-heavy service descriptions | **Clean Title-Only Visual Cards** backed by custom WebP photography (including *Wind & Advisory Services*, *BESS*, *Drone & GIS*, *Energy Audits*, *Saur Gram*, and admin-toggleable *EV Charging*) | Faster visual scanning, higher executive polish, ~90% smaller image payloads |
| **Projects Portfolio** | Static list mixed by sector | **3-Stage Lifecycle Portfolio** (*Projects Completed*, *Projects Being Implemented*, *Projects in Pipeline*) — shows Completed by default, with **1-click Admin/Super Admin visibility toggles** for Ongoing & Pipeline tabs | Never shows empty tabs to visitors; leadership controls when pipeline projects go public |
| **PM Surya Ghar & Strengths** | Static text with generic MSEDCL steps | Live CMS-driven subsidy slabs including **`Housing Society: 1 kW to 500 kW – ₹18,000 per kW`**, paired with **9 Bilingual Company Strengths** | Highlights SwayamUrja's engineering moat (0 accidents, ISO 9001:2015, Drone/GIS, RCA/CAPA) |
| **Interactive Lead Conversion** | Basic contact form only | **Interactive Solar Savings & ROI Calculator** (with 1-click **PDF Feasibility Proposal**), **30-Second Consultation Popup**, WhatsApp quick-connect, and **7-State Interactive India Presence Map** | Captures qualified leads with monthly bill, PIN code, and kW sizing |
| **Executive About Us (`/about-us`)** | Basic text page | **3-Tab MD & CEO Executive Dossier** (zero personal phone/email exposure), **Vision / Mission / Core Focus** with exact company wording + **uncropped Admin-managed photograph**, **Curved-Arc M·I·T·R·A Core Values showcase with motion**, 6 Empanelments, 2021–2026 Awards Timeline, 4-Slide 65+ Team Carousel, and **PDF Profile/Brochure Downloads** | Builds instant trust with C&I CFOs, institutions, and government stakeholders |
| **Knowledge Hub (`/solar-guide`)** | None (blog links only) | Dedicated **Solar Guide & Knowledge Hub** with 6 category filters, live search, Key Takeaways, sticky Table of Contents, comparison tables, and Admin Blog CRUD sync | Drives organic SEO traffic for PM Surya Ghar, Net Metering, and C&I ROI |
| **Lead CRM & CMS Governance** | Manual emails; developer needed for edits | **Dual-Tier Portals (`/admin` & `/super-admin`)**: CRM status workflow, CSV export (formula-injection hardened), full CMS CRUD, RBAC user management, and PostgreSQL Audit Logs | Zero developer dependency for daily updates; full accountability |
| **Security & India DPDP Act 2023** | No DPDP notice, no consent log, no security headers | **Full DPDP Compliance** (`/privacy-policy`, `/terms-and-conditions`, affirmative opt-in consent checkbox + timestamped audit logs, Right-to-Erasure `DELETE /api/leads`), salted `scrypt` password hashing, `httpOnly` HMAC-SHA256 cookies, IP rate limiting, anti-bot honeypot, and 6 HTTP security headers | Enterprise-ready security posture and legal compliance |
| **Mobile Experience (`360px` / `390px`)** | Unoptimized mobile overlays & heavy PNGs | **Mobile-First QA Verified:** 100% unobstructed aerial video on top + content cleanly stacked below on mobile; unobstructed Team Carousel captions below photos; `44×44px` WCAG touch targets; `0` horizontal overflow; WebP-optimized media (`20.8 MB → 1.5 MB`) | Smooth experience on Indian 4G mobile devices (Android 360px & iPhone 390px) |

---

## 3. Complete Feature Inventory

### A. Public Visitor Website
1. **Aerial 13 MW Video Hero (`#video-showcase`):** Auto-playing muted aerial solar plant showcase with WebP poster fallback (zero CLS). Desktop renders a cinematic bottom-left overlay; Mobile (`< md`) keeps the video 100% unobstructed on top and stacks the headline, subtitle, and `44px` CTAs cleanly below.
2. **Hero & Announcement Strip:** Dynamic PM Surya Ghar announcement banner, interactive showcase tabs, and live stats (`1,600+ MW`, `610+ Projects`, `25+ Yrs`, `65+ MITRA Team`).
3. **Complete Renewable EPC Solutions (`#services`):** Clean title-only visual cards covering Residential Rooftop, C&I, Ground-Mounted Solar Parks, **Wind & Advisory Services**, BESS, O&M, Drone & GIS, Energy Audits & Power Quality, Saur Gram, and Admin-toggleable EV Charging Stations.
4. **Landmark Solar Portfolio (`#projects`):** Lifecycle tabs (*Projects Completed* always shown by default; *Projects Being Implemented* and *Projects in Pipeline* controlled via Admin/Super Admin visibility switches).
5. **Pan-India Presence Map (`#solapur-map`):** Interactive 7-state India map (Maharashtra, Goa, Karnataka, Telangana, Andhra Pradesh, Gujarat, Rajasthan) with state detail cards.
6. **Government Schemes & Company Strengths (`#schemes`):** PM Surya Ghar subsidy breakdown (`₹30,000` / `₹60,000` / `₹78,000` + `Housing Society: 1 kW to 500 kW – ₹18,000 per kW`), PM-KUSUM Agri-Solar Pumps, and the **9 Bilingual Company Strengths** grid.
7. **Solar Savings Calculator & PDF Feasibility Report (`#calculator`):** Computes recommended kW size, roof area (~90 sq.ft./kW), applicable subsidy (residential) or 40% accelerated tax depreciation (C&I), monthly/25-year savings, payback period, and generates a branded downloadable PDF proposal.
8. **Clients Marquee, 600+ Happy Customers Carousel & FAQ Accordion:** Verified client logo marquee, compact testimonial slider with avatar support, and 4-category FAQ accordion.
9. **30-Second Consultation Popup & Site Survey Contact Form (`#contact`):** Affirmative DPDP opt-in consent, input validation, anti-bot honeypot, IP rate limiting, and direct PostgreSQL lead capture + WhatsApp integration.
10. **Executive About Us (`/about-us`):** 6-metric proof strip, 3-Tab MD & CEO Dossier (`Mr. Rahul Nalawade`, zero personal contact leakage), 6 Empanelments (ISO 9001:2015 TÜV SÜD, MNRE, MSEDCL, MEDA, MAHAPREIT, MSME), **Vision / Mission / Core Focus** (exact `swayamurja.com` wording + uncropped Admin-managed photograph), 9 Engineering Strengths + *SwayamUrja × PEC Power* Synergy, 2021–2026 Awards Timeline, **Curved-Arc M·I·T·R·A Core Values Showcase** (Morality, Integrity, Transparency, Reliability, Authenticity with scroll-reveal & hover motion), 4-Slide 65+ Team Photo Carousel, and **Company Profile & Brochure PDF Downloads**.
11. **Solar Guide Hub (`/solar-guide`) & Legal Pages (`/privacy-policy`, `/terms-and-conditions`):** Searchable, filterable clean-energy knowledge hub + bilingual DPDP Act 2023 privacy notice and terms with Print/Save PDF support.

### B. Staff Admin Portal (`/admin`)
- **Inbound Leads CRM:** Real-time lead table from Contact Form & 30s Popup, status pipeline (`New → Contacted → Site Survey Scheduled → Deal Closed → Dropped`), search/filter, **CSV Export** (hardened against Excel formula injection), and **DPDP Right-to-Erasure Delete**.
- **Portfolio Projects CRUD + Homepage Tab Visibility:** Add/edit/delete projects across `completed`, `being_implemented`, and `pipeline`, plus 1-click **`LIVE / HIDDEN` toggles** for *Being Implemented* and *In Pipeline* tabs on the homepage.
- **Services, FAQs, PDFs & 30s Popup Manager:** Edit EPC service cards/images, toggle EV Charging visibility, manage FAQs, upload PDF brochures (up to 20 MB), and configure popup delay/enable state.
- **About Us & Leadership Manager:** Update MD & CEO message/photo, upload/swap the **Vision, Mission & Core Focus photograph**, and manage team profiles.
- **Testimonials (with Avatar Upload), Careers, Clients Logo Slider & Solar Guide Blog CRUD.**
- **RBAC Protection:** Staff Admins are automatically blocked (UI + Server `403 Forbidden`) from modifying Root-only settings (Theme, Tariffs, Layout Sections, Video Banner, Company Contact).

### C. SK Softech Root Super Admin Portal (`/super-admin`)
- **Live PostgreSQL Telemetry Dashboard:** Real-time counts of Leads, Staff Accounts, Projects, and Audit Log entries.
- **User RBAC & Instant Session Revocation:** Create/edit/freeze/delete Staff Admin accounts (salted `scrypt` password hashing); freezing or deleting an account **immediately revokes active sessions**.
- **Homepage Layout Container Manager:** Reorder or enable/disable homepage sections dynamically.
- **Global Theme Studio, Tariffs & Subsidy Config, Aerial Video Banner Manager, Projects Tab Visibility Toggles, About Us Photo Manager, and Full Visitor CMS Control.**
- **Immutable Security Audit Trail & JSON Database Backup Export:** Tracks every login, lead deletion, DPDP consent event, and CMS edit with username, timestamp, and IP address.

---

## 4. Technical Architecture, Security & QA Verification

### Security & Privacy Posture (Verified)
- **Authentication:** Server-side `httpOnly`, `SameSite=Lax` HMAC-SHA256 signed cookies + PostgreSQL salted `scrypt` password verification.
- **Access Control:** Unauthenticated `GET /api/leads`, `PUT /api/content`, `POST /api/upload`, `GET /api/super-admin/users`, and `GET /api/super-admin/stats` all return **`401 Unauthorized`**.
- **Field-Level RBAC:** `PUT /api/content` enforces **`403 Forbidden`** if a Staff Admin attempts to modify Super-Admin-only keys.
- **Upload Hardening:** Binary magic-byte validation (JPEG/PNG/WebP/MP4/WebM/PDF), strict folder allowlist, randomized filenames, size caps (5 MB images / 20 MB PDFs / 50 MB video).
- **Supply Chain & Headers:** `npm audit --omit=dev` = **0 production vulnerabilities**; all 6 OWASP HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) active.
- **DPDP Act 2023:** Affirmative opt-in consent (`false` by default) on both Contact Form and Consultation Popup, consent timestamps logged to `audit_logs`, Grievance Officer published in `/privacy-policy`, and `DELETE /api/leads` for Right to Erasure.

### QA & Mobile Verification Summary
- **Production Build (`npm run build`):** `0` TypeScript errors, all `26/26` routes compiled cleanly.
- **Live E2E Verified Across All 3 Roles:** Public Visitor (Desktop + Mobile `360×800` & `390×844`, EN & मराठी), Staff Admin (`/admin`), and Super Admin (`/super-admin`) — `0` console errors, `0` React hydration errors, `0` failed network requests (`>=400`).
- **Mobile-First Polish:** Fixed `VideoHero` & `Team Carousel` mobile overlays (100% unobstructed media on top, content stacked below), standardized touch targets (`44×44px`), aligned Solar Calculator tabs, removed empty client `<img>` nodes, and optimized new media to WebP (~93% size reduction).

---

## 5. Portal Access, Credentials & Live Deployment Guide

### A. Portal Accounts & Roles

| Portal | Route | Role | Username | Email | Password Handling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Staff Admin Portal** | `/admin` | `ADMIN` | `swayamurja_admin` | `admin@swayamurja.com` | *Shared privately via secure channel (stored as salted `scrypt` hash in PostgreSQL)* |
| **SK Softech Super Admin** | `/super-admin` | `SUPER_ADMIN` | `sksoftech_master` | `superadmin@sksoftech.in` | *Shared privately via secure channel (rotate before production Go-Live)* |

> **Security Policy:** Passwords are never committed to Git or embedded in shareable PDF/PPT decks. Rotate both passwords and `SESSION_SECRET` in `.env` prior to public production launch.

### B. Repositories & Demo Links

| Environment | URL / Branch | Capabilities |
| :--- | :--- | :--- |
| **Production GitHub Repo (SK Softech)** | `https://github.com/sksoftech02-hub/Swayamurja-Production` (`main`) | Full-stack source code (Next.js 16 + Prisma + PostgreSQL) |
| **Mirror GitHub Repo (Guru)** | `https://github.com/GURU-2471/swayamurja-Production` (`main`) | Synchronized mirror of `main` |
| **Local Full-Stack Server** | `http://localhost:3001` (`/`, `/about-us`, `/solar-guide`, `/admin`, `/super-admin`) | **100% Full-Stack** (Public + Admin + Super Admin + Live PostgreSQL + File Uploads) |
| **GitHub Pages Static Preview** | `https://sksoftech02-hub.github.io/Swayamurja-Production/` (`gh-pages`) | Public frontend preview only (GitHub Pages is static-only; cannot run Node.js/API/PostgreSQL) |

### C. Making the `main` Branch Live with ALL Features (Full-Stack Hosting Guide)
Because **GitHub Pages only hosts static HTML/CSS/JS**, deploying the **`main` branch** with **100% of features working** (Public Site + `/admin` + `/super-admin` + PostgreSQL + File Uploads) requires a Node.js + PostgreSQL host:

1. **Recommended Full-Stack Option (Railway or Render Web Service + Persistent Disk + PostgreSQL):**
   - Connect GitHub repo `sksoftech02-hub/Swayamurja-Production` → select branch **`main`**.
   - Provision a managed **PostgreSQL** database and restore `swayamurja_live_backup_*.sql`.
   - Set environment variables: `DATABASE_URL`, `SESSION_SECRET` (64-char random hex), `NODE_ENV=production`.
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm run start`
   - Attach a persistent volume for `public/uploads/` and `data/` (so Admin PDF/image uploads persist across redeploys).
2. **Alternative (Vercel + Neon Postgres):**
   - Deploy `main` on Vercel + connect Neon Postgres for `DATABASE_URL` (requires migrating local `public/uploads/` writes to S3/Cloudinary/Neon Object Storage since Vercel serverless disk is read-only).
3. **Production Go-Live Domain Cutover (`swayamurja.com`):**
   - Point DNS `A`/`CNAME` records to the deployed host, enable automatic HTTPS/SSL, verify `/sitemap.xml` and `/robots.txt`, and submit the sitemap in Google Search Console.

---

## 6. Client Presentation Playbook & Demo Tips

1. **Open with Business Impact, Not Tech Stack (2 mins):** Lead with *why* this upgrade wins more C&I and PM Surya Ghar business (instant bilingual Marathi/English reach, interactive ROI PDF proposal, mobile speed, DPDP legal readiness, and zero recurring CMS fees).
2. **Walk the Before vs. After Table (3 mins):** Highlight the 7 exact changes the client requested (title-only EPC cards with their new photos, 3-stage Projects with Admin visibility toggles, `Housing Society: 1 kW to 500 kW – ₹18,000 per kW`, Company Strengths replacing MSEDCL 4-step, About Us Vision/Mission/Core Focus + uncropped photo, Curved-Arc MITRA, and Track Record removed).
3. **Live Demo Script (8–10 mins — Run on `http://localhost:3001` or Full-Stack Staging URL):**
   - **Act 1 (Visitor Journey — Desktop & Mobile):** Show the aerial 13 MW video hero, switch **`EN ↔ मराठी`** live, scroll through the clean EPC cards, run the **Solar Savings Calculator** (`₹5,000` bill → `₹78,000` subsidy → PDF Proposal), and submit a live test inquiry in `#contact`.
   - **Act 2 (Executive About Us):** Show Mr. Rahul Nalawade's 3-tab Dossier (point out zero personal phone/email exposure), the uncropped Vision/Mission/Core Focus section, and the animated **Curved-Arc MITRA** ribbons.
   - **Act 3 (Staff Admin `/admin`):** Sign in as `swayamurja_admin` → show the test lead that just arrived in the CRM with its DPDP consent timestamp → toggle **`Being Implemented: LIVE`** in Projects → refresh Homepage to show the tab appear live → toggle it back **`HIDDEN`** → show the About Us photo upload control! *(This "live toggle" moment always wows clients!)*
   - **Act 4 (Super Admin `/super-admin`):** Sign in as `sksoftech_master` → show PostgreSQL KPIs, RBAC governance, and the live **Security Audit Trail** showing every action you just took during the demo.
4. **Pro Tips for Client Q&A:**
   - *If asked about GitHub Pages vs. Live Full-Stack Link:* Explain clearly that GitHub Pages is a free static preview for quick sharing, while the full-stack production server (Node.js + PostgreSQL) powers Admin, Super Admin, Lead CRM, and File Uploads.
   - *Keep a clean Chrome Incognito window ready for the demo* so no personal browser extensions clutter DevTools or UI.
   - *Highlight Mobile Excellence:* Resize or show the mobile view (`360px`/`390px`) to prove the aerial video is 100% unobstructed and readable on any smartphone.
