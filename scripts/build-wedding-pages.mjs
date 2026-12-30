import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Generates static per-wedding HTML files (dist/<slug>/index.html) with exact
 * build-time Open Graph, Twitter Card, and noindex meta tags so WhatsApp,
 * iMessage, and Telegram render rich previews reliably without running JS.
 */
const DIST_DIR = path.resolve('dist');
const WEDDINGS_DIR = path.resolve('src/weddings');

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractMetaBlock(source, slug) {
  const metaMatch = source.match(/meta:\s*\{([\s\S]*?)\},/);
  const block = metaMatch ? metaMatch[1] : '';
  const pick = (key) => {
    const regex = new RegExp(`${key}:\\s*(['"\`])([\\s\\S]*?)\\1`);
    const m = block.match(regex);
    return m ? m[2].replace(/\s+/g, ' ').trim() : null;
  };
  const numPick = (key) => {
    const regex = new RegExp(`${key}:\\s*(\\d+)`);
    const m = block.match(regex);
    return m ? m[1] : null;
  };

  return {
    title: pick('title') ?? `${slug} — Wedding Invitation`,
    description: pick('description') ?? 'You are warmly invited to our wedding celebration.',
    ogImage: pick('ogImage') ?? `/optimized/${slug}/og-preview.jpg`,
    ogImageWidth: numPick('ogImageWidth') ?? '1200',
    ogImageHeight: numPick('ogImageHeight') ?? '630',
    siteUrl: pick('siteUrl') ?? process.env.SITE_URL ?? '',
  };
}

function buildMetaHtml(meta, slug) {
  const origin = meta.siteUrl ? meta.siteUrl.replace(/\/+$/, '') : '';
  const imageUrl = meta.ogImage.startsWith('http') ? meta.ogImage : `${origin}${meta.ogImage}`;
  const canonicalUrl = origin ? `${origin}/${slug}` : '';

  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    canonicalUrl ? `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`,
    `<meta property="og:image:width" content="${escapeAttr(meta.ogImageWidth)}" />`,
    `<meta property="og:image:height" content="${escapeAttr(meta.ogImageHeight)}" />`,
    canonicalUrl ? `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`,
  ].filter(Boolean);

  return `<!-- OG_META_START -->\n    ${tags.join('\n    ')}\n    <!-- OG_META_END -->`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');
  const entries = await fs.readdir(WEDDINGS_DIR, { withFileTypes: true });

  for (const dirent of entries) {
    if (!dirent.isDirectory()) continue;
    const slug = dirent.name;
    const configPath = path.join(WEDDINGS_DIR, slug, 'config.ts');
    let source;
    try {
      source = await fs.readFile(configPath, 'utf8');
    } catch {
      continue;
    }

    const meta = extractMetaBlock(source, slug);
    const metaHtml = buildMetaHtml(meta, slug);
    const html = template.replace(/<!--\s*OG_META_START\s*-->[\s\S]*?<!--\s*OG_META_END\s*-->/, metaHtml);

    const outDir = path.join(DIST_DIR, slug);
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');
    console.log(`[build-wedding-pages] Generated dist/${slug}/index.html`);
  }
}

main().catch((err) => {
  console.error('[build-wedding-pages] Failed:', err);
  process.exit(1);
});
