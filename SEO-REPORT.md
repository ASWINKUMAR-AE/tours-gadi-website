# TourGadi — Technical & Local SEO Audit and Implementation Report

**Production Domain:** `https://tourgadi.in/`  
**Repository:** `https://github.com/ASWINKUMAR-AE/tours-gadi-website`  
**Brand Statement:** *TourGadi — A Joint Product of CabNow & ZetHub*  
**Architecture:** Static HTML5 + CSS3 + Bootstrap 5.3.3 (CDN) + Vanilla JavaScript (zero build step)

---

## 1. Initial Discovery & SEO Audit Findings

Prior to the SEO implementation, inspecting all files in the repository revealed:
1. **Architecture & Rendering Mode:** Pure static HTML (`index.html`, `privacy-policy.html`, `terms-and-conditions.html`, `cancellation-refund.html`) with static `<head>` blocks per file (no SPA hydration bottleneck, no SSR framework needed).
2. **Missing Technical Metadata:**
   - `<html lang="en">` instead of regional `<html lang="en-IN">`.
   - Missing `<link rel="canonical">` on all pages.
   - Missing `<meta name="robots">`, `<meta name="theme-color">`, `apple-touch-icon`, and `site.webmanifest`.
   - Missing `robots.txt`, `sitemap.xml`, and custom `404.html`.
   - Relative `og:image` pointing to a square `74.6 KB` JPEG (`assets/images/tourgadi-logo.jpg`) instead of an absolute `1200×630` Open Graph banner, and missing `og:url`, `og:site_name`, `og:locale`, and Twitter Card tags on legal pages.
3. **Structured Data Gaps:** Zero Schema.org JSON-LD blocks on any page.
4. **On-Page & Markup Issues Found:**
   - Duplicate `#app-download` section (accidentally duplicated inside `#vision-mission`) causing duplicate `id="app-download"` in `index.html`.
   - Placeholder Google Play / App Store buttons in `#app-download` without verified store URLs.
   - Footer headings used `<h5>` after `<h3>` (skipping `<h4>`).
   - No visible FAQ section for user/AI-search clarity.
5. **Core Web Vitals & Progressive Enhancement Issues:**
   - Full `1024×1024` / `501×497` brand logos (`53–85 KB`) served inside `44px` and `38px` slots.
   - Below-the-fold SVG illustrations lacked explicit `width`/`height` attributes and `loading="lazy"`.
   - `<script>` tags lacked `defer`.
   - `.tg-reveal` and `[data-jpb-anim='true']` hid elements by default (`opacity: 0`), meaning content would remain invisible if JavaScript were disabled.

---

## 2. Files Modified & Created

### Modified Files
- `index.html` — Updated `<html lang="en-IN">`, full SEO/OG/Twitter `<head>`, `@graph` JSON-LD, removed duplicate `#app-download`, replaced unverified app store buttons with factual copy & contact CTA, added visible `#faq` section, added `width`/`height`/`loading="lazy"`/`fetchpriority="high"`, fixed footer heading hierarchy, added `defer` to scripts, and added progressive-enhancement JS flag + static `<noscript>`-safe co-branding content.
- `privacy-policy.html` — Updated `<html lang="en-IN">`, unique `<title>`/`<meta name="description">`, canonical URL, OG/Twitter tags, `WebPage` + `BreadcrumbList` JSON-LD, optimized logo thumbnails, fixed footer headings, added `defer`.
- `terms-and-conditions.html` — Same per-page head, canonical, OG/Twitter, `WebPage` + `BreadcrumbList` JSON-LD, and CWV improvements.
- `cancellation-refund.html` — Same per-page head, canonical, OG/Twitter, `WebPage` + `BreadcrumbList` JSON-LD, and CWV improvements.
- `assets/css/style.css` — Scoped reveal/entrance hidden initial states behind `.js-enabled` so content stays visible without JS.
- `assets/js/joint-product-branding.js` — Switched to properly sized thumbnails (`tourgadi-logo-sm.jpg`, `cabnow-logo-sm.jpg`, `zethub-mark-sm.png`) with explicit `width`/`height` attributes.

