#!/usr/bin/env node
/**
 * fetch-treeshed-images.mjs
 *
 * ──────────────────────────────────────────────────────────────
 *  TreeShed IMAGE COLLECTOR
 * ──────────────────────────────────────────────────────────────
 *
 * Crawls the live TreeShed Guest Lodge website (treeshed.co.zw) and
 * downloads every meaningful image so it can be used in this rebuild.
 *
 * Strategy (three sources, merged + de-duplicated):
 *   1. WordPress REST API (/wp-json/wp/v2/media) — the cleanest source
 *   2. Per-page crawl of <img src> and lazy <img data-src>
 *   3. CSS background-image / og:image / link rel=image_src
 *
 * Outputs (into ./public/treeshed-images/):
 *   ├── <section>/<slug>.<ext>      organized, human-readable filenames
 *   └── manifest.json               machine-readable map of every asset
 *
 * Usage:
 *   node scripts/fetch-treeshed-images.mjs              # default target
 *   node scripts/fetch-treeshed-images.mjs --url=https://...
 *   node scripts/fetch-treeshed-images.mjs --dry-run    # list, don't download
 *   node scripts/fetch-treeshed-images.mjs --limit=40   # cap downloads
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

/* ─────────────────────────── config ──────────────────────────── */
const ARGV = process.argv.slice(2);
const argVal = (flag) => {
  const f = ARGV.find((a) => a.startsWith(flag));
  return f ? f.split('=')[1] : undefined;
};
const DRY_RUN = ARGV.includes('--dry-run');
const LIMIT = argVal('--limit') ? Number(argVal('--limit')) : Infinity;
const TARGET = argVal('--url') || 'https://treeshed.co.zw';
const HOST = TARGET.replace(/\/$/, '');

const OUT_ROOT = path.join(ROOT, 'public', 'treeshed-images');
const MANIFEST_PATH = path.join(OUT_ROOT, 'manifest.json');

// Pages to crawl, mapped to the section folder we file their images under.
// Slugs discovered from the live site's actual nav (WordPress).
const PAGES = [
  { path: '/', section: 'home' },
  { path: '/rooms/', section: 'rooms' },
  { path: '/room/deluxe-room/', section: 'rooms' },
  { path: '/room/standard-room/', section: 'rooms' },
  { path: '/room/twin-room/', section: 'rooms' },
  { path: '/about-us/', section: 'about' },
  { path: '/gallery/', section: 'gallery' },
  { path: '/news/', section: 'news' },
  { path: '/contact-us/', section: 'contact' },
];

// Anything matching these substrings is NOT a content photo (skip it).
const SKIP_PATTERNS = [
  '/wp-content/plugins/',     // plugin assets (sliders, chat widgets)
  '/wp-content/themes/',      // theme icons, social logos
  '/wp-includes/',            // WP core assets
  'emoji',                    // wp-emoji-release
  'social-icons',
  'gravatar',
  'facebook.png',
  'instagram.png',
  'tripadvisor.png',
  'whatsapp',
  'favicon',
  'cropped-',                 // generated favicons / app icons
  'data:image',               // inline base64
];

/* ─────────────────────────── helpers ─────────────────────────── */
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/120.0 Safari/537.36 TreeShedImageCollector/1.0';

async function fetchText(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
  });
  if (!r.ok) return { ok: false, status: r.status, text: '' };
  return { ok: true, status: r.status, text: await r.text() };
}

async function fetchJson(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { 'user-agent': UA, accept: 'application/json' },
  });
  if (!r.ok) return { ok: false, status: r.status, json: null };
  return { ok: true, status: r.status, json: await r.json() };
}

function shouldSkip(url) {
  const u = url.toLowerCase();
  return SKIP_PATTERNS.some((p) => u.includes(p));
}

function absHref(src) {
  if (!src) return null;
  if (src.startsWith('data:')) return null;
  if (src.startsWith('http')) return src;
  if (src.startsWith('//')) return 'https:' + src;
  if (src.startsWith('/')) return HOST + src;
  return HOST + '/' + src.replace(/^\.\/?/, '');
}

