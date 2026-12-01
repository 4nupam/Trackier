# Trackier — Enterprise SaaS Single Page Application Documentation

---

## 1. Project Objectives

Design and engineer a production-ready, high-performance, accessible, and responsive Single Page Application (SPA) for **Trackier** (`https://trackier.com/`), an enterprise B2B AdTech, affiliate marketing, and partner performance marketing SaaS platform operated by CloudStuff Technology Pvt Ltd.

Core engineering goals:
- Reflect Trackier's authentic enterprise identity rather than a generic SaaS template.
- Separate all business content from presentation components via a modular, strongly typed `datastore/` JSON architecture.
- Enforce strict TypeScript (`strict: true`, `noUncheckedIndexedAccess`, zero `any`), semantic HTML5 landmarks, WCAG-aligned keyboard/screen-reader accessibility, and `prefers-reduced-motion` support.
- Optimize bundle splitting, Core Web Vitals (LCP, INP, CLS), and off-screen rendering performance.

---

## 2. Research Findings (`https://trackier.com/`)

### 2.1 Company Overview & Leadership
- **Legal Entity:** CloudStuff Technology Pvt Ltd (`©2025 CloudStuff Technology Pvt Ltd.`)
- **Founded:** 2016
- **Scale & Presence:** Trusted by **2,000+ companies across 20+ countries**, with operations in India (New Delhi & Noida — Add India Tower, Sector 125), USA (Dover, Delaware), Singapore, and Dubai.
- **Leadership (verified on `/about-us`):**
  - Faizan Ayubi — Co-Founder & CEO
  - Udit Verma — Co-Founder & CMO
  - Mukul Kaushik — Chief Revenue Officer
  - Abhay Chauhan — Chief Technology Officer
- **Compliance & Certifications (verified on `/security-and-compliance/`):**
  - ISO 27001:2013 (Information Security Management System)
  - BS 10012:2017 (Personal Information Management System)
  - GDPR and CCPA aligned data retention and deletion governance

### 2.2 Brand Positioning & Verified Ratings
- **Category:** Partner Marketing Platform, Affiliate Tracking Software, Performance Marketing Software.
- **Verified Third-Party Ratings (from `trackier.com`):**
  - **G2:** `4.7 / 5`
  - **Capterra:** `4.3 / 5`
  - **TrustRadius:** `8 / 10`
- **Verified Ecosystem Integrations:** `700+` seamless integrations across media networks, traffic sources, Google Tag Manager, CRM tools, and payment providers.

### 2.3 Core Product Pillars
1. **Campaign Management:** Campaign Wizards, Allowed Traffic Channels, CSV Bulk Targeting, unified bulk status updates.
2. **Marketing Analytics:** Real-Time Tracking dashboards by customer segment/location/device, Flexible Reporting (cohort analysis, global goal tracking, CAP), QR & Coupon Code Tracking.
3. **Automated Payouts:** Automated Invoicing, Cost ETL, Scaling Payouts, Delegated Payment Processing & tax compliance.
4. **Marketing Automation:** Automated Workflows, Smart Links & Deep Links, Offer Checker & Link Test Tools.
5. **Fraud Prevention:** AI-powered click-level fraud detection, bot traffic & geo-fraud filtering, custom per-campaign and per-partner fraud validation rules.

### 2.4 Trackier MCP (Verified on `/trackier-mcp/`)
- **Open Model Context Protocol Bridge:** Connects **Claude, ChatGPT, and Gemini** (or any MCP-compatible assistant) directly to live Trackier panel data via API access.
- **Read-First Architecture:** Queries live clicks, approved conversions, revenue, payout, profit, caps, targeting rules, and publisher performance without CSV exports. Includes explicit `create_campaign` capability when instructed.

### 2.5 Verified Customer Brands & Testimonials
- **Verified Brands:** Exness, Pepperfry, Wakefit, OLX, Xapads Media, GrabOn, Zee Media, Starzplay, Cuelinks, JioCoupons, Renee Cosmetics, Unstop.
- **Verified Testimonials:** Yana Ivanova (Exness), Pradeep Sadu (Wakefit), Sahil Singhani (GrabOn), Rohit Arora (Xapads Media), Rachit Chugh (Cuelinks), Vijay Tiwari (JioCoupons).

