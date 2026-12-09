# Priya | Product Designer Portfolio

Source for [priyaality.com](https://www.priyaality.com), built with [Astro](https://astro.build).

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the built site
```

## Where things live

- `src/data/site.ts` holds almost all copy and links: hero, case studies, showcases, testimonials, about, philosophy, footer and the /work page. Edit text here.
- `src/content/notes/*.md` holds the notes, one Markdown file each, with `title` and `date` frontmatter.
- `src/assets/images/` holds the images, which Astro optimises at build time. `public/` holds files served as-is (favicons, OG image, cursor, noise texture, CNAME).
- `src/pages/` holds the routes (`/`, `/work`, `/notes`, `/notes/<slug>`).
- `src/components/` holds the reusable sections. `src/styles/global.css` holds the design tokens and base styles.

Hidden sections (the SuperDivide "off the clock" card and the notes nav link) are kept in the code but switched off. See `offTheClock.show` and `nav` in `site.ts`.

## Deployment

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. In the repo's Settings → Pages, the source must be set to **GitHub Actions**.
