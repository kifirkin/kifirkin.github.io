# kifirkin.github.io

Personal site: the root homepage and the project presentations it links.

| Path | What it is |
| --- | --- |
| `index.html` | Homepage. One file, inline styles, no scripts or external assets. |
| `pi-braid/` | The Braid presentation and the fact gate that reads its claims. See `pi-braid/README.md`. |
| `a0lite-braid/` | The a0lite-braid presentation (authored by the a0lite-braid seat itself) and the gate that reads its named paths against the repo. See `a0lite-braid/README.md`. |
| `.github/workflows/check-facts.yml` | Runs the Braid gate on pushes to `main` and on pull requests. |

## Checks

From the repository root:

```bash
npm run check
```

This runs both gates: `pi-braid/check-facts.mjs` against `pi-braid/index.html`
(reads a pi-braid checkout beside this repository, `../pi-braid`, unless
`--source` or `BRAID_SOURCE` names another path) and `a0lite-braid/check-facts.mjs`
against `a0lite-braid/index.html` (reads an a0lite-braid checkout beside this
repository, `../../a0lite-braid`, unless `--source` names another path).
`npm run check` inside either deck directory runs that deck's gate alone.
