# a0lite-braid presentation

The deck, served at **https://kifirkin.github.io/a0lite-braid/**

About [a0lite-braid](https://github.com/kifirkin/a0lite-braid): the braid agent on a0lite (memory, journal, scratchpad, workers, timers, the seat and skills as an a0lite plugin, plus the braid CLI).

## No figures about the codebase

The page states what the agent does in words: no version, no tally of tools, skills, tests or files. A figure ages between releases and a reader cannot tell which ones still hold. The names it does print (CLI groups and verbs, repository files) are checked against the repository by the gate beside it.

## The facts gate

`check-facts.mjs` reads `index.html` and checks each name it prints against an a0lite-braid checkout: CLI groups and verbs named as `braid <group> <verb>`, repository file paths, and, when a page prints them, skill directories, CLI modules and plugin paths. It also refuses release-version tokens on the page so no aging figure slips in; a runtime floor such as Python 3.12 is allowed.

Run from this directory:

```bash
git clone https://github.com/kifirkin/a0lite-braid.git ../../a0lite-braid   # if you have no checkout
node check-facts.mjs                                                      # or: --file index.html --source <a0lite-braid checkout>
```

`--source` defaults to a sibling a0lite-braid checkout beside the site repository, `--file` to `index.html`. The run prints each name as `ok`, `MOVED` or `unchecked`, then `checked / moved / unchecked` counts.

Exit codes: `0` every name checked and holds; `1` a name moved; `2` the page or source cannot be read; `3` at least one name could not be checked. A moved name outranks an unchecked one.
