/**
 * Builds the PropertyVault import payload for Villa Paraiso.
 *
 * Reads the gallery straight out of src/data/property.ts so the catalogue and
 * the microsite can never drift apart, and points the gallery at the microsite's
 * WebP derivatives instead of duplicating the photography on the server.
 *
 * Consumed by: php artisan properties:import <file>
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const source = await readFile(path.join(root, "src", "data", "property.ts"), "utf8");

const entry = /\{\s*category:\s*"[^"]+",\s*slug:\s*"(vp\d+)",\s*alt:\s*"([^"]+)"/g;
const gallery = [...source.matchAll(entry)].map(([, slug, alt]) => ({ slug, alt }));
const cover = "vp005";

if (gallery.length === 0) {
  console.error("No gallery entries found in src/data/property.ts");
  process.exit(1);
}

// Cover first, then keep the room-by-room order from the data file.
gallery.sort((a, b) => (a.slug === cover ? -1 : b.slug === cover ? 1 : 0));

const base = "https://villaparaisomarbella.com/media";

const payload = [
  {
    reference: "VP-001",
    title: "Villa Paraíso",
    slug: "villa-paraiso",
    price: "3700000",
    location: "El Paraíso · New Golden Mile · Marbella",
    details: [
      { label: "INT", value: "430" },
      { label: "BEDS", value: "4" },
      { label: "BATHS", value: "4" },
    ],
    url: "https://villaparaisomarbella.com/",
    price_from: false,
    tag: "",
    gallery: gallery.map(({ slug, alt }) => ({
      full: `${base}/${slug}-2000.webp`,
      alt,
      variants: { small: { url: `${base}/${slug}-640.webp` } },
    })),
  },
];

await mkdir(path.join(root, "listing"), { recursive: true });
const out = path.join(root, "listing", "import.json");
await writeFile(out, JSON.stringify(payload, null, 2));

console.log(`Wrote ${out}`);
console.log(`  property: ${payload[0].title} (${payload[0].reference})`);
console.log(`  gallery : ${payload[0].gallery.length} images, cover ${cover}`);