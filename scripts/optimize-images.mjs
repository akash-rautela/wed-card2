import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const WEDDINGS_DIR = path.resolve('src/weddings');
const OUTPUT_ROOT = path.resolve('public/optimized');
const WIDTHS = [480, 800, 1200];
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function optimizeWeddingAssets(slug) {
  const assetsDir = path.join(WEDDINGS_DIR, slug, 'assets');
  let entries;
  try {
    entries = await fs.readdir(assetsDir, { withFileTypes: true });
  } catch {
    console.log(`[optimize-images] No assets folder for ${slug}, skipping.`);
    return;
  }

  const outDir = path.join(OUTPUT_ROOT, slug);
  await ensureDir(outDir);

  let ogSourcePath = null;

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;

    const baseName = path.basename(entry.name, ext);
    const inputPath = path.join(assetsDir, entry.name);

    // Track preferred image for WhatsApp OG preview (1200x630)
    if (baseName === 'gallery-couple-arch' || (!ogSourcePath && baseName.startsWith('gallery-'))) {
      ogSourcePath = inputPath;
    } else if (!ogSourcePath && baseName === 'event-wedding') {
      ogSourcePath = inputPath;
    }

    const image = sharp(inputPath).rotate();
    const metadata = await image.metadata();

    for (const width of WIDTHS) {
      const targetWidth = metadata.width ? Math.min(width, metadata.width) : width;
      const webpOut = path.join(outDir, `${baseName}-${width}.webp`);
      await sharp(inputPath)
        .rotate()
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: width >= 1200 ? 78 : 74, effort: 5 })
        .toFile(webpOut);

      // Generate a single mid-size JPEG fallback for older browsers
      if (width === 800) {
        const jpgOut = path.join(outDir, `${baseName}-800.jpg`);
        await sharp(inputPath)
          .rotate()
          .resize({ width: targetWidth, withoutEnlargement: true })
          .jpeg({ quality: 80, mozjpeg: true })
          .toFile(jpgOut);
      }
    }

    console.log(`[optimize-images] Optimized ${slug}/${baseName}`);
  }

  // Generate dedicated 1200x630 WhatsApp/OpenGraph link preview image (< 180 KB)
  if (ogSourcePath) {
    const ogOut = path.join(outDir, 'og-preview.jpg');
    await sharp(ogSourcePath)
      .rotate()
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(ogOut);
    console.log(`[optimize-images] Generated ${slug}/og-preview.jpg (1200x630)`);
  }
}

async function main() {
  let weddingDirs;
  try {
    weddingDirs = await fs.readdir(WEDDINGS_DIR, { withFileTypes: true });
  } catch {
    console.log('[optimize-images] No src/weddings directory found.');
    return;
  }

  for (const dirent of weddingDirs) {
    if (dirent.isDirectory()) {
      await optimizeWeddingAssets(dirent.name);
    }
  }
}

main().catch((err) => {
  console.error('[optimize-images] Failed:', err);
  process.exit(1);
});
