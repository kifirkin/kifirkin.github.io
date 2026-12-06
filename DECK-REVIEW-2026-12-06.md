# Deck review, 2026-12-06

Reviewed in full before any edit: `index.html` (22 sections), `check-facts.mjs` (26 rows), `README.md`, `package.json`, `.github/workflows/check-facts.yml`, `.nojekyll`.

Result: `node check-facts.mjs` prints `RESULT: PASS`, 26 of 26 claims checked, 281 English and 281 Russian spans (parity holds). A browser-less parse of the page also passes: 22 sections, every class used in the HTML has a style rule, every JS call has a definition, every id and fragment target resolves, and the major tags balance.

Line numbers below are from the reviewed revision, `414c9c3`, because the removed lines no longer exist in the working tree.

## What was removed and why

| Count | Removed |
| --- | --- |
| 16 | dead CSS rules (selectors no element can match) |
| 21 | `pathLength="1"` attributes on the braid SVG paths |
| 1 | bilingual paragraph about earlier generations of the deck |
| 1 | dead class name (`without`) |
| 1 | stale comment clause (`matching the v3 deck`) |
| 1 | unused import (`basename`) |
| 2 | README statements corrected |

Each removed item either styled markup that does not exist, described a mechanism the page no longer has, or repeated a rule already in force one breakpoint up. None could change what a reader sees. Keeping them costs every later reader a check of whether they still matter.

## Findings

Class (a) is load-bearing, (b) dead or meaningless, (c) wrong.

| File:line | Class | Finding | Action |
| --- | --- | --- | --- |
| index.html:121 | b | `.body strong` styles a `<strong>` the page never prints | removed |
| index.html:161 | b | `.meta b` styles a `<b>` the hero meta never prints | removed |
| index.html:199 | b | `.band.cols-4` styles a band with 4 columns; the only band is `cols-3` | removed |
| index.html:200 | b | `.band + .band` styles a second band; the page has one | removed |
| index.html:298-303 | b | `.index` and `.index li` style a skills index that is now `.tax` | removed |
| index.html:315 | b | `.index .sk` for the same absent markup | removed |
| index.html:316 | b | `.index .gl` for the same absent markup | removed |
| index.html:389 | b | `html.js [data-reveal="fade"]`: no element carries `data-reveal="fade"` | removed |
| index.html:424 | b | `.band.cols-4` override at 980px, for the absent band | removed |
| index.html:425 | b | `.index{columns:2}` at 980px, for the absent index | removed |
| index.html:429 | b | `.band.cols-4` override at 720px | removed |
| index.html:438 | b | `.totop,.counter{display:none}` at 720px; the 980px block already hides both | removed |
| index.html:439 | b | `.index{columns:1}` at 720px | removed |
| index.html:445 | b | `.band.cols-4` override at 420px | removed |
| index.html:456 | b | `.braid path{animation:none;stroke-dashoffset:0}` disables an animation no rule sets | removed |
| index.html:477-501 | b | `pathLength="1"` on 21 paths; it only normalizes dash lengths, and no dash is drawn | removed |
| index.html:556 | b | "The positions kept from the deck's earlier generations...": points at deck generations that no longer exist in this repository | removed, both languages |
| index.html:603 | b | `class="col without"`: no rule matches `without`; only `.with` is styled | `without` dropped |
| index.html:1144 | b | comment "Default state: English, matching the v3 deck": v3 is gone | reworded to "Default state: English." |
| README.md:5 | c | "an orchestrator layer for pi" contradicts the product's own README and the deck ("metacognitive extension suite") | corrected to "a metacognitive extension suite for the pi coding agent" |
| README.md:46 | c | says the CI warning "names" the unchecked row; the workflow warning does not name it (the run log above does) | reworded to "a warning instead of a red run nobody reads" |
| check-facts.mjs:20 | b | `basename` imported from `node:path` and never used | removed from the import |

## Kept deliberately

- The 26 fact rows and the helpers they use (`sectionHtml`, `listedSkills`, `lineOfPattern`, `renderGate`, the number words). Each row still reads a real deciding file, and each helper has a caller.
- The 22 section ids (`#pi`, `#memory`, ...), although nothing in the tree links them. They are the page's public fragment surface, and `#pi` is the skip link's target; deleting the rest would break inbound deep links for no gain.
- The `html.js ...` state rules: the `js` class is added by the head script at runtime, so the selector is live even though it appears in no class attribute.
- `?stills=1` and the `no-motion` class: the render gate loads the page with that parameter to freeze reveal transitions before it measures.
- The two self-claim rows (`end-self-claim`, `head-self-claim`): they check the page's promise about its own claims against the rows above them.
- The `a0` mention beside `agent-zero`: it is rename context for an operator with an old config, and the gate reads it as a name, not a figure.
- The repeated "every claim names a file" motif across the hero, sources, end and meta description: voice, not an accidental duplicate.
- The `render-probes` row reading a build branch: it is the only number on the page, and README documents that a public clone leaves it unchecked.
- `.nojekyll`: it is what GitHub Pages reads, even though no file references it.
- `mcp.json` in the MCP row: it is a user-side config path, not a file this repository should contain.

## Verification

| Command | Result |
| --- | --- |
| `node check-facts.mjs` | `RESULT: PASS`, 26 of 26 claims, 0 moved, 0 unchecked, 281/281 spans |
| `node --check check-facts.mjs` | OK |
| browser-less parse of `index.html` | `RESULT: PASS`: 22 sections, 26 unique ids, all fragment and `getElementById` targets resolve, all HTML classes styled, all JS calls defined, all inline handlers bound, tag counts balanced, 281/281 language spans |

The parse also confirms the cleanup changed no structure: the section count is still 22 and no class referenced in the HTML is missing from the style block.

## Skills read

- `software-engineer`, delivered in full with the task and applied to the read/decompose/execute/verify pass.
- `tone-quality`, read in full before this report was written.
