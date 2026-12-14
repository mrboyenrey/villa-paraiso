/**
 * Single source of truth for the Villa Paraiso listing.
 * Copy is Max Bruhn's approved property description (September 2026 brief);
 * photography is the supplied 38-frame set, slugs vp001-vp038.
 * Image slugs map to /public/media/<slug>-<width>.webp.
 */

export const site = {
  name: "Villa Paraíso",
  url: "https://villaparaisomarbella.com",
  description:
    "A contemporary four-bedroom villa on a 2,100 m² plot in El Paraíso, in a quiet cul-de-sac of just seven homes — 430 m² built plus a basement, a 15-metre heated pool and sea views from the master suite.",
};

export const property = {
  name: "Villa Paraíso",
  reference: "VP-001",
  filmFile: "tour.mp4",
  brochureFile: "brochure.pdf",
  schemaType: "House",
  propertyType: "Detached villa",

  development: "El Paraíso",
  complex: "New Golden Mile",
  area: "New Golden Mile",
  town: "Marbella",
  region: "Andalucía, Spain",
  locationLine: "El Paraíso · New Golden Mile · Between Marbella and Estepona",

  price: "€3,700,000",
  priceQualifier: "Price guide",

  bedrooms: 4,
  bathrooms: 4,
  totalArea: 430,
  plotArea: 2100,
  poolLength: 15,
  built: null,

  heroSpecs: ["4 bedrooms", "4 bathrooms", "430 m² built", "2,100 m² plot"],

  intro:
    "Villa Paraíso is a contemporary four-bedroom home on a 2,100 m² plot in El Paraíso, at the end of a quiet cul-de-sac in a private group of just seven homes. The large plot gives space and privacy, and the location is hard to match on the New Golden Mile. The beach, restaurants, schools and the tennis club are all within walking distance.",

  body: [
    "The villa has 430 m² of built area plus a basement. On the ground floor, the open-plan living area and kitchen, with its island, open through full-height glass doors onto the pool terrace. Beyond are a sunken outdoor lounge and a wide lawn lined with mature palms. Three of the bedrooms are also on this level. The master suite takes up the first floor, with sea views, a freestanding bath and a walk-in dressing room.",
    "The 15-metre heated pool sits at the centre of the garden. The house also has air conditioning, underfloor heating and a smart home system.",
    "An international school and a new tennis and padel club are close by. For a family, Villa Paraíso gives real space without giving up everyday convenience.",
  ],

  locationIntro:
    "El Paraíso lies between Marbella and Estepona. Puerto Banús and Nueva Andalucía are five minutes away, Marbella ten and Estepona twenty.",

  /** Short introduction supplied by the client — used for the vault listing card. */
  shortIntro:
    "Villa Paraíso is a contemporary four-bedroom home on a 2,100 m² plot in El Paraíso, in a quiet cul-de-sac of just seven homes. It has 430 m² of built area plus a basement, a 15-metre heated pool and sea views from the master suite. The beach, schools, restaurants and the tennis club are all within walking distance.",
};

export const specs = [
  { label: "Bedrooms", value: String(property.bedrooms) },
  { label: "Bathrooms", value: String(property.bathrooms) },
  { label: "Built", value: `${property.totalArea} m²` },
  { label: "Plot", value: `${property.plotArea.toLocaleString("en-GB")} m²` },
  { label: "Pool", value: `${property.poolLength} m heated` },
];

export const highlights = [
  "Private cul-de-sac in a small group of only 7 houses",
  "Sea views from the first-floor master suite",
  "Large plot with a wide lawn, mature palms and a sunken outdoor lounge",
  "Open-plan living and kitchen opening directly onto the pool terrace",
  "Master suite with a freestanding bath and a walk-in dressing room",
  "Air conditioning, underfloor heating and a smart home system",
  "Walking distance to the beach, restaurants, cafés, schools, gyms and the tennis club",
  "Close to an international school and a new tennis and padel club; 5 minutes to Puerto Banús",
];

export const amenities = [
  { name: "Puerto Banús · Nueva Andalucía", detail: "Five minutes away" },
  { name: "Marbella", detail: "Ten minutes" },
  { name: "Estepona", detail: "Twenty minutes" },
  { name: "Beach & restaurants", detail: "Within walking distance" },
  { name: "Schools, cafés & gyms", detail: "Within walking distance" },
  { name: "International school · tennis & padel", detail: "Close by" },
];

/** Hero slideshow — sequential, slow crossfade. */
export const heroSlides = [
  { slug: "vp006", alt: "Aerial view of Villa Paraíso at golden hour, with the coast beyond" },
  { slug: "vp005", alt: "The villa and its pool seen from the garden, framed by palms" },
  { slug: "vp014", alt: "Living room with full-height glass and sea views" },
  { slug: "vp034", alt: "Kitchen island open to the pool terrace" },
];

