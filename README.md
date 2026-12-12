# Villa Paraíso

Single-property microsite for Villa Paraíso, El Paraíso on the New Golden Mile,
between Marbella and Estepona — marketed by The Only Standard and listed in
The Property Vault.

Live at **https://villaparaisomarbella.com**

This is the second site built from the Penthouse Hibiscus template. The design,
section order and pipeline are identical; only the content, photography and the
handful of constants listed under *Using this as a template* below change.

## Stack

Astro (static) + Tailwind CSS v4 + `sharp` for image encoding. No database,
no backend, no client framework.

## Content

Copy is Max Bruhn's approved property description (December 2026 brief).
Photography is the supplied 38-frame set, encoded to WebP at 640/1280/2000
(plus 2560 for the four hero shots). Thirty frames are used in the gallery —
the remainder are the empty basement rooms and the garage shots.

**All listing data lives in one file:** [`src/data/property.ts`](src/data/property.ts).

| Fact | Value |
|---|---|
| Reference | VP-001 |
| Price | €3,700,000 · Price guide |
| Bedrooms / bathrooms | 4 / 4 |
| Built / plot | 430 m² / 2,100 m² |
| Pool | 15 m, heated |

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server on :4321 |
| `npm run images` | Re-encode photography from `_source/photos` |
| `npm run plans` | Crop and resize the floor plans from `_source/plans` |
| `npm run build` | Images + plans + production build into `dist/` |
| `npm run brochure` | Build `Villa-Paraiso-Brochure.pdf` |
| `npm run listing` | Build `listing/import.json` for the property vault |
| `npm run preview` | Serve `dist/` locally |

## The film

Max's property video has not been delivered yet. The `/video/` page currently
runs an animated stills sequence (slow Ken Burns, seven frames).

To switch it to the real film: drop the file in at `public/media/tour.mp4` and
rebuild. Both the film page and the hero enhancement check for that file at
build time and switch over automatically — nothing else to change.

## Notes

- No contact details anywhere on the site, by client instruction. The viewings
  section reads "Contact your chosen real estate agent…". There is no form, no
  `mailto:` and no address in the markup.
- Mobile never loads a hero video; the four photographs carry the hero. Video
  is also skipped for `prefers-reduced-motion` and `Save-Data`.
- Reveal animations only apply once JS is confirmed, so content is never hidden
  without it.
- The gallery holds 30 photographs: keep the count divisible by 3 and by 2, or
  the final grid row shows stone-coloured gaps.

## Using this as a template

For the next listing, copy the project and change only:

| File | What |
|---|---|
| `src/data/property.ts` | All content, prices, specs, gallery alts and categories |
| `public/media/` | Photography and floor plan derivatives |
| `astro.config.mjs` | `site:` |
| `scripts/optimise.mjs` | `HERO_SLUGS`, `OG_SLUG` |
| `scripts/make-plans.mjs` | Plan filenames and crop fractions |
| `scripts/vault-listing.mjs` | Reference, title, price, location, media base |
| `print/brochure.html` | Brochure copy and images |
| `print/build.mjs` | Image map and PDF filename |
| `src/components/Feature.astro` | The one per-listing heading (here, "A floor of its own.") |
| `src/components/Location.astro` | Map query and figure |
| `README.md`, `DEPLOYMENT.md` | Name, domain, paths |

See [DEPLOYMENT.md](DEPLOYMENT.md) for release and rollback.