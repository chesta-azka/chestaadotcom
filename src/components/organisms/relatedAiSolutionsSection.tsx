import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Building2, MapPin, Scale } from 'lucide-react';
import { Container, Badge } from '../ui/DesignSystem';
import type { LocaleCode } from '../../lib/i18n';
import { getServiceAreaPath, getServicePath } from '../../data/service-slugs';
import {
  getAllComparisonPages,
  getComparisonPath,
} from '../../data/comparisonPagesData';
import {
  getAllIndustryVerticals,
  getIndustryPath,
} from '../../data/industryVerticalsData';
import { PRIORITY_AI_AGENT_CORRIDORS } from '../../data/seoRouteRegistry';

const CORRIDOR_LABELS: Record<string, { id: string; en: string }> = {
  'bsd-city': { id: 'BSD City', en: 'BSD City' },
  'tangerang-selatan': { id: 'Tangerang Selatan', en: 'South Tangerang' },
  bintaro: { id: 'Bintaro', en: 'Bintaro' },
  'alam-sutera': { id: 'Alam Sutera', en: 'Alam Sutera' },
  'jakarta-selatan': { id: 'Jakarta Selatan', en: 'South Jakarta' },
};

export interface RelatedAiSolutionsSectionProps {
  locale: LocaleCode;
  currentPath?: string;
}