export type GalleryCategory =
  | "Living & dining"
  | "Kitchen"
  | "Bedrooms"
  | "Bathrooms"
  | "Terraces & pool"
  | "Garden & exterior";

export const gallery: { category: GalleryCategory; slug: string; alt: string }[] = [
  { category: "Living & dining", slug: "vp014", alt: "Living room with full-height glass and sea views" },
  { category: "Living & dining", slug: "vp016", alt: "Living and dining area with a timber slat wall" },
  { category: "Living & dining", slug: "vp035", alt: "Living room with a media wall" },
  { category: "Living & dining", slug: "vp003", alt: "Entrance hall with a bonsai and a glass wall to the gym" },
  { category: "Living & dining", slug: "vp020", alt: "Floating staircase to the master suite" },

  { category: "Kitchen", slug: "vp034", alt: "Kitchen island open to the pool terrace" },
  { category: "Kitchen", slug: "vp036", alt: "Kitchen island with the dining area and pool beyond" },

  { category: "Bedrooms", slug: "vp022", alt: "Master bedroom with terrace access" },
  { category: "Bedrooms", slug: "vp021", alt: "Walk-in dressing room in the master suite" },
  { category: "Bedrooms", slug: "vp017", alt: "Bedroom opening onto the terrace, with sea views" },
  { category: "Bedrooms", slug: "vp018", alt: "Bedroom with framed artwork and garden outlook" },
  { category: "Bedrooms", slug: "vp025", alt: "Bedroom with a large artwork and terrace doors" },

  { category: "Bathrooms", slug: "vp024", alt: "Freestanding bath with sea views" },
  { category: "Bathrooms", slug: "vp015", alt: "Guest bathroom finished in dark stone" },

  { category: "Terraces & pool", slug: "vp023", alt: "The 15-metre heated pool and the lawn beyond" },
  { category: "Terraces & pool", slug: "vp011", alt: "Sun loungers on the pool terrace" },
  { category: "Terraces & pool", slug: "vp013", alt: "The pool surrounded by palms, with outdoor seating" },
  { category: "Terraces & pool", slug: "vp012", alt: "Covered outdoor dining area with a green sofa" },
  { category: "Terraces & pool", slug: "vp019", alt: "Pool terrace seen from the house, with lounge chairs" },

  { category: "Garden & exterior", slug: "vp005", alt: "The villa and its pool seen from the garden, framed by palms" },
  { category: "Garden & exterior", slug: "vp006", alt: "Aerial view of Villa Paraíso at golden hour, with the coast beyond" },
  { category: "Garden & exterior", slug: "vp009", alt: "The white facade across the front lawn" },
  { category: "Garden & exterior", slug: "vp010", alt: "Villa Paraíso and its pool in the afternoon sun" },
  { category: "Garden & exterior", slug: "vp002", alt: "Aerial view of the villa and its pool at dusk" },
  { category: "Garden & exterior", slug: "vp004", alt: "Aerial view of the roof, pool and lawns" },
  { category: "Garden & exterior", slug: "vp028", alt: "Courtyard with a bonsai and full-height glazing" },
  { category: "Garden & exterior", slug: "vp031", alt: "Passage beside the house beneath a pergola" },
  { category: "Garden & exterior", slug: "vp032", alt: "Mature palms in the garden" },
  { category: "Garden & exterior", slug: "vp037", alt: "The garden looking out over the neighbouring palms" },
  { category: "Garden & exterior", slug: "vp038", alt: "The white facade and mature palms" },
];

export const categories: GalleryCategory[] = [
  "Living & dining",
  "Kitchen",
  "Bedrooms",
  "Bathrooms",
  "Terraces & pool",
  "Garden & exterior",
];

/** Stills used by the film section and page until the property video arrives. */
export const filmStills = ["vp006", "vp014", "vp023", "vp034", "vp022", "vp036", "vp010"];

/** Floor plans rasterised from the architect's PDFs (Integral, Sept & Dec 2026). */
export const floorPlans = [
  {
    label: "Ground floor",
    slug: "floor-ground",
    alt: "Ground floor plan showing the open-plan living and dining area, kitchen, three bedrooms, two bathrooms, entrance hall, study, covered terrace and the pool",
  },
  {
    label: "First floor",
    slug: "floor-first",
    alt: "First floor plan showing the master bedroom, walk-in dressing room, en-suite bathroom, terrace and roof terrace",
  },
];

export const planWidths = [900, 1500, 2200, 3000];

export const imageWidths = [640, 1280, 2000];

export const media = (slug: string, width: number) => `/media/${slug}-${width}.webp`;

export const srcset = (slug: string, widths: number[] = imageWidths) =>
  widths.map((w) => `${media(slug, w)} ${w}w`).join(", ");