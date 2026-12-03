export const CATEGORIES = [
  {
    slug: "cleansers",
    name: "Face Cleansers",
    description: "pH-balanced cleansers with Salicylic Acid, LHA, and brightening actives.",
    image: "/images/products/anti-acne-cleanser-main.jpg",
    isStudioBottle: true,
  },
  {
    slug: "serums",
    name: "Face Serums",
    description: "Lightweight, fast-absorbing concentrates for clarity and radiance.",
    image: "/images/products/brightening-serum-main.jpg",
    isStudioBottle: true,
  },
  {
    slug: "moisturizers",
    name: "Moisturizers & Creams",
    description: "Non-oily daily seal formulas for tone support and nourishment.",
    image: "/images/products/beauty-benefit-cream-main.jpg",
    isStudioBottle: true,
  },
  {
    slug: "hair-care",
    name: "Hair Care",
    description: "Quick-drying, sweat-resistant gray coverage for hair, beard, and mustache.",
    image: "/images/products/insta-gray-touch-up-main.jpg",
    isStudioBottle: true,
  },
];

export const PRODUCTS = [
  {
    id: 98,
    slug: "anti-acne",
    name: "Anti Acne Face Cleanser",
    category: "Face Cleansers",
    categorySlug: "cleansers",
    clinicalEquation: "Salicylic Acid 2% + LHA 2%",
    shortDescription:
      "A high-performance exfoliating cleanser with 2% Salicylic Acid and 2% LHA to clear congested pores gently without harshness.",
    price: 280,
    size: "100 ml",
    rating: 4.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: ["acne-prone-skin", "oily-skin"],
    ingredientSlugs: ["salicylic-acid", "niacinamide"],
    badges: ["pH 5.5–6.5", "Paraben Free"],
    images: [
      { src: "/images/products/anti-acne-cleanser-main.jpg", alt: "Equitia Anti Acne Face Cleanser 100 ml bottle" },
      { src: "/images/products/anti-acne-cleanser-1.jpg", alt: "Anti Acne Face Cleanser key benefits overview" },
      { src: "/images/products/anti-acne-cleanser-2.jpg", alt: "Salicylic Acid 2% and LHA 2% dual exfoliation details" },
      { src: "/images/products/anti-acne-cleanser-3.jpg", alt: "Anti Acne Face Cleanser pH balanced formula highlights" },
      { src: "/images/products/anti-acne-cleanser-4.jpg", alt: "Anti Acne Face Cleanser texture and usage guide" },
    ],
    highlights: [
      {
        title: "Salicylic Acid (2%)",
        text: "Oil-soluble BHA that penetrates pores to dissolve dead skin cells and help prevent blackheads and whiteheads.",
      },
      {
        title: "LHA (2%)",
        text: "Larger molecular size derivative of Salicylic Acid that gently exfoliates the skin's surface while minimizing irritation.",
      },
    ],
    howItWorks:
      "2% BHA penetrates deep into pores to dissolve oil plugs, while 2% LHA provides controlled surface exfoliation to support clearer-looking skin without excessive dryness.",
    textureAndFeel:
      "Balanced exfoliating gel feel designed for daily acne-prone and oily skin routines without typical harsh stripping.",
    details: "pH 5.5–6.5 • Paraben free • 100 ml",
    fullIngredients:
      "Water, EDTA, Glycerin, Allantoin, Propylene Glycol, CAPB, Carbopol, Zinc PCA, Salicylic Acid, Niacinamide, Citric Acid, Sodium Hydroxide, Phenoxyethanol, Decyl Glucoside, Aloe Vera Extract, Glycolic Acid, TEA, Betaine, Butylene Glycol, SLES, CDEA.",
    usageInstructions: [
      "Wet your face with lukewarm water and take a small coin-sized amount.",
      "Gently massage across damp skin for 30–45 seconds, focusing on congestion-prone areas.",
      "Rinse thoroughly and pat dry with a clean towel. Follow with a light serum or moisturizer.",
      "Review the full ingredient list and perform a patch test before first full application.",
    ],
    faqs: [
      {
        q: "What is the pH level of the Anti Acne Face Cleanser?",
        a: "It is formulated within a skin-compatible pH range of 5.5–6.5 and is paraben free.",
      },
      {
        q: "How do Salicylic Acid and LHA work together?",
        a: "2% Salicylic Acid penetrates oil-filled pores while 2% LHA works gently on the surface to reduce visible irritation.",
      },
      {
        q: "Who is this cleanser suited for?",
        a: "It is designed for skin prone to oiliness, blackheads, whiteheads, and persistent congestion.",
      },
    ],
    wcPermalink: "https://equitia.in/product/anti-acne/",
  },
  {
    id: 97,
    slug: "anti-acne-2",
    name: "Anti Acne Face Serum",
    category: "Face Serums",
    categorySlug: "serums",
    clinicalEquation: "Salicylic Acid 2% + Tea Tree Oil",
    shortDescription:
      "Targeted non-oily anti-acne serum pairing 2% Salicylic Acid and Tea Tree Oil to clarify pores, calm inflammation, and refine texture.",
    price: 352,
    size: "30 ml",
    rating: 4.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: ["acne-prone-skin", "oily-skin"],
    ingredientSlugs: ["salicylic-acid", "niacinamide"],
    badges: ["pH 5.5–6.5", "Fragrance Free", "Paraben & Sulfate Free"],
    images: [
      { src: "/images/products/anti-acne-serum-main.jpg", alt: "Equitia Anti Acne Face Serum 30 ml dropper bottle" },
      { src: "/images/products/anti-acne-serum-1.jpg", alt: "Anti Acne Face Serum clinical equation overview" },
      { src: "/images/products/anti-acne-serum-2.jpg", alt: "Salicylic Acid and Tea Tree Oil benefits" },
      { src: "/images/products/anti-acne-serum-3.jpg", alt: "Anti Acne Face Serum oil control and texture refinement" },
      { src: "/images/products/anti-acne-serum-4.jpg", alt: "Anti Acne Face Serum clean formulation details" },
    ],
    highlights: [
      {
        title: "Salicylic Acid (2%)",
        text: "Dissolves oil plugs and helps prevent blackheads by acting as a targeted keratolytic agent.",
      },
      {
        title: "Tea Tree Oil",
        text: "Contains Terpinen-4-ol to target acne-causing bacteria and help calm visible redness and inflammation.",
      },
      {
        title: "Balanced Oil Control",
        text: "Includes Niacinamide and Zinc PCA to support oil balance and smoother skin texture.",
      },
    ],
    howItWorks:
      "2% Salicylic Acid clears pore congestion while Tea Tree Oil provides natural antibacterial support to soothe active blemishes and help refine skin texture.",
    textureAndFeel:
      "Lightweight, non-oily finish that absorbs cleanly without leaving greasy residue.",
    details: "pH 5.5–6.5 • Fragrance free, Paraben free & Sulfate free • 30 ml",
    fullIngredients:
      "Water, EDTA, Glycerin, Xanthan Gum, Propylene Glycol, Niacinamide, Salicylic Acid, Zinc PCA, Triethanolamine, Polysorbate 80, Sodium Benzoate, Phenoxyethanol.",
    usageInstructions: [
      "After cleansing and patting skin dry, dispense 2–3 drops onto fingertips.",
      "Gently press and smooth evenly over blemish-prone areas or the full face.",
      "Allow to absorb before sealing with a non-comedogenic moisturizer and daytime sun protection.",
      "Perform a patch test prior to regular use.",
    ],
    faqs: [
      {
        q: "Does the Anti Acne Face Serum contain added fragrance or sulfates?",
        a: "No, it is formulated to be fragrance free, paraben free, and sulfate free with a pH of 5.5–6.5.",
      },
      {
        q: "Will this leave an oily film on acne-prone skin?",
        a: "No, it has a lightweight, non-oily finish designed specifically for oil control and clearer texture.",
      },
    ],
    wcPermalink: "https://equitia.in/product/anti-acne-2/",
  },
  {
    id: 192,
    slug: "brightening",
    name: "Brightening & Anti Acne Face Wash",
    category: "Face Cleansers",
    categorySlug: "cleansers",
    clinicalEquation: "Vitamin C + L-Glutathione + Arbutin + Kojic Acid + Niacinamide",
    shortDescription:
      "A dual-action daily cleanser designed to simplify your routine by addressing both uneven skin tone and post-acne marks.",
    price: 298,
    size: "100 ml",
    rating: 5.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: ["acne-prone-skin", "dark-spots-pigmentation", "oily-skin"],
    ingredientSlugs: ["kojic-acid", "arbutin", "niacinamide", "vitamin-c"],
    badges: ["pH 5.5–6.5", "Paraben & Sulfate Free"],
    images: [
      { src: "/images/products/brightening-face-wash-main.jpg", alt: "Equitia Brightening and Anti Acne Face Wash 100 ml" },
      { src: "/images/products/brightening-face-wash-1.jpg", alt: "Brightening and Anti Acne Face Wash active formula details" },
      { src: "/images/products/brightening-face-wash-2.jpg", alt: "Kojic Acid, Arbutin, Vitamin C and Niacinamide synergy" },
      { src: "/images/products/brightening-face-wash-3.jpg", alt: "Dual-action cleanser for tone and post-acne marks" },
      { src: "/images/products/brightening-face-wash-4.jpg", alt: "Brightening and Anti Acne Face Wash pH 5.5-6.5 details" },
    ],
    highlights: [
      {
        title: "Kojic Acid, Arbutin & Vitamin C",
        text: "Work synergistically to help inhibit excess melanin production for a brighter, more even-looking complexion.",
      },
      {
        title: "Vitamin C & L-Glutathione",
        text: "Antioxidant pairing that enhances each other's effectiveness and supports skin clarity.",
      },
      {
        title: "Niacinamide",
        text: "Helps fade lingering post-acne marks, calm redness, and reinforce the skin's natural barrier.",
      },
    ],
    howItWorks:
      "Combines brightening actives (Kojic Acid, Alpha Arbutin, Vitamin C, L-Glutathione) with barrier-supporting Niacinamide to gently cleanse while targeting post-acne hyperpigmentation.",
    textureAndFeel:
      "A balanced daily wash that gently detoxifies and refreshes skin without harsh sulfates.",
    details: "pH 5.5–6.5 • Paraben & Sulfate free • 100 ml",
    fullIngredients:
      "DM Water, DMDM Hydantoin & Iodopropynyl Butylcarbamate, Perfume, Vitamin C, Kojic Acid Dipalmitate, Alpha Arbutin, L-Glutathione, Linalool, Limonene, Hexyl Cinnamal, Geraniol, Citronellol, Butylphenyl Methylpropional, Benzyl Salicylate, Niacinamide, Disodium EDTA, Polyquaternium-7, GHTC (Guar Hydroxypropyltrimonium Chloride), Glyceryl Stearate, Hydroxystearic Acid, Palmitic Acid, Decyl Glucoside, Glycol Distearate, Lauric Acid, Stearic Acid, Potassium Hydroxide, Propylene Glycol, Glycerin, Myristic Acid.",
    usageInstructions: [
      "Apply onto damp face and neck, working into a gentle lather with circular motions.",
      "Massage for 30 seconds and rinse thoroughly with cool or lukewarm water.",
      "Use morning and evening as step one of your brightening or blemish-care routine.",
    ],
    faqs: [
      {
        q: "Can this face wash help with post-acne marks?",
        a: "Yes, it combines Niacinamide with Kojic Acid, Alpha Arbutin, Vitamin C, and L-Glutathione to address both tone and post-acne marks.",
      },
      {
        q: "Is it free from parabens and sulfates?",
        a: "Yes, it is formulated without parabens or sulfates and balanced at pH 5.5–6.5.",
      },
    ],
    wcPermalink: "https://equitia.in/product/brightening/",
  },
  {
    id: 107,
    slug: "brightening_face_serum",
    name: "Brightening Face Serum",
    category: "Face Serums",
    categorySlug: "serums",
    clinicalEquation: "Vitamin C + Arbutin + Kojic Acid + Vitamin E",
    shortDescription:
      "Lightweight, fast-absorbing brightening serum formulated to target dark spots, uneven pigmentation, and oil oxidation.",
    price: 532,
    size: "30 ml",
    rating: 5.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: ["dark-spots-pigmentation", "dry-skin", "wrinkles-fine-lines"],
    ingredientSlugs: ["kojic-acid", "arbutin", "vitamin-c"],
    badges: ["30 ml Concentrate", "Fast Absorbing"],
    images: [
      { src: "/images/products/brightening-serum-main.jpg", alt: "Equitia Brightening Face Serum 30 ml bottle" },
      { src: "/images/products/brightening-serum-1.jpg", alt: "Brightening Face Serum clinical equation overview" },
      { src: "/images/products/brightening-serum-2.jpg", alt: "Arbutin and Kojic Acid pigment care highlights" },
      { src: "/images/products/brightening-serum-3.jpg", alt: "Vitamin C and Vitamin E antioxidant defense" },
      { src: "/images/products/brightening-serum-4.jpg", alt: "Brightening Face Serum application and texture" },
    ],
    highlights: [
      {
        title: "Arbutin & Kojic Acid",
        text: "Work in tandem to help shift pigment production from dark to light for visibly clearer tone.",
      },
      {
        title: "Vitamin C & Vitamin E",
        text: "Antioxidant duo that helps prevent oil oxidation, supporting brighter skin and reducing blemish formation.",
      },
    ],
    howItWorks:
      "Delivers stabilized Vitamin C (3-O-Ethyl Ascorbic Acid), Alpha Arbutin, and Kojic Acid in a fast-absorbing base to help diminish uneven pigmentation and brighten dullness.",
    textureAndFeel:
      "Weightless, fast-absorbing fluid suited for layering comfortably under moisturizers and sunscreen.",
    details: "Concentrated brightening formula • 30 ml",
    fullIngredients:
      "Water, EDTA, Glycerin, Xanthan Gum, Propylene Glycol, 3-O-Ethyl Ascorbic Acid, Kojic Acid, Triethanolamine, Sodium Benzoate, Phenoxyethanol, Alpha Arbutin, Vitamin C.",
    usageInstructions: [
      "Apply 2–3 drops onto clean, dry skin after cleansing.",
      "Pat gently across the face and neck, paying attention to areas of uneven tone or dark spots.",
      "Follow with Beauty Benefit Cream or your preferred moisturizer and daytime sunscreen.",
    ],
    faqs: [
      {
        q: "Which form of Vitamin C is used in this serum?",
        a: "It uses 3-O-Ethyl Ascorbic Acid alongside Vitamin C, Alpha Arbutin, and Kojic Acid.",
      },
      {
        q: "Can it be paired with Beauty Benefit Cream?",
        a: "Yes, applying the lightweight serum first followed by Beauty Benefit Cream locks in hydration and active support.",
      },
    ],
    wcPermalink: "https://equitia.in/product/brightening_face_serum/",
  },
  {
    id: 106,
    slug: "beauty_benefit_cream",
    name: "Beauty Benefit Cream",
    category: "Moisturizers & Creams",
    categorySlug: "moisturizers",
    clinicalEquation: "Kojic Acid Dipalmitate + Arbutin + L-Glutathione + Vitamins C & E",
    shortDescription:
      "A non-oily daily cream designed as the final seal in your routine to support brighter, balanced skin and defend against oil oxidation.",
    price: 352,
    size: "75 gm",
    rating: 4.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: ["dark-spots-pigmentation", "dry-skin", "wrinkles-fine-lines"],
    ingredientSlugs: ["kojic-acid", "arbutin", "vitamin-c"],
    badges: ["Non-Oily Seal", "75 gm"],
    images: [
      { src: "/images/products/beauty-benefit-cream-main.jpg", alt: "Equitia Beauty Benefit Cream 75 gm pack" },
      { src: "/images/products/beauty-benefit-cream-1.jpg", alt: "Beauty Benefit Cream key actives overview" },
      { src: "/images/products/beauty-benefit-cream-2.jpg", alt: "L-Glutathione, Arbutin and Kojic Acid synergy" },
      { src: "/images/products/beauty-benefit-cream-3.jpg", alt: "Non-oily final seal skincare routine step" },
      { src: "/images/products/beauty-benefit-cream-4.jpg", alt: "Beauty Benefit Cream Vitamin C and E benefits" },
    ],
    highlights: [
      {
        title: "L-Glutathione, Arbutin & Kojic Acid",
        text: "Comprehensive pigment-care blend that helps shift melanin appearance toward a more even, luminous tone.",
      },
      {
        title: "Vitamins C & E",
        text: "Helps prevent surface oil oxidation throughout the day, supporting smoother, clearer skin.",
      },
    ],
    howItWorks:
      "Formulated as a balanced finishing cream combining Kojic Acid Dipalmitate, Alpha Arbutin, L-Glutathione, and antioxidant Vitamins C & E to nourish and seal in active serums.",
    textureAndFeel:
      "Smooth, non-oily cream base designed to act as the final protective seal in your daily routine.",
    details: "Non-oily daily cream • 75 gm",
    fullIngredients:
      "Kojic Acid Dipalmitate, Vitamin E, Vitamin C, Arbutin, L-Glutathione, Cream Base.",
    usageInstructions: [
      "After cleansing and applying serum, take a pea-to-almond sized amount.",
      "Smooth evenly over face and neck using gentle upward strokes.",
      "Use morning and evening as the final moisturizing step (follow with sunscreen during the day).",
    ],
    faqs: [
      {
        q: "Is Beauty Benefit Cream heavy or greasy?",
        a: "No, it is formulated on a non-oily cream base designed to sit comfortably as the final seal in your routine.",
      },
      {
        q: "How much product is included?",
        a: "Each pack contains 75 gm of cream.",
      },
    ],
    wcPermalink: "https://equitia.in/product/beauty_benefit_cream/",
  },
  {
    id: 1089,
    slug: "gray-hair",
    name: "Insta Gray Hair Touch Up",
    category: "Hair Care",
    categorySlug: "hair-care",
    clinicalEquation: "Natural Botanical Waxes + Matte Pigment Polymers",
    shortDescription:
      "Quick-drying, sweat- and water-resistant wax touch-up stick that conceals gray hair, beard, and mustache in seconds for up to 18 hours.",
    price: 397,
    size: "10 ml",
    rating: 4.0,
    reviewCount: 1,
    isBestSeller: true,
    concerns: [],
    ingredientSlugs: [],
    badges: ["Up to 18H Wear", "Water & Sweat Resistant"],
    images: [
      { src: "/images/products/insta-gray-touch-up-main.jpg", alt: "Equitia Insta Gray Hair Touch Up 10 ml" },
      { src: "/images/products/insta-gray-touch-up-1.jpg", alt: "Insta Gray Hair Touch Up natural black matte finish" },
      { src: "/images/products/insta-gray-touch-up-2.jpg", alt: "Sweat-resistant and water-resistant up to 18 hours" },
      { src: "/images/products/insta-gray-touch-up-3.jpg", alt: "For gray hair, beard, and mustache touch-ups" },
      { src: "/images/products/insta-gray-touch-up-4.jpg", alt: "Washes off easily with shampoo or Equitia face wash" },
    ],
    highlights: [
      {
        title: "Instant Natural Coverage",
        text: "Easy-to-use wax formula coats each strand evenly for gray hair, beard, and mustache touch-ups in seconds.",
      },
      {
        title: "Up to 18-Hour Resistant Wear",
        text: "Water-resistant and sweat-resistant matte finish that stays put without spreading until washed out.",
      },
    ],
    howItWorks:
      "A blend of Carnauba and Candelilla waxes with film-forming polymers coats individual strands evenly, drying quickly to a natural, non-sticky matte finish.",
    textureAndFeel:
      "Lightweight, non-sticky wax formula in a compact, pocket-friendly 10 ml applicator.",
    details: "Water & sweat resistant • Up to 18 hours wear • Washes off with cleanser or shampoo • 10 ml",
    fullIngredients:
      "DM Water, Carnauba Wax, Candelilla Wax, Phenyl Trimethicone, Caprylic/Capric Triglyceride, Film-Forming Polymers, Color Pigments, Ethylhexylglycerin.",
    usageInstructions: [
      "Ensure hair, beard, or mustache is clean and completely dry before application.",
      "Glide the applicator gently over gray strands in smooth, even strokes.",
      "Allow a few seconds to dry for a natural, matte finish. If exposed to rain or water, gently dab dry rather than rubbing.",
      "Washes off effortlessly with Equitia Face Wash, cleanser, or regular shampoo.",
    ],
    faqs: [
      {
        q: "How long does Insta Gray Hair Touch Up last?",
        a: "It offers water-resistant and sweat-resistant wear for up to 18 hours and removes easily with Equitia Face Wash, cleanser, or regular shampoo.",
      },
      {
        q: "Can it be used on beards and mustaches?",
        a: "Yes, it is ideal for gray hair, gray beards, gray mustaches, and quick last-minute root touch-ups.",
      },
    ],
    wcPermalink: "https://equitia.in/product/gray-hair/",
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getRelatedProducts(slug, limit = 3) {
  return PRODUCTS.filter((p) => p.slug !== slug).slice(0, limit);
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
