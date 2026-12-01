# Acachete Labs

Source for [acachete.xyz](https://acachete.xyz), the site of Acachete Labs, an open-source
software laboratory in Cartago, Costa Rica.

## Identity

Night paper, warm ink, and one mark of achiote red. Hairline rules instead of boxes or cards.

| Token | Value | Use |
|---|---|---|
| `paper` | `#0c0b09` | Background |
| `ink` | `#ece7da` | Text, particles |
| `ink-2` / `ink-3` | `#aaa395` / `#7a7466` | Body, metadata |
| `rule` | `#2a2720` | Dividers |
| `mark` | `#e0603f` | Recognition, wordmark, email, 6% of particles |

Type: Newsreader for voice, IBM Plex Sans for reading, IBM Plex Mono for the record. Fonts
are self-hosted in `src/assets/fonts` (SIL Open Font License).

## Motion

- `src/components/ParticleField.tsx`: a fixed WebGL2 field of ink particles. Each section
  sets a scene with `data-scene`; the particles spring into that scene's word (the lab's
  name, a chapter number, the sign-off) or drift as dust. They part around the cursor.
- `src/components/Motion.tsx`: Lenis smooth scroll and GSAP ScrollTrigger, driven by data
  attributes (`data-words`, `data-rise`, `data-fade`, `data-count`) so the page stays
  server-rendered.
- No intro gate. With `prefers-reduced-motion`, particles render once per scene and nothing
  animates.

## Content

All copy and numbers live in `src/data/site.ts`. `public/llms.txt` mirrors it for agents.
Metrics come from the public repositories; update the date comment when you refresh them.

## Brand assets

- `/opengraph-image`: 1200×630 social card.
- `/brand/x-header`: 1500×500 X profile header. Content sits right of the avatar overlap.
- `/brand/linkedin-banner`: 1584×396 LinkedIn banner, same layout with more avatar clearance.

## Development

```bash
bun install
bun run dev
bun run check   # lint, typecheck, build
```
