# AGENTS.md

Personal portfolio: React 18 + TypeScript + Vite 5 + Tailwind 3, bundled with npm (`package-lock.json`). Not currently a git repo.

## Commands

- Install: `npm install` (if npm blocks esbuild/fsevents install scripts the build still works; no fix needed)
- Dev server: `npm run dev`
- Typecheck + production build: `npm run build` (`tsc --noEmit && vite build`, outputs `dist/`)
- Preview build: `npm run preview`
- Screenshot + behaviour check: `npm run build && npm run screenshots` (`scripts/screenshots.mjs` spawns `vite preview` on port 4173, drives Chrome via Playwright at 1440x900 and 390x844, writes `screenshots/{desktop,mobile}/`, fails on horizontal overflow, console errors, small touch targets, wrong counts, form/validation/sheet/lightbox assertions). Uses the installed Google Chrome (`channel: "chrome"`), no browser download; set `BASE_URL` to reuse a running preview server.
- No test, lint, or format scripts exist. To check types alone: `npm exec tsc --noEmit`.

## Structure

- `src/data.ts` is the single content file: `profile` (name, hero copy, background, email, phone, address), `nav`, `ui`, `socials`, `about`, `resume`, `portfolio` (filters, `empty` message, items), `contact` (cards + form copy/errors), and `blog` (`label`, `title`, `readMore`, `back`, `sidebar` headings, `posts: BlogPost[]`). There is no Services data or route. Only edit here to personalize.
- `src/App.tsx` is the whole UI: hash routing read from `location.hash` with a `hashchange` listener — `#home` (default) / `#about` / `#resume` / `#portfolio` / `#contact`, plus the local blog `#blog` (listing) and `#blog/<slug>` (post). Unknown pages (including the removed `#services`) fall back to home.
  - Home: full-screen hero over the background with its own inline nav (My Blog links to `#blog`).
  - Other pages: fixed desktop top bar (name + nav) above an animated panel (`rgba(0,0,0,.9)`, 75.4% wide); mobile gets a compact sticky top bar.
  - Mobile (<768px, `md` breakpoint): fixed bottom tab bar (Home / About / Resume / Portfolio / More); More opens a Radix Dialog bottom sheet with Contact and My Blog (`#blog`).
  - Blog: listing (`BlogSection`) = `SectionTitle` + a vertical timeline (`<ol>` with an accent rail, dot per post, date chip, and a horizontal `BlogCard` row with categories/title/excerpt/Read more and an optional 16:9-or-side thumbnail or gradient band), ordered newest-first by `dateISO`, single column at every width; post = `BlogPostView` (back link, title, meta, `dangerouslySetInnerHTML` of `post.body` inside `.blog-body`) beside an `<aside>` sidebar (recent posts, categories, author card). The sidebar is rendered only by `BlogPostView`, so it never appears on the listing or any other route. Unknown slug falls back to the listing.
  - Portfolio (`PortfolioSection`): All/App/Card/Web filter buttons with item counts, active state + `aria-pressed`, zero-result message (`portfolio.empty`), 4:3 lazy-loaded image cards (2 columns mobile, 3 on `lg`) with `<button>` triggers and a hover/focus title+category overlay, and a Radix Dialog lightbox (`max-w-5xl`, title/category/counter, Previous/Next buttons, ArrowLeft/ArrowRight with wrap, body scroll lock, Escape/backdrop close).
  - Resume (`ResumeSection`): `SectionTitle` + a desktop 2-column grid (`lg:grid-cols-[340px,1fr]`, single column mobile) — left column = "Summary" heading + `SummaryPanel` (name in accent, italic summary text, contact points under a divider) and the "Education" timeline; right column = the wider "Professional Experience" timeline. `Timeline` renders `<ol>` cards (`Card`, title + grey date chip top-right, italic institution line, text, accent-square bullets) on an `accent/40` rail with accent dot nodes. No `<aside>` and no links/buttons on this page.
  - Contact: validation + JSON POST to `import.meta.env.VITE_FORMSPREE_ENDPOINT`; with no endpoint set it shows the `contact.form.missingEndpoint` message, never a fake success.
