/**
 * Builds Villa-Paraiso-Brochure.pdf from print/brochure.html.
 *
 * Chrome embeds images losslessly (FlateDecode) when given WebP/PNG, which
 * ballooned the PDF to 19 MB. Feeding it JPEG lets Chrome use DCTDecode and
 * the same five pages come out at ~1.3 MB, so the JPEG derivatives below are
 * generated first on purpose — they are not a mistake.
 */
import { mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const SRC = path.join(root, "public", "media");
const OUT = path.join(root, "print", "img");
const PDF = path.join(root, "Villa-Paraiso-Brochure.pdf");
const HTML = path.join(root, "print", "brochure.html");

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const CHROME = CHROME_CANDIDATES.find((p) => existsSync(p));

if (!CHROME) {
  console.error("Neither Chrome nor Edge was found; cannot print the brochure.");
  process.exit(1);
}

// slug -> [width, jpeg quality, source width]
const IMAGES = {
  vp005: [1600, 84], // cover
  vp023: [1400, 82], // page 2 band
  vp007: [1400, 82], // page 5 band
  vp010: [1200, 82], // page 6 endband
  vp014: [800, 80],
  vp034: [800, 80],
  vp022: [800, 80],
  vp024: [800, 80],
  vp011: [800, 80],
  vp036: [800, 80],
  vp017: [800, 80],
  vp013: [800, 80],
  vp009: [800, 80],
};

await mkdir(OUT, { recursive: true });

for (const [slug, [width, quality, srcWidth = 2000]] of Object.entries(IMAGES)) {
  await sharp(path.join(SRC, `${slug}-${srcWidth}.webp`))
    .resize({ width })
    .jpeg({ quality, mozjpeg: true })
    .toFile(path.join(OUT, `${slug}.jpg`));
}

// The plans are line art on white with wide margins. Trimming them lets the
// drawing fill the page at twice the size, and quality 92 keeps the room
// labels crisp where 80 would soften their edges.
for (const slug of ["floor-ground", "floor-first"]) {
  await sharp(path.join(SRC, `${slug}-3000.webp`))
    .trim({ threshold: 12 })
    .resize({ width: 1800 })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(OUT, `${slug}.jpg`));
}

const uri = `file:///${HTML.replace(/\\/g, "/")}`;
execFileSync(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--allow-file-access-from-files",
    "--virtual-time-budget=14000",
    "--no-pdf-header-footer",
    `--print-to-pdf=${PDF}`,
    uri,
  ],
  { stdio: "ignore" },
);

console.log(`Brochure written: ${PDF}`);
