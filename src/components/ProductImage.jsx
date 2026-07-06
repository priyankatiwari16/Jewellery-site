// Elegant SVG "dummy" product image — no external assets required.
// Renders a themed gradient tile with a jewellery glyph, so the storefront
// looks intentional while placeholder photos are swapped in later.

const THEMES = {
  gold: { from: '#f7eccf', to: '#e6cd8f', ring: '#c6a04e', glow: '#fff7e0' },
  rose: { from: '#f9e4e4', to: '#eec3c9', ring: '#c98a97', glow: '#fff0f2' },
  diamond: { from: '#eef3f7', to: '#d7e2ec', ring: '#9fb3c8', glow: '#ffffff' },
  black: { from: '#efe9ec', to: '#d9cdd3', ring: '#3a2b30', glow: '#ffffff' },
};

const GLYPHS = {
  rings: (c) => `<circle cx="100" cy="118" r="34" fill="none" stroke="${c}" stroke-width="7"/><path d="M100 60l14 22h-28z" fill="${c}"/>`,
  earrings: (c) => `<circle cx="78" cy="70" r="7" fill="${c}"/><path d="M78 77 q-18 30 0 44 q18-14 0-44" fill="none" stroke="${c}" stroke-width="6"/><circle cx="122" cy="70" r="7" fill="${c}"/><path d="M122 77 q-18 30 0 44 q18-14 0-44" fill="none" stroke="${c}" stroke-width="6"/>`,
  necklaces: (c) => `<path d="M55 62 Q100 150 145 62" fill="none" stroke="${c}" stroke-width="6"/><circle cx="100" cy="128" r="12" fill="${c}"/>`,
  pendants: (c) => `<path d="M60 66 H140" stroke="${c}" stroke-width="5"/><path d="M100 70 l20 34 -20 30 -20-30z" fill="${c}"/>`,
  mangalsutra: (c) => `<path d="M52 66 Q100 140 148 66" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="4 5"/><circle cx="90" cy="120" r="9" fill="${c}"/><circle cx="110" cy="120" r="9" fill="${c}"/>`,
  bangles: (c) => `<circle cx="100" cy="110" r="42" fill="none" stroke="${c}" stroke-width="10"/>`,
  bracelets: (c) => `<ellipse cx="100" cy="110" rx="46" ry="30" fill="none" stroke="${c}" stroke-width="8"/><circle cx="100" cy="80" r="7" fill="${c}"/>`,
  chains: (c) => `<g fill="none" stroke="${c}" stroke-width="6"><circle cx="80" cy="110" r="14"/><circle cx="104" cy="110" r="14"/><circle cx="128" cy="110" r="14"/></g>`,
  'nose-pins': (c) => `<circle cx="100" cy="110" r="10" fill="${c}"/><path d="M100 100 v-34" stroke="${c}" stroke-width="5"/>`,
  kada: (c) => `<circle cx="100" cy="110" r="40" fill="none" stroke="${c}" stroke-width="14"/>`,
  coins: (c) => `<circle cx="100" cy="112" r="40" fill="none" stroke="${c}" stroke-width="6"/><text x="100" y="124" font-size="34" fill="${c}" text-anchor="middle" font-family="Georgia">₹</text>`,
  sets: (c) => `<path d="M58 70 Q100 130 142 70" fill="none" stroke="${c}" stroke-width="5"/><circle cx="80" cy="60" r="6" fill="${c}"/><circle cx="120" cy="60" r="6" fill="${c}"/><circle cx="100" cy="112" r="10" fill="${c}"/>`,
};

export default function ProductImage({ category = 'rings', theme = 'gold', name = '', className = '' }) {
  const t = THEMES[theme] || THEMES.gold;
  const glyph = (GLYPHS[category] || GLYPHS.rings)(t.ring);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="bg" cx="50%" cy="38%" r="75%">
          <stop offset="0%" stop-color="${t.glow}"/>
          <stop offset="55%" stop-color="${t.from}"/>
          <stop offset="100%" stop-color="${t.to}"/>
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#bg)"/>
      <circle cx="100" cy="106" r="70" fill="#ffffff" opacity="0.28"/>
      ${glyph}
    </svg>`;
  const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  return <img src={uri} alt={name} loading="lazy" className={className} />;
}
