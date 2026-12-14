/**
 * Petal & Bloom — Product Catalog Data Store
 * Comprehensive luxury collection balancing focal staples, voluminous mass, statement luxury, and textural fillers.
 */

export const PRODUCTS = [
  {
    id: "covens-whisper",
    slug: "covens-whisper",
    name: "Coven's Whisper",
    subtitle: "Gothic Black Velvet Blooms",
    category: "bouquet",
    occasion: "Halloween & Autumn",
    tag: "",
    featured: false,
    rating: 4.9,
    reviewCount: 42,
    images: {
      primary: "images/covens-whisper.webp",
      gallery: [
        "images/covens-whisper.webp",
        "images/covens-whisper-1.webp"
      ]
    },
    shortDescription: "An alluring, mysterious bouquet of dark velvet roses with smoldering garnet undertones, hand-arranged for the spooky season.",
    description: "Cast a spell with a bouquet born from the shadows. Each rose in Coven's Whisper is selected for its near-black outer petals and rich blood-red center, creating an enchanting centerpiece for the Halloween season. Arranged in a dense, velvety dome that evokes dark romance and gothic luxury.",
    stems: [
      { name: "Black Baccara Velvet Roses", count: 12 },
      { name: "Midnight Crimson Spray Roses", count: 6 },
      { name: "Dark Italian Ruscus Foliage", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Keep in cool room temperatures away from direct heat to preserve the deep velvet petal texture.",
      "Replenish with fresh cold water daily."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "12-14 stems", price: 20, default: true },
      { id: "deluxe", name: "Deluxe", stems: "18-20 stems", price: 24, default: false },
      { id: "premium", name: "Premium", stems: "24-26 stems", price: 26, default: false }
    ],
    vases: [
      { id: "none", name: "Midnight Matte Wrap", price: 0 },
      { id: "glass", name: "Fluted Smoked Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "witches-brew",
    slug: "witches-brew",
    name: "Witches' Brew",
    subtitle: "Midnight Plum Mums, Pumpkin Sprays & Black Thistle",
    category: "bouquet",
    occasion: "Halloween & Autumn",
    tag: "",
    featured: false,
    rating: 4.9,
    reviewCount: 38,
    images: {
      primary: "images/witches-brew.webp",
      gallery: [
        "images/witches-brew.webp"
      ]
    },
    shortDescription: "An intoxicating potion of plum spider mums, pumpkin orange spray roses, and inky sea holly thistles.",
    description: "Stir up something magical this season. Witches' Brew is an exuberant collision of deep plum disbud chrysanthemums, bright tangerine spray roses, ruffled magenta garden roses, and dramatic black-tinted eryngium thistles. Richly textured and unapologetically bold, it brings enchanting theatricality to any Halloween gathering.",
    stems: [
      { name: "Plum Spider Chrysanthemums", count: 4 },
      { name: "Pumpkin Orange Spray Roses", count: 6 },
      { name: "Black Sea Holly Thistles (Eryngium)", count: 5 },
      { name: "Ruffled Magenta Garden Roses", count: 4 },
      { name: "Lavender Stock & Eucalyptus", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Replenish with cold, clean water every 2 days to keep the chrysanthemums and thistles crisp.",
      "Display away from heat sources and direct drafts."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "14-16 stems", price: 21, default: true },
      { id: "deluxe", name: "Deluxe", stems: "20-22 stems", price: 24, default: false },
      { id: "premium", name: "Premium", stems: "28-30 stems", price: 26, default: false }
    ],
    vases: [
      { id: "none", name: "Kraft Autumn Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "phantoms-masquerade",
    slug: "phantoms-masquerade",
    name: "Phantom's Masquerade",
    subtitle: "Obsidian Roses, Ghost Anemones & Blackberry Scabiosa",
    category: "bouquet",
    occasion: "Halloween & Autumn",
    tag: "",
    featured: false,
    rating: 4.9,
    reviewCount: 46,
    images: {
      primary: "images/phantoms-masquerade.webp",
      gallery: [
        "images/phantoms-masquerade.webp",
        "images/phantoms-masquerade-1.webp"
      ]
    },
    shortDescription: "A dramatic contrast of inky black roses, dark-eyed ghost anemones, and deep blackberry scabiosa.",
    description: "Echoing the mystery of a midnight masquerade, this stunning monochromatic design pairs velvety jet-black roses with pale ghost anemones and deep burgundy scabiosa. High-contrast and undeniably chic, it brings an air of haunting, high-fashion romance to Halloween decor.",
    stems: [
      { name: "Jet Black Velvet Roses", count: 8 },
      { name: "Ghost White Dark-Eyed Anemones", count: 6 },
      { name: "Blackberry Scabiosa Pincushions", count: 5 },
      { name: "Parvifolia Eucalyptus Greens", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Anemones drink water quickly; check and top up the water reservoir daily.",
      "Keep in a cool, draft-free spot away from direct heat to extend petal longevity."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "12-14 stems", price: 19, default: true },
      { id: "deluxe", name: "Deluxe", stems: "18-20 stems", price: 23, default: false },
      { id: "premium", name: "Premium", stems: "26-28 stems", price: 26, default: false }
    ],
    vases: [
      { id: "none", name: "Midnight Charcoal Wrap", price: 0 },
      { id: "glass", name: "Fluted Smoked Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "ember-and-ash",
    slug: "ember-and-ash",
    name: "Ember & Ash",
    subtitle: "Splatter Obsidian & Fire-Kissed Orange Roses",
    category: "bouquet",
    occasion: "Halloween & Autumn",
    tag: "",
    featured: false,
    rating: 4.9,
    reviewCount: 52,
    images: {
      primary: "images/ember-and-ash.webp",
      gallery: [
        "images/ember-and-ash.webp",
        "images/ember-and-ash-1.webp"
      ]
    },
    shortDescription: "A mesmerizing dance of inky black roses flecked with flame and vivid pumpkin blooms kissed with ash.",
    description: "Channeling the hypnotic beauty of a midnight bonfire, Ember & Ash pairs velvety black roses with electric pumpkin orange blooms—each petal uniquely detailed with fine contrasting flecks. Bold, warm, and theatrical, this arrangement is the ultimate tribute to Halloween night.",
    stems: [
      { name: "Fire-Speckled Black Roses", count: 8 },
      { name: "Charcoal-Flecked Pumpkin Orange Roses", count: 8 },
      { name: "Midnight Garden Foliage", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Keep water clear and clean with floral food, refreshing every 2 days.",
      "Display away from direct sunlight and heat registers to preserve bloom vibrancy."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "12-14 stems", price: 19, default: true },
      { id: "deluxe", name: "Deluxe", stems: "18-20 stems", price: 23, default: false },
      { id: "premium", name: "Premium", stems: "24-26 stems", price: 26, default: false }
    ],
    vases: [
      { id: "none", name: "Matte Flame Kraft Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "blue-white-bouquets",
    slug: "blue-white-bouquets",
    name: "Blue White Bouquets",
    subtitle: "Serene Hyacinths & Spring White Tulips",
    category: "bouquet",
    occasion: "Birthday & Anniversaries",
    tag: "Bestseller",
    featured: true,
    rating: 4.9,
    reviewCount: 245,
    images: {
      primary: "images/hyacinth.webp",
      gallery: [
        "images/hyacinth.webp",
        "images/hyacinth-1.webp",
        "images/hyacinth-2.webp"
      ]
    },
    shortDescription: "A serene harmony of fragrant royal blue hyacinths and crisp white Dutch tulips, tied with signature gingham ribbon.",
    description: "Our signature Blue White Bouquet captures the crisp elegance of spring botanical gardens. Hand-tied with sweet-scented blue hyacinths, pure white Dutch tulips, and silver dollar eucalyptus, this arrangement brings calming sophistication and gentle fragrance to any room.",
    stems: [
      { name: "Royal Blue Hyacinths", count: 10 },
      { name: "Crisp White Dutch Tulips", count: 12 },
      { name: "Silver Dollar Eucalyptus", count: 5 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in a clean vase.",
      "Hyacinths and tulips drink lots of water; refresh with cold water daily.",
      "Keep away from direct sunlight, drafts, and ripening fruit to maximize bloom lifespan."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "18-20 stems", price: 65, default: true },
      { id: "deluxe", name: "Deluxe", stems: "28-30 stems", price: 85, default: false },
      { id: "premium", name: "Premium", stems: "40-42 stems", price: 125, default: false }
    ],
    vases: [
      { id: "none", name: "Gingham Check Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "rose-garden",
    slug: "rose-garden",
    name: "Rose Garden",
    subtitle: "Timeless Crimson & Velvet Garden Roses",
    category: "bouquet",
    occasion: "Romantic",
    tag: "Classic Romance",
    featured: true,
    rating: 4.9,
    reviewCount: 88,
    images: {
      primary: "images/roses.webp",
      gallery: [
        "images/roses.webp",
        "images/roses-1.webp",
        "images/roses-2.webp"
      ]
    },
    shortDescription: "A timeless arrangement of velvety Ecuadorian red roses and delicate blush garden spray roses.",
    description: "Our signature Rose Garden bouquet brings classic romance into modern floristry. Curated with premium garden roses, blush spray roses, and seeded eucalyptus, each stem is selected at peak bud to guarantee over a week of breathtaking elegance in your home.",
    stems: [
      { name: "Premium Ecuadorian Red Roses", count: 12 },
      { name: "Blush Garden Spray Roses", count: 6 },
      { name: "Seeded Eucalyptus", count: 4 },
      { name: "White Waxflower Accents", count: 3 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Replace vase water every 2 days with cold, fresh water and flower food.",
      "Remove any guard petals gently for full opening."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "18-20 stems", price: 72, default: true },
      { id: "deluxe", name: "Deluxe", stems: "28-30 stems", price: 98, default: false },
      { id: "premium", name: "Premium", stems: "40-42 stems", price: 139, default: false }
    ],
    vases: [
      { id: "none", name: "Luxury Matte Taupe Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "blush-spray-roses",
    slug: "blush-spray-roses",
    name: "Blush Romance Spray Roses",
    subtitle: "Pastel Pink Spray Roses, Ruffled Buds & Arching Grass",
    category: "bouquet",
    occasion: "Romantic",
    tag: "Everyday Romance",
    featured: true,
    rating: 4.9,
    reviewCount: 44,
    images: {
      primary: "images/blush-spray-roses.webp",
      gallery: [
        "images/blush-spray-roses.webp"
      ]
    },
    shortDescription: "A delightful gathering of multi-headed pink spray roses and tender garden buds, wrapped in crisp white paper with a soft pink satin bow.",
    description: "Delicate, feminine, and utterly charming. Each stem features a branching spray of petite pink roses in shades of rose quartz, blush, and candy pink. Accompanied by fine arching botanical grasses and wrapped in tailored white parchment with a satin ribbon, this bouquet brings effortless sweetness to bedside tables and romantic gestures.",
    stems: [
      { name: "Pastel Pink Multi-Bloom Spray Roses", count: 8 },
      { name: "Tender Rosebud Accents", count: 6 },
      { name: "Arching Botanical Grass Blades", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in vase.",
      "Remove any foliage below the waterline to keep water sparkling clean.",
      "Spray roses are thirsty and long-lasting: top up cool water daily."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "14-16 rosebud blooms", price: 54, default: true },
      { id: "deluxe", name: "Deluxe", stems: "22-24 rosebud blooms", price: 74, default: false },
      { id: "premium", name: "Premium", stems: "32-34 rosebud blooms", price: 98, default: false }
    ],
    vases: [
      { id: "none", name: "Crisp White Vellum Wrap & Pink Satin Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "casablanca-lilies",
    slug: "casablanca-lilies",
    name: "Casablanca Imperial Lilies",
    subtitle: "Grand White Oriental Lilies & Italian Ruscus",
    category: "luxury",
    occasion: "Celebrations",
    tag: "Statement Scale",
    featured: true,
    rating: 5.0,
    reviewCount: 64,
    images: {
      primary: "images/lilies.webp",
      gallery: [
        "images/lilies.webp",
        "images/lilies-1.webp",
        "images/lilies-2.webp"
      ]
    },
    shortDescription: "Dramatic, intoxicatingly fragrant pure white Oriental lilies paired with emerald Italian ruscus.",
    description: "An awe-inspiring statement of pure elegance. Casablanca lilies are renowned for their dramatic scale, sculptural star-shaped petals, and intoxicating sweet perfume. Hand-arranged with Italian ruscus and silver dollar eucalyptus in a champagne silk ribbon wrap.",
    stems: [
      { name: "Grand Casablanca Oriental Lilies", count: 8 },
      { name: "Italian Ruscus Spires", count: 6 },
      { name: "Silver Dollar Eucalyptus", count: 4 }
    ],
    careGuide: [
      "Gently remove pollen anthers as blooms open to prevent petal staining.",
      "Recut 1 inch off bottom of stems every 3 days in cold fresh water.",
      "Keep in a cool room away from direct heaters and air conditioning."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "16-18 blooms", price: 95, default: true },
      { id: "deluxe", name: "Deluxe", stems: "24-26 blooms", price: 125, default: false },
      { id: "premium", name: "Premium", stems: "34-36 blooms", price: 175, default: false }
    ],
    vases: [
      { id: "none", name: "Beige Kraft Wrap & Silk Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "oceanic-lily-cloud",
    slug: "oceanic-lily-cloud",
    name: "Oceanic Lily Cloud",
    subtitle: "Vibrant Cobalt Lilies, Misty Baby’s Breath & Silver Eucalyptus",
    category: "luxury",
    occasion: "Celebrations",
    tag: "Rare Botanical",
    featured: true,
    rating: 5.0,
    reviewCount: 28,
    images: {
      primary: "images/oceanic-lily-cloud.webp",
      gallery: [
        "images/oceanic-lily-cloud.webp"
      ]
    },
    shortDescription: "An extraordinary statement bouquet featuring radiant sapphire-tinted lilies nestled in a cloud of delicate baby’s breath and fresh eucalyptus.",
    description: "Ethereal, dramatic, and captivating. Hand-selected oriental lilies are infused with deep cobalt hues, revealing velvety blue petals that open alongside upright sculpted buds. Encircled by a frothy sea of million-star gypsophila and fragrant blue-grey eucalyptus, this striking design is wrapped in layered architectural white paper and bound with a sapphire silk bow.",
    stems: [
      { name: "Grand Sapphire Blue Lilies", count: 6 },
      { name: "Misty White Million-Star Gypsophila", count: 8 },
      { name: "Silver Spiral Eucalyptus", count: 4 }
    ],
    careGuide: [
      "Trim stems 1 inch at a 45-degree angle under cool running water before placing in vase.",
      "Gently remove pollen anthers as buds open to preserve the deep blue petals.",
      "Lilies and eucalyptus are thirsty: change vase water and rinse stems every 2 days."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "14-16 blooms & stems", price: 85, default: true },
      { id: "deluxe", name: "Deluxe", stems: "20-22 blooms & stems", price: 115, default: false },
      { id: "premium", name: "Premium", stems: "28-30 blooms & stems", price: 155, default: false }
    ],
    vases: [
      { id: "none", name: "Origami Pleated Cloud Wrap & Sapphire Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "cerulean-mirage-roses",
    slug: "cerulean-mirage-roses",
    name: "Cerulean Mirage Roses",
    subtitle: "Reflexed Royal Blue Garden Roses in Sculptural White Wrap",
    category: "luxury",
    occasion: "Romantic",
    tag: "Avant-Garde Chic",
    featured: true,
    rating: 5.0,
    reviewCount: 32,
    images: {
      primary: "images/cerulean-mirage-roses.webp",
      gallery: [
        "images/cerulean-mirage-roses.webp"
      ]
    },
    shortDescription: "Surreal electric blue garden roses with hand-reflexed petals, presented in a sculptural Korean-style architectural white wrap.",
    description: "A contemporary masterpiece of floral design. Sourced for their velvety texture, these extraordinary royal blue garden roses are individually reflexed by hand to unveil their full bloom architecture. Framed by sweeping layers of matte white editorial paper and tied with a minimalist cord, this arrangement is an unforgettable tribute to rare beauty and modern design.",
    stems: [
      { name: "Hand-Reflexed Royal Blue Garden Roses", count: 8 },
      { name: "Deep Emerald Foliage Accents", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cold running water before placing in vase.",
      "Reflexed roses absorb water quickly; keep vase filled with fresh, chilled water.",
      "Display in a cool space away from direct heat to preserve petal firmness and vibrant color."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "6-8 reflexed stems", price: 44, default: true },
      { id: "deluxe", name: "Deluxe", stems: "12-14 reflexed stems", price: 64, default: false },
      { id: "premium", name: "Premium", stems: "18-20 reflexed stems", price: 88, default: false }
    ],
    vases: [
      { id: "none", name: "Sculptural White Atelier Wrap & Minimalist Cord", price: 0 },
      { id: "glass", name: "Fluted Smoked Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "serene-calla-spires",
    slug: "serene-calla-spires",
    name: "Serene Calla Spires",
    subtitle: "Ivory Dutch Calla Lilies & Arching Grass in a Modern Glass Cube",
    category: "luxury",
    occasion: "Milestones & Corporate",
    tag: "Architectural Minimalist",
    featured: true,
    rating: 5.0,
    reviewCount: 38,
    images: {
      primary: "images/serene-calla-spires.webp",
      gallery: [
        "images/serene-calla-spires.webp"
      ]
    },
    shortDescription: "Sleek, trumpet-shaped white calla lilies arranged in a tiered spiral with fine botanical grass, set in a contemporary clear glass cube.",
    description: "The epitome of modern botanical sculpture. Prized for their clean lines and velvety ivory spathes, each Dutch calla lily is cut at staggered heights to create an organic vertical spiral. Accented with fine arching lily grass, nestled in a crystal-clear glass cube vase with architectural white wrap and finished with draped monochrome silk ribbons.",
    stems: [
      { name: "Dutch Alabaster Calla Lilies", count: 8 },
      { name: "Architectural Lily Grass Tendrils", count: 4 },
      { name: "Modern Clear Glass Cube Vase", count: 1 }
    ],
    careGuide: [
      "Calla lilies have soft fleshy stems: trim 1/2 inch straight across (not diagonal).",
      "Keep in shallow water (2–3 inches) to prevent stem waterlogging, refilling daily.",
      "Display in bright, indirect light away from hot drafts to preserve crisp ivory petals."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "5-6 stems in Glass Cube", price: 32, default: true },
      { id: "deluxe", name: "Deluxe", stems: "9-10 stems in Glass Cube", price: 52, default: false },
      { id: "premium", name: "Premium", stems: "14-16 stems in Glass Cube", price: 78, default: false }
    ],
    vases: [
      { id: "cube", name: "Modern Clear Glass Cube (Included)", price: 0 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "royal-orchid",
    slug: "royal-orchid",
    name: "Royal Phalaenopsis Orchid",
    subtitle: "Double-Stem Cascading White Orchid Plant",
    category: "luxury",
    occasion: "Milestones & Corporate",
    tag: "Luxury Potted",
    rating: 4.9,
    reviewCount: 52,
    images: {
      primary: "images/orchids.webp",
      gallery: [
        "images/orchids.webp",
        "images/orchids-1.webp",
        "images/orchids-2.webp"
      ]
    },
    shortDescription: "A living sculptural masterpiece featuring two cascading stems of moth orchids in a fluted ceramic vessel.",
    description: "The epitome of architectural luxury and longevity. Our Royal Phalaenopsis Orchid arrives potted in an artisan matte cream fluted ceramic container with preserved forest moss. With proper care, these majestic blooms remain in vibrant flower for 2 to 3 months.",
    stems: [
      { name: "Cascading White Orchid Stems", count: 2 },
      { name: "Preserved Forest Moss Layer", count: 1 },
      { name: "Artisan Ceramic Pot", count: 1 }
    ],
    careGuide: [
      "Place in bright, indirect sunlight; avoid direct midday heat.",
      "Water with 3 ice cubes or 1/4 cup of room-temperature water once weekly.",
      "Allow soil mix to dry slightly between waterings; avoid standing water in saucer."
    ],
    sizes: [
      { id: "standard", name: "Classic Double Stem", stems: "12-14 blooms", price: 110, default: true },
      { id: "deluxe", name: "Triple Cascade Stem", stems: "18-20 blooms", price: 145, default: false },
      { id: "premium", name: "Grand Quadruple Stem", stems: "26-28 blooms", price: 195, default: false }
    ],
    vases: [
      { id: "ceramic", name: "Artisan Matte Cream Ceramic Pot (Included)", price: 0 },
      { id: "gold", name: "Hand-Hammered Brass Planter", price: 25 }
    ]
  },
  {
    id: "hydrangea-cloud",
    slug: "hydrangea-cloud",
    name: "Hydrangea Cloud Bouquet",
    subtitle: "Powder Blue & Vintage Lavender Hydrangeas",
    category: "bouquet",
    occasion: "Housewarming & Everyday",
    tag: "Voluminous Mass",
    rating: 4.8,
    reviewCount: 110,
    images: {
      primary: "images/hydrangea.webp",
      gallery: [
        "images/hydrangea.webp",
        "images/hydrangea-1.webp",
        "images/hydrangea-2.webp"
      ]
    },
    shortDescription: "Lush, pillowy cloud-like hydrangeas in pastel blue and lavender nestled with blush spray roses.",
    description: "An opulent, rounded centerpiece arrangement boasting voluminous heads of Dutch hydrangeas in soft periwinkle blue and smoky lavender. Accented with ruffled white lisianthus and seeded eucalyptus, this bouquet fills rooms with effortless botanical grandeur.",
    stems: [
      { name: "Large Powder Blue Hydrangeas", count: 4 },
      { name: "Vintage Lavender Hydrangeas", count: 3 },
      { name: "Blush Spray Roses", count: 6 },
      { name: "White Lisianthus Stems", count: 4 }
    ],
    careGuide: [
      "Hydrangeas love water: submerge stems deep in a clean, full vase of cold water.",
      "If a head wilts, submerge the entire bloom head in cool water for 20 minutes to revive.",
      "Mist petals lightly with fresh water every morning."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "16-18 stems", price: 78, default: true },
      { id: "deluxe", name: "Deluxe", stems: "24-26 stems", price: 105, default: false },
      { id: "premium", name: "Premium", stems: "34-36 stems", price: 149, default: false }
    ],
    vases: [
      { id: "none", name: "Vellum Wrap & Lavender Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "golden-sunburst",
    slug: "golden-sunburst",
    name: "Golden Sunburst & Dahlias",
    subtitle: "Mini Sunflowers & Café au Lait Dahlias",
    category: "celebration",
    occasion: "Get Well & Cheer",
    tag: "Seasonal Warmth",
    rating: 4.9,
    reviewCount: 76,
    images: {
      primary: "images/sunburst.webp",
      gallery: [
        "images/sunburst.webp",
        "images/sunburst-1.webp",
        "images/sunburst-2.webp"
      ]
    },
    shortDescription: "Joyful golden mini sunflowers, creamy Café au Lait dahlias, and vibrant red hypericum berries.",
    description: "An instant mood-lifter crafted to celebrate milestones, express gratitude, or deliver golden cheer. Featuring velvety brown-eyed sunflowers, dinner-plate Café au Lait dahlias, apricot garden roses, and clusters of polished hypericum berries.",
    stems: [
      { name: "Golden Mini Sunflowers", count: 6 },
      { name: "Café au Lait Dahlias", count: 4 },
      { name: "Apricot Garden Roses", count: 4 },
      { name: "Red Hypericum Berries", count: 5 }
    ],
    careGuide: [
      "Trim stems at an angle and remove any leaves below the waterline.",
      "Sunflowers are thirsty stems: check and refill water daily.",
      "Display in moderate temperatures to preserve dahlia petal firmness."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "18-20 stems", price: 72, default: true },
      { id: "deluxe", name: "Deluxe", stems: "26-28 stems", price: 95, default: false },
      { id: "premium", name: "Premium", stems: "38-40 stems", price: 135, default: false }
    ],
    vases: [
      { id: "none", name: "Terracotta Linen Ribbon Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "meadow-spires",
    slug: "meadow-spires",
    name: "Meadow Spires & Wild Greens",
    subtitle: "Peach Snapdragons & Lavender Stock Spires",
    category: "bouquet",
    occasion: "Everyday",
    tag: "Textural Line",
    rating: 4.8,
    reviewCount: 43,
    images: {
      primary: "images/spires.webp",
      gallery: [
        "images/spires.webp",
        "images/spires-1.webp",
        "images/spires-2.webp"
      ]
    },
    shortDescription: "A tall, airy editorial arrangement of pastel snapdragons, sweet Matthiola stock, and layered eucalyptus.",
    description: "Designed with botanical movement and vertical depth. Tall, graceful peach snapdragons combine with honey-scented lavender stock, ruffled white ranunculus, and wisps of green bell thlaspi for an organic meadow silhouette.",
    stems: [
      { name: "Peach Snapdragon Spires", count: 6 },
      { name: "Lavender Matthiola Stock", count: 6 },
      { name: "White Ranunculus", count: 4 },
      { name: "Silver Dollar & Seeded Eucalyptus", count: 5 }
    ],
    careGuide: [
      "Snapdragons naturally reach toward the light; turn vase every couple of days.",
      "Remove faded bottom blossoms along the spires to encourage top buds to bloom.",
      "Keep water fresh and cool for long-lasting fragrance."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "18-20 stems", price: 62, default: true },
      { id: "deluxe", name: "Deluxe", stems: "26-28 stems", price: 82, default: false },
      { id: "premium", name: "Premium", stems: "38-40 stems", price: 115, default: false }
    ],
    vases: [
      { id: "none", name: "Sage Cotton Ribbon Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "pastel-peonies",
    slug: "pastel-peonies",
    name: "Pastel Peonies",
    subtitle: "Lush Sarah Bernhardt Blush Peonies",
    category: "luxury",
    occasion: "Romantic",
    tag: "Coveted Luxury",
    featured: true,
    rating: 5.0,
    reviewCount: 156,
    images: {
      primary: "images/peonies.webp",
      gallery: [
        "images/peonies.webp",
        "images/peonies-1.webp",
        "images/peonies-2.webp"
      ]
    },
    shortDescription: "Sumptuous Sarah Bernhardt blush and cream peonies hand-tied with velvet champagne ribbon.",
    description: "The crown jewel of seasonal floristry. Pillow-soft Sarah Bernhardt peonies arrive in tight bud and unfurl into massive ruffled blooms over several days. Accented with dark emerald peony foliage and delicate white lilacs.",
    stems: [
      { name: "Sarah Bernhardt Blush Peonies", count: 10 },
      { name: "Cream White Peonies", count: 5 },
      { name: "White Lilac Sprigs", count: 4 },
      { name: "Lush Peony Greens", count: 4 }
    ],
    careGuide: [
      "To speed opening, place in slightly warm water in a warm room.",
      "Once open, move to a cool spot to prolong bloom beauty for up to 8-10 days.",
      "Gently rinse any natural sweet sap from tight buds with lukewarm water."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "15-18 stems", price: 89, default: true },
      { id: "deluxe", name: "Deluxe", stems: "22-25 stems", price: 119, default: false },
      { id: "premium", name: "Premium", stems: "32-35 stems", price: 169, default: false }
    ],
    vases: [
      { id: "none", name: "Heavy Cream Wrap & Velvet Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "sunday-tulips",
    slug: "sunday-tulips",
    name: "Sunday Tulips",
    subtitle: "Fresh Spring Whispers in Pastel",
    category: "bouquet",
    occasion: "Everyday",
    tag: "Spring Fresh",
    featured: true,
    rating: 4.8,
    reviewCount: 68,
    images: {
      primary: "images/tulips.webp",
      gallery: [
        "images/tulips.webp",
        "images/tulips-1.webp",
        "images/tulips-2.webp"
      ]
    },
    shortDescription: "A modern monochrome bouquet of fresh Dutch tulips in soft blush, peach, and ivory.",
    description: "Crisp, graceful, and understated. Sunday Tulips celebrate the simple perfection of springtime. Grown in cold-climate greenhouses and harvested at first color, these stems continue to grow and dance toward natural light in your vase.",
    stems: [
      { name: "Blush Dutch Tulips", count: 10 },
      { name: "Soft Peach Tulips", count: 8 },
      { name: "Cream White Tulips", count: 6 }
    ],
    careGuide: [
      "Tulips continue growing 1-2 inches in the vase: recut stems every 2 days.",
      "Keep water shallow (2-3 inches) and cold to keep stems upright.",
      "Avoid placing next to daffodils or fruit."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "20-22 stems", price: 52, default: true },
      { id: "deluxe", name: "Deluxe", stems: "30-32 stems", price: 72, default: false },
      { id: "premium", name: "Premium", stems: "44-46 stems", price: 98, default: false }
    ],
    vases: [
      { id: "none", name: "Parchment Craft Wrap", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "sweetheart-bouquet",
    slug: "sweetheart-bouquet",
    name: "Sweetheart Bouquet",
    subtitle: "Ruffled Lisianthus, Ranunculus & Blush Roses",
    category: "bouquet",
    occasion: "Romantic",
    tag: "Romantic Favorite",
    rating: 4.9,
    reviewCount: 94,
    images: {
      primary: "images/sweetheart.webp",
      gallery: [
        "images/sweetheart.webp",
        "images/sweetheart-1.webp",
        "images/sweetheart-2.webp"
      ]
    },
    shortDescription: "A romantic confection of ruffled white lisianthus, pale peach ranunculus, and pastel pink roses.",
    description: "Soft, dreamy, and poetic. The Sweetheart Bouquet is crafted with fluttery multi-petaled lisianthus, delicate ranunculus, blush garden roses, and trailing asparagus ferns wrapped in frosted vellum paper.",
    stems: [
      { name: "Ruffled White Lisianthus", count: 8 },
      { name: "Pale Peach Ranunculus", count: 6 },
      { name: "Pastel Pink Garden Roses", count: 6 },
      { name: "Asparagus Fern & Eucalyptus", count: 4 }
    ],
    careGuide: [
      "Trim 1 inch off bottom of stems on an angle.",
      "Replace vase water every 48 hours to maintain clear freshness.",
      "Keep away from intense heat sources."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "18-20 stems", price: 74, default: true },
      { id: "deluxe", name: "Deluxe", stems: "28-30 stems", price: 99, default: false },
      { id: "premium", name: "Premium", stems: "40-42 stems", price: 139, default: false }
    ],
    vases: [
      { id: "none", name: "Textured Vellum Wrap & Mauve Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "petite-wildflower-basket",
    slug: "petite-wildflower-basket",
    name: "Petite Wildflower Basket",
    subtitle: "Chamomile Daisies & English Lavender",
    category: "gift",
    occasion: "Gratitude & Thinking of You",
    tag: "Charming Gift",
    rating: 4.9,
    reviewCount: 57,
    images: {
      primary: "images/wildflower.webp",
      gallery: [
        "images/wildflower.webp",
        "images/wildflower-1.webp",
        "images/wildflower-2.webp"
      ]
    },
    shortDescription: "A rustic woven rattan basket filled with sunny chamomile daisies, English lavender, and sweet peas.",
    description: "Charming, fragrant, and heartwarming. Hand-arranged in a natural hand-woven wicker basket with an internal water reservoir, this petite arrangement arrives ready to display on bedside tables, breakfast nooks, or work desks.",
    stems: [
      { name: "Sunny Chamomile Daisies", count: 12 },
      { name: "Fragrant English Lavender", count: 8 },
      { name: "Peach Sweet Peas", count: 6 },
      { name: "Trailing Ivy Foliage", count: 4 }
    ],
    careGuide: [
      "Add 1/2 cup of cold water into the center of the basket foam daily.",
      "Keep away from direct draft or strong sun to prolong lavender scent.",
      "Deadhead spent chamomile blossoms to encourage continued freshness."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "Petite 6-inch Basket", price: 58, default: true },
      { id: "deluxe", name: "Deluxe", stems: "Classic 8-inch Basket", price: 78, default: false },
      { id: "premium", name: "Grand Luxe Basket", stems: "Grand 10-inch Basket", price: 105, default: false }
    ],
    vases: [
      { id: "basket", name: "Hand-Woven Natural Rattan Basket (Included)", price: 0 }
    ]
  },
  {
    id: "birthday-bloom-box",
    slug: "birthday-bloom-box",
    name: "Birthday Bloom Box",
    subtitle: "Pastel Hat-Box Arrangement & Letterpress Card",
    category: "celebration",
    occasion: "Milestones & Birthdays",
    tag: "Celebration Package",
    featured: true,
    rating: 5.0,
    reviewCount: 120,
    images: {
      primary: "images/birthday.webp",
      gallery: [
        "images/birthday.webp",
        "images/birthday-1.webp"
      ]
    },
    shortDescription: "A luxury round keepsake hat box densely packed with pastel roses and mini hydrangeas, with a letterpress card.",
    description: "The ultimate celebratory gift experience. Arrives in an elegant round matte cream hat box tied with violet silk ribbon. Freshly cut pastel roses, mini hydrangeas, and blush carnations are arranged in hydration foam, complete with a personalized gold-foil letterpress card.",
    stems: [
      { name: "Pastel Garden Roses", count: 8 },
      { name: "Mini White Hydrangeas", count: 3 },
      { name: "Blush Carnations", count: 6 },
      { name: "Gold-Dusted Hypericum Berries", count: 4 }
    ],
    careGuide: [
      "Add 1/4 cup of fresh cold water into the center of the bloom box every 2 days.",
      "Keep arrangement in the decorative hat box for the full life of the blooms.",
      "Display in a cool room away from direct heaters."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "6-inch Hat Box", price: 78, default: true },
      { id: "deluxe", name: "Deluxe", stems: "8-inch Hat Box", price: 105, default: false },
      { id: "premium", name: "Grand Luxe Hat Box", stems: "10-inch Hat Box", price: 155, default: false }
    ],
    vases: [
      { id: "hatbox", name: "Matte Cream Keepsake Hat Box (Included)", price: 0 }
    ]
  },
  {
    id: "english-daisies",
    slug: "english-daisies",
    name: "English Countryside Daisies",
    subtitle: "Pure White Shasta Daisies & Sunny Chamomile",
    category: "bouquet",
    occasion: "Everyday",
    tag: "Cheerful Meadow",
    rating: 4.9,
    reviewCount: 62,
    images: {
      primary: "images/daisies.webp",
      gallery: [
        "images/daisies.webp",
        "images/daisies-1.webp",
        "images/daisies-2.webp"
      ]
    },
    shortDescription: "A cheerful, sun-drenched gathering of pure white Shasta daisies, sunny yellow chamomile, and fresh field greens.",
    description: "Bring the unpretentious joy and crisp breeze of the English countryside into your home. Hand-tied with abundant white Shasta daisies, aromatic chamomile blossoms, golden feverfew, and wisps of trailing greenery, this radiant bouquet brings effortless warmth and cheerful energy to any room.",
    stems: [
      { name: "Pure White Shasta Daisies", count: 14 },
      { name: "Sunny Chamomile Blossoms", count: 10 },
      { name: "Golden Feverfew Sprigs", count: 6 },
      { name: "Fresh Meadow Greens & Eucalyptus", count: 5 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle under cool running water before placing in clean water.",
      "Daisies love fresh, cold water; change water and rinse stems every 2 days.",
      "Keep away from direct heat and air drafts to maximize petal longevity."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "20-22 stems", price: 52, default: true },
      { id: "deluxe", name: "Deluxe", stems: "30-32 stems", price: 72, default: false },
      { id: "premium", name: "Premium", stems: "42-44 stems", price: 98, default: false }
    ],
    vases: [
      { id: "none", name: "Classic Kraft Wrap & Yellow Linen Ribbon", price: 0 },
      { id: "glass", name: "Fluted Clear Glass Vase", price: 14 },
      { id: "ceramic", name: "Artisan Matte Ceramic Pot", price: 24 }
    ]
  },
  {
    id: "artisan-potted-pilea",
    slug: "artisan-potted-pilea",
    name: "Artisan Potted Pilea & Succulent",
    subtitle: "Living Chinese Money Plant in Earthenware Pot",
    category: "gift",
    occasion: "Housewarming & Everyday",
    tag: "Living Plant",
    rating: 4.9,
    reviewCount: 47,
    images: {
      primary: "images/potted-pilea.webp",
      gallery: [
        "images/potted-pilea.webp",
        "images/potted-pilea-1.webp",
        "images/potted-pilea-2.webp"
      ]
    },
    shortDescription: "A lively Pilea Peperomioides (Chinese Money Plant) potted in a handcrafted terracotta vessel with living moss.",
    description: "Renowned as the 'Pass-It-On Plant' symbolizing prosperity and good fortune. Features circular coin-shaped foliage nestled with a miniature jade succulent and preserved woodland moss, planted in an artisanal matte terracotta earthenware vessel with drainage.",
    stems: [
      { name: "Pilea Peperomioides Plant", count: 1 },
      { name: "Mini Jade Succulent Accent", count: 1 },
      { name: "Preserved Forest Moss Layer", count: 1 }
    ],
    careGuide: [
      "Thrives in medium to bright indirect sunlight; avoid direct harsh sun.",
      "Water thoroughly when the top inch of soil feels dry to the touch (approx. once weekly).",
      "Rotate pot occasionally to ensure symmetrical leaf growth."
    ],
    sizes: [
      { id: "standard", name: "Petite 4-Inch Vessel", stems: "4-inch Terracotta Vessel", price: 28, default: true },
      { id: "deluxe", name: "Classic 6-Inch Vessel", stems: "6-inch Terracotta Vessel", price: 38, default: false }
    ],
    vases: [
      { id: "terracotta", name: "Artisan Handcrafted Terracotta Pot (Included)", price: 0 }
    ]
  },
  {
    id: "classic-dozen-roses",
    slug: "classic-dozen-roses",
    name: "Classic Dozen Roses",
    subtitle: "Twelve Fresh Red Roses in a Signature Wrap",
    category: "bouquet",
    occasion: "Romantic",
    tag: "Everyday Romance",
    rating: 4.9,
    reviewCount: 42,
    images: {
      primary: "images/dozen-roses.webp",
      gallery: ["images/dozen-roses.webp"]
    },
    shortDescription: "A thoughtful dozen of fresh red roses, hand-tied and finished in our signature wrap.",
    description: "Twelve classic red roses, freshly hand-tied with seasonal foliage and finished in our signature presentation wrap. An easy, heartfelt gesture for birthdays, apologies, and just-because moments.",
    stems: [
      { name: "Fresh Red Roses", count: 12 },
      { name: "Seasonal Greenery", count: 4 }
    ],
    careGuide: [
      "Trim stems at a 45-degree angle and place in fresh, cool water.",
      "Refresh the water every two days to extend vase life."
    ],
    sizes: [
      { id: "standard", name: "Classic Dozen", stems: "12 Roses", price: 23, default: true }
    ],
    vases: [
      { id: "none", name: "Signature Rose Wrap", price: 0 }
    ]
  },
  {
    id: "midnight-iris",
    slug: "midnight-iris",
    name: "Midnight Iris & Snow Tulips",
    subtitle: "Vibrant Violet Dutch Irises & Crisp White Tulips",
    category: "bouquet",
    occasion: "Celebrations",
    tag: "Editorial Chic",
    featured: true,
    rating: 4.9,
    reviewCount: 36,
    images: {
      primary: "images/midnight-iris.webp",
      gallery: [
        "images/midnight-iris.webp"
      ]
    },
    shortDescription: "A high-fashion monochromatic study pairing velvety violet Dutch irises with crystalline white tulips, wrapped in architectural matte obsidian paper.",
    description: "Striking, bold, and unapologetically modern. Inspired by contemporary East Asian floral artistry, this arrangement sets brilliant violet-blue Dutch irises with golden throats against pure white Dutch tulips. Accented with arching lines of lily grass and framed in structured matte black wrap with tailored grosgrain ribbon, it makes an unforgettable artistic statement.",
    stems: [
      { name: "Royal Violet Dutch Irises", count: 8 },
      { name: "Pure White Dutch Tulips", count: 8 },
      { name: "Architectural Lily Grass Spines", count: 5 }
    ],
    careGuide: [
      "Cut stems at a 45-degree angle under cool running water before placing in a clean vase.",
      "Both irises and tulips thrive in cold water; refresh with chilled water every 1 to 2 days.",
      "Keep in a cool spot away from direct sunlight and heat sources to extend bloom life."
    ],
    sizes: [
      { id: "standard", name: "Standard", stems: "14-16 stems", price: 68, default: true },
      { id: "deluxe", name: "Deluxe", stems: "22-24 stems", price: 88, default: false },
      { id: "premium", name: "Premium", stems: "32-34 stems", price: 128, default: false }
    ],
    vases: [
      { id: "none", name: "Matte Obsidian Architectural Wrap", price: 0 },
      { id: "glass", name: "Fluted Smoked Glass Vase", price: 14 },
      { id: "ceramic", name: "Textured White Ceramic Vase", price: 24 }
    ]
  },
  {
    id: "combo-sweet-indulgence",
    slug: "combo-sweet-indulgence",
    name: "The Sweet Indulgence Gift Set",
    subtitle: "Rose Garden Bouquet + Belgian Dipped Strawberries",
    category: "combo",
    isCombo: true,
    occasion: "Romantic",
    tag: "Save $8 (Best Value)",
    featured: true,
    rating: 5.0,
    reviewCount: 96,
    comboSavings: 8,
    originalPrice: 94,
    comboItems: [
      { slug: "rose-garden", sizeId: "standard", vaseId: "none" },
      { slug: "chocolate-strawberries", sizeId: "standard", vaseId: "none" }
    ],
    comboIncludes: [
      "Rose Garden Bouquet (Standard)",
      "6-pc Belgian Chocolate-Dipped Strawberries",
      "Complimentary Gold-Foil Letterpress Card"
    ],
    images: {
      primary: "images/combo-sweet-indulgence.webp",
      gallery: [
        "images/combo-sweet-indulgence.webp",
        "images/strawberries.webp"
      ]
    },
    shortDescription: "The ultimate romantic pairing: velvety Ecuadorian red roses alongside handcrafted chocolate-dipped strawberries.",
    description: "Make their heart race with our most coveted luxury pairing. Features our signature Rose Garden hand-tied bouquet of crimson roses, blush spray blooms, and seeded eucalyptus alongside a box of 6 handcrafted Belgian chocolate-dipped strawberries with white chocolate drizzle and crushed Sicilian pistachios.",
    stems: [
      { name: "Premium Ecuadorian Red Roses", count: 12 },
      { name: "Blush Garden Spray Roses", count: 6 },
      { name: "Belgian Chocolate-Dipped Strawberries", count: 6 },
      { name: "Seeded Eucalyptus", count: 4 }
    ],
    careGuide: [
      "Bouquet: Trim stems at 45° angle under cool water and refresh vase water every 2 days.",
      "Strawberries: Best enjoyed within 48 hours. Keep chilled until ready to serve."
    ],
    sizes: [
      { id: "standard", name: "Complete Gift Set (Save $8)", stems: "Bouquet + 6 Dipped Strawberries", price: 86, default: true }
    ],
    vases: [
      { id: "none", name: "Luxury Gift Presentation Wrap & Box", price: 0 }
    ]
  },
  {
    id: "combo-birthday-delights",
    slug: "combo-birthday-delights",
    name: "The Birthday Delights Gift Set",
    subtitle: "Birthday Bloom Box + 12 French Macarons + Keepsake Card",
    category: "combo",
    isCombo: true,
    occasion: "Birthday & Anniversaries",
    tag: "Save $9 (Top Seller)",
    featured: true,
    rating: 4.9,
    reviewCount: 118,
    comboSavings: 9,
    originalPrice: 104,
    comboItems: [
      { slug: "birthday-bloom-box", sizeId: "standard", vaseId: "hatbox" },
      { slug: "french-macarons", sizeId: "standard", vaseId: "none" },
      { slug: "photo-keepsake-card", sizeId: "standard", vaseId: "none" }
    ],
    comboIncludes: [
      "Birthday Bloom Hat Box (Standard)",
      "12-pc French Macaron Collection",
      "Personalized Keepsake Greeting Card"
    ],
    images: {
      primary: "images/combo-birthday-delights.webp",
      gallery: [
        "images/combo-birthday-delights.webp",
        "images/macarons.webp",
        "images/photo-card.webp"
      ]
    },
    shortDescription: "Signature pastel rose hat box with a dozen Parisian macarons and a gold foil letterpress card.",
    description: "Everything needed for an unforgettable birthday milestone. A dense, lush arrangement of pastel garden roses in our signature keepsake round hat box, paired with 12 artisan French macarons and your personalized gold-foil greeting card.",
    stems: [
      { name: "Pastel Garden Roses", count: 10 },
      { name: "Pink Hydrangea Accents", count: 4 },
      { name: "French Pastel Macarons", count: 12 },
      { name: "Personalized Keepsake Card", count: 1 }
    ],
    careGuide: [
      "Bloom Box: Add 1/2 cup cool water to center foam every 2 days.",
      "Macarons: Store at room temperature away from heat; enjoy within 5 days."
    ],
    sizes: [
      { id: "standard", name: "Complete Birthday Set (Save $9)", stems: "Hat Box + 12 Macarons + Card", price: 95, default: true }
    ],
    vases: [
      { id: "none", name: "Round Keepsake Hat Box & Silk Ribbon", price: 0 }
    ]
  },
  {
    id: "combo-little-ones-welcome",
    slug: "combo-little-ones-welcome",
    name: "Little One's Welcome Gift Set",
    subtitle: "Sunday Tulips + Petite Bloom Bear + Champagne Truffles",
    category: "combo",
    isCombo: true,
    occasion: "Celebrations",
    tag: "Save $8 (New Baby)",
    featured: true,
    rating: 4.9,
    reviewCount: 71,
    comboSavings: 8,
    originalPrice: 80,
    comboItems: [
      { slug: "sunday-tulips", sizeId: "standard", vaseId: "none" },
      { slug: "bloom-bear", sizeId: "standard", vaseId: "none" },
      { slug: "champagne-truffles", sizeId: "standard", vaseId: "none" }
    ],
    comboIncludes: [
      "Sunday Tulips Bouquet (Standard)",
      "Petite Bloom Bear with Preserved Posy",
      "Artisanal Champagne Truffles (8-pc)"
    ],
    images: {
      primary: "images/combo-little-ones-welcome.webp",
      gallery: [
        "images/combo-little-ones-welcome.webp",
        "images/bloom-bear.webp",
        "images/truffles.webp"
      ]
    },
    shortDescription: "Cheerful fresh tulips, a plush keepsake bloom bear with dried flowers, and artisan Belgian truffles.",
    description: "Celebrate life's sweetest arrivals. Vibrant Dutch tulips for the nursery, a cuddly heirloom plush bear holding an everlasting dried posy, and decadent dark chocolate champagne truffles for the proud parents.",
    stems: [
      { name: "Dutch Pastel Tulips", count: 15 },
      { name: "Petite Plush Bloom Bear", count: 1 },
      { name: "Champagne Truffles Box", count: 8 }
    ],
    careGuide: [
      "Tulips: Trim 1 inch straight across and replenish with cold water daily.",
      "Bloom Bear: Surface washable; keep preserved mini posy dry."
    ],
    sizes: [
      { id: "standard", name: "Complete Welcome Set (Save $8)", stems: "Tulips + Bear + Truffles", price: 72, default: true }
    ],
    vases: [
      { id: "none", name: "Pastel Kraft Wrap & Satin Ribbon", price: 0 }
    ]
  },
];

/**
 * Boutique Gift Add-Ons & Standalone Pairing Products
 */
export const GIFT_ADDONS = [
  {
    id: "kingsbite-medium-pack",
    slug: "kingsbite-medium-pack",
    name: "Medium Kingsbite Chocolate Pack",
    subtitle: "A Thoughtful Ghanaian Chocolate Gift",
    category: "gift",
    occasion: "Everyday",
    tag: "Ghana Favourite",
    rating: 4.8,
    reviewCount: 18,
    images: {
      primary: "images/kingsbite-medium-pack.webp",
      gallery: ["images/kingsbite-medium-pack.webp"]
    },
    shortDescription: "A medium Kingsbite chocolate pack, ready to pair with fresh flowers.",
    description: "A medium Kingsbite chocolate pack selected for easy, thoughtful gifting alongside fresh flowers.",
    sizes: [
      { id: "standard", name: "Medium Pack", stems: "Chocolate Gift Pack", price: 9, default: true }
    ],
    vases: [
      { id: "none", name: "Gift Presentation", price: 0 }
    ],
    stems: []
  },
  {
    id: "kingsbite-deluxe-duo",
    slug: "kingsbite-deluxe-duo",
    name: "Kingsbite Deluxe Cocoa Duo",
    subtitle: "Artisanal Milk & Roasted Cocoa Chocolate Bars",
    category: "gift",
    occasion: "Everyday",
    tag: "Ghana Favourite",
    rating: 4.9,
    reviewCount: 22,
    images: {
      primary: "images/kingsbite-duo.webp",
      gallery: ["images/kingsbite-duo.webp"]
    },
    shortDescription: "A premium duo of authentic Golden Tree Kingsbite milk chocolate and rich roasted cocoa bars.",
    description: "Two classic Ghanaian chocolate bars presented in our signature gold-embossed sleeve. Made with 100% premium Ghana cocoa, ready to pair with any floral bouquet or enjoy as a sweet standalone gesture.",
    sizes: [
      { id: "standard", name: "Duo Pack (2 Bars)", stems: "2x 100g Bars", price: 16, default: true }
    ],
    vases: [
      { id: "none", name: "Gift Presentation", price: 0 }
    ],
    stems: []
  },
  {
    id: "chocolate-strawberries",
    slug: "chocolate-strawberries",
    name: "Belgian Chocolate-Dipped Strawberries",
    subtitle: "Handcrafted Dark & Milk Chocolate (6-Piece)",
    category: "gift",
    occasion: "Romantic",
    tag: "Bestseller Pair",
    rating: 5.0,
    reviewCount: 112,
    images: {
      primary: "images/strawberries.webp",
      gallery: ["images/strawberries.webp"]
    },
    shortDescription: "6 hand-dipped gourmet strawberries in Belgian chocolate with artisan drizzle and crushed pistachio.",
    description: "Our signature florist delicacy: 6 ripe, succulent strawberries hand-dipped in rich Belgian dark and creamy milk chocolate, crowned with white chocolate drizzle and crushed Sicilian pistachios. Presented in a luxury keepsake box.",
    sizes: [
      { id: "standard", name: "6-Piece Luxury Box", stems: "6 Confections", price: 22, default: true }
    ],
    vases: [
      { id: "none", name: "Gold-Foil Keepsake Box", price: 0 }
    ],
    stems: []
  },
  {
    id: "french-macarons",
    slug: "french-macarons",
    name: "French Macaron Collection",
    subtitle: "Assorted Parisian Pastel Macarons (12-Piece)",
    category: "gift",
    occasion: "Celebrations",
    tag: "Artisanal",
    rating: 4.9,
    reviewCount: 84,
    images: {
      primary: "images/macarons.webp",
      gallery: ["images/macarons.webp"]
    },
    shortDescription: "12 delicate French macarons in rose petal, pistachio, lavender, vanilla, and salted caramel.",
    description: "Crisp almond meringue shells with luscious ganache centers. Flavors include Rose Petal, Roasted Pistachio, Earl Grey Lavender, Tahitian Vanilla, Fleur de Sel Caramel, and 70% Dark Chocolate. Packed in an elegant sliding sleeve box.",
    sizes: [
      { id: "standard", name: "12-Piece Collection", stems: "12 Macarons", price: 18, default: true }
    ],
    vases: [
      { id: "none", name: "Pastel Gift Sleeve", price: 0 }
    ],
    stems: []
  },
  {
    id: "hot-chocolate-kit",
    slug: "hot-chocolate-kit",
    name: "Luxe Belgian Hot Chocolate Kit",
    subtitle: "Single-Origin Cocoa, Marshmallows & Stirring Spoon",
    category: "gift",
    occasion: "Everyday",
    tag: "Winter Warmth",
    rating: 4.9,
    reviewCount: 47,
    images: {
      primary: "images/hot-chocolate.webp",
      gallery: ["images/hot-chocolate.webp"]
    },
    shortDescription: "Artisanal Belgian hot cocoa blend with gourmet vanilla bean marshmallows and solid dark chocolate stirring spoon.",
    description: "The ultimate cozy treat. Single-origin Belgian cocoa powder mix, fluffy vanilla bean marshmallows, and a hand-dipped dark chocolate stirring spoon in a rustic craft gift cylinder tied with satin ribbon.",
    sizes: [
      { id: "standard", name: "Gourmet Hot Cocoa Kit", stems: "Full Kit", price: 16, default: true }
    ],
    vases: [
      { id: "none", name: "Botanical Kraft Tube", price: 0 }
    ],
    stems: []
  },
  {
    id: "botanical-spa-trio",
    slug: "botanical-spa-trio",
    name: "Botanical Spa Trio Ritual",
    subtitle: "Rose Bath Bomb, Lavender Soap & Shower Steamer",
    category: "gift",
    occasion: "Self-Care",
    tag: "Pampering",
    rating: 5.0,
    reviewCount: 56,
    images: {
      primary: "images/spa-trio.webp",
      gallery: ["images/spa-trio.webp"]
    },
    shortDescription: "Handmade botanical bath ritual: English rose petal bath bomb, lavender oat milk soap, and eucalyptus shower steamer.",
    description: "Turn any evening into a serene botanical retreat. Formulated with organic botanical oils, real dried rose petals, soothing colloidal oatmeal, and pure eucalyptus essential oils. Arranged in a woven bamboo fiber tray.",
    sizes: [
      { id: "standard", name: "3-Piece Spa Set", stems: "3 Spa Items", price: 20, default: true }
    ],
    vases: [
      { id: "none", name: "Natural Fiber Gift Tray", price: 0 }
    ],
    stems: []
  },
  {
    id: "silk-scrunchies",
    slug: "silk-scrunchies",
    name: "Floral Mulberry Silk Scrunchies",
    subtitle: "100% Mulberry Silk in Botanical Print Shades (3-Pack)",
    category: "gift",
    occasion: "Everyday",
    tag: "Keepsake",
    rating: 4.9,
    reviewCount: 39,
    images: {
      primary: "images/silk-scrunchies.webp",
      gallery: ["images/silk-scrunchies.webp"]
    },
    shortDescription: "Set of 3 Grade 6A mulberry silk hair scrunchies in blush peony, sage eucalyptus, and cream dahlia.",
    description: "Ultra-gentle on hair and wrist. Made from 100% 22-momme pure mulberry silk printed with delicate botanical watercolors. Comes in an ivory sheer organza pouch with gold drawstring.",
    sizes: [
      { id: "standard", name: "Set of 3 Silk Scrunchies", stems: "3 Scrunchies", price: 14, default: true }
    ],
    vases: [
      { id: "none", name: "Sheer Organza Pouch", price: 0 }
    ],
    stems: []
  },
  {
    id: "artisan-honey-tea",
    slug: "artisan-honey-tea",
    name: "Artisan Wildflower Honey & Tea Duo",
    subtitle: "Raw Floral Honey (4 oz) & Loose Chamomile Lavender",
    category: "gift",
    occasion: "Get Well & Cheer",
    tag: "Farmhouse",
    rating: 4.8,
    reviewCount: 42,
    images: {
      primary: "images/honey-tea.webp",
      gallery: ["images/honey-tea.webp"]
    },
    shortDescription: "Small-batch raw wildflower honey with wooden dipper paired with relaxing chamomile lavender tea blend.",
    description: "A soothing garden harvest. Includes a 4 oz hexagonal jar of pure unpasteurized wildflower blossom honey, mini beechwood honey dipper, and 10 biodegradable pyramid sachets of soothing chamomile and lavender blossom tea.",
    sizes: [
      { id: "standard", name: "Honey & Tea Pairing", stems: "Honey + 10 Sachets", price: 15, default: true }
    ],
    vases: [
      { id: "none", name: "Rustic Kraft Window Box", price: 0 }
    ],
    stems: []
  },
  {
    id: "photo-keepsake-card",
    slug: "photo-keepsake-card",
    name: "Personalized Keepsake Greeting Card",
    subtitle: "Gold Foil Cotton Cardstock & Wax-Sealed Envelope",
    category: "gift",
    occasion: "Celebrations",
    tag: "Bespoke",
    rating: 5.0,
    reviewCount: 78,
    images: {
      primary: "images/photo-card.webp",
      gallery: ["images/photo-card.webp"]
    },
    shortDescription: "Heavy cotton greeting card with gold foil trim, personalized printed message, and real wax seal.",
    description: "Elevate your heartfelt message. Printed on 350gsm textured Italian cotton cardstock with embossed gold foil borders and sealed inside a translucent vellum envelope with a botanical wax medallion.",
    sizes: [
      { id: "standard", name: "Keepsake Card & Wax Seal", stems: "Custom Stationery", price: 8, default: true }
    ],
    vases: [
      { id: "none", name: "Vellum Envelope & Wax Seal", price: 0 }
    ],
    stems: []
  },
  {
    id: "bloom-bear",
    slug: "bloom-bear",
    name: "Petite Bloom Bear with Preserved Posy",
    subtitle: "10-Inch Plush Bear with Handcrafted Everlasting Flower",
    category: "gift",
    occasion: "Celebrations",
    tag: "Keepsake",
    rating: 4.9,
    reviewCount: 65,
    images: {
      primary: "images/bloom-bear.webp",
      gallery: ["images/bloom-bear.webp"]
    },
    shortDescription: "Ultra-soft 10\" plush keepsake bear holding a miniature bouquet of preserved baby's breath and blush spray rose.",
    description: "The sweetest companion for milestone celebrations and welcoming new arrivals. Crafted with velvety plush fur in heirloom cream, gently clutching a real preserved mini floral posy that lasts indefinitely.",
    sizes: [
      { id: "standard", name: "10-Inch Plush Bear", stems: "Plush + Preserved Posy", price: 16, default: true }
    ],
    vases: [
      { id: "none", name: "Signature Taupe Ribbon", price: 0 }
    ],
    stems: []
  },
  {
    id: "champagne-truffles",
    slug: "champagne-truffles",
    name: "Artisanal Champagne Truffles",
    subtitle: "Belgian Dark Chocolate & Marc de Champagne",
    category: "gift",
    occasion: "Celebrations",
    tag: "Add-On",
    rating: 4.9,
    reviewCount: 94,
    images: {
      primary: "images/truffles.webp",
      gallery: ["images/truffles.webp"]
    },
    shortDescription: "8-piece artisan Belgian dark chocolate truffles with champagne ganache.",
    description: "Handcrafted Belgian dark chocolate truffles infused with authentic French Marc de Champagne and dusted with fine cocoa powder. The ultimate sweet complement to any fresh bouquet.",
    sizes: [
      { id: "standard", name: "8-Piece Keepsake Box", stems: "8 Confections", price: 12, default: true }
    ],
    vases: [
      { id: "none", name: "Luxury Gift Box & Ribbon", price: 0 }
    ],
    stems: []
  },
  {
    id: "botanical-candle",
    slug: "botanical-candle",
    name: "Rose & Santal Botanical Candle",
    subtitle: "Hand-Poured Coconut Soy Wax (50-hr Burn)",
    category: "gift",
    occasion: "Everyday",
    tag: "Add-On",
    rating: 5.0,
    reviewCount: 62,
    images: {
      primary: "images/candle.webp",
      gallery: ["images/candle.webp"]
    },
    shortDescription: "Hand-poured coconut soy candle with Bulgarian rose and warm Australian sandalwood.",
    description: "An artisanal hand-poured botanical candle blending Damascus rose petals, velvet santal, and cedarwood notes in a luxury amber glass vessel. Clean 50-hour burn.",
    sizes: [
      { id: "standard", name: "8 oz Amber Glass Jar", stems: "50-Hour Burn", price: 16, default: true }
    ],
    vases: [
      { id: "none", name: "Signature Kraft Box", price: 0 }
    ],
    stems: []
  },
  {
    id: "brass-shears",
    slug: "brass-shears",
    name: "Florist Brass Pruning Shears",
    subtitle: "Heavy-Gauge Botanical Conditioning Shears",
    category: "gift",
    occasion: "Care",
    tag: "Essential",
    rating: 4.9,
    reviewCount: 48,
    images: {
      primary: "images/shears.webp",
      gallery: ["images/shears.webp"]
    },
    shortDescription: "Precision brass-plated shears for clean 45-degree floral stem conditioning.",
    description: "Designed for floral care enthusiasts. Heavy-gauge brass alloy construction with razor-sharp carbon steel blades, ensuring clean 45-degree angle cuts for optimal stem hydration.",
    sizes: [
      { id: "standard", name: "Classic 7-Inch Shears", stems: "Carbon Steel Blade", price: 18, default: true }
    ],
    vases: [
      { id: "none", name: "Cotton Storage Pouch", price: 0 }
    ],
    stems: []
  }
];

/**
 * Get product by slug identifier (checks main catalog and gift add-ons)
 */
export function getProductBySlug(slug) {
  return PRODUCTS.find(p => p.slug === slug) || GIFT_ADDONS.find(p => p.slug === slug) || null;
}

/**
 * Get only Featured & Best-Selling arrangements for homepage curation (excluding combo sets which have their own showcase)
 */
export function getFeaturedProducts() {
  return PRODUCTS.filter(
    p => p.category !== "combo"
      && p.occasion !== "Halloween & Autumn"
      && (p.featured || p.tag === "Bestseller" || p.rating >= 4.9)
  ).slice(0, 6);
}

/**
 * Get all curated gift combos
 */
export function getGiftCombos() {
  return PRODUCTS.filter(p => p.category === "combo" || p.isCombo);
}

/**
 * Get gift sets intended for the standard multi-card homepage showcase.
 */
export function getGiftCombosForGrid() {
  return getGiftCombos().filter(combo => combo.homepagePlacement !== "banner");
}

/**
 * Get the singular gift set highlighted in the homepage feature banner.
 */
export function getHomepageComboBanner() {
  return getGiftCombos().find(combo => combo.homepagePlacement === "banner") || null;
}

/**
 * Get curated gift sets that include a given catalogue item.
 */
export function getGiftCombosForProduct(slug) {
  return getGiftCombos().filter(combo =>
    combo.comboItems?.some(item => item.slug === slug)
  );
}

/**
 * Get gift-set upgrades that can safely replace a single bag item. A set is
 * not offered when the bag already contains that set or another component of it.
 */
export function getGiftComboUpgradesForCartItem(item, cartItems = []) {
  if (!item || item.isCombo) return [];

  return getGiftCombosForProduct(item.slug).filter(combo => {
    const matchingComponent = combo.comboItems?.find(component => component.slug === item.slug);
    const matchesCuratedPresentation = matchingComponent
      && matchingComponent.sizeId === item.size?.id
      && matchingComponent.vaseId === item.vase?.id;
    const setOrComponentAlreadyInBag = cartItems.some(cartItem =>
      cartItem.id !== item.id && (
        cartItem.slug === combo.slug
        || combo.comboItems?.some(component => component.slug === cartItem.slug)
      )
    );
    return matchesCuratedPresentation && !setOrComponentAlreadyInBag;
  });
}

/**
 * Filter catalog products by category
 */
export function getProductsByCategory(category = "all") {
  if (!category || category === "all") return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

/**
 * Get all unique categories
 */
export function getAllCategories() {
  return ["all", "bouquet", "combo", "luxury", "gift", "celebration"];
}

/**
 * Get all unique occasions
 */
export function getAllOccasions() {
  const occasions = new Set(PRODUCTS.map(p => p.occasion));
  return ["all", ...Array.from(occasions)];
}

/**
 * Search products by keyword
 */
export function searchProducts(keyword = "") {
  if (!keyword) return PRODUCTS;
  const term = keyword.toLowerCase().trim();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.subtitle.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term) ||
    p.occasion.toLowerCase().includes(term) ||
    p.description.toLowerCase().includes(term) ||
    (p.stems && p.stems.some(s => s.name.toLowerCase().includes(term))) ||
    (p.comboIncludes && p.comboIncludes.some(c => c.toLowerCase().includes(term)))
  );
}

/**
 * Get affordable / petite luxury products (starting price <= $48)
 */
export function getAffordableProducts() {
  return PRODUCTS.filter(p => {
    const minPrice = Math.min(...p.sizes.map(s => s.price));
    return minPrice <= 48;
  }).sort((a, b) => {
    const minA = Math.min(...a.sizes.map(s => s.price));
    const minB = Math.min(...b.sizes.map(s => s.price));
    return minA - minB;
  });
}
