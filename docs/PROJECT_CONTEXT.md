# Qarnayn Lab — project context

Where everything about the lab's brand and website lives and what state it is in. Written 29 Nov 2026.
Anything not confirmed is marked **(unverified)**. General rules for all projects: `R&D/GUIDELINES.md`.

## What it is

Qarnayn Lab is the founder's R&D lab. SmartVerify is its first project. Tagline idea: **Sabab → Ẹ̀rí**
(cause → proof). Work so far is health, AI, education, agriculture.
This repo is the lab's website (`qarnaynlabweb`, Next 16.4.6, React 19.3, TypeScript, Tailwind 4.3.3; no animation library).

## Folder map (`R&D/qarnayn-lab/`)

| Path | What |
|---|---|
| `design-system/` | Single source of truth: README (brand book), `tokens.json`, components, `Channels.md`, `Decision.md`, `Explorations.md`. Also published as a Claude artifact (link in the owner's notes). |
| `logo-kit/` | Split Q logo files: SVG variants, favicons, app icons, manifest; old Two-Centred Arch kit in `archive-two-centred-arch/`. |
| `website-prototype/` | Approved interactive prototype (v10): `index.html`, `team/`, `partners/`. It is the spec for the site. |
| `qarnaynlabweb/` | This repo: the real site. Remote `qarnaynlab/qarnaynlabweb` (private). |
| `social-headers/` | X and LinkedIn headers; rebuild with `banner.html` + `render.py`. |
| `docs/` | The brand and website content brief (27 Nov 2026). |

## Brand decisions (see `design-system/Decision.md` for the evidence)

- **Palette: Riverbank Clay** (27 Nov 2026), warm earth grounds, one teal accent that means "proof". Other directions retired.
  Added a darker text teal for contrast, separate status colours for safety apps, and a dark theme.
- **Logo: Split Q** (28 Nov 2026, round 5): a ring cut in two by a diagonal gap, with a teal dot as the Q's tail.
  Two halves = *qarnayn* ("the two"), the cut = *sabab*, the dot = *Ẹ̀rí*. The dot is never dropped.
- Brief bans: horns, faces/persons, Orisha symbols, sacred script; exact status labels; no invented numbers.
- Open: how the palette reads to the real audience (test with 5–8 people before launch), print CMYK/Pantone, custom wordmark lettering.

## The website

- Ported from the prototype as real code. `app/_site/site.css` is the prototype CSS verbatim; Tailwind loads theme and
  utilities only (no preflight). Sections are server components in `app/_site/sections/`; behaviour is in small client
  components (`site-motion`, `home-motion`, `sv-motion`, `living-valley`).
- Prototype's `#smartverify` hash view is now the route `/smartverify`; route changes crossfade with `<ViewTransition>`.
- SEO built in: metadata, per-page share image, JSON-LD, sitemap, robots, manifest, icons. Set `NEXT_PUBLIC_SITE_URL` once there is a domain.
- Founder's rule: nothing changes from the approved design; accessibility and SEO built in.
- Pushed 28 Nov 2026. **Not deployed yet. No domain yet.**

## Owner rules for this work

Match the design exactly and verify it in the browser at 390 / 834 / 1440 before saying done; real componentised code, never
pasted HTML; plain words; no new dependencies without a reason.

## Open items

Deployment and domain; real audience test of the palette; print colour matches; wordmark lettering; team photos and partner
logos in `website-prototype/` are copied from the prototype **(unverified that all team photos are final)**; some loose photos
are waiting in `R&D/_inbox/`.
