# paulwro.co

React + Vite. No Tailwind, no react-router — the routing is a ~20-line hash
router in `App.jsx`, and the styling is plain CSS driven by tokens.

## Run it

```bash
npm install          # first time only
npm run dev          # http://localhost:5173
```

Open the URL it prints **fresh** rather than reloading an old tab — a stale tab
can hold the previous module graph and show you work that is no longer there.

```bash
npm run build        # production build to dist/
npm run preview      # serve that build
npm run lint         # oxlint
python3 scripts/check-conformance.py
```

Routes: `#/`, `#/studio`, `#/engagements`, `#/contact`, `#/work`.
An unrecognised hash corrects itself to `#/` rather than silently rendering the
homepage under the wrong URL.

Requires Node ^20.19 or >=22.12 (Vite 8).

## What agents and crawlers read

`npm run build` renders every page once and writes its full text into that page's
`index.html` (`scripts/prerender.mjs`), because most AI crawlers do not run JavaScript.
It is the real page, so there is no second copy to maintain. Two rules: anything that
opens and closes uses `blocks/Collapse`, which keeps its text in the page while closed;
and placeholder copy is held back with `import.meta.env.SSR` (the menu card, and the Work
entries until `WORK_IS_PLACEHOLDER` in `pages/work-data.js` is set to false).

## The design system

Everything visual comes from `src/styles/tokens.css`. Read that file before
changing anything — it carries the reasoning, not just the values.

**Type.** One family, one weight: Neue Haas Unica Pro Regular, self-hosted from
`public/fonts/` and preloaded in `index.html` (no Typekit). Five fluid sizes, one job
each (2026-12-30), phone → 1440: `--type-small` 14 → 16 for anything you scan or press,
`--type-body` 16 → 18 for anything you read, `--type-lead` 20 → 26 for the line that
carries a section, `--type-title` 28 → 52 for section headlines, `--type-display`
40 → 96 for the one big thing on a page. Need a sixth? Use one of these in another colour.
Only the wordmark and Studio's two pinned cards sit outside it. Figma's steps map on as
−2, −1 small · 0 body · 1, 2 lead · 3, 4, 5 title. Tracking is −1.5% on titles, −2.8% on display.

**Buttons.** 44 tall on a phone, 48 at desktop, hugging their label (`--btn-pad-x` 20 → 28).
**Rhythm.** Three distances, every page (2026-12-31, after Primary.studio): `--section-inset`
(64 → 160 between sections), `--section-gap` (32 → 64, headline to what it introduces) and
`--heading-gap` (16 → 24, headline to its paragraph). No eyebrows. Supporting copy is
`--color-text-muted`; on a coloured card, `--color-muted-on-colour`.
**Motion.** The Work gestures live in `blocks/ScrollMotion.jsx` and are used site-wide:
`ScrollSettle` (cards and media), `Parallax` (pictures in a frame), `Drift` (sideways rows),
`TipUp` (rows of cards; a plain rise on phones).

**Motion.** Measured off wearecollins.com and together.agency, not guessed:
movement `0.8s cubic-bezier(.19, 1, .22, 1)`, colour `0.7s ease-out-cubic`,
opacity `0.5s ease-in-out-sine`. Durations are chosen by how far a thing
travels, not how important it is — four tiers, documented in the file. On any
one element, movement outlasts its own fade; that gap is what makes something
look like it is settling rather than sliding.

**Rhythm.** `--section-inset`, `--section-gap`, `--rhythm-64`, `--rhythm-96`
are fluid. Figma's 64/96/128 are desktop numbers; held flat they make a phone
layout drift apart, because the type compresses 37% and the air does not.
`--space-*` stays fixed for component-level padding Figma really does hold.

**Rules.** `--color-rule` for hairlines on a raised `--container` surface,
`--color-border` — Borders & Lines as authored — for rules on the page ground. In dark
mode Borders & Lines (`#2E2E2E` since 2026-10-20) sits above both the page (`#0F0F0F`) and
the container (`#1C1C1C`), so it reads as a line on either. The contact form is the only
deliberate `--color-border` hairline.

