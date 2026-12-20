# TourGadi — Website & Application Documentation

**Brand Statement:** *TourGadi — A Joint Product of CabNow & ZetHub*  
**Presenting Entities:** **CabNow** (`CAB NOW (OPC) PRIVATE LIMITED`) & **ZetHub** (`ZET HUB TECHNOLOGIES PRIVATE LIMITED`)  
**Product Name:** **TourGadi**

---

## 1. Executive Summary & Application Description

### What is TourGadi?
**TourGadi** is a digital road-travel and mobility platform jointly presented by **CabNow** and **ZetHub**, bringing together regional transport operations and digital technology to provide a seamless, reliable, and convenient travel experience.

### Core Application Capabilities
TourGadi serves four interconnected participant groups on one coordinated ecosystem:
1. **Customers & Travellers**
   - Discover and arrange local intra-city cabs, point-to-point urban pickups, outstation one-way/round-trip journeys, and full-vehicle group charters.
   - Review vehicle categories aligned with passenger count, luggage needs, and route distance prior to confirming a trip.
2. **Drivers**
   - Receive structured customer travel requests with clear pickup, destination, and trip-type details.
   - Reduce idle waiting time through organized digital trip dispatch.
3. **Vehicle Owners**
   - Keep sedans, SUVs, and group vehicles productively utilized across local, outstation, and charter demand.
4. **Travel Partners**
   - Connect regional travel operators and fleet agencies into a unified mobility network for broader geographic coverage and reliable execution.

### Service Categories in the TourGadi Application
- **Cab Booking:** Prompt point-to-point urban rides.
- **Local Travel:** Flexible city trips and hourly travel packages for errands, meetings, and daily commuting.
- **Outstation Trips:** Intercity one-way and round-trip travel across regional corridors.
- **Full-Vehicle Booking:** Dedicated full-vehicle charters for families, airport transfers, and group travel.
- **Travel Partner Connectivity:** Onboarding and trip coordination for drivers, vehicle owners, and regional agencies.

### Four-Step User Journey
1. **Choose Your Trip:** Pick origin, destination, and trip category.
2. **Select Your Vehicle:** Choose a vehicle class suited to distance and passenger requirements.
3. **Confirm Your Booking:** Review trip details and get matched with an assigned driver or partner.
4. **Enjoy Your Journey:** Meet at the scheduled pickup point for a dependable journey.

---

## 2. Corporate Website Description & Structure

The TourGadi corporate website is a lightweight, zero-build static web application built with **HTML5, CSS3, Bootstrap 5 (CDN), Bootstrap Icons (CDN), and Vanilla JavaScript**.

### Pages Included
| File | Purpose |
|---|---|
| `index.html` | Primary single-page corporate showcase covering Hero, Joint Branding, About Us, TourGadi Ecosystem, App Access, Services, How It Works, Vision & Mission, Contact, and Footer |
| `privacy-policy.html` | Data collection, usage, sharing, security, and contact disclosures |
| `terms-and-conditions.html` | Platform usage terms, user/partner obligations, commercial clarity, and governing law |
| `cancellation-refund.html` | Cancellation notice guidelines, operator cancellations, refund eligibility, and support |

### Section Breakdown (`index.html`)
1. **Header & Navigation (`#mainNav`):** Floating frosted-glass navbar featuring the official **TourGadi** logo, navigation links (`Home`, `About`, `Services`, `TourGadi`, `Contact`), a compact `CabNow × ZetHub` co-branding pill on wide viewports, and a responsive mobile drawer.
2. **Hero Section (`#home`):** Architectural paper-city backdrop (`#F4F0E8` / `#F8F5EE` with `#F6B51E` amber accents), rotating hero headline, interactive TourGadi phone-lens UI preview (`Local Cab`, `Outstation`, `Full Vehicle` route preview), and the full **`JointProductBranding` (`hero`)** showcase.
3. **About Us (`#about`):** Introduces the joint presentation by CabNow & ZetHub alongside equal-importance entity cards and `JointProductBranding` (`inline`).
4. **TourGadi Ecosystem & Application Access (`#tourgadi`, `#app-download`):** Interactive stakeholder tabs (`Customers`, `Drivers`, `Vehicle Owners`, `Travel Partners`), ecosystem diagram (`assets/images/tourgadi-ecosystem.svg`), and mobile application access overview.
5. **Our Services (`#services`):** Five structured service cards covering all TourGadi mobility verticals.
6. **How It Works (`#how-it-works`):** Four-step visual progression from trip selection to arrival.
7. **Vision & Mission (`#vision-mission`):** Contrasting dark/light objective cards presenting shared long-term goals.
8. **Contact Us (`#contact`):** Verified corporate contact details (`wave.transport.cab@gmail.com`, `+91 63744 18257`, Madurai, Tamil Nadu registered address) and `JointProductBranding` (`inline`).
9. **Footer:** Features the `JointProductBranding` (`footer`) lockup (`TourGadi — A Joint Product of CabNow × ZetHub`), quick navigation links, and legal policy links.

---

## 3. `JointProductBranding` Component & Animation System

Implemented in `assets/js/joint-product-branding.js` and styled in `assets/css/style.css`.

### Variants
Mount anywhere via `data-joint-branding="<variant>"`:
- `hero` — Full vertical hierarchy: TourGadi logo → *"Travel made seamless."* → expanding center divider → *"A JOINT PRODUCT OF"* → `[CabNow Logo] × [ZetHub Logo]` → *"Two brands. One travel experience."*
- `compact` — Pill badge for navigation header (`[CabNow] × [ZetHub]`).
- `inline` — Horizontal card lockup for About Us, App Download, and Contact sections (supports `data-jpb-tone="panel"`).
- `footer` — Dark-surface footer lockup displaying both brands with equal visual weight.

### Cinematic Entrance Sequence (Plays Once per Visit)
| Element | Motion | Delay |
|---|---|---|
| TourGadi logo | Fade in + scale `0.96 → 1` | `0ms` |
| Tagline | Fade in + rise `10px → 0` | `150ms` |
| Divider | Expand from center (`scaleX(0 → 1)`) | `300ms` |
| Joint product label | Soft fade in | `450ms` |
| CabNow logo | Slide gently from left (`-18px → 0`) | `600ms` |
| ZetHub logo | Slide gently from right (`+18px → 0`) | `600ms` |
| Center separator (`×`) | Fade in + scale `0.75 → 1` | `800ms` |
| Closing tagline | Fade in + rise `10px → 0` | `950ms` |

All animations use GPU-composited `transform` and `opacity` properties, trigger once via `IntersectionObserver`, and automatically disable under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Brand & Visual Assets

- **TourGadi Logo:** `assets/images/tourgadi-logo.jpg`
- **CabNow Logo:** `assets/brands/cabnow-logo.jpg`
- **ZetHub Logo / Emblem:** `assets/brands/zethub-mark.png` & `assets/brands/zethub-logo.png`
- **Illustrations:** `assets/images/tourgadi-ecosystem.svg`, `assets/images/corporate-mobility.svg`

*(Each logo frame includes automatic `onerror` image-fallback handling so brand names display cleanly even if an image fails to load.)*

---

## 5. Deployment

No build step is required. Upload the entire directory to any static web server (Nginx, Apache, GitHub Pages, Netlify, Cloudflare Pages, or cPanel `public_html`).
