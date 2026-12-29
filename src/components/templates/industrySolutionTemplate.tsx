import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  Badge,
  Breadcrumb,
  Button,
  Card,
  Container,
  CTABlock,
  FAQAccordion,
} from '../ui/DesignSystem';
import SEOMetadata from '../atoms/SEOMetadata';
import FAQSchema from '../seo/FAQSchema';
import { RelatedAiSolutionsSection } from '../organisms/relatedAiSolutionsSection';
import type { IndustryVerticalData } from '../../data/industryVerticalsData';
import { getIndustryPath } from '../../data/industryVerticalsData';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { SITE_URL, toLocalizedHref } from '../../lib/i18n';
import { getServicePath } from '../../data/service-slugs';

export interface IndustrySolutionTemplateProps {
  vertical: IndustryVerticalData;
}

export function IndustrySolutionTemplate({
  vertical,
}: IndustrySolutionTemplateProps): React.ReactElement {
  const isEn = vertical.locale === 'en';
  const canonicalPath = getIndustryPath(vertical.slug, vertical.locale);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const aiAgentPath = getServicePath('ai-agent', vertical.locale);

  const primaryWaUrl = buildWhatsAppLink(
    {
      type: 'custom',
      message: vertical.whatsappPrefillMessage,
      url: canonicalUrl,
    },
    vertical.locale
  );

  const industryJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: vertical.metaTitle,
        description: vertical.metaDescription,
        inLanguage: isEn ? 'en' : 'id-ID',
        dateModified: vertical.updatedAt,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: vertical.h1,
        description: vertical.directAnswerText,
        serviceType: vertical.eyebrow,
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'chestaadotcom',
          url: SITE_URL,
        },
        areaServed: [
          'BSD City',
          'Tangerang Selatan',
          'Bintaro',
          'Alam Sutera',
          'Jakarta Selatan',
          'Jabodetabek',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Beranda',
            item: `${SITE_URL}/${vertical.locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'AI Agent Services' : 'Layanan AI Agent',
            item: `${SITE_URL}${aiAgentPath}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: vertical.shortLabel,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FFFFFF] text-[#17122B] min-h-screen">
      <SEOMetadata
        title={vertical.metaTitle}
        description={vertical.metaDescription}
        keywords={vertical.keywords.join(', ')}
        path={canonicalPath}
        type="website"
        modifiedTime={vertical.updatedAt}
        jsonLd={industryJsonLd}
      />

      {/* 1. HERO + AEO DIRECT ANSWER */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-[#FFFFFF] via-[#F8F6FE] to-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-6">
          <Breadcrumb
            items={[
              {
                label: isEn ? 'AI Agent Services' : 'Layanan AI Agent',
                to: aiAgentPath,
              },
              { label: vertical.shortLabel },
            ]}
          />

          <Badge variant="tint">
            <Building2 size={13} className="text-[#6A3FD0]" />
            <span>{vertical.eyebrow}</span>
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-[#17122B] leading-[1.12]">
            {vertical.h1}
          </h1>

          <p className="text-[16px] sm:text-[17px] text-[#5B5675] leading-[1.7] max-w-3xl">
            {vertical.subheadline}
          </p>

          <div
            data-aeo-capsule="true"
            className="p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] border-l-4 border-l-[#6A3FD0] space-y-2"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Direct Summary (AEO Direct Answer)' : 'Ringkasan Langsung (AEO Direct Answer)'}
            </p>
            <p className="text-[15px] sm:text-[16px] font-medium text-[#17122B] leading-[1.68]">
              {vertical.directAnswerText}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button href={primaryWaUrl} variant="primary">
              <MessageCircle size={16} />
              <span>
                {isEn
                  ? `Book Free 30-Min Audit (${vertical.shortLabel})`
                  : `Audit Gratis 30 Menit (${vertical.shortLabel})`}
              </span>
              <ArrowUpRight size={15} />
            </Button>
            <Button to={toLocalizedHref(vertical.primaryServiceHref, vertical.locale)} variant="secondary">
              <span>{vertical.primaryServiceLabel}</span>
              <ArrowRight size={15} className="text-[#6A3FD0]" />
            </Button>
          </div>
        </Container>
      </section>

      {/* 2. FIELD BOTTLENECKS */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Operational Reality' : 'Masalah Lapangan'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {vertical.fieldBottlenecksHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vertical.fieldBottlenecks.map((item) => (
              <Card
                key={item}
                className="p-5 bg-[#F8F6FE] border border-[#EFEAFB] flex items-start gap-3"
              >
                <ShieldAlert size={18} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                <p className="text-[14.5px] text-[#17122B] leading-[1.65]">{item}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. STEP-BY-STEP WORKFLOW */}
      <section className="py-16 md:py-24 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Step-by-Step Operational Flow' : 'Alur Kerja Langkah demi Langkah'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {vertical.workflowHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {vertical.workflowSteps.map((step) => (
              <Card
                key={step.stepNumber}
                className="p-6 bg-[#FFFFFF] border border-[#EFEAFB] space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-bold text-[#6A3FD0]">
                    {isEn ? `STEP ${step.stepNumber}` : `LANGKAH ${step.stepNumber}`}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#EFEAFB] text-[#5230B0] font-mono text-[11px] font-semibold">
                    {step.actor}
                  </span>
                </div>
                <h3 className="text-[17px] font-display font-bold text-[#17122B]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-[#5B5675] leading-[1.65]">{step.detail}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. AI VS HUMAN RESPONSIBILITY MATRIX */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'SOP Guardrails & Human-in-the-Loop' : 'Guardrails SOP & Human-in-the-Loop'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {vertical.aiVsHumanHeading}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[20px] border border-[#EFEAFB] bg-[#FFFFFF]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#F8F6FE] border-b border-[#EFEAFB]">
                  <th className="py-4 px-5 text-[12px] font-mono uppercase tracking-[0.06em] font-semibold text-[#5B5675] w-[36%]">
                    {isEn ? 'Operational Scenario' : 'Skenario Operasional'}
                  </th>
                  <th className="py-4 px-5 text-[12px] font-mono uppercase tracking-[0.06em] font-semibold text-[#6A3FD0] w-[26%]">
                    {isEn ? 'Primary Owner' : 'Penanggung Jawab'}
                  </th>
                  <th className="py-4 px-5 text-[12px] font-mono uppercase tracking-[0.06em] font-semibold text-[#5B5675] w-[38%]">
                    {isEn ? 'SOP Guardrail & Safety Rule' : 'Aturan Guardrail & Keamanan'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAFB] text-[14.5px] leading-[1.65]">
                {vertical.aiVsHumanRows.map((row) => (
                  <tr key={row.scenario} className="align-top">
                    <td className="py-4 px-5 font-medium text-[#17122B]">{row.scenario}</td>
                    <td className="py-4 px-5 font-semibold text-[#6A3FD0] bg-[#F8F6FE]/50">
                      {row.handledBy}
                    </td>
                    <td className="py-4 px-5 text-[#5B5675]">{row.guardrailRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Relevant Proof Card */}
          <div className="p-6 sm:p-8 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                <ShieldCheck size={14} />
                <span>{vertical.proofBadge}</span>
              </div>
              <h3 className="text-[19px] font-display font-bold text-[#17122B]">
                {vertical.proofTitle}
              </h3>
              <p className="text-[14.5px] text-[#5B5675] leading-[1.65]">
                {vertical.proofDescription}
              </p>
              <div className="pt-1 flex flex-wrap gap-3 text-[12.5px] font-medium text-[#17122B]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#6A3FD0]" />
                  {isEn ? 'Zero per-user SaaS fees' : 'Tanpa biaya lisensi per-user'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#6A3FD0]" />
                  {isEn ? '100% client asset ownership' : '100% kepemilikan aset klien'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#6A3FD0]" />
                  {isEn ? '50% deposit / 50% handover' : 'DP 50% / Pelunasan 50%'}
                </span>
              </div>
            </div>
            <Link
              to={toLocalizedHref(vertical.proofHref, vertical.locale)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFFFFF] border border-[#6A3FD0]/30 hover:border-[#6A3FD0] text-[14px] font-semibold text-[#6A3FD0] shrink-0 self-start md:self-center"
            >
              <span>{isEn ? 'Review Track Record' : 'Lihat Rekam Jejak'}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </Container>
      </section>

      {/* 5. INDUSTRY-SPECIFIC FAQ */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <Container className="max-w-4xl space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              FAQ · {vertical.shortLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {isEn
                ? `Frequently Asked Questions for ${vertical.shortLabel}`
                : `Pertanyaan Umum untuk ${vertical.shortLabel}`}
            </h2>
          </div>

          <FAQAccordion items={vertical.faqs} defaultOpenIndex={0} />
          <FAQSchema items={vertical.faqs} />
        </Container>
      </section>

      {/* 6. HUB-AND-SPOKE INTERNAL LINKING */}
      <RelatedAiSolutionsSection locale={vertical.locale} currentPath={canonicalPath} />

      {/* 7. FINAL INDUSTRY-SPECIFIC WHATSAPP CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#F8F6FE] to-[#EFEAFB]">
        <Container className="max-w-[860px]">
          <CTABlock
            title={
              isEn
                ? `Map Your ${vertical.shortLabel} Workflow in a Free 30-Minute Audit`
                : `Petakan Alur ${vertical.shortLabel} Lewat Audit Gratis 30 Menit`
            }
            description={
              isEn
                ? 'Directly with Co-Founders Chesta Azka and Zeeshan (online or scheduled in person in BSD & South Tangerang). Scope is calculated transparently after the audit with zero obligation.'
                : 'Langsung bersama Co-Founder Chesta Azka dan Zeeshan (online atau tatap muka terjadwal di BSD & Tangerang Selatan). Ruang lingkup dihitung transparan setelah audit tanpa ikatan kontrak.'
            }
            whatsappContext={{
              type: 'custom',
              message: vertical.whatsappPrefillMessage,
              url: canonicalUrl,
            }}
          />
        </Container>
      </section>
    </div>
  );
}

export default IndustrySolutionTemplate;