---

## 3. Brand Design System

| Token | CSS Variable / Hex | Usage |
| :--- | :--- | :--- |
| Primary Blue | `--color-brand-primary` (`#2563EB`) | Primary CTAs, active tabs, interactive indicators |
| Deep Navy | `--color-brand-navy` (`#142D59`) | High-contrast surfaces, CTA banner, active workflow node |
| Sky Blue | `--color-brand-sky` (`#60A5FA`) | Chart gradients, dark-mode terminal highlights |
| Light Blue | `--color-brand-light` (`#DBEAFE`) | Eyebrow pills, icon container fills |
| Dark Ink | `--color-brand-ink` (`#0F172A`) | Headings and high-contrast body text |
| Muted Slate | `--color-brand-muted` (`#475569`) | Supporting descriptions |
| Surface Slate | `--color-brand-surface` (`#F8FAFC`) | Subtle alternating section backgrounds |
| Accent Teal | `--color-brand-teal` (`#14B8A6`) | Verified checkmarks, fraud shield badges, live status dots |

**Typography Scale:**
- **Headings (`--font-display`):** `Plus Jakarta Sans`
- **Body & Metrics (`--font-sans`):** `Inter` (`tabular-nums` for aligned numerical data)
- **Technical Badges & MCP Calls (`--font-mono`):** `JetBrains Mono`

---

## 4. Section-by-Section Breakdown