function extFromUrl(url) {
  const m = url.split('?')[0].match(/\.(jpe?g|png|webp|gif|svg|avif)$/i);
  return m ? m[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
}

// Human-readable slug from a URL filename, e.g.
//   .../TreeShed-Guest-Lodge-Bed-and-Breakfast-Accomodation-Bulawayo3.png
//   -> tree-shed-guest-lodge-...-bulawayo3
function slugFromUrl(url) {
  const base = url.split('?')[0].split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  if (!base) return createHash('sha1').update(url).digest('hex').slice(0, 10);
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

async function ensureDeps() {
  // cheerio makes HTML parsing robust; install on first run if missing.
  let cheerioMod;
  try {
    cheerioMod = await import('cheerio');
  } catch {
    console.log('\n📦  Installing cheerio for HTML parsing...');
    const { execSync } = await import('node:child_process');
    execSync('npm install --save-dev cheerio', { cwd: ROOT, stdio: 'inherit' });
    cheerioMod = await import('cheerio');
  }
  // Handle both CJS default and named export across cheerio versions.
  const cheerio = cheerioMod.default?.load ? cheerioMod.default : cheerioMod;
  return { cheerio };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/* ─────────────────────────── sources ─────────────────────────── */

// Source 1: WordPress media library REST endpoint (paginated, 100/page)
async function collectFromRestApi(found, bySection) {
  console.log('\n──  WP REST API  /wp-json/wp/v2/media  ──');
  let page = 1;
  let total = 0;
  while (true) {
    const url = `${HOST}/wp-json/wp/v2/media?per_page=100&page=${page}&_fields=source_url,title,alt_text,media_type`;
    const { ok, status, json } = await fetchJson(url);
    if (!ok || !Array.isArray(json)) {
      if (status !== 400) console.log(`     page ${page}: ${status} (end)`);
      break;
    }
    if (!json.length) break;
    for (const m of json) {
      if (m.media_type && m.media_type !== 'image') continue;
      const u = absHref(m.source_url);
      if (!u || shouldSkip(u)) continue;
      found.add(u);
      bySection.set(u, bySection.get(u) || 'media-library');
    }
    total += json.length;
    console.log(`     page ${page}: ${json.length} media items`);
    page++;
    await sleep(250); // be polite
    if (json.length < 100) break;
    if (page > 20) break; // hard safety cap
  }
  console.log(`     ✓ REST API contributed ${total} raw items`);
}

// Source 2: crawl each known page for <img>, data-src, srcset, og:image
async function collectFromPages(found, bySection, cheerio) {
  console.log('\n──  Page crawl  (<img>, data-src, srcset, og:image)  ──');
  for (const { path: p, section } of PAGES) {
    const url = HOST + p;
    const { ok, status, text } = await fetchText(url);
    if (!ok) {
      console.log(`     ${p}  →  ${status} (skipped)`);
      continue;
    }
    const $ = cheerio.load(text);
    let count = 0;

    $('img').each((_, el) => {
      // prefer data-src (lazy-loaded originals) over the tiny placeholder src
      const raw = $(el).attr('data-src') || $(el).attr('src');
      const u = absHref(raw);
      if (u && !shouldSkip(u)) {
        found.add(u);
        bySection.set(u, section);
        count++;
      }
    });

    // srcset values can contain full-size variants not in src
    $('img[srcset]').each((_, el) => {
      const srcset = $(el).attr('srcset') || '';
      srcset.split(',').forEach((part) => {
        const u = absHref(part.trim().split(' ')[0]);
        if (u && !shouldSkip(u)) {
          found.add(u);
          bySection.set(u, section);
          count++;
        }
      });
    });

    $('meta[property="og:image"], meta[name="twitter:image"], link[rel="image_src"]').each((_, el) => {
      const raw = $(el).attr('content') || $(el).attr('href');
      const u = absHref(raw);
      if (u && !shouldSkip(u)) {
        found.add(u);
        bySection.set(u, section);
        count++;
      }
    });

    // CSS background images
    $('[style]').each((_, el) => {
      const style = $(el).attr('style') || '';
      const re = /url\(["']?(.*?)["']?\)/g;
      let m;
      while ((m = re.exec(style))) {
        const u = absHref(m[1]);
        if (u && !shouldSkip(u)) {
          found.add(u);
          bySection.set(u, section);
          count++;
        }
      }
    });

    console.log(`     ${p}  →  ${count} image refs`);
    await sleep(300);
  }
}

/* ─────────────────────────── download ────────────────────────── */
async function downloadAll(urls, bySection) {
  console.log(`\n──  Downloading ${Math.min(urls.length, LIMIT)} images  ──`);
  if (!DRY_RUN) {
    fs.mkdirSync(OUT_ROOT, { recursive: true });
  }

  const manifest = [];
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (const u of urls) {
    if (downloaded >= LIMIT) {
      console.log(`     ⏹  reached --limit=${LIMIT}, stopping.`);
      break;
    }

    const section = bySection.get(u) || 'misc';
    const ext = extFromUrl(u);
    const slug = slugFromUrl(u);
    const dir = path.join(OUT_ROOT, section);
    const file = path.join(dir, `${slug}.${ext}`);
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');

    if (DRY_RUN) {
      console.log(`     [dry-run] ${section}/${slug}.${ext}  ←  ${u}`);
      manifest.push({ section, file: rel, sourceUrl: u, ext });
      continue;
    }

    fs.mkdirSync(dir, { recursive: true });

    if (fs.existsSync(file)) {
      skipped++;
      manifest.push({ section, file: rel, sourceUrl: u, ext, cached: true });
      continue;
    }

    try {
      const r = await fetch(u, {
        signal: AbortSignal.timeout(30000),
        headers: { 'user-agent': UA, referer: HOST + '/' },
      });
      if (!r.ok) {
        console.log(`     ✗ ${r.status}  ${slug}`);
        failed++;
        continue;
      }
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 3000) {
        // tiny = likely a tracking pixel or icon, skip
        console.log(`     · too small (${buf.length}b)  ${slug}`);
        skipped++;
        continue;
      }
      fs.writeFileSync(file, buf);
      downloaded++;
      manifest.push({
        section,
        file: rel,
        sourceUrl: u,
        ext,
        bytes: buf.length,
      });
      process.stdout.write(`     ✓ ${section}/${slug}.${ext}  (${(buf.length / 1024).toFixed(0)}kb)\n`);
      await sleep(150);
    } catch (err) {
      console.log(`     ✗ err  ${slug}  (${err.message})`);
      failed++;
    }
  }

  return { manifest, downloaded, skipped, failed };
}

/* ─────────────────────────── main ────────────────────────────── */
async function main() {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  TreeShed Image Collector');
  console.log(`  Target : ${TARGET}`);
  console.log(`  Mode   : ${DRY_RUN ? 'DRY RUN (no downloads)' : 'download'}`);
  console.log(`  Output : public/treeshed-images/`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  const { cheerio } = await ensureDeps();
  const found = new Set(); // unique image URLs
  const bySection = new Map(); // url -> section folder

  // REST API may be disabled on some WP installs — wrap defensively.
  try {
    await collectFromRestApi(found, bySection);
  } catch (err) {
    console.log(`\n  ⚠  REST API unavailable (${err.message}) — relying on page crawl only.`);
  }

  await collectFromPages(found, bySection, cheerio);

  // WordPress generates many thumbnail sizes per upload (-300x200, -600x400,
  // -1024x768, -2x1, -1x1, -scaled, ...). Collapse every variant down to its
  // ORIGINAL full-size URL so we download each photo exactly once.
  const variantsRe = /-\d+x\d+|-scaled|-1x1|-2x1|-rotated|-\d+x\d+c?\w*/;
  const originals = new Map(); // originalUrl -> section
  for (const u of found) {
    const base = u.replace(variantsRe, '').replace(/(\.[a-z0-9]+)$/i, '$1');
    if (!originals.has(base)) {
      originals.set(base, bySection.get(u) || 'misc');
    }
  }

  const urls = [...originals.keys()];
  for (const u of urls) bySection.set(u, originals.get(u));
  console.log(
    `\n  🧹  De-duplicated WordPress thumbnails: ${found.size} refs → ${urls.length} originals`,
  );
  console.log(`  🔎  Total unique image candidates: ${urls.length}`);
  if (!urls.length) {
    console.log('\n  ⚠  No images found. Check the site is reachable.');
    process.exit(1);
  }

  // Sort: gallery first (highest value), then alphabetical by section.
  urls.sort((a, b) => {
    const sa = bySection.get(a) || 'zzz';
    const sb = bySection.get(b) || 'zzz';
    return sa === sb ? a.localeCompare(b) : sa.localeCompare(sb);
  });

  const { manifest, downloaded, skipped, failed } = await downloadAll(urls, bySection);

  if (!DRY_RUN) {
    // Group manifest by section for easy consumption.
    const grouped = {};
    for (const m of manifest) {
      (grouped[m.section] = grouped[m.section] || []).push(m);
    }
    fs.writeFileSync(
      MANIFEST_PATH,
      JSON.stringify(
        {
          meta: {
            source: TARGET,
            collectedAt: new Date().toISOString(),
            totalUnique: urls.length,
            downloaded,
            cached: skipped,
            failed,
          },
          sections: grouped,
        },
        null,
        2,
      ),
    );
    console.log(`\n  📄  manifest written → ${path.relative(ROOT, MANIFEST_PATH)}`);
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  Done.`);
  console.log(`    downloaded : ${downloaded}`);
  console.log(`    cached     : ${skipped}`);
  console.log(`    failed     : ${failed}`);
  console.log(`    output     : public/treeshed-images/<section>/`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(
    '\n  Next: import collected images in your components, e.g.\n' +
      '    import hero from "/treeshed-images/home/<file>.jpg"\n' +
      '  or copy them into src/assets/ for Vite to hash & optimize.\n',
  );
}

main().catch((err) => {
  console.error('\n❌  Collector failed:');
  console.error(err);
  process.exit(1);
});
