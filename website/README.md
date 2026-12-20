# Website

The website for this repo, built with Next.js and exported as static HTML. Every page is generated from the Markdown files in the repo root, so the site can never drift from the guides.

```bash
cd website
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run deploy   # publish to Vercel
```

`scripts/prepare.mjs` runs before every build: it copies the repo's Markdown into `.data/` and fetches the latest star counts. Site settings live in `site.json`.