**Colour.** Figma variables as of 2026-10-22: page `#F9F9F9` / `#0F0F0F`, container
`#FFFFFF` / `#1C1C1C`, body copy at 60%. Filled buttons read `--btn-bg` / `--btn-text`: the inverted
pill in light mode, charcoal `#292929` with `#FAFAFA` type in dark. Pill buttons
hover with the scale + drop shadow; only the Contact form Submit (radius 12) adds
the moving gradient ring (`.btn-ring` in `controls.css`). Table:
`../01_branding/color palette/color palette.md`.

**Home (2026-12-28).** Hero and orbit → ambition → client result card → Brand Team →
work ("Critical thinking at every stage") → two ways to work → how we work → FAQ → testimonials.
- `WorkOrbit`: six large samples (2026-12-29); samples (images or short silent loops) are data (`orbit-data.js`); distances are
  CSS (`--r` sizes the whole ring); the script only writes unitless positions.
- `StagesSection` is Brand Team: offer left, outcomes right, title and button level with the list's
  first and last rules. (Its staircase is in `_archive/Staircase` since 2026-12-29.)
- `StatQuote`: one client, one number, on a colour card. Its content is `Hero/quotes-data.js`;
  its type is borrowed from the testimonial slider and the hero, so the CSS is layout only.
- `RevealLines` (headlines rise line by line) and `ScrubText` (a statement brightens as
  you read) sit beside `Reveal` in `blocks/`. Use them for headlines and one statement
  a page, not for body copy.
- `useGlidePanel` is the hover panel behind the FAQ and the two offers: opaque, one element,
  no layout change on hover.
- Every page H1 is `--type-display` with `--tracking-hero`; section headlines rise with `RevealLines`.
- Work cards lean back like wearecollins.com's (perspective 1500, `rotateX(-10deg)` from
  the bottom edge) plus a slight turn toward the pointer.
- Images live in `src/assets/work`: `orbit-*`, `card-*` (350 x 622) and `case-*` (lightbox).
- `/engagements#brand-team` and `#integrated-partnership` are real targets (`scrollToHash`).

**Offers.** Brand Team, $50,000 / 4 weeks, and Integrated Partnership, priced per client.
The old Goals / Sprints version is in `_archive/ThreeEngagements`.

**Testimonials.** `TestimonialSlider` (Home, Studio), after Bold Scandinavia: a drag
track that runs off the right of the screen, cards five-sixths of the content width,
brand colour on hover (the in-place card on touch screens), and a large "Drag" in
place of the cursor. The arced carousel it replaced is in `_archive/`.

## Figma

File `U1PDzTkFFiLR3CC4RhLo43`. Per-page specs extracted with `get_design_context`
live in `../01_branding/figma-spec-{home,studio,engagements,contact}.md` — every
text node names the step Figma binds to it. Nothing in there is inferred from a
frame's height; that mistake is what the spec files exist to prevent.

## Checking your work

`scripts/check-conformance.py` diffs the code against those specs and against
the motion system — type steps, the places Figma breaks its own rhythm, which
block is used where, no hardcoded durations or easings, every `var()` resolving.
Run it after touching anything in `src/`. It is a tripwire for regressions that
look fine in isolation.

## Blocks

`src/components/blocks/README.md` has the props table and which Figma group
each block maps to. `Reveal` is the one entrance gesture; everything scrolls in
through it.

## Still outstanding

- Square client marks for the Studio roster (monograms stand in)
- Real imagery throughout — headshot, panels, work thumbnails
- Prices on Engagements are drafted, not confirmed
- Client descriptors marked `[describe]` in `studio-data.js`
- Work page has no Figma design yet (direction: `PaulWro_Work_Page_Direction_Handoff.md`). News was removed from the site
