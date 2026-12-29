#!/usr/bin/env node
/**
 * Final SEO & SSG Quality Release Gate for chestaa.com.
 * Validates dist/ pre-rendered HTML, metadata uniqueness, self-referencing canonicals,
 * raw H1 presence, JSON-LD parseability, zero edge middleware, and crawler/AI discovery files.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_ORIGIN = 'https://www.chestaa.com';

const FORBIDDEN_MIDDLEWARE_FILES = [
  'middleware.ts',
  'middleware.js',
  'middleware.mjs',
  'middleware.cjs',
  'proxy.ts',
  'proxy.js',
  'proxy.mjs',
];

const PRIVATE_URL_PATTERNS = [
  /\/admin(?:\/|$|["'\s<])/i,
  /\/portal(?:\/|$|["'\s<])/i,
  /\/workspace(?:\/|$|["'\s<])/i,
  /\/client(?:\/|$|["'\s<])/i,
  /\/dev\/[a-z0-9_-]/i,
];

const REQUIRED_ROUTES = [
  // Core pages
  '/id',
  '/en',
  '/id/blog',
  '/en/blog',
  '/id/audit-gratis',
  '/en/free-audit',
  '/id/portfolio/rumah-tropis',
  '/en/portfolio/rumah-tropis',

  // 4 Money Pages (ID + EN)
  '/id/jasa/ai-agent',
  '/id/jasa/otomasi-workflow',
  '/id/jasa/pembuatan-website',
  '/id/jasa/software-custom',
  '/en/services/ai-agents',
  '/en/services/workflow-automation',
  '/en/services/website-development',
  '/en/services/custom-software',

  // 2 High-Intent Comparison Pages (ID + EN)
  '/id/perbandingan/ai-agent-vs-chatbot-wa',
  '/id/perbandingan/custom-system-vs-saas-langganan',
  '/en/comparison/ai-agent-vs-whatsapp-chatbot',
  '/en/comparison/custom-system-vs-saas-subscription',

  // 6 High-Revenue Industry Verticals (ID + EN)
  '/id/industri/klinik-gigi-estetika',
  '/id/industri/properti-developer',
  '/id/industri/fnb-multi-cabang',
  '/id/industri/logistik-gudang',
  '/id/industri/arsitektur-kontraktor',
  '/id/industri/sekolah-pesantren',
  '/en/industries/dental-aesthetic-clinics',
  '/en/industries/property-developers',
  '/en/industries/multi-branch-fnb',
  '/en/industries/logistics-warehousing',
  '/en/industries/architecture-contractors',
  '/en/industries/schools-boarding-institutions',

  // 5 Priority AI Agent Local Corridors (ID + EN)
  '/id/jasa/ai-agent/bsd-city',
  '/id/jasa/ai-agent/tangerang-selatan',
  '/id/jasa/ai-agent/bintaro',
  '/id/jasa/ai-agent/alam-sutera',
  '/id/jasa/ai-agent/jakarta-selatan',
  '/en/services/ai-agents/bsd-city',
  '/en/services/ai-agents/tangerang-selatan',
  '/en/services/ai-agents/bintaro',
  '/en/services/ai-agents/alam-sutera',
  '/en/services/ai-agents/jakarta-selatan',

  // Pillar Blog Articles (77 + Batch 1: 78-82 + Batch 2: 83-87, ID + EN)
  '/id/blog/aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
  '/en/blog/meta-whatsapp-business-api-ai-provider-policy-2026-safe-sop',
  '/id/blog/ai-agent-whatsapp-vs-chatbot-faq-bisnis',
  '/en/blog/whatsapp-ai-agent-vs-faq-chatbot-business',
  '/id/blog/n8n-vs-custom-ai-agent-bisnis-indonesia',
  '/en/blog/n8n-vs-custom-ai-agent-indonesian-business',
  '/id/blog/biaya-tersembunyi-saas-per-user-vs-software-custom',
  '/en/blog/hidden-cost-per-user-saas-vs-custom-software',
  '/id/blog/alur-ai-agent-whatsapp-klinik-gigi-estetika',
  '/en/blog/whatsapp-ai-agent-workflow-dental-aesthetic-clinics',
  '/id/blog/ai-agent-developer-agen-properti-meta-ads',
  '/en/blog/ai-agent-property-developers-meta-ads-leads',
  '/id/blog/sistem-operasional-fnb-multi-cabang-suhu-stok',
  '/en/blog/multi-branch-fnb-operations-temperature-stock-system',
  '/id/blog/otomasi-gudang-logistik-distributor-surat-jalan',
  '/en/blog/warehouse-logistics-automation-delivery-notes-stock',
  '/id/blog/mencegah-ai-halusinasi-guardrails-sop-human-in-the-loop',
  '/en/blog/preventing-ai-hallucination-sop-guardrails-human-in-the-loop',
  '/id/blog/studi-kasus-rumah-tropis-katalog-arsitektur-dibawah-2-detik',
  '/en/blog/rumah-tropis-case-study-sub-2-second-architecture-catalog',
  '/id/blog/iklan-meta-google-ads-sepi-closing-loading-web-respon-wa',
  '/en/blog/meta-google-ads-low-closing-slow-website-whatsapp-response',
];

function decodeHtmlEntities(input) {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function collectHtmlFiles(dirPath, collected = []) {
  if (!fs.existsSync(dirPath)) return collected;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(fullPath, collected);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      collected.push(fullPath);
    }
  }
  return collected;
}

function filePathToRoute(filePath) {
  const rel = path.relative(DIST_DIR, filePath).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'/index.html'.length);
  }
  return '/' + rel.replace(/\.html$/, '');
}

function routeToFilePath(route) {
  if (route === '/') return path.join(DIST_DIR, 'index.html');
  return path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');
}

function extractRootInnerHtml(html) {
  const marker = '<div id="root">';
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) return '';
  const bodyCloseIdx = html.indexOf('</body>', startIdx);
  const scriptIdx = html.indexOf('<script type="module"', startIdx);
  const endIdx =
    scriptIdx !== -1 && (bodyCloseIdx === -1 || scriptIdx < bodyCloseIdx)
      ? scriptIdx
      : bodyCloseIdx;
  if (endIdx === -1) return '';
  return html.slice(startIdx + marker.length, endIdx).trim();
}

function runVerification() {
  const errors = [];

  console.log('======================================================================');
  console.log(' chestaadotcom — FINAL SEO & SSG BUILD VERIFICATION GATE');
  console.log('======================================================================');

  // 1. Zero Edge Middleware check
  for (const fileName of FORBIDDEN_MIDDLEWARE_FILES) {
    if (fs.existsSync(path.join(ROOT_DIR, fileName))) {
      errors.push(`[Middleware Gate] Forbidden root middleware file found: ${fileName}`);
    }
  }

  if (!fs.existsSync(DIST_DIR)) {
    errors.push('[Build Gate] dist/ directory does not exist. Run npm run build first.');
    printAndExit(errors, 0, 0);
  }

  // 2. Verify all required strategic routes exist in dist/
  for (const route of REQUIRED_ROUTES) {
    const expectedFile = routeToFilePath(route);
    if (!fs.existsSync(expectedFile)) {
      errors.push(`[Required Route] Missing pre-rendered HTML for ${route} (${path.relative(ROOT_DIR, expectedFile)})`);
    }
  }

  // 3. Audit all pre-rendered HTML files in dist/
  const allHtmlFiles = collectHtmlFiles(DIST_DIR).sort();
  const seenTitles = new Map();
  const seenDescriptions = new Map();

  let indexableCount = 0;
  let noindexCount = 0;

  for (const htmlFile of allHtmlFiles) {
    const route = filePathToRoute(htmlFile);
    if (route === '/404' || /^\/google[a-z0-9]+$/i.test(route)) {
      continue;
    }
    const html = fs.readFileSync(htmlFile, 'utf8');

    // Root dist/index.html is the canonical alias of /id (handled separately for uniqueness)
    const isRootAlias = route === '/';
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
    const isNoindex = Boolean(robotsMatch && /noindex/i.test(robotsMatch[1]));

    // 3a. Non-empty #root check (no empty root or loading spinner fallback)
    const rootContent = extractRootInnerHtml(html);
    if (!rootContent || rootContent.length < 120) {
      errors.push(`[SSG Root] ${route}: #root is empty or too thin (${rootContent.length} chars).`);
    }
    if (/loading\.\.\.|animate-spin/i.test(rootContent.slice(0, 600))) {
      errors.push(`[SSG Root] ${route}: #root appears to contain a loading spinner fallback.`);
    }

    // 3b. Raw H1 check (exactly 1 non-empty <h1>)
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length !== 1) {
      errors.push(`[H1 Gate] ${route}: expected exactly 1 <h1>, found ${h1Matches.length}.`);
    } else {
      const h1Text = decodeHtmlEntities(h1Matches[0][1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
      if (!h1Text) {
        errors.push(`[H1 Gate] ${route}: <h1> is empty.`);
      }
    }

    // 3c. Valid JSON-LD check (>= 1 parseable application/ld+json block)
    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    if (jsonLdMatches.length < 1) {
      errors.push(`[JSON-LD Gate] ${route}: missing <script type="application/ld+json">.`);
    } else {
      for (let i = 0; i < jsonLdMatches.length; i += 1) {
        try {
          const parsed = JSON.parse(jsonLdMatches[i][1]);
          if (!parsed || typeof parsed !== 'object') {
            errors.push(`[JSON-LD Gate] ${route}: JSON-LD block #${i + 1} did not parse to an object.`);
          }
        } catch (err) {
          errors.push(`[JSON-LD Gate] ${route}: invalid JSON-LD block #${i + 1}: ${err instanceof Error ? err.message : String(err)}`);
        }
      }
    }

    if (isNoindex) {
      noindexCount += 1;
      continue;
    }

    if (isRootAlias) {
      continue;
    }

    indexableCount += 1;

    // 3d. <title> check (present, <= 65 decoded chars, unique across indexable routes)
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch) {
      errors.push(`[Title Gate] ${route}: missing <title>.`);
    } else {
      const titleText = decodeHtmlEntities(titleMatch[1].trim());
      if (!titleText) {
        errors.push(`[Title Gate] ${route}: empty <title>.`);
      } else if (titleText.length > 65) {
        errors.push(`[Title Gate] ${route}: <title> exceeds 65 chars (${titleText.length}c): "${titleText}".`);
      }
      if (seenTitles.has(titleText)) {
        errors.push(`[Title Gate] Duplicate <title> "${titleText}" shared by ${seenTitles.get(titleText)} and ${route}.`);
      } else {
        seenTitles.set(titleText, route);
      }
    }

    // 3e. <meta name="description"> check (present, non-empty, unique across indexable routes)
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch) {
      errors.push(`[Description Gate] ${route}: missing <meta name="description">.`);
    } else {
      const descText = decodeHtmlEntities(descMatch[1].trim());
      if (!descText) {
        errors.push(`[Description Gate] ${route}: empty <meta name="description">.`);
      } else if (seenDescriptions.has(descText)) {
        errors.push(`[Description Gate] Duplicate meta description shared by ${seenDescriptions.get(descText)} and ${route}.`);
      } else {
        seenDescriptions.set(descText, route);
      }
    }

    // 3f. Self-referencing canonical check
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    const expectedCanonical = `${SITE_ORIGIN}${route}`;
    if (!canonicalMatch) {
      errors.push(`[Canonical Gate] ${route}: missing <link rel="canonical">.`);
    } else if (canonicalMatch[1] !== expectedCanonical) {
      errors.push(
        `[Canonical Gate] ${route}: canonical "${canonicalMatch[1]}" is not self-referencing (expected "${expectedCanonical}").`
      );
    }
  }

  // 4. Verify crawler & AI discovery files in dist/
  const discoveryFiles = ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt'];
  for (const fileName of discoveryFiles) {
    const filePath = path.join(DIST_DIR, fileName);
    if (!fs.existsSync(filePath)) {
      errors.push(`[Discovery Gate] Missing dist/${fileName}`);
      continue;
    }
    const content = fs.readFileSync(filePath, 'utf8').trim();
    if (!content) {
      errors.push(`[Discovery Gate] dist/${fileName} is empty.`);
      continue;
    }

    for (const privateRegex of PRIVATE_URL_PATTERNS) {
      if (privateRegex.test(content)) {
        errors.push(`[Discovery Gate] dist/${fileName} contains forbidden private URL matching ${privateRegex}`);
      }
    }

    if (fileName === 'sitemap.xml') {
      if (!content.includes('<sitemapindex') && !content.includes('<urlset')) {
        errors.push('[Discovery Gate] dist/sitemap.xml is not a valid XML sitemap/sitemapindex.');
      }
      // Also inspect any child sitemaps referenced by sitemap.xml
      const childLocs = [...content.matchAll(/<loc>https:\/\/www\.chestaa\.com\/([^<]+\.xml)<\/loc>/g)].map(
        (m) => m[1]
      );
      for (const childRel of childLocs) {
        const childPath = path.join(DIST_DIR, childRel);
        if (!fs.existsSync(childPath)) {
          errors.push(`[Discovery Gate] Child sitemap referenced in sitemap.xml is missing: dist/${childRel}`);
          continue;
        }
        const childXml = fs.readFileSync(childPath, 'utf8');
        for (const privateRegex of PRIVATE_URL_PATTERNS) {
          if (privateRegex.test(childXml)) {
            errors.push(`[Discovery Gate] dist/${childRel} contains forbidden private URL matching ${privateRegex}`);
          }
        }
      }
    }

    if (fileName === 'robots.txt') {
      if (!content.includes('Sitemap: https://www.chestaa.com/sitemap.xml')) {
        errors.push('[Discovery Gate] dist/robots.txt missing Sitemap directive pointing to https://www.chestaa.com/sitemap.xml.');
      }
    }
  }

  printAndExit(errors, allHtmlFiles.length, indexableCount, noindexCount);
}

function printAndExit(errors, totalHtmlFiles, indexableCount, noindexCount = 0) {
  console.log(`Checked root middleware guard : 0 forbidden middleware files`);
  console.log(`Required strategic routes     : ${REQUIRED_ROUTES.length} routes verified`);
  console.log(`Total pre-rendered HTML files : ${totalHtmlFiles} (indexable: ${indexableCount}, noindex: ${noindexCount}, root alias: 1)`);
  console.log(`Crawler & AI discovery files  : sitemap.xml, robots.txt, llms.txt, llms-full.txt`);

  if (errors.length > 0) {
    console.error(`\nSEO BUILD VERIFICATION FAILED WITH ${errors.length} ERROR(S):`);
    for (const err of errors.slice(0, 40)) {
      console.error(`  ERROR: ${err}`);
    }
    if (errors.length > 40) {
      console.error(`  ... and ${errors.length - 40} more error(s).`);
    }
    process.exit(1);
  }

  console.log('\nSUCCESS: Final SEO & SSG release gate passed with 0 errors!');
  process.exit(0);
}

runVerification();
