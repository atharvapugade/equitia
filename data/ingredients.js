export const SKIN_CONCERNS = [
  {
    slug: "dry-skin",
    name: "Dry Skin",
    shortLabel: "Hydration & Seal",
    description:
      "Glycerin-rich gentle washes and non-oily nourishing creams that help seal moisture and support a resilient skin barrier.",
    routineTip: "Lock in hydration with a fast-absorbing serum followed by Beauty Benefit Cream.",
    image: "/images/og/concern-dry.avif",
  },
  {
    slug: "oily-skin",
    name: "Oily Skin",
    shortLabel: "Oil Balance",
    description:
      "Non-oily, pH-balanced formulations with Salicylic Acid, Zinc PCA, and Niacinamide to regulate excess sebum without stripping.",
    routineTip: "Choose lightweight, water-based cleansers and serums that finish clean and matte.",
    image: "/images/og/concern-oily.png",
  },
  {
    slug: "dark-spots-pigmentation",
    name: "Dark Spots & Pigmentation",
    shortLabel: "Tone & Radiance",
    description:
      "Synergistic Kojic Acid, Alpha Arbutin, Vitamin C, and L-Glutathione formulas designed to brighten dull tone and fade post-acne marks.",
    routineTip: "Layer Brightening Face Serum beneath Beauty Benefit Cream after cleansing.",
    image: "/images/og/concern-darkspots.jpg",
  },
  {
    slug: "acne-prone-skin",
    name: "Acne-Prone Skin",
    shortLabel: "Acne Care",
    description:
      "Targeted BHA, LHA, and Tea Tree Oil equations that dissolve pore congestion, calm visible redness, and keep breakouts in check.",
    routineTip: "Pair Anti Acne Face Cleanser with Anti Acne Face Serum for balanced pore clarity.",
    image: "/images/og/concern-acne.webp",
  },
  {
    slug: "wrinkles-fine-lines",
    name: "Wrinkles / Fine Lines",
    shortLabel: "Antioxidant Defense",
    description:
      "Antioxidant protection powered by Vitamin C (3-O-Ethyl Ascorbic Acid), Vitamin E, and L-Glutathione to support smoother-looking skin.",
    routineTip: "Daily antioxidant serums and barrier-supporting creams help defend against oxidative stress.",
    image: "/images/og/concern-wrinkle.jpg",
  },
];

export const INGREDIENTS = [
  {
    slug: "salicylic-acid",
    name: "Salicylic Acid",
    subtitle: "Oil-Soluble BHA (2%)",
    role: "Pore-Clarifying Keratolytic",
    summary:
      "An oil-soluble beta hydroxy acid that penetrates inside congested pores to dissolve excess sebum and dead skin buildup, helping prevent blackheads and whiteheads.",
    howEquitiaUsesIt:
      "Paired at 2% with gentle LHA in our Anti Acne Face Cleanser and with Tea Tree Oil in our Anti Acne Face Serum at a skin-friendly pH of 5.5–6.5.",
    productSlugs: ["anti-acne", "anti-acne-2"],
    image: "/images/og/ing-salicylic-300.jpg",
    contain: true,
  },
  {
    slug: "kojic-acid",
    name: "Kojic Acid",
    subtitle: "Brightening & Tone Support",
    role: "Melanin Pathway Support",
    summary:
      "Helps target uneven tone and dark spots by working on the enzyme pathway involved in excess melanin production, leaving skin looking clearer and more luminous.",
    howEquitiaUsesIt:
      "Combined thoughtfully with Alpha Arbutin and Vitamin C across our Brightening & Anti Acne Face Wash, Brightening Face Serum, and Beauty Benefit Cream.",
    productSlugs: ["brightening", "brightening_face_serum", "beauty_benefit_cream"],
    image: "/images/ingredients/kojic-serum-dropper.webp",
  },
  {
    slug: "arbutin",
    name: "Arbutin",
    subtitle: "Alpha Arbutin Complex",
    role: "Gentle Tone Corrector",
    summary:
      "A gentle brightening active that works in tandem with Kojic Acid to help shift uneven pigment appearance from dark to light without harsh sensitization.",
    howEquitiaUsesIt:
      "Featured alongside Vitamin C and L-Glutathione in our Brightening Face Wash, Brightening Face Serum, and Beauty Benefit Cream.",
    productSlugs: ["brightening", "brightening_face_serum", "beauty_benefit_cream"],
    image: "/images/og/ing-arbutin.jpg",
  },
  {
    slug: "niacinamide",
    name: "Niacinamide",
    subtitle: "Vitamin B3 Barrier Support",
    role: "Barrier & Post-Acne Mark Care",
    summary:
      "Supports the skin's natural moisture barrier, helps visibly calm redness, balances surface oiliness, and fades lingering post-acne marks.",
    howEquitiaUsesIt:
      "Included in our Anti Acne Face Cleanser, Anti Acne Face Serum, and Brightening & Anti Acne Face Wash to keep clarifying routines balanced.",
    productSlugs: ["anti-acne", "anti-acne-2", "brightening"],
    image: "/images/ingredients/niacinamide-texture.jpg",
  },
  {
    slug: "vitamin-c",
    name: "Vitamin C",
    subtitle: "3-O-Ethyl Ascorbic Acid & Antioxidant Duo",
    role: "Radiance & Antioxidant Shield",
    summary:
      "Brightens dull complexions and teams up with Vitamin E and L-Glutathione to help prevent surface oil oxidation and support overall skin vitality.",
    howEquitiaUsesIt:
      "Formulated into our Brightening & Anti Acne Face Wash, Brightening Face Serum, and Beauty Benefit Cream.",
    productSlugs: ["brightening", "brightening_face_serum", "beauty_benefit_cream"],
    image: "/images/og/ing-vitamin-c.jpg",
  },
];
