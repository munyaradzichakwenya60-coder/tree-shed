/** @type {import('tailwindcss').Config} */
//
// ╔══════════════════════════════════════════════════════════════════════╗
// ║  TreeShed Guest Lodge · Bespoke Tailwind Theme                       ║
// ║  Palette aligned with TreeShed brand identity                        ║
// ║  Primary tokens:                                                      ║
// ║    navy     = #2E7D32  ·  Forest Green       (headings, CTAs, nav)   ║
// ║    gold     = #FFD700  ·  Royal Gold         (highlights, prices)    ║
// ║    teal     = #6D8C7C  ·  Wild Sage          (secondary accents)     ║
// ║    cream    = #FBF8F1  ·  Sun-bleached linen (backgrounds, cards)    ║
// ║    charcoal = #333333  ·  Deep Charcoal      (body copy, outlines)   ║
// ╚══════════════════════════════════════════════════════════════════════╝

const T = {
  forest:   '#2E7D32',
  walnut:   '#FFD700',
  sage:     '#6D8C7C',
  linen:    '#FBF8F1',
  espresso: '#333333',
};

const tint = (base, white, t) => {
  const mix = (a, b) => Math.round(a * (1 - t) + b * t);
  const [r1, g1, b1] = [parseInt(base.slice(1,3),16), parseInt(base.slice(3,5),16), parseInt(base.slice(5,7),16)];
  const [r2, g2, b2] = [parseInt(white.slice(1,3),16), parseInt(white.slice(3,5),16), parseInt(white.slice(5,7),16)];
  const h = (n) => n.toString(16).padStart(2, '0');
  return `#${h(mix(r1,r2))}${h(mix(g1,g2))}${h(mix(b1,b2))}`;
};
const scale = (base) => ({
  50:  tint(base, T.linen, 0.92), 100: tint(base, T.linen, 0.82),
  200: tint(base, T.linen, 0.66), 300: tint(base, T.linen, 0.46),
  400: tint(base, T.linen, 0.24), 500: base,
  600: tint(base, T.espresso, 0.18), 700: tint(base, T.espresso, 0.38),
  800: tint(base, T.espresso, 0.62), 900: tint(base, T.espresso, 0.82),
});

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // ═══  TreeShed bespoke palette  ·  extracted July 2026  ═══
        // Primary headings / CTAs: the warm forest green of msasa canopies
        navy:     scale(T.forest),
        // Highlights / stars / prices: hand-carved teak & sunset amber
        gold:     scale(T.walnut),
        // Secondary accents / badges / pill tags: wild sage of Zimbabwe hills
        teal:     scale(T.sage),
        // Backgrounds & cards: sun-bleached, pressed linen bedding
        cream:    scale(T.linen),
        // Body copy & outlines: espresso ink (warm, not blue-black)
        charcoal: scale(T.espresso),
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'booking': '0 25px 60px -15px rgba(46, 125, 50, 0.55)',
        'photo':   '0 30px 60px -20px rgba(51, 51, 51, 0.35)',
      },
      letterSpacing: {
        'widest-xl': '0.25em',
      },
    },
  },
  plugins: [],
};
