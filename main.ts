import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// "First Light Yawn" — one tiny ginger kitten, mid-yawn in warm morning
// light. The picture is the entry; this program only delivers it, validated.
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

// Validate first, copy second — the gate rejects anything over the caps,
// so a bad file must fail loudly here instead of shipping silently.
const buf = readFileSync(src);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
if (
  buf.length < 8 ||
  buf[0] !== 0x89 ||
  buf[1] !== 0x50 ||
  buf[2] !== 0x4e ||
  buf[3] !== 0x47
) {
  throw new Error("entry.png is not a valid PNG");
}

// IHDR width/height are big-endian uint32 at offsets 16 and 20.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (buf.length > 1024 * 1024) {
  throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
console.log(`Wrote ${dest} (${width}x${height}, ${buf.length} bytes)`);
