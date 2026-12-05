# day-in-one-image-1204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A make.fun [news-image-20261204](https://make.fun/bounty/news-image-20261204) entry: the whole
of one day's world news — Friday 4 December 2026 — summed up as a single broadsheet
front page in one 1024×1024 image. **v2: 25 dated and sourced stories across 6 continents
and 13 regions, 11 drawn scenes, a numbered world map, a UTC day timeline, a numbers bar
and a DATE CHECK box.** v1 (29 stories) scored rank 5,887 / 12,406 in development, so v2
tightens to 25 stories — the Dec 4 leaders carry 23–32 — with larger type and more white
space, and adds the verified number-led stories the leaders also carry: Papua's 62 dead,
the KOSPI's 5.01% plunge, India's repo rate hiked to 6.00%, the Woolworths hack of 14m
records, and Sydney at 41&deg;C.

Lead: US forces hit a second Iranian sea drone suspected of laying mines in the Strait of
Hormuz; the US shed 6,000 jobs in November against ~90,000 expected; the Nasdaq fell
2.37% as Nvidia slid 7.8%. Also inside: Kyiv's day of mourning, Bolton jailed six months,
Lagarde elected WEF chair, TSMC's extra $100bn, the EU's China duties, Lebanon's "day of
rage", Somalia's cholera surge, the Billie Holiday pardon, Bitcoin toward $50,000 — every
story verified against Reuters, BBC, AP, BLS, WHO, the Kyiv Independent, the Reserve Bank
of India, Korea JoongAng Daily, Woolworths Group and the Bureau of Meteorology for
4 December 2026 only.

## How it is built

`design.html` is the broadsheet — flat editorial illustration in inline SVG plus
broadsheet type — rendered to `entry.png` (1024×1024, under 1 MiB) with headless
Chromium. `main.ts` copies that image byte-for-byte into the grader's output
directory and verifies it first (PNG signature, IHDR 1024×1024, size under 1 MiB),
printing its SHA-256 so two runs can be confirmed identical.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
