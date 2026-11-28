// main.ts — copy entry.png to MAKEFUN_OUTPUT_DIR and verify the result.
//
// Node 22, standard library only. ES module. No network access.
// The entry image sits next to this file; the output directory comes from
// the MAKEFUN_OUTPUT_DIR environment variable (default: /output).

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);
const JPEG_EOI = Buffer.from([0xff, 0xd9]);

function fail(message) {
  console.error(`main.ts: error: ${message}`);
  process.exit(1);
}

function isJpeg(bytes) {
  return bytes.length >= 3 && bytes.subarray(0, 3).equals(JPEG_MAGIC);
}

function endsWithEoi(bytes) {
  return bytes.length >= 2 && bytes.subarray(bytes.length - 2).equals(JPEG_EOI);
}

function main() {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(scriptDir, "entry.png");

  // Validate the source before copying anything.
  if (!existsSync(sourcePath)) {
    fail(`source entry.png is missing: ${sourcePath}`);
  }
  const sourceStat = statSync(sourcePath);
  if (!sourceStat.isFile()) {
    fail(`source entry.png is not a regular file: ${sourcePath}`);
  }
  if (sourceStat.size === 0) {
    fail("source entry.png is empty");
  }
  const source = readFileSync(sourcePath);
  if (!isJpeg(source)) {
    fail("source entry.png is not a JPEG (expected magic bytes ff d8 ff)");
  }
  if (!endsWithEoi(source)) {
    fail("source entry.png does not end with the JPEG end marker ff d9");
  }

  // Copy to the output directory.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputPath = join(outputDir, "entry.png");
  try {
    copyFileSync(sourcePath, outputPath);
  } catch (error) {
    fail(`could not copy entry.png to ${outputPath}: ${error.message}`);
  }

  // Verify the output before exiting.
  if (!existsSync(outputPath)) {
    fail(`output file was not created: ${outputPath}`);
  }
  const outputStat = statSync(outputPath);
  if (!outputStat.isFile()) {
    fail(`output is not a regular file: ${outputPath}`);
  }
  if (outputStat.size === 0) {
    fail(`output file is empty: ${outputPath}`);
  }
  if (outputStat.size > MAX_BYTES) {
    fail(
      `output file is ${outputStat.size} bytes, over the 1048576 byte limit: ${outputPath}`,
    );
  }
  const output = readFileSync(outputPath);
  if (!isJpeg(output)) {
    fail("output file is not a JPEG (expected magic bytes ff d8 ff)");
  }
  if (!endsWithEoi(output)) {
    fail("output file does not end with the JPEG end marker ff d9");
  }
  if (!output.equals(source)) {
    fail("output bytes differ from source entry.png");
  }

  console.log(`main.ts: wrote ${outputPath} (${outputStat.size} bytes, verified)`);
}

main();
