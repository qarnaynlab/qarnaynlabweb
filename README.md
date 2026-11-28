# Qarnayn Lab website

The lab's site: the landing page (`/`) and the SmartVerify project page (`/smartverify`).
Built in Next.js 16 (App Router), React 19 and TypeScript, ported from the approved interactive
prototype: https://claude.ai/artifact/CrYWcQ8UUAYF5qrRBciVoH (version 10, 28 Nov 2026).

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm run start
```

## How it is put together

- `app/_site/site.css` holds the prototype's CSS **unchanged**, so the site looks exactly like
  the prototype. Change the design there and in the prototype together. `app/globals.css` loads
  Tailwind's theme and utilities without its base reset, which would change the design.
- `app/_site/sections/*` are the page sections as React server components (all text is in the
  HTML for search engines). `app/_site/data.ts` holds the copy that repeats (steps, team, FAQ,
  SmartVerify chapters).
- Motion lives in client components that render nothing and run the prototype's behaviour:
  `site-motion.tsx` (progress bar, header, cursor, load sequence, footer wordmark),
  `home-motion.tsx` (reveals, parallax, statement, pinned steps, active nav, FAQ accordion),
  `sv-motion.tsx` (phone entrance, method story) and `living-valley.tsx` (the generative hero
  and the Research/Identify drawings). Motion is on by default and turns off for visitors whose
  device asks for reduced motion. No animation libraries.
- SEO: per-page metadata with canonical URLs and social cards (`opengraph-image.tsx`), JSON-LD
  (organization, FAQ, SmartVerify page), `sitemap.xml`, `robots.txt`, web manifest and icons.
  Set `NEXT_PUBLIC_SITE_URL` once the site has its own domain.
- Accessibility: skip link, landmarks, one `h1` per page, labelled icon links, "opens in a new
  tab" text for screen readers, keyboard-closable menu (Escape), `aria-current` on the active
  section and step, and reduced-motion support.
