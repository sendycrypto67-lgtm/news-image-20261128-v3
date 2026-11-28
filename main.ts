// main.ts — entry for make.fun bounty news-image-20261128 (v3).
//
// Copies the pre-rendered 1024x1024 JPEG broadsheet (entry.png, sitting
// next to this file) into the make.fun output directory. Node 22 standard
// library only: no network access, no extra dependencies, deterministic
// output — the copied file is byte-identical to the source every run.
//
// Contract:
//   - Output directory: $MAKEFUN_OUTPUT_DIR, or /output when unset/empty.
//   - Output file:      <output dir>/entry.png
//   - Exit code 0 on success; any validation failure exits non-zero with
//     a clear "main.ts: error: ..." message on stderr.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB image limit for this bounty.
const JPEG_MAGIC = [0xff, 0xd8, 0xff];
const JPEG_END = [0xff, 0xd9];

function fail(message: string): never {
  console.error(`main.ts: error: ${message}`);
  process.exit(1);
}

function failIf(condition: boolean, message: string): void {
  if (condition) fail(message);
}

function checkJpegBytes(bytes: Buffer, label: string): void {
  failIf(bytes.length === 0, `${label} is empty`);
  failIf(bytes.length > MAX_BYTES, `${label} is ${bytes.length} bytes, over the 1,048,576 byte limit`);
  failIf(
    !JPEG_MAGIC.every((byte, index) => bytes[index] === byte),
    `${label} does not start with the JPEG magic bytes ff d8 ff`
  );
  failIf(
    !JPEG_END.every((byte, index) => bytes[bytes.length - JPEG_END.length + index] === byte),
    `${label} does not end with the JPEG end marker ff d9`
  );
}

function main(): void {
  // .ts files run as ES modules under Node's type stripping, so __dirname
  // does not exist; derive the script directory from the module URL.
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const sourcePath = path.join(scriptDir, "entry.png");

  // --- Validate the source before touching anything. ---
  let sourceStat: fs.Stats;
  try {
    sourceStat = fs.statSync(sourcePath);
  } catch {
    fail(`source entry.png not found at ${sourcePath}`);
  }
  failIf(!sourceStat.isFile(), `source entry.png at ${sourcePath} is not a regular file`);
  failIf(sourceStat.size === 0, "source entry.png is empty");
  failIf(
    sourceStat.size > MAX_BYTES,
    `source entry.png is ${sourceStat.size} bytes, over the 1,048,576 byte limit`
  );

  let sourceBytes: Buffer;
  try {
    sourceBytes = fs.readFileSync(sourcePath);
  } catch (error) {
    fail(`could not read source entry.png: ${(error as Error).message}`);
  }
  checkJpegBytes(sourceBytes, "source entry.png");

  // --- Resolve the output directory and write the copy. ---
  const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outputDir = rawOutputDir && rawOutputDir.trim() !== "" ? rawOutputDir : "/output";
  const outputPath = path.join(outputDir, "entry.png");

  try {
    fs.mkdirSync(outputDir, { recursive: true });
  } catch (error) {
    fail(`could not create output directory ${outputDir}: ${(error as Error).message}`);
  }

  try {
    fs.writeFileSync(outputPath, sourceBytes);
  } catch (error) {
    fail(`could not write ${outputPath}: ${(error as Error).message}`);
  }

  // --- Validate the output: byte-identical to the source, and a valid JPEG. ---
  let outputStat: fs.Stats;
  try {
    outputStat = fs.statSync(outputPath);
  } catch (error) {
    fail(`could not stat output ${outputPath}: ${(error as Error).message}`);
  }
  failIf(!outputStat.isFile(), `output ${outputPath} is not a regular file`);
  failIf(
    outputStat.size !== sourceBytes.length,
    `output ${outputPath} is ${outputStat.size} bytes, expected ${sourceBytes.length}`
  );
  let outputBytes: Buffer;
  try {
    outputBytes = fs.readFileSync(outputPath);
  } catch (error) {
    fail(`could not read back output ${outputPath}: ${(error as Error).message}`);
  }
  failIf(
    !outputBytes.equals(sourceBytes),
    `output ${outputPath} is not byte-identical to source entry.png`
  );
  checkJpegBytes(outputBytes, `output ${outputPath}`);

  console.log(`main.ts: wrote ${outputPath} (${outputBytes.length} bytes)`);
}

main();
