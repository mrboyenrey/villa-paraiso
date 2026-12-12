import sharp from "sharp";
import path from "node:path";

const src = path.join(process.cwd(), "_source", "plans");
const out = path.join(process.cwd(), "public", "media");

/**
 * The architect's sheets are full drawing boards: A3 border, north arrow, scale
 * bar and an Integral title block, with the plan itself floating in the middle.
 * sharp.trim() cannot help (the border touches every edge), so each sheet is
 * cropped by hand to the drawn area plus a small margin. Fractions are of the
 * original raster, so regenerating from a new scale is safe.
 */
const plans = [
  {
    file: "DOC-20260925-WA0030-p1.png", // planta baja
    slug: "floor-ground",
    crop: { left: 0.266, top: 0.341, right: 0.882, bottom: 0.874 },
  },
  {
    file: "DOC-20261205-WA0030-p1.png", // planta alta
    slug: "floor-first",
    crop: { left: 0.343, top: 0.338, right: 0.846, bottom: 0.858 },
  },
];

for (const { file, slug, crop } of plans) {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  const box = {
    left: Math.round(crop.left * meta.width),
    top: Math.round(crop.top * meta.height),
    width: Math.round((crop.right - crop.left) * meta.width),
    height: Math.round((crop.bottom - crop.top) * meta.height),
  };
  const cropped = path.join(src, `${slug}-cropped.png`);
  await sharp(input).flatten({ background: "#ffffff" }).extract(box).toFile(cropped);
  const m = await sharp(cropped).metadata();
  console.log(`${slug}: ${box.width}x${box.height} (${m.width}x${m.height})`);

  for (const w of [900, 1500, 2200, 3000]) {
    await sharp(cropped)
      // ArchiCAD hairlines fade to nothing when downscaled; lift the contrast
      // and sharpen so room labels survive at card size.
      .grayscale()
      .linear(2.2, -280)
      .resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" })
      .sharpen({ sigma: 0.8 })
      .webp({ quality: 88, effort: 6 })
      .toFile(path.join(out, `${slug}-${w}.webp`));
  }
  await sharp(cropped).resize({ width: 1100 }).png().toFile(path.join(src, `${slug}-preview.png`));
}