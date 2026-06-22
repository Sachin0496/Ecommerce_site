// Generates elegant, on-brand SVG placeholder images for seed data.
// These are intentional (thin-line garment illustrations in the brand palette),
// clearly placeholders, and trivially replaceable by the admin later.
// Stored as real files under /uploads so the swap path is identical to uploads.

const PALETTE = {
  bg: '#EFE7DA',
  bgAlt: '#FAF7F0',
  line: '#252525',
  accent: '#A67845',
  muted: '#6F665C',
  sand: '#DDD0BF',
};

// Thin-line garment glyphs (stroke only), drawn in a 0..320 box centred ~160.
const GLYPHS = {
  shirt: `
    <path d="M110 90 L80 110 L95 140 L115 128 L115 240 L205 240 L205 128 L225 140 L240 110 L210 90
             C200 105 185 112 160 112 C135 112 120 105 110 90 Z"
          fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M148 96 C152 104 168 104 172 96" fill="none" stroke="currentColor" stroke-width="2.2"/>`,
  dress: `
    <path d="M125 92 L110 112 L122 132 L132 124 L110 230 L210 230 L188 124 L198 132 L210 112 L195 92
             C188 104 175 110 160 110 C145 110 132 104 125 92 Z"
          fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M150 98 C154 106 166 106 170 98" fill="none" stroke="currentColor" stroke-width="2.2"/>`,
  pajama: `
    <path d="M112 92 L86 108 L98 134 L116 124 L116 200 L150 200 L150 248 L132 248
             M204 248 L186 248 L186 200 L204 200 L204 124 L222 134 L234 108 L208 92
             C199 104 184 110 160 110 C136 110 121 104 112 92 Z"
          fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    <line x1="150" y1="124" x2="150" y2="248" stroke="currentColor" stroke-width="1.4"/>
    <line x1="170" y1="124" x2="170" y2="248" stroke="currentColor" stroke-width="1.4"/>`,
  robe: `
    <path d="M118 90 L92 112 L104 140 L120 130 L120 244 L200 244 L200 130 L216 140 L228 112 L202 90
             L160 120 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M160 120 L160 244" stroke="currentColor" stroke-width="1.6"/>
    <path d="M126 170 L150 178 M194 170 L170 178" stroke="currentColor" stroke-width="1.4"/>`,
  tee: `
    <path d="M116 96 L88 116 L100 144 L120 132 L120 236 L200 236 L200 132 L220 144 L232 116 L204 96
             C195 108 180 114 160 114 C140 114 125 108 116 96 Z"
          fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`,
};

const GLYPH_ORDER = Object.keys(GLYPHS);

function escapeXml(s = '') {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c])
  );
}

/**
 * @param {object} opts
 * @param {string} opts.label   product/combo name shown subtly
 * @param {string} [opts.glyph] one of GLYPH keys; falls back by index
 * @param {number} [opts.index] used to pick glyph + tone variation
 * @param {boolean} [opts.wide] 4:5 (false) vs 4:3 (true) framing
 */
export function garmentPlaceholderSVG({ label = '', glyph, index = 0, wide = false }) {
  const key = glyph && GLYPHS[glyph] ? glyph : GLYPH_ORDER[index % GLYPH_ORDER.length];
  const tone = index % 2 === 0 ? PALETTE.bg : PALETTE.bgAlt;
  const W = 800;
  const H = wide ? 600 : 1000; // 4:3 or 4:5
  const cx = W / 2;
  const cy = H / 2 - (wide ? 30 : 60);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
  <rect width="${W}" height="${H}" fill="${tone}"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="${PALETTE.sand}" stroke-width="1.5"/>
  <g transform="translate(${cx - 160}, ${cy - 160}) scale(1)" color="${PALETTE.line}" opacity="0.82">
    ${GLYPHS[key]}
  </g>
  <g transform="translate(${cx}, ${H - 120})" text-anchor="middle" font-family="Georgia, serif">
    <line x1="-40" y1="-44" x2="40" y2="-44" stroke="${PALETTE.accent}" stroke-width="1.5"/>
    <text y="0" font-size="26" letter-spacing="1" fill="${PALETTE.line}">${escapeXml(label)}</text>
    <text y="34" font-size="13" letter-spacing="4" fill="${PALETTE.muted}" font-family="Arial, sans-serif">SHONA GARMENTS</text>
  </g>
</svg>`;
}

export function comboPlaceholderSVG({ label = '', index = 0 }) {
  return garmentPlaceholderSVG({ label, index, wide: true, glyph: GLYPH_ORDER[(index + 2) % GLYPH_ORDER.length] });
}
