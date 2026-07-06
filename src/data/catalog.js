// Catalog data for Priyanka Jewellery — Tanishq-style categories with dummy products.
// Images are generated as elegant SVG placeholders (see ProductImage.jsx), so no
// external assets are needed. Prices are illustrative (in INR).

export const CATEGORIES = [
  { slug: 'rings', name: 'Rings', icon: '💍', blurb: 'Solitaire, band & cocktail rings' },
  { slug: 'earrings', name: 'Earrings', icon: '👂', blurb: 'Studs, jhumkas & drops' },
  { slug: 'necklaces', name: 'Necklaces', icon: '📿', blurb: 'Chokers & long haars' },
  { slug: 'pendants', name: 'Pendants', icon: '🔻', blurb: 'Everyday & festive pendants' },
  { slug: 'mangalsutra', name: 'Mangalsutra', icon: '🖤', blurb: 'Traditional & modern' },
  { slug: 'bangles', name: 'Bangles', icon: '⭕', blurb: 'Gold & diamond bangles' },
  { slug: 'bracelets', name: 'Bracelets', icon: '🔗', blurb: 'Tennis & charm bracelets' },
  { slug: 'chains', name: 'Chains', icon: '⛓️', blurb: 'Rope, box & rope chains' },
  { slug: 'nose-pins', name: 'Nose Pins', icon: '✨', blurb: 'Studs & rings' },
  { slug: 'kada', name: 'Kada', icon: '🟡', blurb: 'Bold gold kadas' },
  { slug: 'coins', name: 'Gold Coins', icon: '🪙', blurb: '24KT coins & bars' },
  { slug: 'sets', name: 'Jewellery Sets', icon: '👑', blurb: 'Bridal & party sets' },
];

// Metal / theme used to tint the placeholder image per category.
const THEME = {
  rings: 'gold', earrings: 'rose', necklaces: 'gold', pendants: 'diamond',
  mangalsutra: 'black', bangles: 'gold', bracelets: 'rose', chains: 'gold',
  'nose-pins': 'diamond', kada: 'gold', coins: 'gold', sets: 'diamond',
};

const NAMES = {
  rings: ['Aria Solitaire Ring', 'Padma Floral Ring', 'Regal Band Ring', 'Celeste Halo Ring', 'Nyra Cocktail Ring', 'Ira Twist Ring'],
  earrings: ['Meenakshi Jhumka', 'Solitaire Studs', 'Rani Chandbali', 'Dewdrop Danglers', 'Peacock Jhumka', 'Zara Hoops'],
  necklaces: ['Kundan Choker', 'Rivaah Bridal Haar', 'Aurora Layered Necklace', 'Temple Necklace', 'Pearl Rani Haar', 'Diamond Line Necklace'],
  pendants: ['Radiant Heart Pendant', 'Om Sacred Pendant', 'Solitaire Pendant', 'Butterfly Pendant', 'Initial Pendant', 'Evil Eye Pendant'],
  mangalsutra: ['Sanskriti Mangalsutra', 'Modern Tanmaniya', 'Diamond Mangalsutra', 'Long Mangalsutra', 'Nallpusalu Chain', 'Bridal Mangalsutra'],
  bangles: ['Antique Kada Bangle', 'Diamond Tennis Bangle', 'Meena Bangle Pair', 'Openable Bangle', 'Filigree Bangle', 'Bridal Bangle Set'],
  bracelets: ['Adjustable Charm Bracelet', 'Diamond Tennis Bracelet', 'Rose Gold Cuff', 'Evara Bracelet', 'Beaded Bracelet', 'Infinity Bracelet'],
  chains: ['Rope Gold Chain', 'Box Link Chain', 'Figaro Chain', 'Singapore Chain', 'Byzantine Chain', 'Curb Chain'],
  'nose-pins': ['Solitaire Nose Pin', 'Floral Nath', 'Press Nose Stud', 'Diamond Nose Ring', 'Screw Nose Pin', 'Bridal Nath'],
  kada: ['Rajwada Gold Kada', 'Textured Broad Kada', 'Nagas Kada', 'Diamond Kada', 'Twin Line Kada', 'Antique Kada'],
  coins: ['24KT Lakshmi Coin 2g', '24KT Gold Coin 5g', '24KT Gold Coin 10g', '22KT Gold Coin 4g', 'Silver Coin 10g', 'Ganesh Gold Coin 8g'],
  sets: ['Rivaah Bridal Set', 'Polki Party Set', 'Temple Jewellery Set', 'Kundan Necklace Set', 'Pearl Choker Set', 'Diamond Pendant Set'],
};

const PRICES = {
  rings: [24990, 42500, 18750, 55900, 33200, 21400],
  earrings: [15990, 29900, 38500, 12400, 45900, 19900],
  necklaces: [89900, 245000, 132000, 178000, 96500, 154000],
  pendants: [8990, 12400, 22500, 6990, 9990, 7490],
  mangalsutra: [26900, 34500, 48900, 41200, 29900, 62000],
  bangles: [58900, 72400, 46900, 39900, 51200, 118000],
  bracelets: [18900, 44500, 22400, 16900, 12900, 27900],
  chains: [32900, 28400, 41200, 24900, 56900, 36400],
  'nose-pins': [4990, 7490, 3990, 9990, 2990, 11400],
  kada: [64900, 58200, 72400, 96500, 51900, 88900],
  coins: [12400, 31000, 62000, 25600, 990, 49600],
  sets: [199000, 154000, 132000, 118000, 96500, 87500],
};

const TAGS = ['22KT Gold', '18KT Gold · Diamond', '92.5 Silver', 'Rose Gold', '24KT Gold'];

function buildProducts() {
  const all = [];
  CATEGORIES.forEach((cat) => {
    const names = NAMES[cat.slug] || [];
    names.forEach((name, i) => {
      const price = (PRICES[cat.slug] || [])[i] || 9990;
      all.push({
        id: `${cat.slug}-${i + 1}`,
        name,
        category: cat.slug,
        categoryName: cat.name,
        price,
        oldPrice: Math.round((price * 1.12) / 10) * 10,
        theme: THEME[cat.slug] || 'gold',
        metal: TAGS[(i + cat.slug.length) % TAGS.length],
        rating: (4 + ((i * 7) % 10) / 10).toFixed(1),
        bestseller: i % 3 === 0,
      });
    });
  });
  return all;
}

export const PRODUCTS = buildProducts();

export const formatINR = (n) =>
  '₹' + Number(n).toLocaleString('en-IN');

export const getProductsByCategory = (slug) =>
  PRODUCTS.filter((p) => p.category === slug);

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
