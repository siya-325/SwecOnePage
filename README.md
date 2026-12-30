# Siya Choudhary

Production-ready Next.js boilerplate initialized for **Phase 01 — Project Initialization**. Design tokens, typography, content, and section components are intentionally deferred to subsequent phases.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (`strict` mode)
- **Styling:** Tailwind CSS v4 (CSS-first configuration)
- **UI Primitives:** shadcn/ui (`components.json` configured with `new-york` style and CSS variables)
- **Icons:** Lucide React (`lucide-react`)
- **Animation:** Motion (`motion`, import from `motion/react`)
- **Linting & Formatting:** ESLint (flat config with `eslint-config-next`) and Prettier (`prettier-plugin-tailwindcss`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (optional):

   Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for production metadata and Open Graph URLs. Defaults to `http://localhost:3000`.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script                 | Description                                    |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Starts the Next.js development server          |
| `npm run build`        | Builds the application for production          |
| `npm run start`        | Starts the production server                   |
| `npm run lint`         | Runs ESLint across the project                 |
| `npm run typecheck`    | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run format`       | Formats files with Prettier                    |
| `npm run format:check` | Checks formatting with Prettier                |

## Project Architecture

```text
src/
├── app/
│   ├── layout.tsx      # Root layout, metadata API, viewport, font loading, skip link
│   ├── page.tsx        # Composition layer for the single-page site
│   └── globals.css     # Tailwind v4 entry, centralized CSS variables, resets, containers
├── components/
│   ├── ui/             # shadcn/ui primitive components
│   ├── layout/         # Navigation, header, and footer components
│   ├── sections/       # Independent page section components
│   └── shared/         # Reusable cross-section components
├── config/
│   └── site.ts         # Centralized site configuration and metadata source
├── hooks/              # Custom React hooks
├── lib/
│   └── utils.ts        # Shared utilities (cn class merging helper)
└── types/              # Shared TypeScript type definitions

public/
├── images/             # Static images (serve via next/image)
├── icons/              # Favicons and SVG icons
├── fonts/              # Self-hosted font files (if needed)
└── videos/             # Static video assets
```

### Architectural Conventions

- **Import Alias:** `@/*` maps to `./src/*`.
- **Server Components First:** Prefer React Server Components by default. Add `"use client"` only to components that require interactivity, browser APIs, or animation hooks.
- **Centralized Design Tokens:** All neutral placeholder variables for colors, typography, spacing, border radius, and container widths live in `src/app/globals.css`. Replace them during Phase 02 without touching component logic.
- **Responsive Containers:** Use `.site-container`, `.site-container-narrow`, or `.site-container-wide` for consistent mobile-first horizontal layout.
- **Accessibility & Motion:** Smooth scrolling is enabled on `html` and automatically disabled under `prefers-reduced-motion: reduce`. A skip-to-content link and visible focus ring are configured globally.
- **Adding shadcn/ui Components:** Run `npx shadcn@latest add <component>` to scaffold primitives directly into `src/components/ui/`.
