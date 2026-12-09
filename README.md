# about.hants-williams.com

Personal site for Hants Williams, PhD, RN. A static [Astro](https://astro.build) site in `site/`.

## Develop.

```sh
cd site
npm install
npm run dev
```

## Build and deploy

`npm run build` writes static files to `site/dist`. For Cloudflare Pages, set the root directory to `site`, the build command to `npm run build`, and the output directory to `dist`.

## Editing content

- Roles, biography, education, funding and advisory entries: `site/src/data/profile.ts`
- Publications: `site/src/data/publications.ts` (add new entries at the top)
- Public CV: replace `site/public/hants-williams-cv.pdf`

`PRODUCT.md` records who the site is for; `DESIGN.md` records the visual system.
