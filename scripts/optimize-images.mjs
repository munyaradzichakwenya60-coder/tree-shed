import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('public/treeshed-images');

const MAX_WIDTH = 1600;
const QUALITY = 80;

let totalBefore = 0;
let totalAfter = 0;
let processed = 0;
let skipped = 0;

async function optimizeFile(filePath) {
  const stat = fs.statSync(filePath);
  const sizeKB = stat.size / 1024;

  // Skip tiny files
  if (sizeKB < 50) {
    skipped++;
    return;
  }

  totalBefore += stat.size;

  const ext = path.extname(filePath).toLowerCase();
  const isPng = ext === '.png';
  const isJpg = ext === '.jpg' || ext === '.jpeg';

  if (!isPng && !isJpg) {
    skipped++;
    return;
  }

  try {
    const metadata = await sharp(filePath).metadata();
    const needsResize = metadata.width > MAX_WIDTH;

    // For PNG: convert to WebP
    // For JPG: re-encode to a temp then swap
    let outPath;
    if (isPng) {
      outPath = filePath.replace(/\.png$/i, '.webp');
      if (fs.existsSync(outPath)) {
        totalAfter += fs.statSync(outPath).size;
        processed++;
        return;
      }
    } else {
      // Write to temp, then rename
      outPath = filePath + '.tmp';
    }

    let transform = sharp(filePath);
    if (needsResize) {
      transform = transform.resize(MAX_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true,
      });
    }

    const format = isPng ? 'webp' : 'jpeg';
    const options = isPng ? { quality: QUALITY } : { quality: QUALITY, mozjpeg: true };

    await transform[format](options).toFile(outPath);

    const newSize = fs.statSync(outPath).size;

    if (isPng) {
      // If WebP is larger than original PNG, keep PNG
      if (newSize >= stat.size) {
        fs.unlinkSync(outPath);
        totalAfter += stat.size;
        processed++;
        return;
      }
      totalAfter += newSize;
      const savings = ((1 - newSize / stat.size) * 100).toFixed(1);
      const extras = [];
      if (needsResize) extras.push(`${metadata.width}→${MAX_WIDTH}px`);
      console.log(`  ${path.basename(filePath)}: ${(stat.size/1024).toFixed(0)}kb → ${(newSize/1024).toFixed(0)}kb (${savings}% saved) [PNG→WebP${extras.length ? ' · ' + extras.join(', ') : ''}]`);
    } else {
      // For JPEG: if smaller, replace original
      if (newSize < stat.size) {
        fs.unlinkSync(filePath);
        fs.renameSync(outPath, filePath);
        totalAfter += newSize;
        const savings = ((1 - newSize / stat.size) * 100).toFixed(1);
        const extras = needsResize ? ` [${metadata.width}→${MAX_WIDTH}px]` : '';
        console.log(`  ${path.basename(filePath)}: ${(stat.size/1024).toFixed(0)}kb → ${(newSize/1024).toFixed(0)}kb (${savings}% saved)${extras}`);
      } else {
        fs.unlinkSync(outPath);
        totalAfter += stat.size;
      }
    }

    processed++;
  } catch (err) {
    console.error(`  ERROR processing ${path.basename(filePath)}: ${err.message}`);
    totalAfter += stat.size;
    processed++;
  }
}

async function main() {
  console.log('Optimizing images in', ROOT);
  console.log('Max width:', MAX_WIDTH, 'px | Quality:', QUALITY);
  console.log('---');

  const files = [];
  for (const dir of fs.readdirSync(ROOT)) {
    const full = path.join(ROOT, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const f of fs.readdirSync(full)) {
      const ext = path.extname(f).toLowerCase();
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        files.push(path.join(full, f));
      }
    }
  }

  console.log(`Found ${files.length} image files\n`);

  for (let i = 0; i < files.length; i += 5) {
    await Promise.all(files.slice(i, i + 5).map(optimizeFile));
  }

  console.log('\n=== Summary ===');
  console.log(`Processed: ${processed}`);
  console.log(`Skipped (small/unsupported): ${skipped}`);
  console.log(`Before: ${(totalBefore / 1024 / 1024).toFixed(1)} MB`);
  console.log(`After:  ${(totalAfter / 1024 / 1024).toFixed(1)} MB`);
  if (totalBefore > 0) console.log(`Saved:  ${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%`);
}

main().catch(console.error);
