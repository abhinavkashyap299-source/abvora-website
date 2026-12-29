# ABVORA

ABVORA is a Next.js App Router storefront configured for static export.

## Local development

Install the locked dependencies and run the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export

Build the site with:

```bash
npm run build
```

Next.js writes the static website to `out/`. Deploy the contents of that
directory to a static host. The exported site does not require a Next.js
server at request time, so `next start` is not used to serve the export.

Product routes are generated from `data/products.ts` at build time. The
shopping bag is stored in the visitor's browser, and checkout is currently a
non-submitting preview.
