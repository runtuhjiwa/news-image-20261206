/**
 * news-image-20261206 — "THE WORLD — Sunday, 6 December 2026"
 *
 * The entry is a single 1024x1024 newspaper front page (entry.png) that sums
 * up the world's news of Sunday 6 December 2026. This program checks the
 * image against the competition's limits and copies it, byte for byte, to
 * the output directory. Node 22+, standard library only, no network.
 *
 * Usage:
 *   MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * The output directory defaults to /output when MAKEFUN_OUTPUT_DIR is unset.
 * The program is deterministic: two runs write identical bytes.
 */

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const IMAGE = new URL("./entry.png", import.meta.url);
const MAX_BYTES = 1_048_576;
const WIDTH = 1024;
const HEIGHT = 1024;

// A PNG file starts with these eight bytes.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

/** Read entry.png and check it is a 1024x1024 PNG under the 1 MiB cap. */
function checkImage(): Buffer {
  const info = statSync(IMAGE, { throwIfNoEntry: false });
  if (!info) die("entry.png is missing from the repository");
  if (info.size > MAX_BYTES) {
    die(`entry.png is ${info.size} bytes, over the 1 MiB limit (${MAX_BYTES})`);
  }

  const bytes = readFileSync(IMAGE);
  if (bytes.length < 33) die("entry.png is too short to be a PNG file");
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (bytes[i] !== PNG_MAGIC[i]) die("entry.png is not a PNG file (bad signature)");
  }

  // The IHDR chunk follows the 8-byte signature: 4-byte length, "IHDR",
  // then width and height as 4-byte big-endian integers.
  if (bytes.readUInt32BE(8) !== 13) die("entry.png has a malformed IHDR chunk");
  if (bytes.toString("ascii", 12, 16) !== "IHDR") die("entry.png has no IHDR chunk");
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== WIDTH || height !== HEIGHT) {
    die(`entry.png is ${width}x${height}, expected ${WIDTH}x${HEIGHT}`);
  }

  // A whole PNG ends with the 12-byte IEND chunk: length 0, "IEND",
  // and the fixed CRC AE 42 60 82. Without it the gate calls the file
  // truncated, so check it here before the copy.
  const iend = [0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82];
  const tail = bytes.subarray(bytes.length - 12);
  for (let i = 0; i < iend.length; i++) {
    if (tail[i] !== iend[i]) die("entry.png has no IEND chunk at the end (truncated PNG)");
  }
  return bytes;
}

function main(): void {
  const bytes = checkImage();

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.png");
  copyFileSync(IMAGE, dest);

  // The copy must be byte-identical: the gate judges exactly these bytes.
  const copied = readFileSync(dest);
  if (!copied.equals(bytes)) die("copied entry.png differs from the source");

  console.log(`ok: entry.png (${WIDTH}x${HEIGHT}, ${bytes.length} bytes) -> ${dest}`);
}

main();
