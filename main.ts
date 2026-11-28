// SPDX-License-Identifier: MIT
// news-image-20261128 v3: one image summing up Saturday 28 November 2026.
// Node 22, standard library only, no network. The image is entry.png
// beside this file (JPEG bytes, named entry.png as the rules require);
// the program copies it unchanged to the output directory, then verifies
// the copy before exiting so a silent partial or corrupted write can
// never pass as a successful run.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Two runs write byte-identical output.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576; // competition limit: image at most 1 MiB
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const outPath = join(outDir, 'entry.png');

function fail(message) {
  console.error(`main.ts: error: ${message}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

// Validate the source before copying, so a missing or damaged
// entry.png fails fast with a clear message instead of a stack trace.
let sourceBytes;
try {
  sourceBytes = readFileSync(source);
} catch {
  fail(`source file ${source.pathname} does not exist or cannot be read`);
}
if (sourceBytes.length === 0) fail('source entry.png is empty');
if (!sourceBytes.subarray(0, 3).equals(JPEG_MAGIC)) {
  fail('source entry.png does not start with the JPEG magic bytes ff d8 ff');
}
if (!sourceBytes.subarray(-2).equals(Buffer.from([0xff, 0xd9]))) {
  fail('source entry.png does not end with the JPEG end marker ff d9');
}

copyFileSync(source, outPath);

// Verify the output instead of trusting the copy.
let stat;
try {
  stat = statSync(outPath);
} catch {
  fail(`output file ${outPath} does not exist after copy`);
}
if (!stat.isFile()) fail(`output ${outPath} is not a regular file`);
if (stat.size > MAX_BYTES) {
  fail(`output is ${stat.size} bytes, over the ${MAX_BYTES} byte limit`);
}
if (stat.size === 0) fail('output is empty');

const bytes = readFileSync(outPath);
if (!bytes.subarray(0, 3).equals(JPEG_MAGIC)) {
  fail('output does not start with the JPEG magic bytes ff d8 ff');
}
if (!bytes.subarray(-2).equals(Buffer.from([0xff, 0xd9]))) {
  fail('output does not end with the JPEG end marker ff d9');
}
if (!bytes.equals(readFileSync(source))) {
  fail('output differs from entry.png; the copy is not byte-identical');
}
