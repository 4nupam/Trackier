# Trackier — Enterprise Partner Marketing Platform SPA

<p align="left">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7.3-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.8%20Strict-2563EB?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-v4-0EA5E9?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Motion" src="https://img.shields.io/badge/Motion-Framer%20Motion-142D59?style=flat-square" />
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-Strict%20TypeChecked-4B32C3?style=flat-square&logo=eslint&logoColor=white" />
</p>

A production-ready, responsive Single Page Application (SPA) built for **[Trackier](https://trackier.com/)** — an enterprise B2B AdTech, affiliate marketing, and partner performance marketing platform. Designed with a blue-led enterprise SaaS visual system, a decoupled JSON `datastore/` content layer, strict TypeScript (`strict: true`, zero `any`), accessible semantic HTML5, and reduced-motion-aware Motion animations.

---

## Key Highlights

- **11 Purpose-Built Sections:** Sticky Navbar, Interactive Analytics Hero Console (`7D`/`30D`/`90D`), Pauseable Trusted By Marquee & Review Accolades, 5-Pillar Platform Feature Explorer, 7-Stage End-to-End Workflow Pipeline, 6 Industry Verticals, Why Trackier & ISO/GDPR Security Bar, Interactive **Trackier MCP** AI Console, Verified Customer Testimonials, Conversion CTA with native `<dialog>` Demo Modal, and Multi-Column Footer.
- **JSON-Driven Content Architecture:** All business copy, metrics, links, and industry data live inside `datastore/` (15 modular JSON files) validated at startup via [src/lib/datastore.ts](src/lib/datastore.ts).
- **Accessibility & Performance First:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip link, roving `aria-selected` tablists, native `<dialog>` modal (`showModal()`), `content-visibility: auto` on off-screen sections, and Rollup vendor chunk splitting.

---

## Trackier Website Development – Project Workflow Summary

The Trackier single-page website was developed using **Gemini Hydrogen AI**, following a structured, step-by-step development approach, from initial research and data collection to final implementation and optimization.

> **Overall Approach:**
> `Research` → `Data Collection` → `Content Structuring` → `Architecture Planning` → `Project Setup` → `UI Development` → `Animations` → `Responsiveness` → `Optimization` → `Documentation`

The entire development process followed a phased approach rather than generating the complete website in a single step, ensuring clean code organization, maintainability, and high implementation quality.

### Step-by-Step Development Process

<details open>
<summary><strong>Phase Breakdown (Steps 1–9)</strong></summary>

1. **Step 1: Research & Data Collection**
   - Analysed the official Trackier website (`https://trackier.com/`, `/trackier-mcp/`, `/about-us`, `/security-and-compliance/`, `/contact-us/`).
   - Collected verified company information, products, services, compliance certifications (`ISO 27001:2013`, `BS 10012:2017`, `GDPR`), verified ratings (`G2`, `Capterra`, `TrustRadius`), and industry details.
   - Studied the brand identity, existing design tokens, colour palette, and typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
   - Identified the B2B target audience (brands, affiliate networks, agencies, performance marketers) and business positioning.

2. **Step 2: Content Organization**
   - Organized all collected information into 15 separate, logically scoped JSON files.
   - Created a dedicated `datastore/` folder.
   - Separated company details, navigation, hero content, statistics, clients, features, workflow, industries, benefits, AI/MCP integrations, testimonials, CTA, footer, and SEO data.
   - Kept business content strictly decoupled from presentation components.

3. **Step 3: Project Planning & Architecture**
   - Defined the application structure and component hierarchy (`app/`, `components/`, `sections/`, `hooks/`, `lib/`, `types/`, `styles/`).
   - Planned reusable UI primitives (`Button`, `Card`, `Badge`, `SectionHeader`, `SectionContainer`, `DemoModal`) and section-based architecture.
   - Created `PROJECT_DOCUMENTATION.md` to document requirements, research findings, architecture, and implementation strategy before major coding.

4. **Step 4: Project Setup**
   - Initialized the project using **Vite**, **React**, and **TypeScript** (`strict: true`, `noUncheckedIndexedAccess`).
   - Configured **Tailwind CSS v4** (`@tailwindcss/vite`) and strict **ESLint** (`typescript-eslint` strictTypeChecked).
   - Set up reusable styling, typography, colour variables, and design tokens in `src/styles/`.

5. **Step 5: UI/UX Development**
   - Developed the navbar, hero section with interactive analytics console, trusted-by strip, feature explorer, 7-stage workflow, industries, differentiators, Trackier MCP conversational preview, testimonials, CTA, and footer.
   - Followed a clean, enterprise SaaS design approach without generic visual clutter.
   - Built composable TSX components powered by typed JSON datastore imports.

6. **Step 6: Animations & Interactions**
   - Integrated **Motion** (Framer Motion) for smooth, compositor-friendly animations (`transform` & `opacity`).
   - Added scroll-based reveals, card hover micro-interactions, tab transitions, interactive workflow stepping, and `<MotionConfig reducedMotion="user">` support.
   - Improved navigation and user interaction with a native `<dialog>` Demo modal and Pause/Play marquee control.

7. **Step 7: Responsive Development**
   - Designed mobile-first layouts across mobile (`320px–767px`), tablet (`768px–1023px`), laptop (`1024px–1439px`), and desktop (`1440px+`) breakpoints.
   - Adapted grids, typography, mobile navigation drawer, scrollable tab strips, and dashboard visuals for each viewport size.

8. **Step 8: Optimization & Quality Checks**
   - Reviewed component modularity and code quality.
   - Verified zero TypeScript errors (`npm run typecheck`), zero ESLint errors/warnings (`npm run lint`), and clean Vite production bundling (`npm run build`) with Rollup vendor chunking.
   - Applied `content-visibility: auto`, font preconnect hints, semantic HTML5, and ARIA tab/dialog patterns. *(Note: Live Chrome DevTools verification was unavailable due to Chrome remote debugging not being active locally; see `PROJECT_DOCUMENTATION.md`.)*

9. **Step 9: Documentation & Finalization**
   - Updated `README.md` with workflow overview, installation, and execution instructions.
   - Finalized `PROJECT_DOCUMENTATION.md` with full architecture, datastore schemas, optimization notes, and recommendations.

</details>

---

## Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **Gemini Hydrogen AI** | AI-assisted research, architecture & development |
| **Vite** | Fast build tooling, HMR & Rollup chunking |
| **React** | Component-based UI architecture |
| **TypeScript / TSX** | Strict type-safe components & datastore models |
| **Tailwind CSS** | Utility-first styling & design tokens |
| **Framer Motion / Motion** | Smooth, reduced-motion-aware animations |
| **Lucide React** | Consistent enterprise iconography |
| **JSON** | Structured, decoupled content datastore |
| **Markdown** | Technical & project documentation |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x` (verified on `v22.20.0`)
- **npm** `>= 10.x` (verified on `10.9.3`)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/4nupam/Trackier.git
cd Trackier

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite development server with HMR (`http://localhost:5173/`) |
| `npm run typecheck` | Runs TypeScript strict type checking (`tsc -b --noEmit`) |
| `npm run lint` | Runs ESLint across all TypeScript/TSX files |
| `npm run build` | Typechecks and creates an optimized production bundle in `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |

---

## Project Structure

```text
Trackier/
├── datastore/                  # Modular JSON content layer (15 files)
│   ├── benefits.json
│   ├── brand.json
│   ├── clients.json
│   ├── company.json
│   ├── cta.json
│   ├── features.json
│   ├── footer.json
│   ├── hero.json
│   ├── industries.json
│   ├── integrations.json
│   ├── navigation.json
│   ├── seo.json
│   ├── statistics.json
│   ├── testimonials.json
│   └── workflow.json
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── app/                    # Root App.tsx & DemoProvider
│   ├── components/             # Reusable animations, layout, shared & ui primitives
│   ├── hooks/                  # Custom hooks (scroll & reduced-motion)
│   ├── lib/                    # Typed datastore loader & runtime validation
│   ├── sections/               # 11 modular page sections
│   ├── styles/                 # Tailwind CSS theme tokens & keyframe animations
│   ├── types/                  # Strict TypeScript interfaces
│   └── main.tsx                # Application entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── PROJECT_DOCUMENTATION.md
```

---

## Production Build & Deployment

```bash
npm run typecheck && npm run lint && npm run build
```

Deploy the generated `dist/` folder to **Vercel**, **Netlify**, **Cloudflare Pages**, **AWS S3 + CloudFront**, or **Nginx** (`Build command: npm run build`, `Output directory: dist`, `Node: 22`).

---

For deeper architectural details, research findings, and datastore schemas, see [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md).