export function RelatedAiSolutionsSection({
  locale,
  currentPath = '',
}: RelatedAiSolutionsSectionProps): React.ReactElement {
  const isEn = locale === 'en';
  const normalizedCurrent = currentPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  const aiAgentHubHref = getServicePath('ai-agent', locale);
  const workflowHref = getServicePath('otomasi-workflow', locale);
  const webHref = getServicePath('pembuatan-website', locale);
  const softwareHref = getServicePath('software-custom', locale);

  const comparisons = getAllComparisonPages(locale).filter(
    (item) => getComparisonPath(item.slug, locale) !== normalizedCurrent
  );
  const verticals = getAllIndustryVerticals(locale).filter(
    (item) => getIndustryPath(item.slug, locale) !== normalizedCurrent
  );
  const corridors = PRIORITY_AI_AGENT_CORRIDORS.filter(
    (slug) => getServiceAreaPath('ai-agent', slug, locale) !== normalizedCurrent
  );

  return (
    <section
      aria-label={isEn ? 'Related AI Agent & B2B Solutions Hub' : 'Hub Solusi AI Agent & Sistem B2B Terkait'}
      className="py-16 md:py-20 bg-[#F8F6FE] border-t border-b border-[rgba(91,60,196,0.14)]"
    >
      <Container className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <Badge variant="tint">
              <Bot size={13} className="text-[#6A3FD0]" />
              <span>{isEn ? 'AI Agent Hub & Spoke' : 'Ekosistem Solusi AI Agent B2B'}</span>
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#17122B]">
              {isEn
                ? 'Explore Related AI Agent, Comparisons & Industry Blueprints'
                : 'Pelajari Pilar Layanan, Perbandingan & Solusi Industri Terkait'}
            </h2>
            <p className="text-[15px] text-[#5B5675] leading-[1.65]">
              {isEn
                ? 'Every comparison, industry workflow, and local corridor connects directly to our SOP-locked WhatsApp AI Agent and custom operational software stack.'
                : 'Seluruh panduan perbandingan, vertikal industri, dan koridor lokal terhubung ke arsitektur AI Agent WhatsApp terkunci SOP dan software custom milik penuh.'}
            </p>
          </div>

          {normalizedCurrent !== aiAgentHubHref && (
            <Link
              to={aiAgentHubHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6A3FD0] text-white text-[14px] font-semibold hover:bg-[#5230B0] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>{isEn ? 'Main AI Agent Pillar' : 'Pilar Utama Jasa AI Agent'}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Core Money Pages & Comparisons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#EFEAFB] shadow-2xs space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                <Bot size={14} />
                <span>{isEn ? '4 Core Service Pillars' : '4 Pilar Layanan Utama'}</span>
              </div>
              <ul className="space-y-2.5 text-[14px]">
                {[
                  {
                    href: aiAgentHubHref,
                    label: isEn
                      ? 'WhatsApp AI Agent & Internal AI (SOP-Locked)'
                      : 'Jasa AI Agent WhatsApp & Internal AI (SOP-Locked)',
                  },
                  {
                    href: workflowHref,
                    label: isEn
                      ? 'B2B Workflow Automation (CRM, Reminders & Invoices)'
                      : 'Jasa Otomasi Workflow (Rekap Prospek, Reminder & Invoice)',
                  },
                  {
                    href: webHref,
                    label: isEn
                      ? 'Fast <2s B2B Website Development (Rumah Tropis Proof)'
                      : 'Jasa Website Cepat <2 Detik (Studi Kasus Rumah Tropis)',
                  },
                  {
                    href: softwareHref,
                    label: isEn
                      ? 'Custom Operational Software (Zero Per-User Fees)'
                      : 'Software Operasional Custom (Tanpa Biaya Per-User)',
                  },
                ]
                  .filter((item) => item.href !== normalizedCurrent)
                  .map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="group flex items-center justify-between gap-3 py-1.5 text-[#17122B] hover:text-[#6A3FD0] transition-colors font-medium"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          size={14}
                          className="text-[#6A3FD0] shrink-0 group-hover:translate-x-0.5 transition-transform"
                        />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            {comparisons.length > 0 && (
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#EFEAFB] shadow-2xs space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                  <Scale size={14} />
                  <span>{isEn ? 'Objective Architecture Comparisons' : 'Perbandingan Arsitektur Objektif'}</span>
                </div>
                <ul className="space-y-3">
                  {comparisons.map((cmp) => {
                    const href = getComparisonPath(cmp.slug, locale);
                    return (
                      <li key={href}>
                        <Link
                          to={href}
                          className="group block p-3.5 rounded-[14px] bg-[#F8F6FE] border border-[#EFEAFB] hover:border-[#6A3FD0] transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 text-[14px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0]">
                            <span>{cmp.h1}</span>
                            <ArrowRight size={14} className="shrink-0 text-[#6A3FD0]" />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* 6 Industry Verticals + 5 Priority Local Corridors */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#EFEAFB] shadow-2xs space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                <Building2 size={14} />
                <span>{isEn ? '6 Industry Blueprints' : '6 Solusi Vertikal Industri'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {verticals.map((vertical) => {
                  const href = getIndustryPath(vertical.slug, locale);
                  return (
                    <Link
                      key={href}
                      to={href}
                      className="group p-4 rounded-[16px] bg-[#F8F6FE] border border-[#EFEAFB] hover:border-[#6A3FD0] transition-colors flex flex-col justify-between gap-2"
                    >
                      <span className="text-[14px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0]">
                        {vertical.shortLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#5B5675]">
                        <span>{isEn ? 'View workflow & FAQ' : 'Lihat alur AI & FAQ'}</span>
                        <ArrowRight size={13} className="text-[#6A3FD0]" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#EFEAFB] shadow-2xs space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                <MapPin size={14} />
                <span>
                  {isEn
                    ? '5 Priority AI Agent Business Corridors'
                    : '5 Koridor Lokal AI Agent Prioritas (Tangsel – Jaksel)'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {corridors.map((areaSlug) => {
                  const href = getServiceAreaPath('ai-agent', areaSlug, locale);
                  const label = CORRIDOR_LABELS[areaSlug]?.[locale] || areaSlug;
                  return (
                    <Link
                      key={href}
                      to={href}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8F6FE] border border-[#EFEAFB] hover:border-[#6A3FD0] text-[13px] font-semibold text-[#17122B] hover:text-[#6A3FD0] transition-colors"
                    >
                      <span>{isEn ? `AI Agent ${label}` : `Jasa AI Agent ${label}`}</span>
                      <ArrowRight size={13} className="text-[#6A3FD0]" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default RelatedAiSolutionsSection;