1. **Section 01 — Navbar ([Navbar.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Navbar/Navbar.tsx)):** Sticky header transitioning cleanly on scroll (`useScrollPosition`), Trackier vector logo, 5 section links, Contact Sales link, `Book a Demo` modal trigger, and accessible mobile drawer with Escape-key dismissal.
2. **Section 02 — Hero ([Hero.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Hero/Hero.tsx)):** Primary `<h1>`, value proposition, dual CTAs, verified feature highlights, and an interactive SaaS Analytics Console ([HeroDashboardMockup.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Hero/HeroDashboardMockup.tsx)) with `7D`/`30D`/`90D` keyboard-accessible tabs, animated bar chart, partner channel leaderboard, and floating Automated Invoicing & Click-Level Shield badges.
3. **Section 03 — Trusted By ([TrustedBy.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/TrustedBy/TrustedBy.tsx)):** Verified brand marquee with a WCAG 2.2.2 Pause/Play toggle button, paired with verified scale stats (`2,000+` companies, `20+` countries, `700+` integrations) and G2/Capterra/TrustRadius ratings.
4. **Section 04 — Platform Features ([PlatformFeatures.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/PlatformFeatures/PlatformFeatures.tsx)):** 5-pillar interactive feature explorer (`Campaign Management`, `Marketing Analytics`, `Automated Payouts`, `Marketing Automation`, `Fraud Detection`) with keyboard-navigable ARIA tabs, capability lists, and bespoke UI preview panels ([FeatureVisualPanel.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/PlatformFeatures/FeatureVisualPanel.tsx)).
5. **Section 05 — Platform Workflow ([Workflow.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Workflow/Workflow.tsx)):** Interactive 7-stage pipeline (`Advertisers → Campaigns → Partners → Tracking → Conversions → Analytics → Payouts`) with clickable steps, technical method tags, and Previous/Next inspection controls.
6. **Section 06 — Industries ([Industries.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Industries/Industries.tsx)):** 6-card vertical grid (`E-Commerce`, `Fintech`, `Banking`, `Travel`, `Media & Advertising`, `SaaS`) linking to Trackier's vertical pages.
7. **Section 07 — Why Trackier ([WhyTrackier.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/WhyTrackier/WhyTrackier.tsx)):** 6 core differentiator cards + Enterprise Security & Data Governance banner (`ISO 27001:2013`, `BS 10012:2017`, `GDPR & CCPA`).
8. **Section 08 — AI & MCP Integration ([AIIntegration.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/AIIntegration/AIIntegration.tsx)):** Trackier MCP overview for Claude, ChatGPT, and Gemini alongside an interactive MCP terminal console with copyable prompts and semantic HTML data tables.
9. **Section 09 — Customer Success ([Testimonials.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Testimonials/Testimonials.tsx)):** 6 verified customer quotes with executive attribution and company badges.
10. **Section 10 — Final CTA ([CTA.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/CTA/CTA.tsx)):** High-contrast closing banner opening the interactive demo modal or linking to Trackier's support desk.
11. **Section 11 — Footer ([Footer.tsx](file:///Users/anupam/Desktop/Trackier/src/sections/Footer/Footer.tsx)):** Company profile, `Support@trackier.com`, India & USA office addresses, social links, 4 directory columns (`Platform`, `Solutions`, `Why Trackier`, `Resources`), legal links, and CloudStuff Technology Pvt Ltd copyright.

---

## 5. Datastore Architecture & TypeScript Models

All business copy, links, metrics, and structural metadata live in `datastore/*.json` and are validated at startup in [src/lib/datastore.ts](file:///Users/anupam/Desktop/Trackier/src/lib/datastore.ts) against interfaces in [src/types/datastore.ts](file:///Users/anupam/Desktop/Trackier/src/types/datastore.ts):

- `company.json` (`CompanyData`), `brand.json` (`BrandData`), `navigation.json` (`NavigationData`), `hero.json` (`HeroData`), `statistics.json` (`StatisticsData`), `clients.json` (`ClientsData`), `features.json` (`FeaturesData`), `workflow.json` (`WorkflowData`), `industries.json` (`IndustriesData`), `benefits.json` (`BenefitsData`), `integrations.json` (`IntegrationsData`), `testimonials.json` (`TestimonialsData`), `cta.json` (`CtaData`), `footer.json` (`FooterData`), `seo.json` (`SeoData`).

---

## 6. Component Hierarchy, Animation, Responsive & Performance Strategy

- **Component Hierarchy:** `App` (`MotionConfig` + `DemoProvider`) → `Navbar` + `<main>` (`Hero`, `TrustedBy`, `PlatformFeatures`, `WorkflowSection`, `Industries`, `WhyTrackier`, `AIIntegration`, `Testimonials`, `CTA`) + `Footer` + `DemoModal` (`<dialog>`).
- **Animation Strategy:** Compositor-only `transform` and `opacity` transitions via `motion/react`, `<MotionConfig reducedMotion="user">`, CSS `@media (prefers-reduced-motion: no-preference)` marquee gating, and `@starting-style` + `allow-discrete` transitions on the native `<dialog>` modal.
- **Responsive Strategy:** Mobile-first breakpoints across `320px–767px`, `768px–1023px`, `1024px–1439px`, and `1440px+`, horizontally scrollable tab strips on narrow viewports, and zero fixed-width overflow.
- **Performance Optimizations:**
  - Manual Rollup chunk splitting in [vite.config.ts](file:///Users/anupam/Desktop/Trackier/vite.config.ts) (`vendor-react`, `vendor-motion`, `vendor-icons`, app `index`).
  - `content-visibility: auto` with `contain-intrinsic-size: auto 720px` on below-the-fold sections.
  - Preconnected Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) and lightweight inline vector brand marks to eliminate external image network bottlenecks.

---

## 7. Known Limitations & Future Improvements

- **Demo Request Modal:** Captures inquiries client-side in an interactive preview state and directs users to `https://trackier.com/request-demo/` or `Support@trackier.com` rather than posting to a backend CRM endpoint (no backend API was requested).
- **Brand Logos:** Represented as clean typographic monogram badges using verified brand names rather than hotlinking external WordPress AVIF/PNG assets from `trackier.com` (prevents broken images/CORS issues if third-party CDN URLs rotate). Official SVG/PNG brand assets can be dropped into `public/images/` and wired via `clients.json` without changing UI code.
- **Future Enhancements:** Connect the Demo Modal to a CRM webhook/Formspree endpoint, add interactive Trackier vs. Legacy comparison matrix data, and add unit/E2E Playwright tests.
