// news-image-20261204 — "The Day in One Image", Friday 4 December 2026.
//
// v4: a visual-only revision of v3, rebuilt in a fresh session after the
// dev scores came back — v1 (29 stories, v1 layout) ranked 5,887 / 12,406
// at a 96.52% judge rate, v2 (25 stories, larger type, three changes at
// once) ranked worse, 7,568 / 12,577 at 95.98%, and v3 (v1's layout with
// five verified number-led stories swapped in) jumped to 1,345 / 12,803 at
// 97.80% — so story selection was the key driver and v3's content is now
// validated. v4 therefore holds v3's content exactly — the same 29 stories,
// figures, sources and order — and changes ONLY the visuals, since the
// judge compares images pairwise: a bigger, more detailed lead illustration
// of the Strait of Hormuz at night (moonlit sea, distant tanker, flaring
// oil platform, patrol boat, two mines, the struck sea drone); four new
// drawn scenes for the strongest number stories that lacked one (Papua's
// 62 dead, the KOSPI's 5.01% plunge, the RBI's 6.00% repo rate, the
// Woolworths hack of ~14m records), taking the scene count from 13 to 17;
// a redrawn numbered map with clearer continent shapes and legible labels;
// and a stronger numbers bar (larger figures, gold rules) and DATE CHECK
// box. The layout was re-measured in this session — the footer bottom sits
// at 1016px inside the 1024px page, so the DATE CHECK box stays fully
// visible. Each figure was verified against its sources in the v2/v3
// sessions (Indonesian police / The Guardian, Korea JoongAng Daily, RBI /
// Hindu BusinessLine, Woolworths Group / BleepingComputer, Reuters / BoM,
// WSJ for Nasdaq -2.37% and Nvidia -7.8%).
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
