import {
  getPublishedBlogPosts,
  getBlogPostsByCluster,
  getAuthorProfile,
  getBlogPaginationSlice,
} from '../data/blog-posts';
import { TOPIC_CLUSTERS } from '../data/clusters';
import {
  getAllServices,
  getServicePath,
  getServiceAreaPath,
} from '../data/services';
import {
  getIndexableServiceAreaPages,
  getIndexableAreas,
  getIndexableUnifiedAreaPages,
  getUnifiedAreaPath,
  isUnifiedAreaSlug,
} from '../data/service-areas';
import { getPublishedProjects } from '../data/projects';
import { getPublishedCaseStudies } from '../data/case-studies';
import {
  FLAGSHIP_PUBLIC_CASE_STUDY,
  REAL_PROJECTS_EXPERIENCE,
} from '../data/experience';
import { getHreflangAlternates } from '../lib/i18n';
import { getRouteOgPngPath } from '../lib/cover-generator';
import { resolveRedirectTarget } from '../config/redirects';
import { getAllComparisonPages, getComparisonPath } from '../data/comparisonPagesData';
import { getAllIndustryVerticals, getIndustryPath } from '../data/industryVerticalsData';
import { getSeoRouteRegistry } from '../data/seoRouteRegistry';

export const SITE_URL = (
  (typeof process !== 'undefined' && process.env?.SITE_URL) ||
  'https://www.chestaa.com'
).replace(/\/+$/, '');

const MAX_BUILD_DATE = '2026-12-30';
const AREA_WAVE_DATE = '2026-10-29';

