# kifirkin.github.io

Personal site: the root homepage and the project presentations it links.

| Path | What it is |
| --- | --- |
| `index.html` | Homepage. One file, inline styles, inline SVG and a small CSS diagram, no scripts. Fraunces, Inter and IBM Plex Mono load from Google Fonts with system fallbacks. |
| `DESIGN.md` | The shared visual and copy contract: palette, type scale, spacing rhythm and the rules for visitor-facing copy. |
| `pi-braid/` | The Braid presentation and the facts gate that reads its claims. See `pi-braid/README.md`. |
| `a0lite-braid/` | The a0lite-braid presentation (authored by the a0lite-braid seat itself) and the gate that reads the commands and files it names against the repo. See `a0lite-braid/README.md`. |
| `.github/workflows/check-facts.yml` | Runs both facts gates on pushes to `main` and on pull requests. |

## Checks

From the repository root:

```bash
npm run check
```

This runs both gates: `pi-braid/check-facts.mjs` against `pi-braid/index.html`
(reads a pi-braid checkout beside this repository, `../pi-braid`, unless
`--source` or `BRAID_SOURCE` names another path) and `a0lite-braid/check-facts.mjs`
against `a0lite-braid/index.html` (reads a sibling `a0lite-braid` checkout
beside this repository unless `--source` names another path).
`npm run check` inside either deck directory runs that deck's gate alone.

## Design measurements

`design_audit` renders a page at 320, 390, 768 and 1440 px and reports contrast,
off-grid values, missing tokens, tap targets and overflow. Pass this repository's
`DESIGN.md` as `design_md` so both decks are read against the shared type and
spacing tokens.
