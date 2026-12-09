# Astro rebuild — working notes

Branch `astro-rebuild`. The old Framer site lives on `main` (and is live) until this is reviewed and merged.
Delete this file once the rebuild is merged.

## Decisions (from Priya)
- **Refresh, not pixel-match**: tidy spacing/breakpoints, but **ask before any major layout change**.
- Hidden stays hidden: "off the clock" (SuperDivide) is in `src/data/site.ts` with `show: false`; notes pages exist but aren't in the nav.
- Custom cursor: keep the blue sparkle over work cards, **no trailing animation** → `.sparkle-cursor` class + `public/cursor.svg`.
- No fade-in / appear animations. Keep slideshows, hover states, static grain.
- `color-scheme: light only` is set in `global.css` (fixes cream bg missing in X's Android in-app browser).

## Done so far
- Project scaffold: `package.json`, `astro.config.mjs` (directory URLs: `/work/`, `/notes/1-year/`), `tsconfig.json`.
- Fonts: `@fontsource/instrument-serif` (400 + 400 italic) and `@fontsource-variable/plus-jakarta-sans` — import them in the layout.
- `src/styles/global.css`: tokens, breakpoints, base, grain, cursor, shared type classes.
- `src/components/Icon.astro`: email, x, linkedin, drive, github, arrow-right, arrow-circle-up-right, sparkle.
- `src/data/site.ts`: **all** page content, links and images.
- `src/content/notes/*.md` + `src/content.config.ts`: the 3 notes (the tab-bar note now links to `/notes/interaction-navigation/` instead of the dead read.cv link).
- All images self-hosted in `src/assets/images` (full-res originals from framerusercontent); favicons, og-image, noise in `public/`.

## Status
Pages built (home, /work, /notes, notes articles) and rendering — run `npm run dev`, open http://localhost:4321/.
Done: deploy workflow, README, footer hover labels verified against old shared-lib.mjs (X/LinkedIn/GitHub → "priyaality", Email → "spriyak.work"), nav grain.
Still to do: review pass with Priya; at merge, switch Pages source to GitHub Actions; delete this file after merge.

## Original build plan (1–3 done)
1. `src/layouts/BaseLayout.astro` — head (title, description, og tags with `/og-image.png`, favicons light/dark, `color-scheme` meta), font imports, global.css, `<Nav>`, `<slot>`, `<Footer>`.
2. Components: `Nav`, `SectionHeader`, `CaseStudyCard`, `ShowcaseCards`, `Slideshow`, `Testimonials`, `About`, `Philosophy`, `Footer`, `WorkWithMeButton`.
3. Pages: `index.astro`, `work.astro`, `notes/index.astro`, `notes/[...slug].astro`.
4. `.github/workflows/deploy.yml` (withastro/action + actions/deploy-pages). **At merge time** the repo's Pages source must be switched to "GitHub Actions" (Settings → Pages). CNAME is in `public/`.
5. Update README. Verify against the old site (`git worktree add <dir> main` and serve it) at 1440 / 1000 / 700 / 390.

## Spec (desktop ≥1200 · tablet 810–1199 · phone <810). Gutter 80 / 32 / 16.
All borders are 1px `--blue`. Text colour `--blue` everywhere.

- **Nav** (sticky, 80px, bottom border, padding 24px gutter): "priya" (16px, links `/`) left; right: `home ✦ work ✦ about` (16px, 12px sparkle icons between, gap 12px). Current page item is **bold 700**. Same on phone.
- **Hero** (padding 120px gutter, centred, gap 24px): H1 serif 120/88/56px, lh 1, ls -0.02em: "Turning ideas into experiences, *one pixel at a time.*" (italic part on its own line from tablet down). Sub (max-width 600px, 20px/1.3 → 16px/1.2): "I’m a digital product designer that believes in crafting **intentional, beautiful, & efficient** products. Currently working at **[Atomicwork](https://www.atomicwork.com)**." Then the Work-with-me button.
- **Work-with-me button**: 189×48, bg `--blue`, text cream 16px bold "Work with me!", links `site.workWithMeUrl` (new tab). 4 corner brackets (11×11 L-shapes, 1px blue stroke) sitting 9px outside each corner; on hover bg `#0924aa` and brackets rotate 180° (top ones +180, bottom ones −180).
- **SectionHeader**: padding 72px gutter 48px (phone 72/16/32), gap 16px: `.label` then `.display` (max-width 768px). Testimonials header also has a top border.
- **CaseStudyCard** (home, after "selected company work" header): row, top border; image half: bg `--blue`, image `object-fit: contain`, height 480 (tablet 360, phone: stacked, 360–480px), right border; text half: padding 40px 80px (tablet 40/32, phone 40/16), gap 20px: `.card-title` + description (`.body-lg`, opacity 0.8). Whole text half is the link (new tab, `.sparkle-cursor`), with a visually-hidden "View case study". **No bottom border**. Cream 1px line under the image of every card except the last (separates the stacked blue images).
- **ShowcaseCards** (2-up; stacked on phone): each card is a link (new tab, `.sparkle-cursor`), padding 40px 80px 80px (tablet 40/32/32, phone 40/16/24), top + bottom border, divider between; header: dates row (14px w500: from → arrow-right 16px → to), then `.card-title`; image 560×440 box, `object-fit: cover` (phone 250px tall).
- **Visual experiments**: SectionHeader "visual experiments" / "because there's more to work than just 'work'", then a 16:9 slideshow (padding 0 gutter 120px; phone bottom 80px).
- **Slideshow** behaviour: images swap instantly every 1s (no transition), autoplay starts only when **all** images have loaded and decoded (that fix existed in the old site), no arrows/dots, pauses when off-screen and with `prefers-reduced-motion`.
- **Testimonials**: header "collaboration credit" / "because you shouldn't just take my word for it."; 2×2 grid on desktop (cards split by a vertical border, rows by horizontal borders), stacked on tablet/phone. Card padding 32px 32px 32px 80px (left col) / 32px 80px 32px 32px (right col); tablet 32px; phone 40px 16px. Quote 20px/1.6 (phone 16px), paragraphs separated by a blank line; then contact row: 64px round photo, name 20px w600, role 14px/1.3.
- **About** (`id="about"`): 50/50 row, bottom border; photo `cover` left; right padding 80px 80px 120px 40px, `.label` "about" then paragraphs 36px/1.4 (bold phrases w600), ls -0.02em. Tablet/phone: photo on top (700 / 600px tall), text below.
- **Process & philosophy**: row with bottom border: left heading column (448px, right border, padding 40 40 72 80, `.display` "process & philosophy"); right 2×2 grid of points (padding 24px, borders between): title serif italic 32px (phone 24px), text 20px/1.5. Tablet/phone: heading on top with bottom border, grid stays 2×2.
- **Footer**: padding-top 80px (tablet/phone 120px). Big line serif 72px (56px tablet/phone): "Let’s create something *great* together." Then a bordered box: header row (padding 8px 22px, 16px w500): tagline left, last-updated right; then 5 link cells in a row (each 80px tall, padding 24px 20px, border, icon 32px + label 20px); 1 column on tablet/phone. Hover: bg `--blue-soft`, label swaps to `hoverLabel` if set (verify which links swap — old variants showed "priyaality" for X/LinkedIn/GitHub). Email: copies `site.email`, cell turns solid blue with cream "copied to clipboard!" for ~2s. Below the box: the wordmark image `footer-wordmark.png` full-width (1440×208 box, contain).
- **/work**: nav (work bold) → title section (padding 80 80 64, centred): "Featured work" serif 120px + intro 20px/1.3 max 640px → small header (padding 24px gutter, top border) label "office hours" → ShowcaseCards → "smaller projects" row: left column 418px (right border, padding 40 32 24 80) with sticky serif 64px "Smaller studio projects."; right: 3 projects, each padding 24px, bottom border between, bordered 974×540 slideshow (16:9) + caption serif 32px. Then footer.
- **/notes**: title "Notes" serif 120px (padding top 80, gutter); rows (link, bottom border, padding 24px 0, gap 30px): date `MM/YYYY` 20px at 60% opacity, title 20px/1.4, "Read more" 20px w500 right.
- **/notes/[slug]**: centred 600px column, padding 48px 0 56px, bottom border; header (bottom border, padding-bottom 8px, gap 8px): date 14px, H1 36px w600 ls -0.04em; body 18px/1.6 colour `#0a29c2`, paragraph spacing ~18px, links `--orange`, H2/H3 serif or sans (check old site), images full width.
