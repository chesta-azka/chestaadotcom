import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Scale,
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
import { B2BProofSandbox } from '../organisms/B2BProofSandbox';
import { RoiCalculator } from '../organisms/RoiCalculator';
import type { ComparisonPageData } from '../../data/comparisonPagesData';
import { getComparisonPath } from '../../data/comparisonPagesData';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { SITE_URL, toLocalizedHref } from '../../lib/i18n';
import { getServicePath } from '../../data/service-slugs';

export interface ComparisonPageTemplateProps {
  page: ComparisonPageData;
}

export function ComparisonPageTemplate({
  page,
}: ComparisonPageTemplateProps): React.ReactElement {
  const isEn = page.locale === 'en';
  const canonicalPath = getComparisonPath(page.slug, page.locale);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const aiAgentPath = getServicePath('ai-agent', page.locale);

  const primaryWaUrl = buildWhatsAppLink(
    {
      type: 'custom',
      message: page.whatsappPrefillMessage,
      url: canonicalUrl,
    },
    page.locale
  );

  const comparisonJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: isEn ? 'en' : 'id-ID',
        dateModified: page.updatedAt,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: page.h1,
        description: page.directAnswerText,
        serviceType: isEn
          ? 'B2B AI Agent & Custom Operational Software'
          : 'AI Agent WhatsApp & Software Operasional Custom B2B',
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
            item: `${SITE_URL}/${page.locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Comparisons' : 'Perbandingan',
            item: `${SITE_URL}${aiAgentPath}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.h1,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FFFFFF] text-[#17122B] min-h-screen">
      <SEOMetadata
        title={page.metaTitle}
        description={page.metaDescription}
        keywords={page.keywords.join(', ')}
        path={canonicalPath}
        type="website"
        modifiedTime={page.updatedAt}
        jsonLd={comparisonJsonLd}
      />

      {/* 1. HERO + AEO DIRECT ANSWER BOX */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-[#FFFFFF] via-[#F8F6FE] to-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-6">
          <Breadcrumb
            items={[
              {
                label: isEn ? 'AI Agent Services' : 'Layanan AI Agent',
                to: aiAgentPath,
              },
              { label: page.eyebrow },
            ]}
          />

          <Badge variant="tint">
            <Scale size={13} className="text-[#6A3FD0]" />
            <span>{page.eyebrow}</span>
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-[#17122B] leading-[1.12]">
            {page.h1}
          </h1>

          <p className="text-[16px] sm:text-[17px] text-[#5B5675] leading-[1.7] max-w-3xl">
            {page.subheadline}
          </p>

          {/* AEO Direct Answer Box */}
          <div
            data-aeo-capsule="true"
            className="p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] border-l-4 border-l-[#6A3FD0] space-y-2"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {page.directAnswerLabel}
            </p>
            <p className="text-[15px] sm:text-[16px] font-medium text-[#17122B] leading-[1.68]">
              {page.directAnswerText}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button href={primaryWaUrl} variant="primary">
              <MessageCircle size={16} />
              <span>
                {isEn
                  ? 'Book Free 30-Minute Audit on WhatsApp'
                  : 'Jadwalkan Audit Gratis 30 Menit via WhatsApp'}
              </span>
              <ArrowUpRight size={15} />
            </Button>
            <Button to={aiAgentPath} variant="secondary">
              <span>
                {isEn ? 'Explore AI Agent Architecture' : 'Pelajari Pilar Jasa AI Agent'}
              </span>
              <ArrowRight size={15} className="text-[#6A3FD0]" />
            </Button>
          </div>

          <p className="text-[12.5px] text-[#5B5675] font-medium">
            {isEn
              ? 'Direct discussion with Co-Founders Chesta Azka & Zeeshan · Zero per-user fees · 100% client ownership'
              : 'Diskusi langsung bersama Co-Founder Chesta Azka & Zeeshan · Tanpa biaya per-user · 100% kepemilikan aset klien'}
          </p>
        </Container>
      </section>

      {/* 2. OBJECTIVE COMPARISON MATRIX */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-8">
          <div className="space-y-3 max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Side-by-Side Architecture' : 'Perbandingan Objektif'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B] tracking-tight">
              {page.matrixHeading}
            </h2>
            <p className="text-[15px] text-[#5B5675] leading-[1.68]">{page.matrixIntro}</p>
          </div>

          <div className="overflow-x-auto rounded-[20px] border border-[#EFEAFB] bg-[#FFFFFF] shadow-2xs">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F8F6FE] border-b border-[#EFEAFB]">
                  <th className="py-4 px-5 text-[12px] font-mono uppercase tracking-[0.06em] font-semibold text-[#5B5675] w-[22%]">
                    {isEn ? 'Evaluation Criteria' : 'Aspek Evaluasi'}
                  </th>
                  <th className="py-4 px-5 text-[13px] font-semibold text-[#17122B] w-[39%]">
                    {page.legacyColumnLabel}
                  </th>
                  <th className="py-4 px-5 text-[13px] font-semibold text-[#6A3FD0] w-[39%] bg-[#EFEAFB]/40">
                    {page.chestaaColumnLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAFB] text-[14.5px] leading-[1.65]">
                {page.matrixRows.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-5 font-semibold text-[#17122B] bg-[#FFFFFF]">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-[#5B5675] bg-[#FFFFFF]">
                      {row.legacyOption}
                    </td>
                    <td className="py-4 px-5 text-[#17122B] font-medium bg-[#F8F6FE]/70">
                      {row.chestaaOption}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(page.slug === 'ai-agent-vs-chatbot-wa' ||
            page.slug === 'ai-agent-vs-whatsapp-chatbot') && (
            <B2BProofSandbox
              serviceSlug="ai-agent"
              isEn={isEn}
              initialTab="sop-compare"
            />
          )}

          {(page.slug === 'custom-system-vs-saas-langganan' ||
            page.slug === 'custom-system-vs-saas-subscription') && (
            <RoiCalculator locale={page.locale} />
          )}
        </Container>
      </section>

      {/* 3. WHEN TO CHOOSE EACH */}
      <section className="py-16 md:py-24 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Decision Framework' : 'Panduan Keputusan'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B] tracking-tight">
              {page.whenToChooseHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 sm:p-8 bg-[#FFFFFF] border border-[#EFEAFB] space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-[18px] font-display font-bold text-[#17122B]">
                  {page.legacyFit.heading}
                </h3>
                <p className="text-[14px] text-[#5B5675]">{page.legacyFit.subtitle}</p>
              </div>
              <ul className="space-y-3 text-[14.5px] text-[#5B5675] leading-[1.65]">
                {page.legacyFit.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5B5675] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 sm:p-8 bg-[#FFFFFF] border-2 border-[#6A3FD0]/30 space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-[18px] font-display font-bold text-[#17122B]">
                  {page.chestaaFit.heading}
                </h3>
                <p className="text-[14px] text-[#5B5675]">{page.chestaaFit.subtitle}</p>
              </div>
              <ul className="space-y-3 text-[14.5px] text-[#17122B] leading-[1.65]">
                {page.chestaaFit.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="mt-1 text-[#6A3FD0] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="p-6 sm:p-8 rounded-[20px] bg-[#FFFFFF] border border-[#EFEAFB] space-y-4">
            <div className="flex items-center gap-2 text-[#6A3FD0] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold">
              <ShieldCheck size={15} />
              <span>{page.architectureNoteHeading}</span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[14px] text-[#17122B] leading-[1.65]">
              {page.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="p-4 rounded-[14px] bg-[#F8F6FE] border border-[#EFEAFB]"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. HONEST PROOF TRACK RECORD */}
      <section className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-5xl space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              {isEn ? 'Verified Track Record' : 'Rekam Jejak Jujur'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {page.proofHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {page.proofItems.map((item) => (
              <Link
                key={item.title}
                to={toLocalizedHref(item.href, page.locale)}
                className="group p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] hover:border-[#6A3FD0] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold">
                    {item.label}
                  </span>
                  <h3 className="text-[16px] font-display font-bold text-[#17122B] group-hover:text-[#6A3FD0]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#5B5675] leading-[1.6]">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6A3FD0]">
                  <span>{isEn ? 'View details' : 'Lihat detail'}</span>
                  <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. FAQ ACCORDION + FAQPAGE JSON-LD */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <Container className="max-w-4xl space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17122B]">
              {isEn
                ? 'Frequently Asked Questions'
                : 'Pertanyaan yang Sering Diajukan'}
            </h2>
          </div>

          <FAQAccordion items={page.faqs} defaultOpenIndex={0} />
          <FAQSchema items={page.faqs} />
        </Container>
      </section>

      {/* 6. HUB-AND-SPOKE INTERNAL LINKING */}
      <RelatedAiSolutionsSection locale={page.locale} currentPath={canonicalPath} />

      {/* 7. FINAL CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#F8F6FE] to-[#EFEAFB]">
        <Container className="max-w-[860px]">
          <CTABlock
            title={
              isEn
                ? 'Evaluate Your Architecture in a Free 30-Minute Audit'
                : 'Evaluasi Arsitektur Bisnis Anda Lewat Audit Gratis 30 Menit'
            }
            description={
              isEn
                ? 'Speak directly with Co-Founders Chesta Azka and Zeeshan via WhatsApp, video call, or scheduled meetings in BSD and South Tangerang. Scope is calculated transparently after the audit with zero obligation.'
                : 'Diskusi langsung bersama Co-Founder Chesta Azka dan Zeeshan via WhatsApp, video call, atau tatap muka terjadwal di BSD dan Tangerang Selatan. Ruang lingkup dihitung transparan setelah audit tanpa ikatan kontrak.'
            }
            whatsappContext={{
              type: 'custom',
              message: page.whatsappPrefillMessage,
              url: canonicalUrl,
            }}
          />
        </Container>
      </section>
    </div>
  );
}

export default ComparisonPageTemplate;
