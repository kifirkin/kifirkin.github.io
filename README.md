# kifirkin.github.io

Personal site: the root homepage and the project presentations it links.

| Path | What it is |
| --- | --- |
| `index.html` | Homepage. One file, inline styles, no scripts or external assets. |
| `pi-braid/` | The Braid presentation and the fact gate that reads its claims. See `pi-braid/README.md`. |
| `.github/workflows/check-facts.yml` | Runs the Braid gate on pushes to `main` and on pull requests. |

## Checks

From the repository root:

```bash
npm run check
```

This runs `pi-braid/check-facts.mjs` against `pi-braid/index.html`. It reads a
pi-braid checkout beside this repository (`../pi-braid`) unless `--source` or
`BRAID_SOURCE` names another path. `npm run check` inside `pi-braid/` runs the
same gate from that directory.
