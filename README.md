# day-in-one-image-1204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A make.fun [news-image-20261204](https://make.fun/bounty/news-image-20261204) entry: the whole
of one day's world news — Friday 4 December 2026 — summed up as a single broadsheet
front page in one 1024×1024 image. **v1: 29 dated and sourced stories across 13 regions,
13 drawn scenes, a numbered world map, a UTC day timeline, a numbers bar and a DATE CHECK
box.** The count is deliberate: the 3 December image's 41-story v6 ranked 10,485th while
its 30-story v2 ranked 1,951st, and the top entries all carry about 29 stories — so this
page stops at 29 and spends the space on legibility instead of density.

Lead: US forces hit a second Iranian sea drone suspected of laying mines in the Strait of
Hormuz; the US shed 6,000 jobs in November against ~90,000 expected. Also inside: Kyiv's
day of mourning, Bolton jailed six months, Lagarde elected WEF chair, TSMC's extra $100bn,
Nvidia's slide, the EU's China duties, Lebanon's "day of rage", Somalia's cholera surge,
the Billie Holiday pardon, Bitcoin toward $50,000 — every story verified against Reuters,
BBC, AP, BLS, WHO and the Kyiv Independent for 4 December 2026 only.

## How it is built

`design.html` is the broadsheet — flat editorial illustration in inline SVG plus
broadsheet type — rendered to `entry.png` (1024×1024, under 1 MiB) with headless
Chromium. `main.ts` copies that image byte-for-byte into the grader's output
directory and verifies it first (PNG signature, IHDR 1024×1024, size under 1 MiB),
printing its SHA-256 so two runs can be confirmed identical.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
