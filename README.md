# Trackier — Enterprise Partner Marketing Platform SPA

A production-ready, responsive Single Page Application (SPA) built for **Trackier** (`https://trackier.com/`), featuring an enterprise B2B SaaS design system, a decoupled JSON `datastore/` architecture, strict TypeScript (`strict: true`, zero `any`), accessible semantic HTML5, and Motion animations.

---

## Tech Stack

- **Build Tool:** Vite 7
- **Framework:** React 19
- **Language:** TypeScript 5.8 (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** Lucide React
- **Linting:** ESLint 9 (`typescript-eslint` strictTypeChecked + `react-hooks` + `react-refresh`)

---

## Prerequisites

- **Node.js** `>= 20.x` (tested on `v22.20.0`)
- **npm** `>= 10.x` (tested on `10.9.3`)

---

## Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server with HMR
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run typecheck` | Runs TypeScript strict type checking (`tsc -b --noEmit`) |
| `npm run lint` | Runs ESLint across all TypeScript/TSX files |
| `npm run build` | Typechecks and produces an optimized production build in `dist/` |
| `npm run preview` | Serves the production `dist/` bundle locally |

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
│   ├── app/
│   │   ├── App.tsx             # Root SPA shell + MotionConfig + DemoProvider
│   │   └── providers/          # Demo modal state provider & context
│   ├── components/
│   │   ├── animations/         # Motion Reveal wrapper
│   │   ├── layout/             # SectionContainer layout primitive
│   │   ├── shared/             # TrackierLogo, native <dialog> DemoModal
│   │   └── ui/                 # Badge, Button, Card, SectionHeader
│   ├── hooks/                  # useScrollPosition, useReducedMotionPreference
│   ├── lib/                    # Typed datastore loader & runtime validators
│   ├── sections/               # All 11 domain-organized page sections
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── TrustedBy/
│   │   ├── PlatformFeatures/
│   │   ├── Workflow/
│   │   ├── Industries/
│   │   ├── WhyTrackier/
│   │   ├── AIIntegration/
│   │   ├── Testimonials/
│   │   ├── CTA/
│   │   └── Footer/
│   ├── styles/                 # Tailwind CSS theme tokens & keyframe animations
│   ├── types/                  # Strict TypeScript interfaces for datastore
│   └── main.tsx                # Application mount point
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
└── PROJECT_DOCUMENTATION.md
```

---

## Production Build & Deployment

```bash
npm run typecheck && npm run lint && npm run build
```

Deploy the generated `dist/` directory to any static host or edge CDN (Vercel, Netlify, Cloudflare Pages, AWS S3 + CloudFront, or Nginx):
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
