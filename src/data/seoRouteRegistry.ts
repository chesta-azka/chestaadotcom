import type { LocaleCode } from '../lib/i18n';
import { getAllServices, getServiceAreaPath, getServicePath } from './services';
import { getAllComparisonPages, getComparisonPath } from './comparisonPagesData';
import { getAllIndustryVerticals, getIndustryPath } from './industryVerticalsData';
import { getServiceAreaPage } from './service-areas';
import type { CanonicalAreaSlug } from './area-slugs';

export type SeoRouteGroup =
  | 'money-pillar'
  | 'comparison'
  | 'industry-vertical'
  | 'local-ai-corridor';

export interface SeoRouteRegistryEntry {
  canonicalPath: string;
  alternatePath: string;
  locale: LocaleCode;
  group: SeoRouteGroup;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  keywords: string[];
  prerender: boolean;
  updatedAt: string;
}

export const PRIORITY_AI_AGENT_CORRIDORS: readonly CanonicalAreaSlug[] = [
  'bsd-city',
  'tangerang-selatan',
  'bintaro',
  'alam-sutera',
  'jakarta-selatan',
] as const;

export function getSeoRouteRegistry(): readonly SeoRouteRegistryEntry[] {
  const entries: SeoRouteRegistryEntry[] = [];

  for (const locale of ['id', 'en'] as const) {
    const otherLocale: LocaleCode = locale === 'id' ? 'en' : 'id';

    // 1. Core 4 Money Pages (/id/jasa/* & /en/services/*)
    for (const service of getAllServices(locale)) {
      entries.push({
        canonicalPath: getServicePath(service.slug, locale),
        alternatePath: getServicePath(service.slug, otherLocale),
        locale,
        group: 'money-pillar',
        title: service.seo.title,
        description: service.seo.description,
        ogType: 'website',
        keywords: [service.title, service.eyebrow, 'chestaadotcom'],
        prerender: true,
        updatedAt: service.updatedAt,
      });
    }

    // 2. High-Intent Comparison Pages (/id/perbandingan/* & /en/comparison/*)
    for (const page of getAllComparisonPages(locale)) {
      entries.push({
        canonicalPath: getComparisonPath(page.slug, locale),
        alternatePath: getComparisonPath(page.alternateSlug, otherLocale),
        locale,
        group: 'comparison',
        title: page.metaTitle,
        description: page.metaDescription,
        ogType: 'website',
        keywords: page.keywords,
        prerender: true,
        updatedAt: page.updatedAt,
      });
    }

    // 3. 6 Deep Industry Vertical Pages (/id/industri/* & /en/industries/*)
    for (const vertical of getAllIndustryVerticals(locale)) {
      entries.push({
        canonicalPath: getIndustryPath(vertical.slug, locale),
        alternatePath: getIndustryPath(vertical.alternateSlug, otherLocale),
        locale,
        group: 'industry-vertical',
        title: vertical.metaTitle,
        description: vertical.metaDescription,
        ogType: 'website',
        keywords: vertical.keywords,
        prerender: true,
        updatedAt: vertical.updatedAt,
      });
    }

    // 4. 5 Priority Local AI Agent Corridors (/id/jasa/ai-agent/:area & /en/services/ai-agents/:area)
    for (const areaSlug of PRIORITY_AI_AGENT_CORRIDORS) {
      const areaPage = getServiceAreaPage('ai-agent', areaSlug, locale);
      if (!areaPage) continue;
      entries.push({
        canonicalPath: getServiceAreaPath('ai-agent', areaSlug, locale),
        alternatePath: getServiceAreaPath('ai-agent', areaSlug, otherLocale),
        locale,
        group: 'local-ai-corridor',
        title: areaPage.metaTitle,
        description: areaPage.metaDescription,
        ogType: 'website',
        keywords: [
          `ai agent ${areaPage.areaName.toLowerCase()}`,
          `jasa ai agent ${areaPage.areaName.toLowerCase()}`,
          'chestaadotcom',
        ],
        prerender: true,
        updatedAt: areaPage.updatedAt,
      });
    }
  }

  return entries;
}

export function getPrerenderSeoRoutes(): readonly SeoRouteRegistryEntry[] {
  return getSeoRouteRegistry().filter((entry) => entry.prerender);
}

export function getSeoRouteByPath(pathname: string): SeoRouteRegistryEntry | undefined {
  const normalized = (pathname || '').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return getSeoRouteRegistry().find((entry) => entry.canonicalPath === normalized);
}
