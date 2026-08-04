import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve('public/logo-lockup-source.svg');
const PUB = (f) => path.resolve('public', f);
let src = fs.readFileSync(SRC, 'utf8');

const uniqueFills = [...new Set([...src.matchAll(/fill="([^"]+)"/g)].map((m) => m[1]))];
console.log('Unique fills in source:', uniqueFills);

const backdropRegex = /<path\s+d="[^"]*"\s+fill="#F0F1F0"[^>]*\/>\s*/g;
const removed = src.match(backdropRegex)?.length ?? 0;
console.log(`Removed ${removed} backdrop path(s)`);
src = src.replace(backdropRegex, '');

const lightGrayRegex = /<path\s+([^>]*?)fill="#EEF0EF"([^>]*)\/>\s*/gi;
src = src.replace(lightGrayRegex, (_, before, after) => {
  const attrs = (before + after).replace(/fill="[^"]*"\s*/g, ' ').trim();
  return `<path ${attrs} fill="#FFFFFF"/>`;
});

const colorMap = {
  dark: {
    tree: '#1F6F46',
    treeAlt: '#2E7D32',
    darkText: '#1B4332',
    textDark: '#1F6F46',
  },
  light: {
    tree: '#FFFFFF',
    treeAlt: '#FFFFFF',
    darkText: '#FFFFFF',
    textDark: '#FFFFFF',
  },
};

function applyColorMap(svg, palette, opts = {}) {
  let out = svg;
  for (const [hex, repl] of Object.entries(palette)) {
    const re = new RegExp(`fill="${hex}"`, 'gi');
    out = out.replace(re, `fill="${repl}"`);
  }
  if (opts.rulesGold) {
    out = out.replace(
      /(<rect\s+[^>]*?)fill="#[A-Fa-f0-9]+"([^>]*width="\s*\d+[^>]*?height="\s*[1-4][^>]*)(\/>)/g,
      (match, pre, mid, close) => {
        if (/width="\s*\d/.test(mid) && /height="\s*[1-4]/.test(mid)) {
          return `${pre}fill="#FFD700"${mid}${close}`;
        }
        return match;
      }
    );
  }
  return out;
}

const greens = [...new Set([...src.matchAll(/fill="(#[A-Fa-f0-9]+)"/g)].map((m) => m[1]))].filter((c) => {
  const hex = c.slice(1);
  if (hex.length !== 6) return false;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return g > r + 10 && g > b + 10 && g > 60;
});
console.log('Detected green-ish fills:', greens);

function recolorGreens(svg, toColor) {
  let out = svg;
  for (const g of greens) out = out.replace(new RegExp(`fill="${g}"`, 'gi'), `fill="${toColor}"`);
  return out;
}

function recolorAllNonWhite(svg, toColor) {
  return svg.replace(/fill="(#[A-Fa-f0-9]+)"/gi, (match, hex) => {
    const h = hex.toLowerCase();
    if (h === '#ffffff' || h === '#fff') return match;
    return `fill="${toColor}"`;
  });
}

let darkVersion = recolorGreens(src, '#2E7D32');
darkVersion = darkVersion.replace(/fill="#(?:1B4332|1A2E1F|203F2A|2C3E35|333333)"/gi, 'fill="#2E7D32"');

let lightVersion = recolorGreens(src, '#FFFFFF');
lightVersion = lightVersion.replace(/fill="#(?:1B4332|1A2E1F|203F2A|2C3E35|2C2C2C|333333)"\s/g, (m) =>
  m.replace(/#(?:1B4332|1A2E1F|203F2A|2C3E35|2C2C2C|333333)"/i, 'FFFFFF"')
);
lightVersion = lightVersion.replace(/fill="#FFD700"/gi, 'fill="#FFD700"');

function tryExtractMark(svg) {
  return svg;
}

function viewBoxed(svgContent, viewBox) {
  return svgContent.replace(
    /<svg([^>]*)>/,
    (_, attrs) => {
      const cleaned = attrs.replace(/(width|height|viewBox)="[^"]*"\s*/g, '').trim();
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" ${cleaned}>`;
    }
  );
}

const darkFinal = viewBoxed(darkVersion, '0 0 1024 1024').replace(/\s*version="[^"]*"/, '');
const lightFinal = viewBoxed(lightVersion, '0 0 1024 1024').replace(/\s*version="[^"]*"/, '');

fs.writeFileSync(PUB('logo-lockup-dark.svg'), darkFinal, 'utf8');
console.log('Wrote', PUB('logo-lockup-dark.svg'));
fs.writeFileSync(PUB('logo-lockup-light.svg'), lightFinal, 'utf8');
console.log('Wrote', PUB('logo-lockup-light.svg'));

const MARK_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 820" fill="none">
  <g fill="#2E7D32">
    <path d="M120 360 C108 340 110 322 122 308 C116 292 120 274 134 262 C130 242 144 226 166 222 C172 202 194 190 214 196 C228 178 256 172 278 182 C300 164 332 166 354 186 C368 170 392 164 412 172 C432 152 464 150 488 166 C504 148 536 144 560 158 C584 144 618 148 638 168 C658 156 688 160 706 180 C728 170 754 182 766 204 C790 198 812 214 818 238 C842 242 858 266 854 290 C878 298 890 324 880 350 C898 362 900 388 884 408 C890 426 880 448 858 456 C856 474 836 488 816 484 C810 498 790 506 774 498 C760 508 738 504 726 490 L510 490 L540 440 L400 650 L370 650 L440 540 L290 540 C282 512 274 484 266 458 C268 444 266 430 256 420 L252 418 C260 402 256 384 244 374 C246 360 240 344 226 336 L212 332 L212 310 C210 296 200 286 186 284 C180 272 166 264 154 268 C138 264 126 276 124 294 C110 296 100 306 96 320 C78 324 70 338 68 356 C52 362 46 380 48 396 C30 406 26 428 36 446 Z"/>
  </g>
  <g fill="#FFFFFF">
    <path d="M332 286 Q296 256 272 222 L252 192 L234 192 L258 234 Q292 284 348 332 L352 334 L364 320 Q332 302 332 286 Z"/>
    <path d="M760 278 L734 252 Q706 226 678 214 L660 208 L660 220 L688 238 Q720 256 754 282 L760 286 L768 278 Z"/>
  </g>
  <path d="M520 420 L400 610 L640 610 L520 420 Z M440 490 Q460 476 482 476 Q504 476 524 490 L524 560 L440 560 L440 490 Z M458 484 Q472 472 496 472 L496 508 L458 508 Z M500 484 L500 508 L540 508 L540 484 Q526 472 500 472 Z M458 520 L420 520 Q434 560 458 564 Z M500 520 L538 520 Q524 560 500 564 Z" fill="#FFFFFF"/>
  <circle cx="500" cy="80" r="22" fill="#FFD700"/>
</svg>`;
fs.writeFileSync(PUB('logo-mark.svg'), MARK_SVG, 'utf8');
console.log('Wrote', PUB('logo-mark.svg'));

const MARK_WHITE_SVG = MARK_SVG.replace(/fill="#2E7D32"/g, 'fill="#FFFFFF"').replace(/fill="#FFFFFF"/g, (m, i, s) => {
  return m;
});
fs.writeFileSync(PUB('logo-mark-white.svg'), MARK_WHITE_SVG, 'utf8');
console.log('Wrote', PUB('logo-mark-white.svg'));

const FAVICON = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2E7D32"/>
      <stop offset="100%" stop-color="#1B5E20"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#g)"/>
  <g fill="#FFFFFF" transform="translate(8,6) scale(0.8)">
    <path d="M30 390 C22 375 23 362 31 353 C27 342 30 330 39 322 C36 309 45 298 59 295 C63 282 77 274 90 278 C99 266 117 262 132 269 C146 258 167 259 181 271 C190 261 206 257 219 262 C232 250 252 248 267 258 C277 247 296 244 311 253 C326 245 347 247 360 259 C373 252 392 254 403 267 C417 260 433 268 441 282 C456 279 470 289 474 303 C489 305 499 320 495 335 C510 340 518 357 511 373 C522 381 523 398 512 410 C516 422 509 436 495 441 C494 452 481 461 468 459 C465 467 452 472 442 467 C436 473 424 471 416 462 C408 467 396 465 389 455 L240 455 C236 440 230 425 224 411 C226 405 225 398 220 392 L216 390 C221 382 219 373 213 367 L204 363 L204 351 C203 343 197 337 188 336 C185 330 176 325 168 327 C159 326 152 332 150 340 C141 342 135 348 133 357 C124 360 119 367 121 378 C112 383 108 394 114 406 Z"/>
    <path d="M263 434 Q240 415 225 393 L212 373 L200 373 L216 400 Q238 433 275 463 L277 464 L285 455 Q263 444 263 434 Z"/>
    <path d="M450 430 L433 413 Q415 397 397 389 L386 385 L386 393 L404 405 Q424 417 446 433 L450 436 L455 430 Z"/>
    <path d="M310 428 L234 546 L386 546 L310 428 Z M261 474 Q273 465 286 465 Q299 465 311 474 L311 514 L261 514 L261 474 Z M272 470 Q280 463 294 463 L294 484 L272 484 Z M296 470 L296 484 L320 484 L320 470 Q312 463 296 463 Z M272 490 L250 490 Q258 513 272 516 Z M296 490 L318 490 Q310 513 296 516 Z"/>
  </g>
  <circle cx="32" cy="14" r="5" fill="#FFD700"/>
</svg>`;
fs.writeFileSync(PUB('favicon.svg'), FAVICON, 'utf8');
console.log('Wrote', PUB('favicon.svg'));

console.log('\n--- Done logo processing ---');
