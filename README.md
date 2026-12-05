# day-in-one-image-1204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/jhw1106/day-in-one-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A make.fun [news-image-20261204](https://make.fun/bounty/news-image-20261204) entry: the whole
of one day's world news — Friday 4 December 2026 — summed up as a single broadsheet
front page in one 1024×1024 image. **v5: 29 dated and sourced stories across 6 continents
and 13 regions, 13 drawn scenes, a numbered world map, a UTC day timeline, a numbers bar
and a DATE CHECK box — v3's layout and visuals exactly (v4's visual enrichment reverted),
with a second content iteration on top of v3.** v3 (v1's layout, five verified number-led
stories swapped in) jumped to rank 1,345 / 12,803 at a 97.80% judge rate, from v1's
5,887 / 12,406 (96.52%) and v2's 7,568 / 12,577 (95.98%) — so story selection was the
key driver. v4 then tested richer visuals on v3's content and ranked WORSE, 2,553 / 13,032
(97.46%), so v5 reverts v4's visuals and iterates content again: the five weakest remaining
v3 stories (US arch blocked, France/Tesla driving approval, BBC licence-fee warning,
Wall Street all-night trading, Starlink India norms) are replaced by five newly verified
number-led Dec 4 stories — Canada adds 23,900 jobs (jobless 6.4%), Canada's Ivey PMI
55.8 (four-month low), S&P 500 −1.47% to 7,297 with the Dow down 396, US consumer
sentiment 55.7 (10-month high), Nikkei −2.70% to 59,944.73 (below 60,000) — and the
numbers bar is rebuilt around the new figures. The footer still fits inside the page.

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