### New Files Created
- `robots.txt` — Public crawl rules + sitemap reference (`https://tourgadi.in/sitemap.xml`).
- `sitemap.xml` — Valid XML sitemap listing the 4 canonical public pages.
- `404.html` — Styled `noindex, nofollow` error page with clear links back to homepage and support.
- `site.webmanifest` — PWA web app manifest (`theme_color: #F6B51E`, `background_color: #F4F0E8`, `lang: en-IN`).
- `assets/brands/og-tourgadi.png` — `1200×630` Open Graph social sharing image built from official TourGadi, CabNow, and ZetHub assets.
- `assets/brands/apple-touch-icon.png`, `assets/brands/icon-192.png`, `assets/brands/icon-512.png` — Touch and manifest icons from official TourGadi logo.
- `assets/images/tourgadi-logo-sm.jpg`, `assets/brands/cabnow-logo-sm.jpg`, `assets/brands/zethub-mark-sm.png` — `160×160` Retina-sized thumbnails (`5.6–11.6 KB`).
- `SEO-REPORT.md` — This audit and verification report.

---

## 3. Before-and-After Per-Page Metadata Table

| Page | Before Title / Description | After Title (Len) | After Description (Len) | Canonical & Robots |
|---|---|---|---|---|
| `index.html` | `TourGadi \| A Joint Product of CabNow & ZetHub` | `TourGadi \| Cab Booking, Local & Outstation Travel` (49) | `Explore local cab booking, outstation trips and full-vehicle travel with TourGadi, a joint product of CabNow and ZetHub.` (120) | `https://tourgadi.in/` · `index, follow, max-image-preview:large` |
| `privacy-policy.html` | `Privacy Policy \| TourGadi – A Joint Product of CabNow & ZetHub` | `Privacy Policy \| TourGadi` (25) | `Read the Privacy Policy for TourGadi, a joint product of CabNow and ZetHub, detailing data handling and privacy safeguards.` (123) | `https://tourgadi.in/privacy-policy.html` · `index, follow` |
| `terms-and-conditions.html` | `Terms and Conditions \| TourGadi – A Joint Product of CabNow & ZetHub` | `Terms and Conditions \| TourGadi` (31) | `Review the Terms and Conditions for using the TourGadi website and travel platform, jointly presented by CabNow and ZetHub.` (123) | `https://tourgadi.in/terms-and-conditions.html` · `index, follow` |
| `cancellation-refund.html` | `Cancellation and Refund Policy \| TourGadi – A Joint Product of CabNow & ZetHub` | `Cancellation and Refund Policy \| TourGadi` (41) | `Read the Cancellation and Refund Policy for TourGadi trips, covering local cabs, outstation travel and refund guidelines.` (121) | `https://tourgadi.in/cancellation-refund.html` · `index, follow` |
| `404.html` | *(Did not exist)* | `Page Not Found \| TourGadi` (25) | `The page you are looking for could not be found on TourGadi. Return to the homepage to explore cab and travel services.` (119) | No canonical · `noindex, nofollow` |

---

## 4. Structured Data (Schema.org JSON-LD)

- **`index.html` (`@graph`):**
  - `WebSite` (`https://tourgadi.in/#website`, `inLanguage: en-IN`, no `SearchAction` because no site search exists).
  - `Organization` entities: `TourGadi` (`#tourgadi`), `CabNow` / `CAB NOW (OPC) PRIVATE LIMITED` (`#cabnow`), `ZetHub` / `ZET HUB TECHNOLOGIES PRIVATE LIMITED` (`#zethub`).
  - `LocalBusiness` (`#localbusiness`) using verified Madurai NAP (`C/O CRISTY DAS, JEEVA STREET, NAGAR PALANGANATHAM, Palanganatham, Madurai South, Madurai - 625003, Tamil Nadu`, `+91-63744-18257`, `wave.transport.cab@gmail.com`).
  - `WebPage` (`#webpage`).
  - `ItemList` of 5 `Service` items (`Cab Booking`, `Local Travel`, `Outstation Trips`, `Full-Vehicle Booking`, `Travel Partner Connectivity`).
  - `FAQPage` (`#faq`) matching the 6 visible FAQ cards word-for-word.
- **Legal Pages (`privacy-policy.html`, `terms-and-conditions.html`, `cancellation-refund.html`):**
  - `WebPage` + `BreadcrumbList` (`Home` → Legal Page).
