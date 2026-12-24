# Bytes2Bots landing page

Public landing page for Bytes2Bots — a two-round college robotics challenge
(quiz, then build) hosted by IEEE RAS at LNMIIT for Plinth Fest.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

> Working in WSL? Use the Linux Node/npm (`/usr/bin/node`), not the Windows
> install — the Windows binary resolves project paths incorrectly and
> installs win32 native binaries that break the Linux build.

## Where things live

| What | Where |
| --- | --- |
| All event copy (name, rounds, rules, contacts, categories) | `src/content.ts` |
| Page composition (section order) | `src/app/page.tsx` |
| Sections | `src/sections/` — Hero, Format, Rules, RegisterCta, Contact |
| Shared components | `src/components/` — Header, Footer, DotGrid, PhotoPlate, Reveal, SectionHeading, CopyControl, Icons |
| Design tokens (colours, easings) + motion CSS | `src/app/globals.css` |
| Shared class strings (container, buttons) | `src/components/styles.ts` |
| Fonts (Inter body, Roboto headings/nav, JetBrains Mono labels) | `src/app/layout.tsx` |

Routes `/register` and `/login` are placeholders owned by separate feature
branches — the CTAs already point at them.

## Before launch — fill in the placeholders

Text in `[brackets]` in `src/content.ts` is placeholder. Still to supply:
event dates, team size, Round 01 mode/duration, Round 02 build-session
duration, judging criteria, category briefs/constraints/scoring, rules
details, contact email/phone. Replace the hero `PhotoPlate` contents with a
real event photo once one exists (swap the placeholder block for an `<img>`).
