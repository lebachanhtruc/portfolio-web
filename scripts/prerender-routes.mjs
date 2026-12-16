import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');
const manifestPath = path.join(rootDir, 'src/data/v3RoutesManifest.json');
const projectsTsPath = path.join(rootDir, 'src/data/v3Projects.ts');

const SITE_ORIGIN = 'https://www.lebachanhtruc.ca';

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function assertReplace(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`[prerender-routes] Failed to match pattern for "${label}" in dist/index.html`);
  }
  return html.replace(pattern, replacement);
}

function buildRouteJsonLd(entry, canonicalUrl) {
  const isWork = entry.path.startsWith('/work/');
  const pageType = isWork ? 'CreativeWork' : 'CollectionPage';
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${canonicalUrl}#page`,
        url: canonicalUrl,
        name: entry.title,
        description: entry.description,
        inLanguage: ['en', 'fr', 'vi'],
        image: entry.ogImage,
        author: { '@id': `${SITE_ORIGIN}/#person` }
      },
      {
        '@type': 'Person',
        '@id': `${SITE_ORIGIN}/#person`,
        name: 'Ba Chanh Truc Le',
        alternateName: 'Lê Bá Chánh Trực',
        jobTitle: 'Creative & Visual Director',
        url: `${SITE_ORIGIN}/`,
        sameAs: ['https://www.linkedin.com/in/lebachanhtruc/']
      }
    ]
  };
  return `<script type="application/ld+json">\n      ${JSON.stringify(payload)}\n    </script>`;
}

function main() {
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error(`[prerender-routes] Missing ${baseHtmlPath}. Run vite build first.`);
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const projectsTs = fs.readFileSync(projectsTsPath, 'utf8');

  // Guard against slug drift between src/data/v3Projects.ts and src/data/v3RoutesManifest.json
  const tsSlugs = [...projectsTs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  const manifestSlugs = manifest.filter((e) => e.slug).map((e) => e.slug);
  if (
    tsSlugs.length !== manifestSlugs.length ||
    tsSlugs.some((slug, idx) => slug !== manifestSlugs[idx])
  ) {
    throw new Error(
      `[prerender-routes] Slug mismatch between v3Projects.ts (${tsSlugs.length}) and v3RoutesManifest.json (${manifestSlugs.length})`
    );
  }

  const seenDescriptions = new Set();
  let writtenCount = 0;

  for (const entry of manifest) {
    if (!entry.path.startsWith('/') || entry.path.endsWith('/')) {
      throw new Error(`[prerender-routes] Invalid route path "${entry.path}"`);
    }
    if (entry.title.length > 60) {
      throw new Error(`[prerender-routes] Title exceeds 60 chars (${entry.title.length}): ${entry.title}`);
    }
    if (entry.description.length < 70 || entry.description.length > 160) {
      throw new Error(
        `[prerender-routes] Description length out of 70-160 bounds (${entry.description.length}): ${entry.path}`
      );
    }
    if (seenDescriptions.has(entry.description)) {
      throw new Error(`[prerender-routes] Duplicate description detected on ${entry.path}`);
    }
    seenDescriptions.add(entry.description);

    const canonicalUrl = `${SITE_ORIGIN}${entry.path}`;
    const safeTitle = escapeHtmlText(entry.title);
    const safeTitleAttr = escapeHtmlAttr(entry.title);
    const safeDescAttr = escapeHtmlAttr(entry.description);
    const safeOgImageAttr = escapeHtmlAttr(entry.ogImage);

    let html = baseHtml;

    html = assertReplace(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`, 'title');
    html = assertReplace(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDescAttr}" />`,
      'meta description'
    );
    html = assertReplace(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
      'canonical'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
      'og:url'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`,
      'og:title'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDescAttr}" />`,
      'og:description'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${safeOgImageAttr}" />`,
      'og:image'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:width" content="${entry.ogWidth ?? 1200}" />`,
      'og:image:width'
    );
    html = assertReplace(
      html,
      /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:height" content="${entry.ogHeight ?? 630}" />`,
      'og:image:height'
    );
    html = assertReplace(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`,
      'twitter:title'
    );
    html = assertReplace(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDescAttr}" />`,
      'twitter:description'
    );
    html = assertReplace(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${safeOgImageAttr}" />`,
      'twitter:image'
    );

    // Replace or remove homepage hero image preload so sub-routes never preload unused homepage media
    const preloadRegex = /\s*<link\s+rel="preload"\s+as="image"\s+href="[^"]*"(?:\s+fetchpriority="high")?\s*\/>/;
    if (entry.preloadImage) {
      html = assertReplace(
        html,
        preloadRegex,
        `\n    <link rel="preload" as="image" href="${escapeHtmlAttr(entry.preloadImage)}" fetchpriority="high" />`,
        'preload'
      );
    } else {
      html = assertReplace(html, preloadRegex, '', 'preload removal');
    }

    // Route-specific JSON-LD
    html = assertReplace(
      html,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      buildRouteJsonLd(entry, canonicalUrl),
      'json-ld'
    );

    // Route-specific .seo-boot-shell <h1> + 1-sentence summary (keeps banner=1, main=1, skip=1 intact)
    html = assertReplace(
      html,
      /(<main id="main-content" class="seo-boot-main" tabindex="-1">\s*)<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/,
      `$1<h1>${escapeHtmlText(entry.h1)}</h1>\n          <p>${escapeHtmlText(entry.summary)}</p>`,
      'seo-boot-shell main'
    );

    const outDir = path.join(distDir, entry.path.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    writtenCount += 1;
  }

  console.log(`[prerender-routes] Generated ${writtenCount} static route HTML shells cleanly.`);
}

main();