- `src/index.css` has the base layer plus a `.blog-body` block (plain CSS) that styles the blog post HTML: headings, lists, accent links, inline code, `pre.code` (horizontal scroll), prompt blockquotes, `.blog-table` scroll wrapper, images, kbd, footnotes, task list icons, 16:9 iframe.
- `src/components/ui/{button,card}.tsx`: `Button` (cva variants `default` accent / `outline` grey, `asChild` via Radix `Slot`) and `Card` (`bg-white/[0.08]`).
- `src/lib/utils.ts`: `cn()` (clsx + tailwind-merge).
- Import alias `@/*` -> `src/*`, defined in both `tsconfig.json` and `vite.config.ts`; keep them in sync if changed.
- `public/` is copied to `dist/` as-is: `images/image.png` (background photo), `images/me.jpg` (About photo), `images/portfolio/portfolio-1..9.jpg` (portfolio thumbnails), `images/blog/{devices-mockup,mockup,devtools-light,devtools-dark}.png` (blog images), `icon.svg`, `manifest.webmanifest`. `index.html` links the manifest, icon, and Google Fonts (Poppins + Raleway).
- Tailwind tokens in `tailwind.config.js`: `accent` `#18d26e`, `accentDark` `#2c7a33`, `teal` `#15a3ba`, `dark` `#151515`; `font-display` = Poppins, `font-sans` = Raleway; keyframes/animations `fade-up`, `slide-down`, `fade-in`, `sheet-up`. Styling is mostly inline utility classes in JSX.
- `.env.example` lists `VITE_FORMSPREE_ENDPOINT=` (copy to `.env`; `.env` is gitignored). `src/vite-env.d.ts` types it.

## Gotchas

- `vite.config.ts` sets `base: "./"` so assets use relative paths; keep new asset URLs relative (manifest uses `./`) so the build works from a subpath. `profile.background` is joined with `import.meta.env.BASE_URL` in `App.tsx`.
- Content and images come from the owner's live site `https://khantsithuphyo.github.io` (profile, contact details, `me.jpg`, portfolio set, Facebook + GitHub links). That site itself still carries the BootstrapMade template's sample text for About/Resume/Interests/Testimonials, so those strings (including "App 1"/"Web 3" portfolio titles and the New York address) are placeholders, not verified facts. Twitter/Instagram/LinkedIn are generic root URLs because the live site has none (its social links are `#`). No resume PDF exists on the live site, so the Resume page has no download link.
- The Services page was deliberately removed (nav, mobile More sheet, route, data, icon imports). `scripts/screenshots.mjs` asserts no Services link exists on any route, the More sheet lists only Contact and My Blog, and `#services` falls back to home.
- `scripts/screenshots.mjs`: `imagesReady` temporarily forces `loading="eager"` on lazy images (with a 5 s cap) so `settle`/`shotFull` never hang below the fold, then restores the attribute before assertions run. Capture names: desktop `04-portfolio-all`, `05-portfolio-filter-card`, `06-portfolio-lightbox`, `07-portfolio-lightbox-next`, `11-blog` (timeline), `12-blog-post`; mobile `05-portfolio`, `06-portfolio-lightbox`, `06b-portfolio-lightbox-next`, `07-more-sheet`, `10-blog`, `11-blog-post`.
- Blog posts in `src/data.ts` were migrated from the live site's `/blog/`, which runs the Chirpy theme's default demo content (five Jekyll/Chirpy docs posts). Each `post.body` is pre-cleaned HTML: syntax-highlight tables flattened to `<pre class="code"><code>`, heading hash anchors and all `href="#..."` links stripped (they would hijack the hash router), external links given `target="_blank"`, images rewritten to `./images/blog/...`. The five `enable-google-pv` screenshots are omitted because their source host (`chirpy-img.netlify.app`) returns 404; `text-and-typography` keeps its three live images and its YouTube iframe. If a post body is ever edited, keep `dangerouslySetInnerHTML` safety in mind (trusted, static data only) and keep links either external or `#blog/<slug>`.
- The old external blog URL (`https://khantsithuphyo.github.io/blog/`) must not come back: `scripts/screenshots.mjs` asserts no `khantsithuphyo.github.io` anchor exists, all "My Blog" links are `#blog` with no `target`, and no `<aside>` renders on any route except `#blog/<slug>`.
- `about.testimonials` is `[]`; the Testimonials block is hidden while empty (deliberate, the reference screenshot shows the heading with no content; the live site's five testimonials are template lorem).
- The contact form posts to Formspree (`VITE_FORMSPREE_ENDPOINT`); the live site uses a BootstrapMade `forms/contact.php` handler (404 on GitHub Pages) and exposes no Formspree endpoint, so nothing is configured by default.
- `tsconfig.json` has `strict: true`, `noEmit: true`, and only includes `src/`; `npm run build` fails on any TS error before Vite runs.
- `src/data.ts` uses 4 spaces; most TSX/CSS is written compactly. `.vscode/settings.json` sets indent size 4.
- No CI workflows, tests (beyond the screenshot script), pre-commit hooks, or generated code are present.
