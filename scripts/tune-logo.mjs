import fs from 'node:fs';
import path from 'node:path';

const PUB = (f) => path.resolve('public', f);
const light = fs.readFileSync(PUB('logo-lockup-light.svg'), 'utf8');
const dark = fs.readFileSync(PUB('logo-lockup-dark.svg'), 'utf8');

const counts = {};
for (const m of light.matchAll(/fill="([^"]+)"/g)) {
  counts[m[1]] = (counts[m[1]] || 0) + 1;
}
const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 20);
console.log('Light version top fills:', sorted);

const darkCounts = {};
for (const m of dark.matchAll(/fill="([^"]+)"/g)) {
  darkCounts[m[1]] = (darkCounts[m[1]] || 0) + 1;
}
const sortedDark = Object.entries(darkCounts).sort((a, b) => b[1] - a[1]).slice(0, 20);
console.log('Dark version top fills:', sortedDark);

const isDarkish = (hex) => {
  const h = hex.replace('#', '');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.5;
};
const isRuleGoldish = (hex) => /^#(?:FFD|FDC|EED|DDB|F[0-9A-F]B)[0-9A-F]{3}$/i.test(hex);

const darkishLight = [...new Set([...light.matchAll(/fill="(#[A-Fa-f0-9]{6})"/g)].map((m) => m[1]).filter(isDarkish))];
console.log('\nDark-ish fills still present in LIGHT version (need to convert to white or gold):', darkishLight.slice(0, 30));

let fixedLight = light;
for (const d of darkishLight) {
  fixedLight = fixedLight.replace(new RegExp(`fill="${d}"`, 'gi'), 'fill="#FFFFFF"');
}

const nearWhites = [...new Set([...light.matchAll(/fill="(#[A-Fa-f0-9]{6})"/g)].map((m) => m[1]).filter((hex) => {
  const h = hex.replace('#', '');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return r > 210 && g > 210 && b > 210 && hex.toLowerCase() !== '#ffffff';
}))];
console.log('\nNear-whites in LIGHT (subtle antialias, keep) count:', nearWhites.length);

const rectRe = /<rect\s+([^>]*?)(width="\s*\d+(?:\.\d+)?\s*")\s*([^>]*?)(height="\s*[1-6](?:\.\d+)?\s*")\s*([^>]*?)\/>/gi;
const rules = [];
fixedLight.replace(rectRe, (match, a, w, b, h, c) => {
  rules.push(match.substring(0, 180));
  return match;
});
console.log('\nThin rects (rule lines) found:', rules.length);
if (rules.length) console.log('Sample rule:', rules[0]);

let rulesGold = 0;
fixedLight = fixedLight.replace(rectRe, (match, pre, w, mid, h, post) => {
  const attrs = (pre + mid + post);
  const hasNonWhite = /fill="#(?!FFFFFF|FFF)(?:[A-F0-9]{3}|[A-F0-9]{6})"/i.test(attrs);
  if (!/fill="#FFD700"/i.test(attrs)) {
    rulesGold++;
    const cleanedAttrs = attrs.replace(/fill="[^"]*"\s*/gi, ' ').trim();
    return `<rect ${cleanedAttrs} ${w} ${h} fill="#FFD700"/>`;
  }
  return match;
});
console.log('Recolored thin rect rules to gold:', rulesGold);

fixedLight = fixedLight.replace(/<svg([^>]*)>/, (_, a) => {
  const clean = a.replace(/(width|height)="[^"]*"\s*/gi, '').trim();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" ${clean}>`;
});
let fixedDark = dark.replace(/<svg([^>]*)>/, (_, a) => {
  const clean = a.replace(/(width|height)="[^"]*"\s*/gi, '').trim();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" ${clean}>`;
});

const darkGreys = [...new Set([...fixedDark.matchAll(/fill="(#[A-Fa-f0-9]{6})"/g)].map((m) => m[1]).filter((hex) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const delta = Math.max(r, g, b) - Math.min(r, g, b);
  return lum < 0.45 && delta < 30;
}))];
console.log('\nDark grey fills in DARK version (text/rules, convert to dark green):', darkGreys.length);
for (const g of darkGreys) {
  fixedDark = fixedDark.replace(new RegExp(`fill="${g}"`, 'gi'), 'fill="#1B5E20"');
}

fs.writeFileSync(PUB('logo-lockup-light.svg'), fixedLight, 'utf8');
console.log('\nWrote cleaned light lockup');
fs.writeFileSync(PUB('logo-lockup-dark.svg'), fixedDark, 'utf8');
console.log('Wrote cleaned dark lockup');
