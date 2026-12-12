import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.join(process.cwd(), '_source', 'photos');
const OUT = path.join(process.cwd(), 'public', 'media');

const WIDTHS = [640, 1280, 2000];
const HERO_WIDTHS = [2560];
const HERO_SLUGS = new Set(['vp006', 'vp005', 'vp014', 'vp034']);
const OG_SLUG = 'vp005';

const slugOf = (file) =>
  path.basename(file, path.extname(file)).split('_').pop().toLowerCase();

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();

for (const file of files) {
  const slug = slugOf(file);
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  const widths = HERO_SLUGS.has(slug) ? [...WIDTHS, ...HERO_WIDTHS] : WIDTHS;

  for (const width of widths) {
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width >= 2000 ? 66 : 72, effort: 5 })
      .toFile(path.join(OUT, `${slug}-${width}.webp`));
  }

  console.log(`  ${slug}  ${meta.width}x${meta.height}`);
}

await sharp(path.join(SRC, files.find((f) => slugOf(f) === OG_SLUG)))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82 })
  .toFile(path.join(OUT, 'og.jpg'));

console.log(`\n${files.length} photographs, ${WIDTHS.length + HERO_WIDTHS.length} widths, og.jpg written`);
