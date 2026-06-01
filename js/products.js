// ============================================
// LUXETILE — Product Data
// ============================================

const PRODUCTS_DEFAULT = [
  {
    id: 1,
    name: "Carrara White Marble",
    category: "Floor",
    price: 185,
    size: "60×60 cm",
    finish: "Polished",
    material: "Marble",
    description: "Timeless Italian Carrara marble with delicate grey veining. Each tile is unique, bringing natural elegance to any space. Perfect for living rooms, foyers, and bathrooms.",
    image: "images/white_marble.jpg",
    modelTexture: "images/tex_white.png",
    colors: ["#F5F5F0", "#D9D5CE", "#BFBAB2"],
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    thickness: "10mm",
    waterAbsorption: "<0.5%",
    usage: "Indoor"
  },
  {
    id: 2,
    name: "Emperador Dark",
    category: "Floor",
    price: 220,
    size: "60×60 cm",
    finish: "Polished",
    material: "Marble",
    description: "Rich, dark brown marble with golden veining that exudes luxury. A statement tile for those who appreciate bold, dramatic interiors.",
    image: "images/dark_marble.jpg",
    modelTexture: "images/tex_dark.png",
    colors: ["#3E2B1C", "#5C4033", "#8B6F47"],
    rating: 4.9,
    reviews: 89,
    badge: "Premium",
    thickness: "10mm",
    waterAbsorption: "<0.5%",
    usage: "Indoor"
  },
  {
    id: 3,
    name: "Golden Oak Wood Look",
    category: "Floor",
    price: 145,
    size: "20×120 cm",
    finish: "Matte",
    material: "Porcelain",
    description: "Experience the warmth of natural wood with the durability of porcelain. Realistic oak grain texture that brings a cozy, inviting feel to any room.",
    image: "images/wood_look.jpg",
    modelTexture: "images/tex_wood.png",
    colors: ["#C4A35A", "#A67C52", "#8B6F47"],
    rating: 4.7,
    reviews: 201,
    badge: "",
    thickness: "9mm",
    waterAbsorption: "<0.1%",
    usage: "Indoor / Outdoor"
  },
  {
    id: 4,
    name: "Arctic Grey Porcelain",
    category: "Floor",
    price: 165,
    size: "80×80 cm",
    finish: "Matte",
    material: "Porcelain",
    description: "A sleek, modern grey concrete-look porcelain tile. Its subtle texture and neutral tone make it the perfect canvas for contemporary interiors.",
    image: "images/grey_porcelain.jpg",
    colors: ["#9E9E9E", "#757575", "#BDBDBD"],
    rating: 4.6,
    reviews: 156,
    badge: "",
    thickness: "10mm",
    waterAbsorption: "<0.1%",
    usage: "Indoor / Outdoor"
  },
  {
    id: 5,
    name: "Calacatta Gold",
    category: "Wall",
    price: 195,
    size: "30×60 cm",
    finish: "Glossy",
    material: "Ceramic",
    description: "Inspired by the prestigious Calacatta marble, this wall tile features bold gold and grey veining on a white base. Ideal for feature walls and luxury bathrooms.",
    image: "images/white_marble.jpg",
    modelTexture: "images/tex_white.png",
    colors: ["#FEFDF8", "#E8DFD0", "#C8A96E"],
    rating: 4.9,
    reviews: 73,
    badge: "New",
    thickness: "8mm",
    waterAbsorption: "<3%",
    usage: "Indoor"
  },
  {
    id: 6,
    name: "Midnight Black Granite",
    category: "Floor",
    price: 210,
    size: "60×60 cm",
    finish: "Polished",
    material: "Vitrified",
    description: "Deep black with subtle silver flecks that catch the light beautifully. A powerful tile choice for creating dramatic, high-contrast interiors.",
    image: "images/dark_marble.jpg",
    modelTexture: "images/tex_dark.png",
    colors: ["#1A1A1A", "#333333", "#4A4A4A"],
    rating: 4.7,
    reviews: 98,
    badge: "",
    thickness: "10mm",
    waterAbsorption: "<0.05%",
    usage: "Indoor"
  },
  {
    id: 7,
    name: "Sahara Beige",
    category: "Wall",
    price: 95,
    size: "30×60 cm",
    finish: "Matte",
    material: "Ceramic",
    description: "Warm beige tones with natural texture, creating a serene and welcoming atmosphere. Perfect for bathrooms, kitchens, and living spaces.",
    image: "images/beige_ceramic.jpg",
    colors: ["#D4C4A8", "#C4B08C", "#B09B78"],
    rating: 4.5,
    reviews: 234,
    badge: "Value Pick",
    thickness: "8mm",
    waterAbsorption: "<6%",
    usage: "Indoor"
  },
  {
    id: 8,
    name: "Ocean Blue Mosaic",
    category: "Wall",
    price: 250,
    size: "30×30 cm",
    finish: "Glossy",
    material: "Glass",
    description: "Stunning glass mosaic tiles in multiple shades of blue and teal. Each sheet creates a mesmerizing water-inspired pattern. Perfect for pool areas and bathrooms.",
    image: "images/blue_mosaic.jpg",
    colors: ["#1E88E5", "#0097A7", "#4DD0E1"],
    rating: 4.8,
    reviews: 67,
    badge: "Premium",
    thickness: "6mm",
    waterAbsorption: "<0.01%",
    usage: "Indoor / Pool"
  },
  {
    id: 9,
    name: "Rustic Terracotta",
    category: "Outdoor",
    price: 120,
    size: "40×40 cm",
    finish: "Textured",
    material: "Ceramic",
    description: "Authentic terracotta clay tiles with a rustic, handcrafted feel. Their warm, earthy tones and anti-slip texture make them ideal for outdoor spaces.",
    image: "images/terracotta.jpg",
    colors: ["#C75B39", "#B84A2A", "#D4714E"],
    rating: 4.6,
    reviews: 145,
    badge: "",
    thickness: "12mm",
    waterAbsorption: "<6%",
    usage: "Outdoor"
  },
  {
    id: 10,
    name: "Travertine Classic",
    category: "Floor",
    price: 175,
    size: "60×60 cm",
    finish: "Honed",
    material: "Natural Stone",
    description: "Natural travertine with characteristic pitting and warm beige-ivory tones. A timeless material that adds character and sophistication to any interior.",
    image: "images/beige_ceramic.jpg",
    colors: ["#E8D8C4", "#D4C4A8", "#C0AA88"],
    rating: 4.7,
    reviews: 112,
    badge: "",
    thickness: "12mm",
    waterAbsorption: "<1%",
    usage: "Indoor"
  },
  {
    id: 11,
    name: "White Subway Classic",
    category: "Wall",
    price: 85,
    size: "10×30 cm",
    finish: "Glossy",
    material: "Ceramic",
    description: "The timeless subway tile that never goes out of style. Clean, crisp white with a glossy finish — perfect for kitchens and bathroom walls.",
    image: "images/white_marble.jpg",
    colors: ["#FFFFFF", "#F5F5F5", "#EEEEEE"],
    rating: 4.8,
    reviews: 312,
    badge: "Bestseller",
    thickness: "7mm",
    waterAbsorption: "<6%",
    usage: "Indoor"
  },
  {
    id: 12,
    name: "Hexagon Cement",
    category: "Floor",
    price: 155,
    size: "20×23 cm",
    finish: "Matte",
    material: "Cement",
    description: "Modern hexagonal tiles in solid grey cement. Their unique shape creates eye-catching patterns that add contemporary character to floors and walls.",
    image: "images/grey_porcelain.jpg",
    colors: ["#808080", "#A0A0A0", "#606060"],
    rating: 4.5,
    reviews: 88,
    badge: "Trending",
    thickness: "10mm",
    waterAbsorption: "<3%",
    usage: "Indoor"
  },
  {
    id: 13,
    name: "Moroccan Zellige",
    category: "Wall",
    price: 180,
    size: "10×10 cm",
    finish: "Glossy",
    material: "Ceramic",
    description: "Handcrafted Moroccan-inspired tiles with geometric patterns in black and white. Each tile is a work of art, adding exotic elegance to any space.",
    image: "images/geometric_pattern.jpg",
    colors: ["#1A1A1A", "#FFFFFF", "#C8A96E"],
    rating: 4.9,
    reviews: 56,
    badge: "Artisan",
    thickness: "8mm",
    waterAbsorption: "<6%",
    usage: "Indoor"
  },
  {
    id: 14,
    name: "Statuario Royal",
    category: "Floor",
    price: 275,
    size: "120×60 cm",
    finish: "Polished",
    material: "Porcelain",
    description: "Premium large-format tile inspired by the legendary Statuario marble. Bold grey veining on a luminous white base creates a truly luxurious floor.",
    image: "images/white_marble.jpg",
    colors: ["#FAFAF8", "#E0DCD7", "#C0B8A8"],
    rating: 4.9,
    reviews: 45,
    badge: "Luxury",
    thickness: "10mm",
    waterAbsorption: "<0.1%",
    usage: "Indoor"
  },
  {
    id: 15,
    name: "Sandstone Natural",
    category: "Outdoor",
    price: 140,
    size: "60×60 cm",
    finish: "Textured",
    material: "Natural Stone",
    description: "Natural sandstone with a textured anti-slip surface. Its warm earthy tones blend beautifully with gardens, patios, and outdoor entertainment areas.",
    image: "images/terracotta.jpg",
    colors: ["#D2B48C", "#C4A882", "#B89B72"],
    rating: 4.6,
    reviews: 91,
    badge: "",
    thickness: "15mm",
    waterAbsorption: "<3%",
    usage: "Outdoor"
  },
  {
    id: 16,
    name: "Pearl White Glossy",
    category: "Wall",
    price: 110,
    size: "30×60 cm",
    finish: "Glossy",
    material: "Ceramic",
    description: "A pristine white tile with a high-gloss finish and subtle pearl shimmer. Reflects light beautifully, making spaces feel brighter and more spacious.",
    image: "images/beige_ceramic.jpg",
    colors: ["#FEFEFE", "#F5F0EB", "#EDE8E0"],
    rating: 4.4,
    reviews: 178,
    badge: "",
    thickness: "8mm",
    waterAbsorption: "<6%",
    usage: "Indoor"
  },
  {
    id: 17,
    name: "Smoky Quartz",
    category: "Floor",
    price: 195,
    size: "60×60 cm",
    finish: "Polished",
    material: "Vitrified",
    description: "A sophisticated smoky grey tile with quartz-like crystalline patterns. Its polished surface adds depth and dimension to modern interiors.",
    image: "images/grey_porcelain.jpg",
    colors: ["#696969", "#808080", "#A9A9A9"],
    rating: 4.7,
    reviews: 76,
    badge: "",
    thickness: "10mm",
    waterAbsorption: "<0.05%",
    usage: "Indoor"
  },
  {
    id: 18,
    name: "Vintage Walnut",
    category: "Floor",
    price: 160,
    size: "20×120 cm",
    finish: "Matte",
    material: "Porcelain",
    description: "Dark walnut wood-look porcelain with aged character. Rich brown tones and realistic grain patterns create a warm, rustic ambiance.",
    image: "images/wood_look.jpg",
    modelTexture: "images/tex_wood.png",
    colors: ["#5C3A21", "#795C34", "#8B6F47"],
    rating: 4.6,
    reviews: 134,
    badge: "",
    thickness: "9mm",
    waterAbsorption: "<0.1%",
    usage: "Indoor"
  },
  {
    id: 19,
    name: "Emerald Verde",
    category: "Wall",
    price: 230,
    size: "30×60 cm",
    finish: "Polished",
    material: "Marble",
    description: "Luxurious emerald green marble with striking white veining. A bold, jewel-toned tile that transforms any wall into a statement feature.",
    image: "images/green_marble.jpg",
    colors: ["#2E7D32", "#388E3C", "#1B5E20"],
    rating: 4.8,
    reviews: 42,
    badge: "Exclusive",
    thickness: "10mm",
    waterAbsorption: "<0.5%",
    usage: "Indoor"
  },
  {
    id: 20,
    name: "Terrazzo Milano",
    category: "Floor",
    price: 200,
    size: "60×60 cm",
    finish: "Polished",
    material: "Cement",
    description: "Modern terrazzo with colorful chips of marble and stone in a light base. A playful yet sophisticated tile inspired by Italian craftsmanship.",
    image: "images/terrazzo.jpg",
    colors: ["#F0E8E0", "#E8D8C8", "#D8C8B8"],
    rating: 4.7,
    reviews: 63,
    badge: "New",
    thickness: "12mm",
    waterAbsorption: "<3%",
    usage: "Indoor"
  }
];

// Category data for the featured section
const CATEGORIES = [
  {
    name: "Floor Tiles",
    count: "10+ Products",
    image: "images/category_floor.jpg",
    filter: "Floor"
  },
  {
    name: "Wall Tiles",
    count: "7+ Products",
    image: "images/category_wall.jpg",
    filter: "Wall"
  },
  {
    name: "Outdoor Tiles",
    count: "3+ Products",
    image: "images/category_outdoor.jpg",
    filter: "Outdoor"
  }
];

// ============================================
// Dynamic Products — Merges default + localStorage
// ============================================

function getCustomProducts() {
  try {
    return JSON.parse(localStorage.getItem('luxetile_custom_products') || '[]');
  } catch (e) {
    return [];
  }
}

function saveCustomProducts(products) {
  localStorage.setItem('luxetile_custom_products', JSON.stringify(products));
}

function getAllProducts() {
  const custom = getCustomProducts();
  return [...PRODUCTS_DEFAULT, ...custom];
}

function getNextProductId() {
  const all = getAllProducts();
  return all.length > 0 ? Math.max(...all.map(p => p.id)) + 1 : 1;
}

// Global reference used by all pages
const PRODUCTS = getAllProducts();