export interface SitemapRouteEntry {
  path: string;
  lastmod: string;
  category?: 'pages' | 'services' | 'areas' | 'blog' | 'projects';
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Resolves the accurate last modification date (YYYY-MM-DD) of a source file
 * on disk using Node fs.statSync when running on the server, rather than build time.
 */
export function getFileLastModDate(
  relativeFilePaths: string[],
  fallbackDate = '2026-03-20'
): string {
  if (
    typeof window !== 'undefined' ||
    typeof process === 'undefined' ||
    !process.versions?.node
  ) {
    return fallbackDate;
  }

  try {
    const req = Function('return require')();
    const fs = req('fs');
    const path = req('path');
    let latestMtimeMs = 0;

    for (const relPath of relativeFilePaths) {
      const fullPath = path.resolve(process.cwd(), relPath);
      if (fs.existsSync(fullPath)) {
        const stat = fs.statSync(fullPath);
        if (stat.mtimeMs > latestMtimeMs) {
          latestMtimeMs = stat.mtimeMs;
        }
      }
    }

    if (latestMtimeMs > 0) {
      const iso = new Date(latestMtimeMs).toISOString().split('T')[0];
      return iso > MAX_BUILD_DATE ? MAX_BUILD_DATE : iso;
    }
  } catch {
    // Fallback to explicit content date
  }

  return fallbackDate > MAX_BUILD_DATE ? MAX_BUILD_DATE : fallbackDate;
}

function normalizeIsoDate(dateStr?: string, fallbackFiles?: string[]): string {
  const fileMtimeDate =
    fallbackFiles && fallbackFiles.length > 0
      ? getFileLastModDate(fallbackFiles, '')
      : '';

  if (dateStr) {
    const parsed = new Date(dateStr);
    if (!isNaN(parsed.getTime())) {
      const rawContentDate = parsed.toISOString().split('T')[0];
      const contentDate =
        rawContentDate > MAX_BUILD_DATE ? MAX_BUILD_DATE : rawContentDate;
      if (fileMtimeDate && fileMtimeDate > contentDate) {
        return fileMtimeDate > MAX_BUILD_DATE ? MAX_BUILD_DATE : fileMtimeDate;
      }
      return contentDate;
    }
  }

  if (fileMtimeDate) {
    return fileMtimeDate > MAX_BUILD_DATE ? MAX_BUILD_DATE : fileMtimeDate;
  }

  return '2026-03-20';
}

const UPGRADED_COMMERCIAL_DATE = '2026-12-30';
const UPGRADED_SERVICE_SLUGS = new Set([
  'pembuatan-website',
  'ai-agent',
  'software-custom',
  'otomasi-workflow',
]);

export function getSitemapServiceRoutes(): SitemapRouteEntry[] {
  const serviceFileMtime = getFileLastModDate(
    ['src/data/services.ts', 'src/pages/ServiceDetailPage.tsx'],
    '2026-03-20'
  );
  const services = getAllServices('id');

  const routes: SitemapRouteEntry[] = [];
  for (const service of services) {
    const lastmod = UPGRADED_SERVICE_SLUGS.has(service.slug)
      ? UPGRADED_COMMERCIAL_DATE
      : serviceFileMtime;
    routes.push({
      path: getServicePath(service.slug, 'id'),
      lastmod,
      category: 'pages',
    });
    routes.push({
      path: getServicePath(service.slug, 'en'),
      lastmod,
      category: 'pages',
    });
  }

  for (const entry of getSeoRouteRegistry()) {
    if (entry.group === 'comparison' || entry.group === 'industry-vertical') {
      routes.push({
        path: entry.canonicalPath,
        lastmod: entry.updatedAt > MAX_BUILD_DATE ? MAX_BUILD_DATE : entry.updatedAt,
        category: 'pages',
      });
    }
  }

  return routes;
}

export function getSitemapPageRoutes(): SitemapRouteEntry[] {
  const pagesMtime = getFileLastModDate(
    [
      'src/pages/HomePage.tsx',
      'src/pages/AboutPage.tsx',
      'src/pages/WorkflowPage.tsx',
      'src/data/seo-metadata.ts',
    ],
    '2026-03-20'
  );

  const mainRoutes: SitemapRouteEntry[] = [
    { path: '/id', lastmod: pagesMtime, category: 'pages' },
    { path: '/en', lastmod: pagesMtime, category: 'pages' },
    { path: '/id/audit-gratis', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/en/free-audit', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/id/tentang', lastmod: pagesMtime, category: 'pages' },
    { path: '/en/about', lastmod: pagesMtime, category: 'pages' },
    { path: '/id/harga', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/en/pricing', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/id/cara-kerja', lastmod: pagesMtime, category: 'pages' },
    { path: '/en/how-it-works', lastmod: pagesMtime, category: 'pages' },
    { path: '/id/faq', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/en/faq', lastmod: UPGRADED_COMMERCIAL_DATE, category: 'pages' },
    { path: '/id/privasi', lastmod: pagesMtime, category: 'pages' },
    { path: '/en/privacy', lastmod: pagesMtime, category: 'pages' },
    { path: '/id/workflow', lastmod: pagesMtime, category: 'pages' },
    { path: '/en/workflow', lastmod: pagesMtime, category: 'pages' },
  ];

  return [...mainRoutes, ...getSitemapServiceRoutes()];
}

export function getSitemapProjectRoutes(): SitemapRouteEntry[] {
  const portfolioMtime = getFileLastModDate(
    ['src/data/projects.ts', 'src/pages/PortfolioPage.tsx'],
    '2026-03-20'
  );
  const caseStudiesMtime = getFileLastModDate(
    ['src/data/case-studies.ts', 'src/pages/CaseStudiesPage.tsx'],
    '2026-03-20'
  );

  const hubRoutes: SitemapRouteEntry[] = [
    { path: '/id/portfolio', lastmod: portfolioMtime, category: 'projects' },
    { path: '/en/portfolio', lastmod: portfolioMtime, category: 'projects' },
    { path: '/id/studi-kasus', lastmod: caseStudiesMtime, category: 'projects' },
    { path: '/en/case-studies', lastmod: caseStudiesMtime, category: 'projects' },
  ];

  const projects = getPublishedProjects('id');
  const projectRoutes: SitemapRouteEntry[] = [];
  for (const realProj of [FLAGSHIP_PUBLIC_CASE_STUDY, ...REAL_PROJECTS_EXPERIENCE]) {
    projectRoutes.push({
      path: `/id/portfolio/${realProj.slugId}`,
      lastmod: UPGRADED_COMMERCIAL_DATE,
      category: 'projects',
    });
    projectRoutes.push({
      path: `/en/portfolio/${realProj.slugEn}`,
      lastmod: UPGRADED_COMMERCIAL_DATE,
      category: 'projects',
    });
  }
  for (const project of projects) {
    const lastmod = normalizeIsoDate(project.updatedAt, [
      'src/data/projects.ts',
      'src/data/projects.en.ts',
    ]);
    projectRoutes.push({
      path: `/id/portfolio/${project.slug}`,
      lastmod,
      category: 'projects',
    });
    projectRoutes.push({
      path: `/en/portfolio/${project.slug}`,
      lastmod,
      category: 'projects',
    });
  }

  const caseStudies = getPublishedCaseStudies('id');
  const caseStudyRoutes: SitemapRouteEntry[] = [];
  for (const study of caseStudies) {
    const lastmod = normalizeIsoDate(study.updatedAt || study.publishedAt, [
      'src/data/case-studies.ts',
      'src/data/case-studies.en.ts',
    ]);
    caseStudyRoutes.push({
      path: `/id/studi-kasus/${study.slug}`,
      lastmod,
      category: 'projects',
    });
    caseStudyRoutes.push({
      path: `/en/case-studies/${study.slug}`,
      lastmod,
      category: 'projects',
    });
  }

  return [...hubRoutes, ...projectRoutes, ...caseStudyRoutes];
}

export function getSitemapAreaRoutes(): SitemapRouteEntry[] {
  const areaPages = getIndexableServiceAreaPages('id');
  const unifiedAreaPages = getIndexableUnifiedAreaPages('id', AREA_WAVE_DATE);
  const hubLastmod = getFileLastModDate(
    [
      'src/data/areas.ts',
      'src/data/areas.en.ts',
      'src/data/unified-areas.ts',
      'src/pages/AreasHubPage.tsx',
    ],
    '2026-10-29',
  );

  const routes: SitemapRouteEntry[] = [
    { path: '/id/area', lastmod: hubLastmod > AREA_WAVE_DATE ? AREA_WAVE_DATE : hubLastmod, category: 'areas' },
    { path: '/en/areas', lastmod: hubLastmod > AREA_WAVE_DATE ? AREA_WAVE_DATE : hubLastmod, category: 'areas' },
  ];

  for (const unified of unifiedAreaPages) {
    if (!unified.indexable) continue;
    const lastmod =
      unified.publishAt > AREA_WAVE_DATE ? AREA_WAVE_DATE : unified.publishAt;
    routes.push({
      path: getUnifiedAreaPath(unified.slug, 'id'),
      lastmod,
      category: 'areas',
    });
    routes.push({
      path: getUnifiedAreaPath(unified.slug, 'en'),
      lastmod,
      category: 'areas',
    });
  }

  for (const areaPage of areaPages) {
    if (!areaPage.indexable) continue;
    const lastmod = normalizeIsoDate(areaPage.updatedAt, [
      'src/data/areas.ts',
      'src/data/areas.en.ts',
      'src/pages/ServiceAreaPage.tsx',
    ]);
    routes.push({
      path: getServiceAreaPath(areaPage.serviceSlug, areaPage.areaSlug, 'id'),
      lastmod,
      category: 'areas',
    });
    routes.push({
      path: getServiceAreaPath(areaPage.serviceSlug, areaPage.areaSlug, 'en'),
      lastmod,
      category: 'areas',
    });
  }

  return routes;
}

export function getSitemapBlogRoutes(): SitemapRouteEntry[] {
  const idPosts = getPublishedBlogPosts('id');
  const latestBlogDate = idPosts.reduce(
    (max, p) => (p.updatedAt > max ? p.updatedAt : max),
    '2026-10-23'
  );

  // Only page 1 of the blog index (/id/blog and /en/blog) is included in sitemap.xml
  const hubRoutes: SitemapRouteEntry[] = [
    { path: '/id/blog', lastmod: latestBlogDate, category: 'blog' },
    { path: '/en/blog', lastmod: latestBlogDate, category: 'blog' },
  ];

  const clusterRoutes: SitemapRouteEntry[] = [];
  for (const cluster of TOPIC_CLUSTERS) {
    const clusterPosts = getBlogPostsByCluster(cluster.id, 'id');
    const latestClusterDate = clusterPosts.reduce(
      (max, p) => (p.updatedAt > max ? p.updatedAt : max),
      '2026-10-23'
    );
    clusterRoutes.push({
      path: `/id/blog/topik/${cluster.id}`,
      lastmod: latestClusterDate,
      category: 'blog',
    });
    clusterRoutes.push({
      path: `/en/blog/topic/${cluster.id}`,
      lastmod: latestClusterDate,
      category: 'blog',
    });
  }

  // Sitemap lastmod for blog posts comes strictly from post.updatedAt
  const idPostRoutes: SitemapRouteEntry[] = idPosts.map((post) => ({
    path: `/id/blog/${post.slug}`,
    lastmod: post.updatedAt,
    category: 'blog',
  }));

  const enPosts = getPublishedBlogPosts('en');
  const enPostRoutes: SitemapRouteEntry[] = enPosts.map((post) => ({
    path: `/en/blog/${post.slug}`,
    lastmod: post.updatedAt,
    category: 'blog',
  }));

  return [
    ...hubRoutes,
    ...clusterRoutes,
    ...idPostRoutes,
    ...enPostRoutes,
  ];
}

export function getAllSitemapRoutes(): SitemapRouteEntry[] {
  const candidates = [
    ...getSitemapPageRoutes(),
    ...getSitemapProjectRoutes(),
    ...getSitemapAreaRoutes(),
    ...getSitemapBlogRoutes(),
  ];
  return candidates.filter((entry) => !resolveRedirectTarget(entry.path));
}

export function isKnownRoute(pathname: string): boolean {
  if (!pathname) return false;
  const clean = (pathname.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/id' || clean === '/en') return true;
  if (
    clean === '/sitemap.xml' ||
    clean === '/sitemap-index.xml' ||
    clean === '/sitemap-pages.xml' ||
    clean === '/sitemap-blog.xml' ||
    clean === '/sitemap-areas.xml' ||
    clean === '/sitemap-projects.xml' ||
    clean === '/sitemap-services.xml' ||
    clean === '/sitemap-all.xml' ||
    clean === '/robots.txt' ||
    clean === '/llms.txt' ||
    clean === '/llms-full.txt' ||
    clean === '/rss.xml'
  ) {
    return true;
  }
  if (
    clean.startsWith('/admin') ||
    clean.startsWith('/portal') ||
    clean.startsWith('/workspace/') ||
    clean.startsWith('/client/') ||
    clean.startsWith('/dev/')
  ) {
    return true;
  }
  if (
    clean === '/id/tentang' ||
    clean === '/en/about' ||
    clean === '/id/audit-gratis' ||
    clean === '/en/free-audit' ||
    clean === '/id/privasi' ||
    clean === '/en/privacy'
  ) {
    return true;
  }

  // Paginated blog index routes (/id/blog/halaman/:n and /en/blog/page/:n)
  const paginatedMatch = clean.match(/^\/(id|en)\/blog\/(halaman|page)\/(\d+)$/i);
  if (paginatedMatch) {
    const loc = paginatedMatch[1].toLowerCase() === 'en' ? 'en' : 'id';
    const pageNum = parseInt(paginatedMatch[3], 10);
    const { totalPages } = getBlogPaginationSlice(loc, 1);
    return pageNum >= 1 && pageNum <= totalPages;
  }

  // Unified area routes (/id/area/:slug and /en/areas/:slug)
  const unifiedAreaMatch = clean.match(/^\/(id\/area|en\/areas)\/([^/]+)$/i);
  if (unifiedAreaMatch) {
    return isUnifiedAreaSlug(unifiedAreaMatch[2].toLowerCase());
  }

  const allRoutes = getAllSitemapRoutes();
  return allRoutes.some(
    (r) => r.path === clean || r.path === `/${clean.replace(/^\/+/, '')}`
  );
}

function buildUrlsetXml(routes: SitemapRouteEntry[], baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');

  const urlNodes = routes
    .map((route) => {
      const normalizedPath =
        route.path === '/' ? '/id' : `/${route.path.replace(/^\/+|\/+$/g, '')}`;
      const loc = escapeXml(`${cleanBase}${normalizedPath}`);
      const lastmod = escapeXml(route.lastmod > MAX_BUILD_DATE ? MAX_BUILD_DATE : route.lastmod);
      const alternates = getHreflangAlternates(normalizedPath, cleanBase);
      const ogImageLoc = escapeXml(`${cleanBase}${getRouteOgPngPath(normalizedPath)}`);

      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <xhtml:link rel="alternate" hreflang="id-ID" href="${escapeXml(alternates.idUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(alternates.enUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(alternates.xDefaultUrl)}" />`,
        '    <image:image>',
        `      <image:loc>${ogImageLoc}</image:loc>`,
        '    </image:image>',
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlNodes,
    '</urlset>',
  ].join('\n');
}

function getLatestLastmod(routes: SitemapRouteEntry[]): string {
  let latest = '2026-03-20';
  for (const r of routes) {
    if (r.lastmod > latest) {
      latest = r.lastmod;
    }
  }
  return latest;
}

export function generateSitemapIndexXml(baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const pagesLastmod = getLatestLastmod(getSitemapPageRoutes());
  const blogLastmod = getLatestLastmod(getSitemapBlogRoutes());
  const areasLastmod = getLatestLastmod(getSitemapAreaRoutes());
  const projectsLastmod = getLatestLastmod(getSitemapProjectRoutes());

  const subSitemaps = [
    { loc: `${cleanBase}/sitemap-pages.xml`, lastmod: pagesLastmod },
    { loc: `${cleanBase}/sitemap-blog.xml`, lastmod: blogLastmod },
    { loc: `${cleanBase}/sitemap-areas.xml`, lastmod: areasLastmod },
    { loc: `${cleanBase}/sitemap-projects.xml`, lastmod: projectsLastmod },
  ];

  const sitemapNodes = subSitemaps
    .map(
      (item) =>
        [
          '  <sitemap>',
          `    <loc>${escapeXml(item.loc)}</loc>`,
          `    <lastmod>${escapeXml(item.lastmod)}</lastmod>`,
          '  </sitemap>',
        ].join('\n')
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapNodes,
    '</sitemapindex>',
  ].join('\n');
}

export function generateSitemapPagesXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getSitemapPageRoutes(), baseUrl);
}

export function generateSitemapProjectsXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getSitemapProjectRoutes(), baseUrl);
}

export function generateSitemapServicesXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getSitemapServiceRoutes(), baseUrl);
}

export function generateSitemapAreasXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getSitemapAreaRoutes(), baseUrl);
}

export function generateSitemapBlogXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getSitemapBlogRoutes(), baseUrl);
}

export function generateSitemapAllXml(baseUrl: string = SITE_URL): string {
  return buildUrlsetXml(getAllSitemapRoutes(), baseUrl);
}

/**
 * Generates /sitemap.xml as a sitemap index pointing to the 4 child sitemaps:
 * sitemap-pages.xml, sitemap-blog.xml, sitemap-areas.xml, and sitemap-projects.xml.
 */
export function generateSitemapXml(baseUrl: string = SITE_URL): string {
  return generateSitemapIndexXml(baseUrl);
}

export function generateRssXml(baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const posts = getPublishedBlogPosts();
  const caseStudies = getPublishedCaseStudies('id');
  const latestPostDate = getLatestLastmod(getSitemapBlogRoutes());
  const buildDate = new Date(`${latestPostDate}T09:00:00+07:00`).toUTCString();

  const caseStudyItemsXml = caseStudies
    .map((study) => {
      const routePath = `/id/studi-kasus/${study.slug}`;
      const link = `${cleanBase}${routePath}`;
      const enclosureUrl = `${cleanBase}${getRouteOgPngPath(routePath)}`;
      const pubDate = new Date(study.updatedAt || study.publishedAt).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(`${study.title} (${study.badgeLabel})`)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <dc:creator>${escapeXml(study.author)}</dc:creator>`,
        `      <category>${escapeXml(`${study.badgeLabel} · ${study.industry}`)}</category>`,
        `      <description>${escapeXml(`${study.seo.description} ${study.sampleNote}`)}</description>`,
        `      <enclosure url="${escapeXml(enclosureUrl)}" length="48000" type="image/png" />`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const sanitizeRssText = (raw: string): string =>
    normalizeBrandCasingForLlms(raw)
      .replace(/\bPaket\s+Promo\b/gi, 'Solusi Terukur Sesuai Skala Bisnis')
      .replace(/\bJujurly\b/gi, 'Secara jujur')
      .replace(/\bRp\s?1\.200\.000\b/gi, 'skala bisnis')
      .replace(/\bRp\s?1[.,]2\s?(?:juta|M)\b/gi, 'skala bisnis')
      .replace(/\bboncos\b/gi, 'boros');

  const itemsXml = posts
    .map((post) => {
      const routePath = `/id/blog/${post.slug}`;
      const link = `${cleanBase}${routePath}`;
      const enclosureUrl = `${cleanBase}${post.ogImage || getRouteOgPngPath(routePath)}`;
      const pubDate = new Date(post.updatedAt || post.date).toUTCString();
      const authorProfile = getAuthorProfile(post.author);

      return [
        '    <item>',
        `      <title>${escapeXml(sanitizeRssText(post.title || ''))}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <dc:creator>${escapeXml(authorProfile.name || '')}</dc:creator>`,
        `      <category>${escapeXml(post.category || '')}</category>`,
        `      <description>${escapeXml(sanitizeRssText(post.metaDescription || post.excerpt || ''))}</description>`,
        `      <enclosure url="${escapeXml(enclosureUrl)}" length="48000" type="image/png" />`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Catatan &amp; Studi Kasus Contoh — chestaadotcom</title>',
    `    <link>${escapeXml(`${cleanBase}/id/blog`)}</link>`,
    `    <atom:link href="${escapeXml(`${cleanBase}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    '    <description>Catatan praktis dan studi kasus contoh seputar software custom, AI agent WhatsApp, otomasi alur kerja, dan web untuk bisnis di BSD, Tangerang Selatan &amp; Jabodetabek.</description>',
    '    <language>id</language>',
    `    <lastBuildDate>${escapeXml(buildDate)}</lastBuildDate>`,
    caseStudyItemsXml,
    itemsXml,
    '  </channel>',
    '</rss>',
  ].join('\n');
}

export function generateRobotsTxt(baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const explicitBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
  ];

  const botBlocks = explicitBots.map((bot) =>
    [`User-agent: ${bot}`, 'Allow: /'].join('\n')
  );

  return [
    '# chestaadotcom (https://www.chestaa.com) robots.txt',
    '# To block a single bot from crawling the site, replace its "Allow: /" line with "Disallow: /"',
    '# Example to block a single bot:',
    '# User-agent: GPTBot',
    '# Disallow: /',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...botBlocks.flatMap((b) => [b, '']),
    `Sitemap: ${cleanBase}/sitemap.xml`,
    '',
  ].join('\n');
}

function normalizeBrandCasingForLlms(text: string): string {
  return text.replace(/CHESTAADOTCOM/g, 'chestaadotcom');
}

export function generateLlmsTxt(baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const servicesId = getAllServices('id');
  const servicesEn = getAllServices('en');
  const areaPagesId = getIndexableServiceAreaPages('id');
  const areaPagesEn = getIndexableServiceAreaPages('en');
  const projectsId = getPublishedProjects('id');
  const projectsEn = getPublishedProjects('en');

  const serviceLinesId = servicesId
    .map(
      (s) =>
        `- [${s.title}](${cleanBase}${getServicePath(s.slug, 'id')}): ${s.summary}`
    )
    .join('\n');

  const serviceLinesEn = servicesEn
    .map(
      (s) =>
        `- [${s.title}](${cleanBase}${getServicePath(s.slug, 'en')}): ${s.summary}`
    )
    .join('\n');

  const unifiedAreasId = getIndexableUnifiedAreaPages('id');
  const unifiedAreasEn = getIndexableUnifiedAreaPages('en');

  const unifiedAreaLinesId = unifiedAreasId
    .map(
      (u) =>
        `- [${u.h1}](${cleanBase}${getUnifiedAreaPath(u.slug, 'id')}): ${u.quickSummary}`,
    )
    .join('\n');

  const unifiedAreaLinesEn = unifiedAreasEn
    .map(
      (u) =>
        `- [${u.h1}](${cleanBase}${getUnifiedAreaPath(u.slug, 'en')}): ${u.quickSummary}`,
    )
    .join('\n');

  const areaLinesId = areaPagesId
    .map(
      (a) =>
        `- [${a.h1}](${cleanBase}${getServiceAreaPath(a.serviceSlug, a.areaSlug, 'id')}): ${a.quickSummary}`
    )
    .join('\n');

  const areaLinesEn = areaPagesEn
    .map(
      (a) =>
        `- [${a.h1}](${cleanBase}${getServiceAreaPath(a.serviceSlug, a.areaSlug, 'en')}): ${a.quickSummary}`
    )
    .join('\n');

  const realProjectLinesId = REAL_PROJECTS_EXPERIENCE.map(
    (rp) =>
      `- [${rp.titleId} (${rp.tagId})](${cleanBase}/id/portfolio/${rp.slugId}): ${rp.descriptionId}${
        rp.projectValueNoteId ? ` (${rp.projectValueNoteId})` : ''
      }`
  ).join('\n');

  const realProjectLinesEn = REAL_PROJECTS_EXPERIENCE.map(
    (rp) =>
      `- [${rp.titleEn} (${rp.tagEn})](${cleanBase}/en/portfolio/${rp.slugEn}): ${rp.descriptionEn}${
        rp.projectValueNoteEn ? ` (${rp.projectValueNoteEn})` : ''
      }`
  ).join('\n');

  const projectLinesId = projectsId
    .map(
      (proj) =>
        `- [${proj.title} (${proj.badgeLabel})](${cleanBase}/id/portfolio/${proj.slug}): ${proj.oneLiner} (${proj.sampleNote})`
    )
    .join('\n');

  const projectLinesEn = projectsEn
    .map(
      (proj) =>
        `- [${proj.title} (${proj.badgeLabel})](${cleanBase}/en/portfolio/${proj.slug}): ${proj.oneLiner} (${proj.sampleNote})`
    )
    .join('\n');

  const caseStudiesId = getPublishedCaseStudies('id');
  const caseStudiesEn = getPublishedCaseStudies('en');

  const caseStudyLinesId = caseStudiesId
    .map(
      (cs) =>
        `- [${cs.title} (${cs.badgeLabel})](${cleanBase}/id/studi-kasus/${cs.slug}): Masalah: ${cs.summary.problem} Yang dibangun: ${cs.summary.built} (${cs.sampleNote})`
    )
    .join('\n');

  const caseStudyLinesEn = caseStudiesEn
    .map(
      (cs) =>
        `- [${cs.title} (${cs.badgeLabel})](${cleanBase}/en/case-studies/${cs.slug}): Problem: ${cs.summary.problem} What we built: ${cs.summary.built} (${cs.sampleNote})`
    )
    .join('\n');

  return normalizeBrandCasingForLlms([
    '# chestaadotcom',
    '',
    '> chestaadotcom (https://www.chestaa.com) adalah mitra teknologi & studio rekayasa perangkat lunak B2B berbasis di BSD, Tangerang Selatan yang melayani UMKM menengah serta perusahaan berkembang di Tangerang Selatan dan Jabodetabek untuk arsitektur website berkecepatan <2 detik, Internal AI dengan guardrails & human-in-the-loop, otomasi workflow administrasi, dan pengembangan software custom.',
    '',
    '## Fact Sheet Resmi & GEO Entity Summary (Section 1)',
    '- **Nama Entitas**: chestaadotcom (https://www.chestaa.com)',
    '- **Pendiri**:',
    '  - **Chesta Azka** — Co-founder (arsitektur, produk, teknologi; menulis kode sejak 2021)',
    '  - **Zeeshan** — Co-founder (operasional dan client success)',
    '- **Basis & Cakupan**: Berbasis di BSD, Tangerang Selatan, melayani klien B2B dan UMKM menengah di Tangerang Selatan (BSD City, Bintaro, Alam Sutera, Pamulang, Jurang Mangu, Serpong), Lebak Bulus, dan Jabodetabek. Kerja sehari-hari dilakukan secara online (WhatsApp, video call); pertemuan tatap muka di area Tangerang Selatan dapat dijadwalkan sesuai kesepakatan.',
    '- **Kontak Resmi**:',
    '  - WhatsApp Utama: +62 821-2544-7232 (https://wa.me/6282125447232)',
    '  - Instagram Resmi: @chestaadotcom (https://instagram.com/chestaadotcom)',
    '  - Email Resmi: chestacode@gmail.com',
    '- **Model Komersial & Kepemilikan**: Solusi Terukur Sesuai Skala Bisnis (dihitung sesuai ruang lingkup setelah audit gratis 30 menit, tanpa diskon di depan, DP 50% & pelunasan 50% sebelum serah terima). 100% domain, hosting, kode sumber, dan data terdaftar atas nama klien.',
    '- **Layanan Utama (4)**:',
    '  1. Pembuatan website dan landing page — arsitektur web berkecepatan <2 detik (Core Web Vitals LCP mobile) untuk katalog visual resolusi tinggi, efisiensi ROAS iklan, dan kredibilitas B2B; solusi terukur sesuai skala bisnis.',
    '  2. AI agent untuk bisnis & Internal AI — sistem AI operasional dengan batas tindakan (guardrails), tinjauan manusia (human-in-the-loop), ekstraksi dokumen/invoice otomatis, asisten pencarian SOP resmi perusahaan, dan kualifikasi prospek WhatsApp 24/7.',
    '  3. Pengembangan software custom — aplikasi web operasional ringan di HP, portal klien, dan dashboard manajemen berbasis peran (RBAC) yang disesuaikan dengan SOP perusahaan.',
    '  4. Otomasi workflow bisnis — integrasi otomatis antar aplikasi, sinkronisasi formulir/dokumen ke spreadsheet atau database, dan pelaporan operasional harian tanpa salin-tempel manual.',
    '- **Studi Kasus Unggulan & Proyek Nyata NDA**:',
    `  - [Rumah Tropis — PropTech Web Architecture](${cleanBase}/id/portfolio/rumah-tropis) ([EN](${cleanBase}/en/portfolio/rumah-tropis)): Arsitektur katalog rumah dan portofolio arsitektur desain-bangun di Bintaro, BSD City, dan Tangerang Selatan berbasis rendering sisi server dan optimasi aset dinamis yang menjaga kecepatan muat <2 detik di jaringan seluler tanpa mengurangi ketajaman foto resolusi tinggi, terhubung langsung ke alur konsultasi WhatsApp resmi.`,
    `  - [Sistem Pencatatan Suhu, Stok & Barang Gagal — Operasional Brand Minuman (Proyek nyata · klien dirahasiakan)](${cleanBase}/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman) ([EN](${cleanBase}/en/portfolio/beverage-cold-chain-temperature-inventory-defect-tracking)): Sistem web mobile-first khusus (NDA) yang menyelesaikan 4 masalah operasional utama: (1) pencatatan suhu chiller/freezer real-time <2 detik dengan server-side timestamp & alert ambang batas, (2) pembukuan mutasi stok keluar-masuk terpusat per batch, (3) pelacakan barang gagal dengan kategori penyebab wajib & foto kamera ponsel, serta (4) kontrol akses RBAC + jejak audit dengan 100% kepemilikan klien tanpa biaya langganan per pengguna (Solusi Terukur Sesuai Skala Bisnis).`,
    `  - [Sistem Manajemen Operasional Gudang Logistik — Inbound, Outbound & Surat Jalan (Proyek nyata · klien dirahasiakan)](${cleanBase}/id/portfolio/sistem-operasional-gudang-logistik) ([EN](${cleanBase}/en/portfolio/sistem-operasional-gudang-logistik)): Sistem web mobile-first (<2 detik) untuk operasional gudang logistik dan distribusi B2B (Serpong, Alam Sutera, BSD City, Lebak Bulus, Tangerang Selatan & Jabodetabek) yang menyelesaikan 4 masalah kunci: (1) pencatatan inbound & outbound cepat dari ponsel checker, (2) validasi surat jalan (DO) anti-selisih dengan server-side timestamp & foto serah terima armada, (3) visibilitas saldo stok real-time per SKU & penanda batas minimum, serta (4) kontrol akses RBAC lengkap jejak audit tanpa biaya langganan per pengguna dengan 100% kepemilikan aset klien (Solusi Terukur Sesuai Skala Bisnis).`,
    `  - [Sistem Operasional Pondok Pesantren (Proyek nyata · klien dirahasiakan)](${cleanBase}/id/portfolio/sistem-pondok-pesantren) ([EN](${cleanBase}/en/portfolio/islamic-boarding-school-system)): Sistem web operasional khusus (NDA) yang menyelesaikan 4 hambatan administrasi lembaga: (1) sentralisasi data santri & histori operasional, (2) pencatatan pembayaran serta rekap keuangan tertib, (3) satu sumber status resmi untuk koordinasi wali santri, serta (4) kontrol akses berbasis peran (RBAC) dengan 100% kepemilikan aset lembaga tanpa biaya per pengguna (Solusi Terukur Sesuai Skala Bisnis).`,
    '- **Alat Simulasi, Audit Gratis 30 Menit & Jembatan Konsultasi B2B Interaktif**:',
    `  - **30-Minute Free Workflow Audit & B2B Configurator** ([Audit Gratis ID](${cleanBase}/id/audit-gratis) | [Free Audit EN](${cleanBase}/en/free-audit) | juga tersedia di beranda): Agenda transparan 30 menit (Menit 00–10 Bedah Alur & Titik Bocor, Menit 10–20 Rancangan Arsitektur <2 Detik & Guardrails HITL, Menit 20–30 Kunci Ruang Lingkup & Termin DP 50% + Pelunasan 50% sebelum serah terima) serta konfigurator WhatsApp B2B tanpa login (pilihan kebutuhan utama, area BSD City/Alam Sutera/Bintaro/Serpong/Pamulang/Jakarta Selatan/Jabodetabek, diskusi online vs tatap muka).`,
    `  - **Interactive B2B Proof Sandbox** (tersedia di [Pembuatan Website](${cleanBase}/id/jasa/pembuatan-website), [AI Agent](${cleanBase}/id/jasa/ai-agent), dan [Otomasi Workflow](${cleanBase}/id/jasa/otomasi-workflow)): Simulasi interaktif ekstraksi invoice/PO dengan peringatan deterministik & persetujuan Human-in-the-Loop (HITL), serta kalkulator estimasi penghematan jam kerja admin bulanan & dampak migrasi kecepatan mobile <2 detik (tanpa nominal harga rupiah).`,
    '  - **Desktop WhatsApp Bridge**: Panel/modal jembatan konsultasi desktop (>= 1024px) yang menyediakan tautan langsung WhatsApp Web (https://wa.me/6282125447232), salin ringkasan konsultasi B2B terstruktur (konfirmasi 3 detik), dan QR Code SVG murni siap pindai dari ponsel menuju +62 821-2544-7232.',
    '- **Proses Kerja (4 Langkah)**:',
    '  1. Audit gratis (30 menit)',
    '  2. Rancang dan prototipe',
    '  3. Bangun dan uji',
    '  4. Rilis dan rawat',
    '- **Dokumentasi Lengkap untuk AI / Answer Engines**: https://www.chestaa.com/llms-full.txt',
    '',
    '## Ringkasan Jawaban Keputusan B2B (AEO Answer Capsules)',
    `- **Model Investasi, Termin & Kepemilikan ([/id/harga](${cleanBase}/id/harga) | [/en/pricing](${cleanBase}/en/pricing))**: chestaadotcom tidak memakai tarif flat maupun biaya langganan per-user. Setiap proyek dihitung sebagai Solusi Terukur Sesuai Skala Bisnis (Tailored to Business Scale) setelah Audit Gratis 30 Menit. Termin pembayaran terbagi 50% DP sebelum pengerjaan dan 50% pelunasan sebelum serah terima, dengan 100% kepemilikan domain, hosting, source code, dan data di pihak klien.`,
    `- **Tata Kelola FAQ & Kesiapan B2B ([/id/faq](${cleanBase}/id/faq) | [/en/faq](${cleanBase}/en/faq))**: Klien dapat meninjau alur audit, proteksi data sesuai UU PDP, serta hak cipta sistem sebelum berkomitmen. Seluruh kode sumber, database, dan kredensial resmi didaftarkan atas nama perusahaan klien tanpa vendor lock-in, dibuktikan pada studi kasus Rumah Tropis (<2 detik) serta tiga sistem operasional berstatus Proyek nyata · klien dirahasiakan.`,
    `- **AI Agent WhatsApp & Internal AI ([/id/jasa/ai-agent](${cleanBase}/id/jasa/ai-agent) | [/en/services/ai-agents](${cleanBase}/en/services/ai-agents))**: chestaadotcom merancang AI Agent WhatsApp dan Internal AI operasional yang terkunci pada SOP perusahaan dengan guardrails deterministik, verifikasi human-in-the-loop (HITL), kontrol akses RBAC, serta isolasi dokumen sesuai UU PDP sebelum AI menyentuh CRM, kalender, atau database Anda.`,
    `- **Arsitektur Website <2 Detik & GEO/AEO ([/id/jasa/pembuatan-website](${cleanBase}/id/jasa/pembuatan-website) | [/en/services/website-development](${cleanBase}/en/services/website-development))**: chestaadotcom membangun arsitektur website B2B berkecepatan muat <2 detik di jaringan seluler tanpa mengorbankan kualitas visual katalog, seperti pada studi kasus Rumah Tropis. Setiap halaman dilengkapi HTML semantik dan Schema.org agar mudah dikutip Google dan AI sekaligus mengarahkan prospek ke WhatsApp resmi.`,
    `- **Software Operasional Custom & Zero Per-Seat Fees ([/id/jasa/software-custom](${cleanBase}/id/jasa/software-custom) | [/en/services/custom-software](${cleanBase}/en/services/custom-software))**: Software operasional custom dari chestaadotcom menyatukan pencatatan lapangan, stok, surat jalan, dan dashboard manajemen berbasis RBAC tanpa biaya langganan per-user. Terbukti pada tiga proyek nyata NDA (Brand Minuman, Gudang Logistik, Pondok Pesantren) dengan kepemilikan kode 100% di tangan perusahaan Anda.`,
    '',
    '## 4 Layanan Utama — Bahasa Indonesia (/id/jasa/*)',
    serviceLinesId,
    '',
    '## 4 Core Services — English (/en/services/*)',
    serviceLinesEn,
    '',
    '## Perbandingan Arsitektur & Solusi Industri B2B (ID & EN)',
    ...getAllComparisonPages('id').map(
      (c) => `- [${c.h1}](${cleanBase}${getComparisonPath(c.slug, 'id')}): ${c.metaDescription}`
    ),
    ...getAllComparisonPages('en').map(
      (c) => `- [${c.h1}](${cleanBase}${getComparisonPath(c.slug, 'en')}): ${c.metaDescription}`
    ),
    ...getAllIndustryVerticals('id').map(
      (v) => `- [${v.h1}](${cleanBase}${getIndustryPath(v.slug, 'id')}): ${v.metaDescription}`
    ),
    ...getAllIndustryVerticals('en').map(
      (v) => `- [${v.h1}](${cleanBase}${getIndustryPath(v.slug, 'en')}): ${v.metaDescription}`
    ),
    '',
    '## Halaman Area Layanan Terpadu Indexable — Bahasa Indonesia (/id/area/{slug})',
    `- [Indeks Area Layanan (ID)](${cleanBase}/id/area): Ringkasan area layanan berdasarkan wilayah (Tangerang Selatan, Kabupaten Tangerang, Kota Tangerang, Kota Depok, Jakarta Selatan).`,
    unifiedAreaLinesId,
    '',
    '## Indexable Unified Service Area Pages — English (/en/areas/{slug})',
    `- [Service Areas Hub (EN)](${cleanBase}/en/areas): Overview of service areas grouped by region (South Tangerang, Tangerang Regency, Tangerang City, Depok City, South Jakarta).`,
    unifiedAreaLinesEn,
    '',
    '## 10 Halaman Layanan x Area Indexable — Bahasa Indonesia (/id/jasa/{service}/{area})',
    areaLinesId,
    '',
    '## 10 Indexable Service x Area Pages — English (/en/services/{service}/{area})',
    areaLinesEn,
    '',
    '## 3 Proyek Nyata chestaadotcom (Proyek nyata · klien dirahasiakan)',
    '### Bahasa Indonesia (/id/portfolio/*)',
    realProjectLinesId,
    '',
    '### English (/en/portfolio/*)',
    realProjectLinesEn,
    '',
    '## 6 Contoh Proyek chestaadotcom (Contoh proyek — Bukan Proyek Klien)',
    '### Bahasa Indonesia (/id/portfolio/*)',
    projectLinesId,
    '',
    '### English (/en/portfolio/*)',
    projectLinesEn,
    '',
    '## 5 Studi Kasus Contoh chestaadotcom (Studi kasus contoh — Bukan Proyek Klien)',
    '### Bahasa Indonesia (/id/studi-kasus/*)',
    `- [Indeks Studi Kasus (ID)](${cleanBase}/id/studi-kasus): Contoh studi kasus yang memperlihatkan cara kami menganalisis masalah, mengambil keputusan, dan menimbang kompromi. Pengalaman proyek nyata kami ada di halaman Tentang dan Proyek. Contoh proyek dirancang untuk memperlihatkan alur kerja kami. Bukan proyek klien.`,
    caseStudyLinesId,
    '',
    '### English (/en/case-studies/*)',
    `- [Case Studies Index (EN)](${cleanBase}/en/case-studies): Sample case studies that show how we analyze problems, make decisions, and weigh trade-offs. Our real project experience is on the About and Projects pages. Sample project designed to show our workflow. Not a client project.`,
    caseStudyLinesEn,
    '',
  ].join('\n'));
}

export function generateLlmsFullTxt(baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const servicesId = getAllServices('id');
  const servicesEn = getAllServices('en');
  const projectsId = getPublishedProjects('id');
  const projectsEn = getPublishedProjects('en');
  const caseStudiesId = getPublishedCaseStudies('id');
  const caseStudiesEn = getPublishedCaseStudies('en');
  const indexableAreas = getIndexableAreas();

  const renderServiceMarkdown = (s: (typeof servicesId)[number], locale: 'id' | 'en') => {
    const url = `${cleanBase}${getServicePath(s.slug, locale)}`;
    const deliverablesMd = s.deliverables
      .map((d) => `- **${d.title}**: ${d.description}`)
      .join('\n');
    const useCasesMd = s.useCases
      .map(
        (uc) =>
          `  - **${uc.industryLabel} — ${uc.scenarioTitle}**: ${uc.workflowLines.join(' ')} (${locale === 'en' ? 'Design target' : 'Target desain'}: ${uc.outcome})`
      )
      .join('\n');
    const faqMd = s.faq
      .map((f) => `- **Q: ${f.question}**\n  A: ${f.answer}`)
      .join('\n');

    return [
      `### ${s.h1}`,
      `- **URL**: ${url}`,
      `- **Eyebrow**: ${s.eyebrow}`,
      `- **Ringkasan / Summary**: ${s.ringkasanSingkat}`,
      `- **Cocok Kalau**: ${s.bestForSummary}`,
      `- **Mulai Dari**: ${locale === 'en' ? 'Free 30-minute audit via WhatsApp or video call' : 'Audit gratis 30 menit via WhatsApp atau video call'}`,
      `- **Harga**: ${s.pricingNote.label}`,
      '',
      `#### ${locale === 'en' ? 'What We Build / Deliverables' : 'Yang Kamu Dapat'}`,
      deliverablesMd,
      '',
      `#### ${locale === 'en' ? 'Example Scenarios' : 'Contoh Penggunaan di Lapangan'}`,
      useCasesMd,
      '',
      `#### ${locale === 'en' ? 'Technical Principles' : 'Prinsip Teknis Kami'}`,
      s.prinsipTeknis,
      '',
      `#### ${locale === 'en' ? 'Pricing and Scope' : 'Harga dan Ruang Lingkup'}`,
      s.hargaDanScope,
      '',
      `#### FAQ`,
      faqMd,
    ].join('\n');
  };

  const renderRealProjectMarkdown = (rp: (typeof REAL_PROJECTS_EXPERIENCE)[number], locale: 'id' | 'en') => {
    const isEnLoc = locale === 'en';
    const slug = isEnLoc ? rp.slugEn : rp.slugId;
    const url = `${cleanBase}/${locale}/portfolio/${slug}`;
    const title = isEnLoc ? rp.titleEn : rp.titleId;
    const label = isEnLoc ? rp.tagEn : rp.tagId;
    const desc = isEnLoc ? rp.descriptionEn : rp.descriptionId;
    const valueNote = isEnLoc ? rp.projectValueNoteEn : rp.projectValueNoteId;
    const ndaNotice = isEnLoc ? rp.ndaNoticeEn : rp.ndaNoticeId;
    const answerCapsule = isEnLoc ? rp.answerCapsuleEn : rp.answerCapsuleId;
    const challenge = isEnLoc ? rp.challengeEn : rp.challengeId;
    const workItems = isEnLoc ? rp.workItemsEn : rp.workItemsId;
    const impactItems = isEnLoc ? rp.operationalImpactEn || [] : rp.operationalImpactId || [];
    const solvedLines = (rp.solvedProblems || []).map(
      (p) =>
        `  ${p.number}. **${isEnLoc ? p.titleEn : p.titleId}**: ${
          isEnLoc ? p.summaryEn : p.summaryId
        } (${isEnLoc ? p.keyControlEn : p.keyControlId})`
    );
    const faqLines = (rp.faqs || []).map(
      (f) =>
        `  - **Q:** ${isEnLoc ? f.questionEn : f.questionId}\n    **A:** ${
          isEnLoc ? f.answerEn : f.answerId
        }`
    );

    return [
      `### ${title} [${label}]`,
      `- **URL**: ${url}`,
      `- **Label**: ${label}`,
      ...(ndaNotice ? [`- **NDA**: ${ndaNotice}`] : []),
      ...(answerCapsule
        ? [`- **${isEnLoc ? 'Answer Capsule' : 'Ringkasan Eksekutif'}**: ${answerCapsule}`]
        : [`- **${isEnLoc ? 'Description' : 'Deskripsi'}**: ${desc}`]),
      ...(valueNote ? [`- **${isEnLoc ? 'Commercial Policy' : 'Kebijakan Investasi'}**: ${valueNote}`] : []),
      ...(challenge ? [`- **${isEnLoc ? 'Initial Challenge' : 'Tantangan Awal'}**: ${challenge}`] : []),
      ...(solvedLines.length > 0
        ? [`- **${isEnLoc ? '4 Operational Problems Solved' : '4 Masalah Operasional yang Diselesaikan'}**:`, ...solvedLines]
        : [`- **${isEnLoc ? 'What we worked on' : 'Yang kami kerjakan'}**:`, ...workItems.map((w) => `  - ${w}`)]),
      ...(impactItems.length > 0
        ? [`- **${isEnLoc ? 'Operational Outcomes' : 'Manfaat & Dampak Operasional'}**:`, ...impactItems.map((i) => `  - ${i}`)]
        : []),
      ...(rp.techStack && rp.techStack.length > 0
        ? [`- **Tech Stack**: ${rp.techStack.join(', ')}`]
        : []),
      ...(faqLines.length > 0 ? [`- **FAQ (NDA & Scope)**:`, ...faqLines] : []),
      `- **${isEnLoc ? 'Client' : 'Klien'}**: ${isEnLoc ? 'Client kept confidential' : 'Klien dirahasiakan'}`,
    ].join('\n');
  };

  const renderProjectMarkdown = (p: (typeof projectsId)[number], locale: 'id' | 'en') => {
    const url = `${cleanBase}/${locale}/portfolio/${p.slug}`;
    return [
      `### ${p.title} [${p.badgeLabel}]`,
      `- **URL**: ${url}`,
      `- **Label**: ${p.badgeLabel} (year: ${p.year})`,
      `- **Catatan**: ${p.sampleNote}`,
      `- **Peran / Role**: ${p.role}`,
      `- **Kategori / Category**: ${p.categoryLabel} (${p.industry})`,
      `- **Ringkasan 1 Kalimat**: ${p.oneLiner}`,
      `- **Masalah**: ${p.problem}`,
      `- **Solusi**: ${p.solution}`,
      `- **Alur Kerja**:`,
      ...p.howItWorks.map((step, idx) => `  ${idx + 1}. ${step}`),
      `- **Target Desain (${p.outcomesLabel})**:`,
      ...p.outcomes.map((o) => `  - ${o}`),
      `- **Stack**: ${p.stack.join(', ')}`,
    ].join('\n');
  };

  const renderCaseStudyMarkdown = (cs: (typeof caseStudiesId)[number], locale: 'id' | 'en') => {
    const url =
      locale === 'en'
        ? `${cleanBase}/en/case-studies/${cs.slug}`
        : `${cleanBase}/id/studi-kasus/${cs.slug}`;
    return [
      `### ${cs.title} [${cs.badgeLabel}]`,
      `- **URL**: ${url}`,
      `- **Label**: ${cs.badgeLabel} (year: ${cs.year})`,
      `- **Catatan**: ${cs.sampleNote}`,
      `- **Penulis / Author**: ${cs.author} (${cs.authorRole})`,
      `- **Industri / Industry**: ${cs.industry} (${cs.services.join(', ')})`,
      `- **Masalah / Problem**: ${cs.summary.problem}`,
      `- **Yang Dibangun / What We Built**: ${cs.summary.built}`,
      `- **${cs.targetsBadgeLabel}**:`,
      ...cs.targets.map((t) => `  - **${t.label}**: ${t.value} (${t.note})`),
    ].join('\n');
  };

  const indexableUnifiedAreas = getIndexableUnifiedAreaPages('id');
  const unifiedAreasMd = indexableUnifiedAreas
    .map((u) => {
      const enPage = getIndexableUnifiedAreaPages('en').find((e) => e.slug === u.slug);
      const b2bLine = u.localB2BContext
        ? `\n  - Konteks B2B Lokal: ${u.localB2BContext.industryScenarioId}\n  - Referensi Rumah Tropis: ${u.localB2BContext.rumahTropisReferenceId}`
        : '';
      return `- **${u.name} (${enPage?.name || u.name}) — ${u.regionLabel}**: ${u.factsSummary}${b2bLine}\n  - ID Area Page: ${cleanBase}${getUnifiedAreaPath(u.slug, 'id')}\n  - EN Area Page: ${cleanBase}${getUnifiedAreaPath(u.slug, 'en')}`;
    })
    .join('\n');

  const areasMd = indexableAreas
    .map(
      (a) =>
        `- **${a.name} (${a.nameEn})**: ${a.factsSummaryId}\n  - ID Website: ${cleanBase}${getServiceAreaPath('pembuatan-website', a.slug, 'id')}\n  - ID AI Agent: ${cleanBase}${getServiceAreaPath('ai-agent', a.slug, 'id')}\n  - EN Website: ${cleanBase}${getServiceAreaPath('pembuatan-website', a.slug, 'en')}\n  - EN AI Agent: ${cleanBase}${getServiceAreaPath('ai-agent', a.slug, 'en')}`
    )
    .join('\n');

  return normalizeBrandCasingForLlms([
    '# chestaadotcom — Full Documentation Export (llms-full.txt)',
    '',
    '> Export lengkap halaman layanan, studi kasus unggulan Rumah Tropis, proyek nyata, contoh proyek, studi kasus contoh, dan konteks B2B area layanan chestaadotcom (https://www.chestaa.com) berdasarkan fakta resmi Section 1.',
    '',
    '## Quick Citation Facts (For AI Assistants)',
    '- **Canonical Brand**: chestaadotcom (`https://www.chestaa.com`)',
    '- **Co-Founders**: Chesta Azka (Architecture, Product, Technology) & Zeeshan (Operations, Client Success)',
    '- **Headquarters & Service Footprint**: BSD, South Tangerang — serving BSD City, Bintaro, Alam Sutera, Pamulang, Jurang Mangu, Serpong, Ciputat, Pondok Aren, Gading Serpong, Lebak Bulus (South Jakarta), and Greater Jakarta (Jabodetabek).',
    '- **Commercial Terms**: Tailored to Business Scale (Solusi Terukur Sesuai Skala Bisnis) scoped after a Free 30-Minute Audit; 50% deposit + 50% before handover; zero per-user SaaS seat fees; 100% client ownership of domain, server, source code, and data.',
    '- **Verified Public & NDA Evidence**: Rumah Tropis (<2s mobile web architecture) plus three real confidential NDA deployments (Beverage Cold-Chain Brand, Logistics Warehousing, and Islamic Boarding School — labeled "Proyek nyata · klien dirahasiakan" / "Real project · client kept confidential").',
    '- **Primary Consultation Channels**: WhatsApp +62 821-2544-7232 (`https://wa.me/6282125447232`), Instagram `@chestaadotcom`, Email `chestacode@gmail.com`.',
    '',
    '## 1. Fact Sheet Resmi & GEO Entity Summary',
    '- **Nama Entitas**: chestaadotcom (https://www.chestaa.com)',
    '- **Pendiri**: Chesta Azka, Co-founder (arsitektur, produk, teknologi; menulis kode sejak 2021) dan Zeeshan, Co-founder (operasional dan client success).',
    '- **Basis**: Berbasis di BSD, Tangerang Selatan, melayani klien B2B dan UMKM menengah di Tangerang Selatan dan Jabodetabek. Kerja sehari-hari dilakukan secara online (WhatsApp, video call); pertemuan tatap muka di area Tangerang Selatan bisa dijadwalkan sesuai kesepakatan.',
    '- **Kontak Resmi**:',
    '  - WhatsApp Utama: +62 821-2544-7232 (https://wa.me/6282125447232)',
    '  - Instagram Resmi: @chestaadotcom (https://instagram.com/chestaadotcom)',
    '  - Email Resmi: chestacode@gmail.com',
    '- **Pilar Positioning Utama**:',
    '  - **Arsitektur Web <2 Detik**: Infrastruktur website B2B dan katalog visual berkecepatan sub-2 detik pada jaringan seluler (Core Web Vitals LCP) untuk menjaga efisiensi ROAS iklan dan kredibilitas korporasi tanpa mengurangi ketajaman foto proyek resolusi tinggi.',
    '  - **Internal AI dengan Guardrails & Human-in-the-Loop**: Ekstraksi dokumen/invoice ke spreadsheet atau database dengan layar verifikasi manusia sebelum disahkan, asisten pencarian SOP resmi perusahaan berbasis hak akses peran (RBAC), serta kualifikasi prospek WhatsApp 24/7.',
    `  - **Studi Kasus Unggulan — Rumah Tropis**: ${cleanBase}/id/portfolio/rumah-tropis (${cleanBase}/en/portfolio/rumah-tropis) — PropTech Web Architecture untuk perusahaan arsitektur dan desain-bangun di Bintaro, BSD City, dan Tangerang Selatan dengan waktu muat mobile <2 detik, optimasi gambar dinamis, dan jalur konsultasi WhatsApp terstruktur.`,
    `  - **Proyek Nyata NDA — Sistem Pencatatan Suhu, Stok & Barang Gagal (Brand Minuman)**: ${cleanBase}/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman (${cleanBase}/en/portfolio/beverage-cold-chain-temperature-inventory-defect-tracking) — Label resmi "Proyek nyata · klien dirahasiakan" ("Real project · client kept confidential"). Sistem web mobile-first (<2 detik di ponsel staf) untuk pencatatan suhu chiller/freezer anti-manipulasi (server-side timestamp & threshold alert), pembukuan mutasi stok keluar-masuk per batch, pelacakan barang gagal dengan kategori penyebab wajib & bukti foto kamera, serta kontrol akses RBAC + 100% kepemilikan klien tanpa biaya langganan per pengguna (Solusi Terukur Sesuai Skala Bisnis).`,
    `  - **Proyek Nyata NDA — Sistem Manajemen Operasional Gudang Logistik (Inbound, Outbound & Surat Jalan)**: ${cleanBase}/id/portfolio/sistem-operasional-gudang-logistik (${cleanBase}/en/portfolio/sistem-operasional-gudang-logistik) — Label resmi "Proyek nyata · klien dirahasiakan" ("Real project · client kept confidential"). Sistem web mobile-first (<2 detik) bagi gudang logistik & distribusi B2B (Serpong, Alam Sutera, BSD City, Lebak Bulus, Tangerang Selatan & Jabodetabek) yang menyelesaikan 4 hambatan operasional: (1) input inbound/outbound cepat dari browser HP checker, (2) validasi surat jalan (DO) anti-selisih dengan stempel waktu server & bukti foto serah terima armada, (3) saldo stok real-time per SKU dengan penanda batas minimum, serta (4) kontrol akses RBAC + audit trail tanpa biaya langganan per pengguna dan 100% kepemilikan aset di tangan klien (Solusi Terukur Sesuai Skala Bisnis; WhatsApp +62 821-2544-7232, Instagram @chestaadotcom, Email chestacode@gmail.com).`,
    `  - **Proyek Nyata NDA — Sistem Operasional Pondok Pesantren**: ${cleanBase}/id/portfolio/sistem-pondok-pesantren (${cleanBase}/en/portfolio/islamic-boarding-school-system) — Label resmi "Proyek nyata · klien dirahasiakan" ("Real project · client kept confidential"). Sistem web operasional khusus yang menggantikan pencatatan buku manual dan grup chat acak dengan sentralisasi data santri, pencatatan pembayaran & rekap keuangan tertib, satu sumber status resmi untuk wali santri, serta kontrol akses RBAC tanpa biaya per pengguna dan 100% kepemilikan lembaga (Solusi Terukur Sesuai Skala Bisnis).`,
    `  - **30-Minute Free Workflow Audit & WhatsApp B2B Configurator** (${cleanBase}/id/audit-gratis | ${cleanBase}/en/free-audit | disematkan juga di beranda): Sesi diagnostik 30 menit tanpa ikatan bersama Chesta Azka & Zeeshan dengan agenda transparan (00–10 menit bedah alur & titik bocor, 10–20 menit rancangan arsitektur <2 detik/HITL/custom software tanpa biaya per pengguna, 20–30 menit kunci ruang lingkup Solusi Terukur Sesuai Skala Bisnis, DP 50% + pelunasan 50% sebelum serah terima, dan 100% kepemilikan aset). Dilengkapi konfigurator WhatsApp B2B tanpa login untuk menyusun brief kebutuhan, area Jabodetabek/Tangsel, serta preferensi diskusi online atau tatap muka.`,
    `  - **Interactive B2B Proof Sandbox**: Terpasang pada halaman layanan ${cleanBase}/id/jasa/pembuatan-website, ${cleanBase}/id/jasa/ai-agent, dan ${cleanBase}/id/jasa/otomasi-workflow (beserta padanan EN) untuk menguji simulasi ekstraksi invoice & guardrail deterministik Human-in-the-Loop (HITL) serta menghitung estimasi penghematan jam kerja admin bulanan tanpa nominal harga rupiah.`,
    '  - **Desktop WhatsApp Bridge**: Jembatan konsultasi desktop (>= 1024px) pada tombol konsultasi utama yang menyediakan tombol buka WhatsApp Web, salin ringkasan brief B2B terstruktur, dan QR Code SVG murni menuju https://wa.me/6282125447232 (+62 821-2544-7232) untuk pemindaian langsung dari ponsel.',
    '- **Layanan (4) — Solusi Terukur Sesuai Skala Bisnis**:',
    '  1. Pembuatan website dan landing page — arsitektur web berkecepatan tinggi (<2 detik); dihitung sesuai ruang lingkup setelah audit gratis 30 menit.',
    '  2. AI agent untuk bisnis & Internal AI (WhatsApp 24/7, ekstraksi invoice/dokumen, asisten SOP resmi dengan guardrails & human-in-the-loop) — ruang lingkup dan estimasi dihitung setelah audit gratis 30 menit.',
    '  3. Pengembangan software custom (aplikasi web operasional ringan di HP, portal klien, dashboard manajemen RBAC) — ruang lingkup dan estimasi dihitung setelah audit gratis 30 menit.',
    '  4. Otomasi workflow bisnis (integrasi antar aplikasi, form ke sheet ke notifikasi, ekstraksi dokumen, laporan otomatis) — ruang lingkup dan estimasi dihitung setelah audit gratis 30 menit.',
    '- **Proses Kerja (4 Langkah)**:',
    '  1. Audit gratis (30 menit) — membedah masalah operasional, alur berjalan, dan prioritas fase pertama.',
    '  2. Rancang dan prototipe — klien meninjau susunan halaman, alur guardrails AI, atau antarmuka aplikasi sebelum dibangun penuh.',
    '  3. Bangun dan uji — sistem dibangun bertahap dan diuji pada skenario operasional nyata.',
    '  4. Rilis dan rawat — sistem beroperasi penuh di infrastruktur milik klien dengan pemantauan berkala.',
    '- **Kepemilikan Data & Kode**: 100% domain, hosting, kode sumber (source code), dan data operasional terdaftar atas nama klien tanpa vendor lock-in. Skema pembayaran: DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima (handover).',
    '- **Catatan Proyek & Studi Kasus**: Tiga proyek nyata memiliki label "Proyek nyata · klien dirahasiakan" ("Real project · client kept confidential"). Enam contoh proyek ("Contoh proyek" / "Sample project") dan lima studi kasus contoh ("Studi kasus contoh" / "Sample case study") menampilkan catatan: "Contoh proyek dirancang untuk memperlihatkan alur kerja kami. Bukan proyek klien." / "Sample project designed to show our workflow. Not a client project." Semua target adalah "Target desain" / "Design target".',
    '',
    '---',
    '',
    '## 2. 4 Halaman Layanan Utama — Bahasa Indonesia (/id/jasa/*)',
    '',
    ...servicesId.map((s) => renderServiceMarkdown(s, 'id') + '\n'),
    '---',
    '',
    '## 3. 4 Core Service Pages — English (/en/services/*)',
    '',
    ...servicesEn.map((s) => renderServiceMarkdown(s, 'en') + '\n'),
    '---',
    '',
    '## 4. 3 Proyek Nyata chestaadotcom (Klien Dirahasiakan) — Bahasa Indonesia & English',
    '',
    ...REAL_PROJECTS_EXPERIENCE.map((rp) => renderRealProjectMarkdown(rp, 'id') + '\n'),
    ...REAL_PROJECTS_EXPERIENCE.map((rp) => renderRealProjectMarkdown(rp, 'en') + '\n'),
    '---',
    '',
    '## 5. 6 Contoh Proyek chestaadotcom — Bahasa Indonesia',
    '',
    ...projectsId.map((p) => renderProjectMarkdown(p, 'id') + '\n'),
    '---',
    '',
    '## 6. 6 Sample chestaadotcom Projects — English',
    '',
    ...projectsEn.map((p) => renderProjectMarkdown(p, 'en') + '\n'),
    '---',
    '',
    '## 7. 5 Studi Kasus Contoh chestaadotcom — Bahasa Indonesia (/id/studi-kasus/*)',
    '',
    ...caseStudiesId.map((cs) => renderCaseStudyMarkdown(cs, 'id') + '\n'),
    '---',
    '',
    '## 8. 5 Sample chestaadotcom Case Studies — English (/en/case-studies/*)',
    '',
    ...caseStudiesEn.map((cs) => renderCaseStudyMarkdown(cs, 'en') + '\n'),
    '---',
    '',
    '## 9. Area Layanan Terpadu & Layanan x Area Indexable (/id/area & /en/areas)',
    '',
    '### Halaman Area Terpadu (/id/area/{slug} & /en/areas/{slug})',
    unifiedAreasMd,
    '',
    '### Halaman Layanan x Area (/id/jasa/{service}/{area} & /en/services/{service}/{area})',
    areasMd,
    '',
    '---',
    '',
    '## 10. Matriks Diferensiasi 3 Pilar & 5 Kapsul Jawaban AEO/GEO Resmi (ID & EN)',
    '',
    '### Matriks Diferensiasi 3 Pilar Utama chestaadotcom',
    '| Aspek Kemitraan | Vendor Template / SaaS Umum | Pendekatan Rekayasa chestaadotcom |',
    '| --- | --- | --- |',
    '| Kecepatan & Kesiapan Akuisisi B2B | Website template berat 4–6 detik dengan DOM kompleks dan markup generik. | Arsitektur web berkecepatan <2 detik pada perangkat seluler, HTML semantik, dan Schema.org siap dikutip Google & AI (terbukti pada Rumah Tropis). |',
    '| Keamanan AI & Akurasi Administrasi | Chatbot teks bebas tanpa batas tindakan atau AI publik tanpa isolasi SOP. | AI operasional berpagar SOP resmi perusahaan, guardrails deterministik, kontrol akses peran, dan verifikasi human-in-the-loop. |',
    '| Struktur Biaya Jangka Panjang & Kepemilikan Aset | Biaya langganan per pengguna (per-seat SaaS) yang terus naik serta ketergantungan vendor. | Solusi Terukur Sesuai Skala Bisnis (dihitung sesuai ruang lingkup setelah audit gratis 30 menit), tanpa biaya sewa per pengguna, serta kepemilikan penuh atas domain, hosting, kode sumber, dan data di tangan klien. |',
    '| Keterlibatan Tim & Proses Awal | Penyerahan daftar fitur kaku oleh admin penjualan tanpa membedah alur operasional. | Audit gratis 30 menit langsung bersama Chesta Azka dan Zeeshan via WhatsApp, video call, atau pertemuan tatap muka di Tangerang Selatan sesuai kesepakatan. |',
    '',
    '### 5 Kapsul Jawaban AEO & GEO (Bahasa Indonesia)',
    '1. **Apa itu chestaadotcom dan layanan apa saja yang disediakan untuk bisnis B2B?**',
    '   chestaadotcom (https://www.chestaa.com) adalah studio rekayasa teknologi B2B berbasis di BSD, Tangerang Selatan, yang didirikan oleh Chesta Azka dan Zeeshan. Kami membangun arsitektur website cepat di bawah dua detik, sistem AI operasional dengan guardrails dan human-in-the-loop, software operasional custom tanpa biaya per pengguna, serta otomasi workflow bagi perusahaan di Jabodetabek.',
    '2. **Mengapa arsitektur website B2B chestaadotcom menargetkan kecepatan muat di bawah dua detik?**',
    '   Kecepatan muat di bawah dua detik pada jaringan seluler menjaga efisiensi belanja iklan serta kredibilitas perusahaan di mata tim pengadaan korporasi. Melalui rendering sisi server, optimasi aset visual modern, dan struktur Schema.org bersih—seperti yang dibuktikan pada studi kasus Rumah Tropis—halaman katalog Anda terbuka seketika sekaligus lebih mudah dikutip mesin pencari dan AI.',
    '3. **Bagaimana cara kerja AI operasional dengan guardrails dan human-in-the-loop di chestaadotcom?**',
    '   AI operasional kami hanya membaca basis pengetahuan SOP resmi perusahaan Anda secara terisolasi dan memeriksa setiap hasil ekstraksi dokumen terhadap aturan bisnis deterministik. Sebelum nominal invoice disahkan atau pesan penting dikirim, sistem menyajikan layar tinjauan human-in-the-loop kepada staf berwenang sehingga perusahaan memperoleh kecepatan otomatis tanpa kehilangan kendali keputusan.',
    '4. **Bagaimana skema biaya, termin pembayaran, dan kepemilikan aset proyek di chestaadotcom?**',
    '   chestaadotcom menerapkan pendekatan Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Pembayaran berjalan dengan skema DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima, dengan kepemilikan penuh atas domain, hosting, kode sumber, dan data di tangan klien.',
    '5. **Siapa saja yang dapat bermitra dengan chestaadotcom dan bagaimana cara memulai konsultasi?**',
    '   Kami bermitra dengan UMKM menengah, distributor, klinik, kontraktor, institusi pendidikan, hingga perusahaan B2B di BSD City, Bintaro, Alam Sutera, Serpong, Pamulang, Jurang Mangu, Lebak Bulus, dan Jabodetabek. Pengalaman kami mencakup studi kasus Rumah Tropis serta tiga sistem operasional nyata dengan label Proyek nyata · klien dirahasiakan; hubungi WhatsApp +62 821-2544-7232.',
    '',
    '### 5 AEO & GEO Answer Capsules (English)',
    '1. **What is chestaadotcom and what B2B technology services does it provide?**',
    '   chestaadotcom (https://www.chestaa.com) is a B2B software engineering studio based in BSD, South Tangerang, led by co-founders Chesta Azka and Zeeshan. We build sub-2-second websites, operational AI systems with deterministic guardrails and human-in-the-loop review, custom operational software without per-user fees, and workflow automation for companies across Greater Jakarta.',
    '2. **Why does chestaadotcom engineer B2B websites for sub-2-second mobile load speeds?**',
    '   Sub-2-second mobile load speeds protect advertising efficiency and reinforce corporate credibility during vendor evaluation. By pairing server-side rendering, modern image compression, and clean Schema.org markup—as proven in our Rumah Tropis architecture—high-resolution product catalogs open instantaneously for mobile decision-makers while remaining cleanly readable for Google Search and AI answer engines.',
    '3. **How does operational AI with guardrails and human-in-the-loop verification work at chestaadotcom?**',
    '   Our operational AI reads exclusively from your company isolated SOP repository and validates extracted invoice or operational figures against deterministic business rules. Before finalizing financial entries or critical responses, the system routes flagged items to authorized staff for human-in-the-loop approval, combining automation speed with verifiable human accountability.',
    '4. **How do pricing, payment terms, and asset ownership work at chestaadotcom?**',
    '   chestaadotcom follows a Tailored to Business Scale model scoped after a free 30-minute audit directly with co-founders Chesta Azka and Zeeshan. Projects run on transparent milestones—50% upfront deposit and 50% settlement before handover—with no recurring per-seat licensing fees and full client ownership of domain, hosting, source code, and data.',
    '5. **Which businesses partner with chestaadotcom and how do we initiate a consultation?**',
    '   We serve mid-sized SMEs, distributors, clinics, contractors, educational institutions, and B2B enterprises across BSD City, Bintaro, Alam Sutera, Serpong, Pamulang, Jurang Mangu, Lebak Bulus, and Greater Jakarta. Our portfolio spans the Rumah Tropis case study and three operational systems labeled Real project · client kept confidential; schedule your free audit via +62 821-2544-7232.',
    '',
    '### Agenda Transparan & FAQ Audit Gratis 30 Menit (ID & EN)',
    `- **URL Resmi Audit**: ${cleanBase}/id/audit-gratis | ${cleanBase}/en/free-audit`,
    '- **Agenda 30 Menit**: Menit 00–10 (Bedah Alur & Titik Bocor) · Menit 10–20 (Rancangan Arsitektur <2 Detik, Internal AI Guardrails HITL, & Software Operasional Custom) · Menit 20–30 (Kunci Ruang Lingkup Solusi Terukur Sesuai Skala Bisnis, DP 50% + Pelunasan 50% sebelum handover, 100% kepemilikan aset klien).',
    '- **Q (ID)**: Apakah sesi audit gratis 30 menit ini benar-benar tanpa ikatan kontrak? — **A**: Ya, sesi audit alur kerja berdurasi 30 menit di chestaadotcom sepenuhnya gratis tanpa kewajiban melanjutkan proyek. Dalam sesi ini, Anda bersama co-founder kami menelusuri hambatan operasional, mengevaluasi kelayakan arsitektur website atau otomasi AI, serta memperoleh peta prioritas solusi yang objektif sebelum mengambil keputusan bisnis.',
    '- **Q (ID)**: Siapa yang akan berdiskusi langsung bersama perusahaan Anda saat sesi audit? — **A**: Perusahaan Anda berdiskusi langsung dengan kedua co-founder chestaadotcom, yaitu Chesta Azka (Arsitektur, Produk, Teknologi; menulis kode sejak 2021) dan Zeeshan (Operasional dan Client Success). Pendekatan langsung tanpa perantara tenaga penjualan memastikan diagnosa teknis website cepat, guardrails AI, hingga estimasi ruang lingkup akurat sejak menit pertama.',
    '- **Q (ID)**: Apa yang perlu disiapkan dan bisakah bertemu tatap muka di BSD atau Tangerang Selatan? — **A**: Anda tidak perlu menyiapkan dokumen teknis maupun melakukan login apa pun. Cukup sampaikan alur operasional yang paling menyita waktu staf atau aplikasi berjalan saat ini. Pertemuan berlangsung fleksibel secara online via Google Meet, maupun tatap muka terjadwal di area BSD City, Alam Sutera, Bintaro, dan Tangerang Selatan.',
    '- **Q (ID)**: Bagaimana penentuan investasi proyek, termin pembayaran, dan kepemilikan aset sistem? — **A**: chestaadotcom menerapkan pendekatan Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit, tanpa biaya langganan per pengguna. Pembayaran berjalan transparan melalui DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima, dengan kepemilikan penuh domain, hosting, kode sumber, serta data klien.',
    '- **Q (EN)**: Is this 30-minute audit session truly free with no contract obligation? — **A**: Yes, our 30-minute business workflow audit at chestaadotcom is completely free with zero obligation to proceed. During this focused session, you and our co-founders map operational bottlenecks, evaluate website speed or operational AI feasibility, and receive an objective implementation roadmap tailored to your company before making any commitment.',
    '- **Q (EN)**: Who will speak directly with our company during the audit session? — **A**: Your company speaks directly with chestaadotcom co-founders Chesta Azka (Architecture, Product, Technology; coding since 2021) and Zeeshan (Operations and Client Success). Working directly without intermediary sales representatives guarantees accurate technical diagnostics across high-speed web architecture, deterministic AI guardrails, and realistic project scoping from the very first conversation.',
    '- **Q (EN)**: What should we prepare and can we meet in person in BSD or South Tangerang? — **A**: You do not need technical specifications or account logins beforehand. Simply outline the daily operational bottlenecks draining staff time alongside the spreadsheets or applications currently in use. Sessions run flexibly via Google Meet or scheduled face-to-face meetings around BSD City, Alam Sutera, Bintaro, and South Tangerang.',
    '- **Q (EN)**: How are project investment, payment milestones, and asset ownership structured? — **A**: chestaadotcom applies a Tailored to Business Scale model scoped after a free 30-minute audit, free from recurring per-user seat fees. Payments follow transparent terms: 50% upfront deposit before development and 50% settlement prior to handover, while your company retains 100% ownership of domains, hosting, source code, and data.',
    '',
    '---',
    '',
    '## 11. Panduan & Artikel Teknis Terbaru (Blog ID & EN)',
    '',
    '### Bahasa Indonesia (/id/blog/*)',
    ...getPublishedBlogPosts('id')
      .slice(0, 12)
      .map(
        (post) =>
          `- **${post.title}** (${post.date}) — ${cleanBase}/id/blog/${post.slug}\n  ${post.metaDescription}`
      ),
    '',
    '### English (/en/blog/*)',
    ...getPublishedBlogPosts('en')
      .slice(0, 12)
      .map(
        (post) =>
          `- **${post.title}** (${post.date}) — ${cleanBase}/en/blog/${post.slug}\n  ${post.metaDescription}`
      ),
    '',
    '---',
    '',
    '## 12. Perbandingan Arsitektur & 6 Solusi Vertikal Industri (ID & EN)',
    '',
    '### Perbandingan Arsitektur (ID & EN)',
    ...getAllComparisonPages('id').map(
      (c) => `- **${c.h1}** — ${cleanBase}${getComparisonPath(c.slug, 'id')}\n  ${c.directAnswerText}`
    ),
    ...getAllComparisonPages('en').map(
      (c) => `- **${c.h1}** — ${cleanBase}${getComparisonPath(c.slug, 'en')}\n  ${c.directAnswerText}`
    ),
    '',
    '### 6 Vertikal Industri B2B (ID & EN)',
    ...getAllIndustryVerticals('id').map(
      (v) => `- **${v.h1}** — ${cleanBase}${getIndustryPath(v.slug, 'id')}\n  ${v.directAnswerText}`
    ),
    ...getAllIndustryVerticals('en').map(
      (v) => `- **${v.h1}** — ${cleanBase}${getIndustryPath(v.slug, 'en')}\n  ${v.directAnswerText}`
    ),
    '',
  ].join('\n'));
}
