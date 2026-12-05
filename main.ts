// news-image-20261204 — "The Day in One Image", Friday 4 December 2026.
//
// v6: the FINAL version, built in a fresh session after the dev scores
// came back for v1–v5. The scores: v1 (29 stories, v1 layout) 5,887 /
// 12,406 at 96.52%; v2 (25 stories, larger type) 7,568 / 12,577 at
// 95.98% — worse; v3 (v1 layout, five verified number-led stories
// swapped in) 1,345 / 12,803 at 97.80% — by far the best; v4 (v3's
// content with richer visuals: 17 scenes, bigger lead art, redrawn map)
// 2,553 / 13,032 at 97.46% — worse than v3; v5 (v3's layout with a
// second round of number-led swaps: Canada jobs +23,900, Ivey PMI 55.8,
// S&P 500 -1.47%, Michigan sentiment 55.7, Nikkei -2.70%) 8,384 /
// 13,144 at 95.80% — much worse. The second swap round hurt: it added
// repetitive secondary econ data (a third market drop, an obscure PMI)
// and cut variety. The lesson is that number-led stories help only when
// they are the day's distinctive hard news, so v6 RESTORES v3's exact
// story set, layout, type sizes, grid, 13 drawn scenes, map, UTC
// timeline, numbers bar and DATE CHECK box — v3 is the proven best —
// and reverts v5's five swaps (the US arch blocked, France backing
// Tesla driving approval, the BBC licence-fee warning, Wall Street
// all-night trading and Starlink's India norms are back in). The one
// change on top of v3 is a safe legibility polish only: the numbers
// bar gets wider cell padding, brighter labels and a touch more
// letter-spacing, and the DATE CHECK heading gets wider letter-spacing
// with a touch more side padding on its box — no text, figure, story,
// scene or layout position changes, and no height changes. Every
// figure was re-verified against its sources in this session (BLS /
// Reuters for the -6,000 jobs and 4.0% jobless rate; Indonesian police
// / The Guardian and AP for Papua's 62 dead, 69 hurt, 11,111 displaced;
// Korea JoongAng Daily for KOSPI -5.01% to 5,241.55 and Samsung -6.07%;
// RBI / Hindu BusinessLine for the repo rate 5.50% -> 6.00%; Woolworths
// Group for the ~14m-record database; Reuters / BoM for Sydney past
// 41C; WSJ / BBN Times for Nasdaq -2.37% to 24,186.78 and Nvidia
// -7.81% to $138.81; Kyiv's day of mourning for the 13 civilians
// killed on 2–3 December, the figure the mourning was declared on).
//
// The page was laid out as design.html in this repository — flat editorial
// illustration in inline SVG plus broadsheet type — and screenshotted with
// headless Chromium at exactly 1024x1024. This program's only job is to
// hand that finished picture to the grader: copy it byte-for-byte into the
// output directory as entry.png.
//
// The grader runs it offline with a writable /output. To try it locally,
// point MAKEFUN_OUTPUT_DIR at a scratch directory instead:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Because the copy is byte-for-byte, running it twice always writes the
// same bytes, so the output is deterministic. The program also prints the
// SHA-256 of the image it wrote, so two runs can be confirmed identical
// from their logs alone without diffing files.
//
// The program refuses to hand in anything that is not a genuine
// 1024x1024 PNG under the 1 MiB cap: it checks the PNG signature, reads
// the width and height out of the IHDR chunk, and checks the byte size
// before writing.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Every PNG file opens with these eight bytes.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// The competition caps the picture at 1 MiB and 1024 by 1024 pixels.
const SIZE_LIMIT = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// A genuine 1024x1024 broadsheet is never a few hundred bytes. Anything
// under 10 KiB would be a blank or cut-off render that slipped through, so
// refuse it rather than hand in an empty picture.
const SIZE_FLOOR = 10240;

// The picture lives beside this program in the repository.
const SOURCE = join(import.meta.dirname, 'entry.png');

// The grader hands us a writable output directory; locally we fall back
// to ./out so the program can be tried by hand.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, 'out');
const TARGET = join(OUTPUT_DIR, 'entry.png');

function fail(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

const image = existsSync(SOURCE) ? readFileSync(SOURCE) : fail('entry.png is missing from the repository');

if (image.length < SIZE_FLOOR) {
  fail(`entry.png is only ${image.length} bytes, below the ${SIZE_FLOOR}-byte floor`);
}
if (image.length > SIZE_LIMIT) {
  fail(`entry.png is ${image.length} bytes, over the ${SIZE_LIMIT}-byte limit`);
}
if (!image.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('entry.png does not start with the PNG signature');
}

// The IHDR chunk follows the 8-byte signature: 4 bytes of chunk length,
// 4 bytes of the chunk type "IHDR", then width and height as 4-byte
// big-endian integers.
if (image.length < 29 || image.toString('ascii', 12, 16) !== 'IHDR') {
  fail('entry.png has no IHDR chunk where a PNG must carry one');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(TARGET, image);

const sha256 = createHash('sha256').update(image).digest('hex');
console.log(`entry.png: ${width}x${height}, ${image.length} bytes, sha256 ${sha256}`);
console.log(`wrote ${TARGET}`);