- **Omitted Intentionally (Zero Fabrication):** No `AggregateRating`, no `Review`, and no `SoftwareApplication` download/pricing schema until real store URLs and verified ratings exist.

---

## 5. Keyword Mapping

| Target Page / Section | Primary & Local Intent Covered Naturally |
|---|---|
| `index.html` (`#home`, `<title>`, `<meta>`) | TourGadi, Cab booking, local & outstation travel, TourGadi CabNow ZetHub |
| `index.html` (`#services`, `#tourgadi`) | Cab booking, local travel, outstation trips, full-vehicle booking, travel partner connectivity |
| `index.html` (`#faq`, `#contact`) | TourGadi digital mobility platform, CabNow and ZetHub, Madurai Tamil Nadu contact & partner onboarding |

*(Dedicated `/services/*.html` pages were evaluated and intentionally deferred until verified route pricing, fleet lists, and city-specific coverage data are ready, preventing thin or doorway pages.)*

---

## 6. Validation Results (Executed Locally)

| Check | Outcome | Scope |
|---|---|---|
| Metadata, `h1`, duplicate `id`, & `JSON.parse` on JSON-LD & `site.webmanifest` | **Passed** | All 5 HTML files + `site.webmanifest` |
| XML Sitemap validation (`sitemap.xml`) | **Passed** | Valid XML; 4 canonical indexable URLs |
| Internal link & brand asset existence check | **Passed** | All local `href`/`src` and 4 brand logos verified |
| JavaScript syntax (`node --check`) | **Passed** | `assets/js/joint-product-branding.js` & `assets/js/script.js` |
| Lighthouse / Browser CWV score | **Not Run** | Static local files not yet served behind HTTPS production host (`tourgadi.in`) |

---

## 7. Items Requiring Manual Action & Remaining Risks

### Legal & Content Placeholders to Finalize
1. **Legal Pages:** `[Effective Date Placeholder]` on all 3 legal pages and `[5–7 Business Days Placeholder]` in `cancellation-refund.html` require formal approval before publishing.
2. **Corporate Details:** `[CIN Placeholder]` in `#about` and `[Mon–Sat, 9:30 AM – 6:30 PM]` business hours in `#contact` remain placeholders until confirmed.
3. **Intellectual Property Clause:** Review Section 6 of `terms-and-conditions.html` to ensure joint CabNow & ZetHub IP wording reflects both companies' legal agreements.
4. **App Store Listings:** Add verified Google Play & Apple App Store URLs + `SoftwareApplication` JSON-LD once the TourGadi mobile apps are live.

### Production Server, Search Console & Local SEO Checklist
1. **Canonical Host, HTTPS & Redirects (Not in Repo):** Configure your hosting provider (Nginx/Apache/Netlify/Cloudflare) to:
   - Enforce HTTPS (`https://tourgadi.in/`) and redirect `www.tourgadi.in` → `tourgadi.in` (301 permanent).
   - Redirect `/index.html` → `/` (301) to avoid duplicate homepage URLs.
   - Serve `404.html` with a true HTTP `404` status code.
2. **Google Search Console:** Verify `tourgadi.in` via DNS TXT record, submit `https://tourgadi.in/sitemap.xml`, and run URL Inspection on `/`, `/privacy-policy.html`, `/terms-and-conditions.html`, and `/cancellation-refund.html`.
3. **Bing Webmaster Tools:** Import from Google Search Console or verify domain and submit `sitemap.xml`.
4. **Google Business Profile:** Claim/verify the Madurai office listing using exact NAP (`CAB NOW (OPC) PRIVATE LIMITED` / `TourGadi`, Palanganatham, Madurai `625003`, `+91 63744 18257`), select accurate categories (e.g., *Taxi Service* / *Transportation Service*), link `https://tourgadi.in/`, add real vehicle/office photos, and collect genuine customer reviews.
5. **Social & OG Verification:** Once deployed on HTTPS, test `https://tourgadi.in/` in Facebook Sharing Debugger and X Card Validator to confirm `og-tourgadi.png` renders cleanly, and run Lighthouse on the live URL to record real LCP, INP, CLS, and SEO scores.
