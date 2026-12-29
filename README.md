# Portfolio

Personal portfolio site built with React, TypeScript, Vite, and Tailwind CSS.

## Tech stack

- React 18 + TypeScript
- Vite 5 (build/dev server)
- Tailwind CSS 4
- Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-slot`) + small UI helpers (`class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `react-icons`)
- npm (`package-lock.json`)

## Setup

```bash
npm install
```

If npm blocks `esbuild`/`fsevents` install scripts, the build can still work; no fix needed.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — typecheck and build for production (`tsc --noEmit && vite build`, outputs `dist/`)
- `npm run preview` — preview the production build
- `npm run screenshots` — run the screenshot/behavior check (`node scripts/screenshots.mjs`)

No test, lint, or format scripts are configured. To check types only:

```bash
npm exec tsc --noEmit
```

### Screenshot script note

`scripts/screenshots.mjs` spawns `vite preview` on port 4173, drives your installed Google Chrome via Playwright (`channel: "chrome"`, no browser download) at 1440x900 and 390x844, and writes screenshots to `screenshots/{desktop,mobile}/`. It also asserts basic behavior (no horizontal overflow, no console errors, touch-target/count/form/lightbox checks). Set `BASE_URL` to reuse a running preview server.

## Project structure

- `src/data.ts` — single content file (profile, nav, socials, about, resume, portfolio, contact, blog). Edit this to personalize the site.
- `src/App.tsx` — the whole UI, including hash routing (`#home`, `#about`, `#resume`, `#portfolio`, `#contact`, `#blog`, `#blog/<slug>`; unknown routes fall back to home).
- `src/index.css` — base styles and `.blog-body` styles for blog post HTML.
- `src/components/ui/` — small shared UI pieces (`button`, `card`).
- `src/lib/utils.ts` — `cn()` helper.
- `public/` — static assets copied to `dist/` as-is (images, icon, manifest).
- `scripts/screenshots.mjs` — Playwright screenshot/behavior check.

Import alias: `@/*` maps to `src/*` (keep `tsconfig.json` and `vite.config.ts` in sync if changed).

## Environment

The contact form posts to Formspree. Copy `.env.example` to `.env` and set:

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

If `VITE_FORMSPREE_ENDPOINT` is not set, the form shows a "not configured" message instead of a fake success.

## Gotchas

- `vite.config.ts` sets `base: "./"` for relative asset paths, so the build works from a subpath. Keep new asset URLs relative.
- There are no test/lint/format scripts; `npm run build` is the main automated check (TypeScript strict + Vite build).
- Blog post bodies in `src/data.ts` are rendered as trusted static HTML (`dangerouslySetInnerHTML`); only edit with that in mind.
- Portfolio/About/Resume content currently includes placeholder/sample text from the source template in places — update `src/data.ts` with real content.
