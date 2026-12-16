# Site design contract

The visual decisions the three pages in this repository share. A later session
changes the tokens here first, then the pages.

## Register

Every page is the **experience** register: the first viewport is the deliverable.
They read as one publication, not three templates: warm paper, ink, one accent
per page, a serif display over a sans body with a mono label face.

## Shared tokens

| Role | Value | Where it is allowed |
| --- | --- | --- |
| `canvas` | `#FAF9F6` | page ground |
| `surface` | `#F2EFE8` | code blocks, raised panels |
| `ink` | `#191713` | headings, footer band, primary text |
| `ink-2` | `#4E4A42` | body copy |
| `ink-3` | `#6C6559` | labels, captions |
| `rule` | `#E2DDD2` | hairlines |
| `accent` | `#C2410C` | links, numerals, rules, focus ring |
| `accent-cool` | `#0E6E7C` | secondary marks only |

The a0lite-braid presentation owns steel blue (`#1E4E8C`) and its navy band
(`#12263F`) instead of `accent`; the family type, paper and rules stay the same.

## Type

- Display and lede: **Fraunces** (optical size, 300–700, italic available).
- Body: **Inter**.
- Labels, numerals, paths, commands: **IBM Plex Mono**.
- Scale in px: 12, 14, 16, 18, 20, 24, 30, 32, 36, 48, 60, 72, 96, 120.
- Body line-height 1.6; display line-height 0.92–1.05.
- No text below 12px. Mono labels are uppercase, letter-spaced.

## Rhythm and depth

- Spacing steps are multiples of 4px; the macro rhythm is 8px.
- Radii: 0 or 2px. No drop shadows, no gradients, no glass.
- One axis per band: left-aligned except the rail inside a navy band.
- Buttons and standalone links are at least 44×44px; inline body links are not.
- Every text pair passes 4.5:1; focus rings are 2px accent at 3px offset.
- Motion: none required; if added, `prefers-reduced-motion` replaces it.

## Pages

- **Home** (`index.html`): a broadsheet letterhead. Oversized stacked name,
  one serif statement, two selected-work ledger rows.
- **Braid** (`pi-braid/`): the long-form deck; paper, rust accent, Fraunces.
- **a0lite-braid** (`a0lite-braid/`): its own deck, authored by the
  a0lite-braid seat: paper, steel blue, one navy band.

## Token file (read by `design_audit --design_md DESIGN.md`)

```yaml
typography:
  display-wide:
    fontSize: 160px
    fontWeight: 340
  display:
    fontSize: 120px
    fontWeight: 340
  display-tablet:
    fontSize: 96px
    fontWeight: 340
  display-phone:
    fontSize: 60px
    fontWeight: 340
  title:
    fontSize: 72px
    fontWeight: 360
  title-tablet:
    fontSize: 60px
    fontWeight: 360
  title-phone:
    fontSize: 48px
    fontWeight: 360
  title-small:
    fontSize: 36px
    fontWeight: 360
  section:
    fontSize: 36px
    fontWeight: 400
  section-small:
    fontSize: 30px
    fontWeight: 400
  lead:
    fontSize: 30px
    fontWeight: 380
  lead-phone:
    fontSize: 24px
    fontWeight: 380
  statement:
    fontSize: 20px
    fontWeight: 400
  body:
    fontSize: 16px
    fontWeight: 400
  label:
    fontSize: 14px
    fontWeight: 500
  mono:
    fontSize: 12px
    fontWeight: 500
  body-a0lite:
    fontSize: 17px
    fontWeight: 400
  subhead-a0lite:
    fontSize: 32px
    fontWeight: 400
  label-a0lite:
    fontSize: 14px
    fontWeight: 300
  lead-a0lite:
    fontSize: 24px
    fontWeight: 300
spacing:
  x1: 8px
  x2: 12px
  x3: 16px
  x4: 20px
  x5: 24px
  x6: 28px
  x7: 32px
  x8: 40px
  x9: 48px
  x10: 56px
  x11: 72px
  x12: 88px
  x13: 120px
  x14: 160px
  hair: 4px
  x15: 64px
  x16: 100px
rounded:
  sharp: 2px
```

## Copy

Write every visible sentence for a visitor meeting the work for the first time.
A page says what the thing is and what a reader can do with it; it is not a
work log.

- No repository internals in visible copy: no file paths, module names, state
  files, docs links, test or gate talk, "gated", "audited", or "in the open".
- No status apologies: no "early-stage", "expect the surface to move", "not in
  this port", or lists of what is missing. If something is missing, leave it
  out of the page.
- Each sentence answers one of: what is this, what does it do for me, how do I
  start. If removing it changes nothing for a reader, remove it.
- Links go to the presentation and the repository only.
- Titles and prose use no em dashes; a middle dot or a colon carries the break.
