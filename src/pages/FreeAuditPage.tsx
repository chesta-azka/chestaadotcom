import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  MapPin,
  ChevronRight,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  PageShell,
  Container,
  Section,
  Eyebrow,
  Headline,
  Subheadline,
  FAQAccordion,
} from '../components/ui/DesignSystem';
import TrustStrip from '../components/atoms/TrustStrip';
import CommercialProofAndDiagram from '../components/seo/CommercialProofAndDiagram';
import TechnicalFactSheet from '../components/molecules/TechnicalFactSheet';
import QuickScanJumpBar from '../components/molecules/QuickScanJumpBar';
import { WhatsAppAuditConfigurator } from '../components/organisms/WhatsAppAuditConfigurator';
import WhatsAppDesktopBridge, {
  isDesktopViewport,
} from '../components/molecules/WhatsAppDesktopBridge';
import { AUDIT_FAQ_CAPSULES } from '../data/faq';
import { useLocale } from '../hooks/useLocale';
import { buildWhatsAppLink, getWhatsAppCtaLabel } from '../lib/whatsapp';
import { trackWaClick } from '../lib/analytics';

export default function FreeAuditPage() {
  const { locale, t, localizePath } = useLocale();
  const isEn = locale === 'en';
  const [zeeshanImgError, setZeeshanImgError] = useState(false);
  const [heroBridgeOpen, setHeroBridgeOpen] = useState(false);

  const canonicalUrl = isEn
    ? 'https://www.chestaa.com/en/free-audit'
    : 'https://www.chestaa.com/id/audit-gratis';

  const heroWaUrl = useMemo(
    () =>
      buildWhatsAppLink(
        {
          type: 'default',
          pageUrl: canonicalUrl,
        },
        locale
      ),
    [canonicalUrl, locale]
  );

  const heroSummaryText = useMemo(
    () =>
      isEn
        ? 'Hello chestaadotcom team, our company would like to schedule a Free 30-Minute Workflow Audit (Tailored to Business Scale).'
        : 'Halo tim chestaadotcom, perusahaan kami ingin menjadwalkan Audit Gratis 30 Menit untuk mendiskusikan kebutuhan sistem B2B (Solusi Terukur Sesuai Skala Bisnis).',
    [isEn]
  );

  const handleHeroWaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackWaClick({
      page: canonicalUrl,
      locale,
      context: 'audit_hero_primary',
    });
    if (isDesktopViewport()) {
      e.preventDefault();
      setHeroBridgeOpen(true);
    }
  };

  const whatYouGet = isEn
    ? [
        {
          title: 'A diagnostic map of repetitive operational bottlenecks',
          desc: 'We trace precisely where your team loses productive hours every day across manual WhatsApp replies, fragmented invoice entry, or slow mobile acquisition pages.',
        },
        {
          title: 'Objective engineering advice: what to build vs. what to simplify',
          desc: 'If a targeted process adjustment resolves your bottleneck without custom software engineering, we advise you candidly during the session.',
        },
        {
          title: 'Scope roadmap and investment framework before any commitment',
          desc: 'Under our Tailored to Business Scale model, your scope and milestone schedule are calculated transparently after the free 30-minute audit.',
        },
      ]
    : [
        {
          title: 'Peta diagnostik titik bocor operasional perusahaan Anda',
          desc: 'Kami menelusuri bagian operasional tempat tim Anda kehilangan jam kerja produktif akibat rekap chat manual, entri faktur berulang, atau halaman web seluler yang lambat.',
        },
        {
          title: 'Rekomendasi teknis objektif: mana yang layak dibangun dan mana yang disederhanakan',
          desc: 'Apabila kendala operasional perusahaan Anda cukup diselesaikan melalui perbaikan alur kerja tanpa pengembangan sistem kompleks, kami sampaikan secara jujur sejak awal.',
        },
        {
          title: 'Peta prioritas fase pertama sebelum komitmen pembayaran apa pun',
          desc: 'Melalui pendekatan Solusi Terukur Sesuai Skala Bisnis, estimasi dan ruang lingkup dihitung secara transparan sesuai kebutuhan perusahaan Anda setelah audit gratis 30 menit.',
        },
      ];

  const rightForList = isEn
    ? [
        'Clinics & multi-branch healthcare operators',
        'F&B groups, distributors & commissary kitchens',
        'Property developers, architecture studios & design-build firms',
        'Professional B2B services & logistics warehouses',
        'Established SMEs and growing corporate teams',
      ]
    : [
        'Klinik dan operator layanan kesehatan multi-cabang',
        'Bisnis F&B, distributor, dan dapur produksi terpusat',
        'Pengembang properti, biro arsitektur, dan kontraktor desain-bangun',
        'Perusahaan jasa B2B dan pengelola gudang logistik',
        'UMKM menengah hingga korporasi yang sedang berkembang',
      ];

  const howItWorksSteps = isEn
    ? [
        {
          step: '01',
          title: 'Configure your consultation brief in 60 seconds',
          desc: 'Select your primary business need, operational area, and discussion preference below without creating an account or storing server records.',
        },
        {
          step: '02',
          title: 'Meet directly with our co-founders online or in South Tangerang',
          desc: 'Join a focused 30-minute diagnostic session via Google Meet or schedule a face-to-face meeting around BSD City, Alam Sutera, Bintaro, or Serpong.',
        },
        {
          step: '03',
          title: 'Receive a clear architecture blueprint with zero obligation',
          desc: 'Your company retains the workflow diagnosis, priority roadmap, and scoped proposal terms with full ownership of every recommended asset.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Susun ringkasan kebutuhan perusahaan Anda dalam 60 detik',
          desc: 'Pilih prioritas solusi, area operasional, dan preferensi pertemuan pada konfigurator di bawah tanpa login maupun penyimpanan data di server.',
        },
        {
          step: '02',
          title: 'Diskusi langsung bersama Co-Founder secara online atau tatap muka di Tangerang Selatan',
          desc: 'Sesi terarah berdurasi 30 menit melalui Google Meet atau pertemuan tatap muka terjadwal di area BSD City, Alam Sutera, Bintaro, dan Serpong.',
        },
        {
          step: '03',
          title: 'Terima peta rancangan arsitektur dan estimasi ruang lingkup tanpa ikatan',
          desc: 'Perusahaan Anda memperoleh hasil pemetaan alur kerja, prioritas implementasi fase pertama, serta proposal ruang lingkup tanpa kewajiban melanjutkan kontrak.',
        },
      ];

  const prepareChecklist = isEn
    ? [
        'Overview of repetitive administrative tasks consuming the most staff hours',
        'Current spreadsheets, internal software, or WhatsApp tools used daily',
        'Sample invoices or inquiry workflows (with sensitive client data redacted)',
        'Measurable operational outcomes your management team aims to achieve',
      ]
    : [
        'Gambaran pekerjaan administratif berulang yang paling menyita waktu tim',
        'Daftar spreadsheet, sistem internal, atau saluran WhatsApp yang digunakan harian',
        'Contoh faktur pemasok atau alur pesan masuk (informasi sensitif disamarkan)',
        'Target efisiensi atau kecepatan layanan yang ingin dicapai perusahaan Anda',
      ];

  const faqs = useMemo(
    () =>
      AUDIT_FAQ_CAPSULES.map((item) => ({
        q: isEn ? item.questionEn : item.questionId,
        a: isEn ? item.answerEn : item.answerId,
      })),
    [isEn]
  );

  const pageTitle = t(
    'Audit Gratis 30 Menit Alur Kerja & Otomasi B2B | chestaadotcom',
    'Free 30-Minute B2B Workflow & AI Audit | chestaadotcom'
  );
  const pageDescription = t(
    'Jadwalkan audit gratis 30 menit bersama Co-Founder chestaadotcom untuk arsitektur web <2 detik, Internal AI HITL, dan otomasi workflow B2B di Tangsel.',
    'Book a free 30-minute workflow audit with chestaadotcom co-founders for sub-2s websites, HITL Internal AI, and B2B automation in South Tangerang.'
  );

  const schemaGraph = useMemo(() => {
    const homeUrl = isEn ? 'https://www.chestaa.com/en' : 'https://www.chestaa.com/id';
    const serviceName = isEn
      ? 'Free 30-Minute Business Workflow & AI Audit'
      : 'Audit Gratis 30 Menit Alur Kerja & Sistem B2B';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDescription,
          inLanguage: isEn ? 'en' : 'id-ID',
          dateModified: '2026-12-24',
          isPartOf: { '@id': 'https://www.chestaa.com/#website' },
          publisher: { '@id': 'https://www.chestaa.com/#organization' },
          about: { '@id': `${canonicalUrl}#service` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.aeo-answer-capsule', 'h1'],
          },
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: serviceName,
          serviceType: isEn
            ? 'B2B Technology Architecture & Workflow Audit'
            : 'Audit Arsitektur Web, Internal AI & Otomasi Workflow B2B',
          description: isEn
            ? 'Free 30-minute diagnostic consultation with chestaadotcom co-founders Chesta Azka and Zeeshan covering sub-2-second B2B websites, HITL Internal AI guardrails, custom software, and workflow automation.'
            : 'Sesi audit diagnostik gratis 30 menit bersama co-founder chestaadotcom (Chesta Azka dan Zeeshan) mencakup arsitektur web <2 detik, Internal AI dengan guardrails HITL, software custom, dan otomasi workflow.',
          url: canonicalUrl,
          provider: {
            '@type': 'Organization',
            '@id': 'https://www.chestaa.com/#organization',
            name: 'chestaadotcom',
            url: 'https://www.chestaa.com',
            email: 'chestacode@gmail.com',
            telephone: '+62-821-2544-7232',
            sameAs: ['https://instagram.com/chestaadotcom'],
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'BSD, Tangerang Selatan',
              addressRegion: 'Banten',
              addressCountry: 'ID',
            },
          },
          areaServed: [
            { '@type': 'City', name: 'Tangerang Selatan' },
            { '@type': 'Place', name: 'BSD City' },
            { '@type': 'Place', name: 'Alam Sutera' },
            { '@type': 'Place', name: 'Bintaro' },
            { '@type': 'City', name: 'Jakarta Selatan' },
            { '@type': 'AdministrativeArea', name: 'Jabodetabek' },
          ],
          offers: {
            '@type': 'Offer',
            name: isEn
              ? 'Tailored to Business Scale — Scoped after free 30-minute audit'
              : 'Solusi Terukur Sesuai Skala Bisnis — Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
            url: canonicalUrl,
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isEn ? 'Home' : 'Beranda',
              item: homeUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: isEn ? 'Free 30-Minute Audit' : 'Audit Gratis 30 Menit',
              item: canonicalUrl,
            },
          ],
        },
      ],
    };
  }, [canonicalUrl, faqs, isEn, pageTitle, pageDescription]);

  const jumpItems = isEn
    ? [
        { id: 'ringkasan-fakta', label: 'Fact sheet' },
        { id: 'masalah-solusi', label: 'Takeaways' },
        { id: 'alur-kerja', label: 'How it works' },
        { id: 'susun-ringkasan', label: 'Configure brief' },
        { id: 'bukti-proyek', label: 'Real proof' },
        { id: 'faq', label: 'FAQ' },
      ]
    : [
        { id: 'ringkasan-fakta', label: 'Lembar fakta' },
        { id: 'masalah-solusi', label: 'Manfaat audit' },
        { id: 'alur-kerja', label: 'Alur kerja' },
        { id: 'susun-ringkasan', label: 'Susun ringkasan' },
        { id: 'bukti-proyek', label: 'Bukti proyek' },
        { id: 'faq', label: 'FAQ' },
      ];

  const auditCapsuleText = isEn
    ? 'During this 30-minute free audit, chestaadotcom co-founders Chesta Azka and Zeeshan review your team workflow, identify automation or sub-2s mobile web gaps, and scope a Tailored to Business Scale blueprint with zero obligation.'
    : 'Dalam sesi audit gratis 30 menit ini, co-founder chestaadotcom Chesta Azka dan Zeeshan membedah hambatan alur kerja tim Anda, mengevaluasi kelayakan website <2 detik atau Internal AI, lalu menyusun peta Solusi Terukur Sesuai Skala Bisnis tanpa ikatan.';

  return (
    <PageShell>
      <SEO
        title={pageTitle}
        description={pageDescription}
        path={isEn ? '/en/free-audit' : '/id/audit-gratis'}
        schemas={[schemaGraph]}
        breadcrumbs={[
          { name: t('Beranda', 'Home'), url: localizePath('/') },
          {
            name: t('Audit Gratis 30 Menit', 'Free 30-Minute Audit'),
            url: localizePath('/audit-gratis'),
          },
        ]}
      />

      {/* HERO */}
      <Section className="pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[var(--line)] bg-gradient-to-b from-[#F4F0FF]/80 via-[#F8F6FE] to-[#FFFFFF]">
        <Container className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFEAFB] border border-[#6A3FD0]/20 text-[12px] font-mono uppercase tracking-[0.12em] text-[#5B32B8] mb-6">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {t(
                'AUDIT ARSITEKTUR & ALUR KERJA 30 MENIT · TANPA IKATAN',
                '30-MINUTE ARCHITECTURE & WORKFLOW AUDIT · NO OBLIGATION'
              )}
            </span>
          </div>

          <Headline as="h1" className="mb-6">
            {t(
              'Audit gratis 30 menit untuk alur kerja perusahaan Anda',
              'Free 30-minute audit for your company workflow'
            )}
          </Headline>

          <Subheadline className="mb-6 max-w-2xl text-[18px] md:text-[20px] leading-[1.6] text-[var(--ink-muted)]">
            {t(
              'Diskusikan hambatan operasional tim Anda langsung bersama pendiri kami. Dapatkan rancangan sistem Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit.',
              'Discuss your team’s operational bottlenecks directly with our co-founders. Receive a Tailored to Business Scale blueprint scoped after your free 30-minute audit.'
            )}
          </Subheadline>

          <div
            data-aeo-capsule="true"
            className="aeo-answer-capsule mb-8 p-5 rounded-[20px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] border-l-4 border-l-[#6A3FD0] shadow-[0_6px_20px_-8px_rgba(106,63,208,0.08)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mb-1.5">
              {isEn ? 'QUICK SUMMARY' : 'RINGKASAN SINGKAT'}
            </p>
            <p className="text-[15px] md:text-[16px] font-medium text-[#17122B] leading-[1.65]">
              {auditCapsuleText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener"
              onClick={handleHeroWaClick}
              className="inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-[12px] bg-[#6A3FD0] text-white hover:bg-[#532FB0] shadow-[0_8px_20px_-4px_rgba(106,63,208,0.28)] text-[16px] font-medium transition-all duration-150 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{getWhatsAppCtaLabel(locale)}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#susun-ringkasan"
              className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-medium text-[var(--ink)] bg-white border border-[var(--line-strong)] hover:border-[var(--purple-600)] hover:text-[var(--purple-700)] transition-colors"
            >
              {t('Susun ringkasan B2B 1 menit', 'Configure 1-minute B2B brief')}
            </a>
          </div>

          <p className="mt-4 text-[12.5px] text-[#5B5675] font-medium">
            {isEn
              ? 'Directly connected to Co-Founders Chesta Azka & Zeeshan · No sales team · No contract obligation'
              : 'Langsung terhubung dengan Co-Founder Chesta Azka & Zeeshan · Tanpa tenaga sales · Tanpa ikatan kontrak'}
          </p>
        </Container>
      </Section>

      {/* Static Quick-Scan Jump Bar */}
      <QuickScanJumpBar locale={locale} items={jumpItems} />

      {/* Semantic Technical & Commercial Fact Sheet */}
      <Section className="py-8 border-b border-[var(--line)] bg-[#FFFFFF]">
        <Container className="max-w-5xl">
          <TechnicalFactSheet locale={locale} />
        </Container>
      </Section>

      {/* Trust Strip */}
      <TrustStrip locale={locale} />

      {/* YANG PERUSAHAAN ANDA DAPAT & COCOK UNTUK */}
      <Section id="masalah-solusi" className="py-16 md:py-24 border-b border-[var(--line)] scroll-mt-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <Eyebrow className="mb-3">
                {t('MANFAAT SESI DIAGNOSTIK', 'WHAT YOUR COMPANY RECEIVES')}
              </Eyebrow>
              <Headline as="h2" className="text-[28px] md:text-[36px] mb-8">
                {t(
                  'Tiga keluaran konkret dari sesi audit 30 menit',
                  'Three concrete takeaways from 30 minutes'
                )}
              </Headline>

              <div className="space-y-5">
                {whatYouGet.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-[20px] bg-[#F8F6FE] border border-[var(--line)] flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#EFEAFB] border border-[#6A3FD0]/25 text-[#5B32B8] font-mono text-sm font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="text-[18px] font-semibold text-[var(--ink)] mb-1.5 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-7 md:p-8 rounded-[24px] bg-white border border-[var(--line-strong)] shadow-[0_12px_32px_-16px_rgba(23,18,43,0.06)]">
                <Eyebrow className="mb-3">
                  {t('PROFIL MITRA TEPAT', 'RIGHT FOR')}
                </Eyebrow>
                <h2 className="text-[22px] font-semibold text-[var(--ink)] mb-4 leading-snug">
                  {t(
                    'Perusahaan dan UMKM mapan yang siap mengganti alur kerja manual',
                    'Operating businesses outgrowing manual daily workflows'
                  )}
                </h2>
                <p className="text-[15px] text-[var(--ink-muted)] mb-6 leading-relaxed">
                  {t(
                    'Sesi ini paling relevan bagi pimpinan operasional dan pengambil keputusan pada sektor:',
                    'This audit is most valuable for managing directors and operations leads in:'
                  )}
                </p>

                <ul className="space-y-3 mb-8">
                  {rightForList.map((sector) => (
                    <li
                      key={sector}
                      className="flex items-center gap-3 text-[15px] font-medium text-[var(--ink)] px-4 py-3 rounded-xl bg-[#F8F6FE] border border-[var(--line)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6A3FD0] shrink-0" />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-[var(--line)] flex items-start gap-3 text-[13px] text-[var(--ink-muted)]">
                  <MapPin className="w-4 h-4 text-[#6A3FD0] shrink-0 mt-0.5" />
                  <span>
                    {t(
                      'Berbasis di BSD, Tangerang Selatan. Melayani pertemuan online seluruh Jabodetabek serta tatap muka terjadwal di area Tangerang Selatan.',
                      'Based in BSD, South Tangerang. Available online across Greater Jakarta or via scheduled in-person meetings in South Tangerang.'
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CARA KERJA AUDIT & SIAPKAN INI */}
      <Section id="alur-kerja" className="py-16 md:py-24 bg-[#F8F6FE] border-b border-[var(--line)] scroll-mt-24">
        <Container>
          <div className="mb-12 max-w-2xl">
            <Eyebrow className="mb-3">
              {t('CARA KERJA AUDIT', 'HOW THE AUDIT WORKS')}
            </Eyebrow>
            <Headline as="h2" className="text-[28px] md:text-[36px]">
              {t(
                'Sederhana, terstruktur, dan berfokus pada solusi operasional',
                'Simple, structured, and focused on operational execution'
              )}
            </Headline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-[20px] bg-white border border-[var(--line)] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-[13px] font-semibold text-[#6A3FD0] px-3 py-1 rounded-full bg-[#EFEAFB] mb-4">
                    {t(`Langkah ${item.step}`, `Step ${item.step}`)}
                  </span>
                  <h3 className="text-[19px] font-semibold text-[var(--ink)] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SIAPKAN INI CHECKLIST */}
          <div className="p-7 md:p-9 rounded-[24px] bg-white border border-[var(--line-strong)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <Eyebrow className="mb-2">
                  {t('PERSIAPAN RINGKAS', 'PREPARE THIS')}
                </Eyebrow>
                <h3 className="text-[22px] md:text-[26px] font-semibold text-[var(--ink)] mb-3 leading-snug">
                  {t(
                    'Empat poin sederhana agar sesi 30 menit berjalan optimal',
                    'Four simple points to maximize our 30 minutes'
                  )}
                </h3>
                <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                  {t(
                    'Perusahaan Anda tidak perlu menyusun dokumen teknis formal. Cukup siapkan gambaran ringkas mengenai empat aspek berikut:',
                    'Your team does not need to prepare formal technical specs. Simply bring an overview of these four items:'
                  )}
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prepareChecklist.map((checkItem, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-[#F8F6FE] border border-[var(--line)] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#6A3FD0] shrink-0 mt-0.5" />
                    <span className="text-[14.5px] font-medium text-[var(--ink)] leading-snug">
                      {checkItem}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* INTERACTIVE WHATSAPP AUDIT CONFIGURATOR (AGENDA 30 MENIT + KONFIGURATOR B2B) */}
      <Section className="py-16 md:py-24 border-b border-[var(--line)] bg-[#FFFFFF]">
        <Container className="max-w-5xl">
          <WhatsAppAuditConfigurator
            locale={locale}
            id="susun-ringkasan"
            pageUrl={canonicalUrl}
          />
        </Container>
      </Section>

      {/* BUKTI PROYEK NYATA & DIAGRAM ARSITEKTUR */}
      <Section id="bukti-proyek" className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[var(--line)] scroll-mt-24">
        <Container className="max-w-5xl">
          <CommercialProofAndDiagram
            variant="workflow-automation"
            locale={locale}
            showProofCards
          />
        </Container>
      </Section>

      {/* BUKTI PROYEK NYATA & DIAGRAM ARSITEKTUR */}
      <Section id="bukti-proyek" className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[var(--line)] scroll-mt-24">
        <Container className="max-w-5xl">
          <CommercialProofAndDiagram
            variant="workflow-automation"
            locale={locale}
            showProofCards
          />
        </Container>
      </Section>

      {/* CO-FOUNDER TRUST STRIP */}
      <Section className="py-16 md:py-20 bg-[#F8F6FE] border-b border-[var(--line)]">
        <Container className="max-w-4xl">
          <div className="p-7 md:p-9 rounded-[24px] bg-white border border-[var(--line)] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <Eyebrow>
                {t('DISKUSI LANGSUNG DENGAN ENGINEER', 'SPEAK DIRECTLY WITH ENGINEERS')}
              </Eyebrow>
              <h3 className="text-[22px] font-semibold text-[var(--ink)]">
                {t(
                  'Ditangani langsung oleh Chesta Azka & Zeeshan',
                  'Handled directly by co-founders Chesta Azka & Zeeshan'
                )}
              </h3>
              <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                {t(
                  'Di chestaadotcom, pendiri yang berdiskusi dengan perusahaan Anda pada sesi audit adalah praktisi yang sama yang merancang arsitektur, guardrails AI, dan mengawal implementasinya—terbukti melalui studi kasus Rumah Tropis serta tiga sistem berlabel Proyek nyata · klien dirahasiakan.',
                  'At chestaadotcom, the co-founders you meet during the audit are the exact builders designing your web architecture, AI guardrails, and operational software—backed by our Rumah Tropis case study and three systems labeled Real project · client kept confidential.'
                )}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to={localizePath('/about')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6A3FD0] hover:text-[#5B32B8]"
                >
                  <span>
                    {t(
                      'Kenali profil & prinsip kerja kami',
                      'Read our story & working principles'
                    )}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to={localizePath('/portfolio/rumah-tropis')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6A3FD0] hover:text-[#5B32B8]"
                >
                  <span>
                    {t('Lihat studi kasus Rumah Tropis', 'View Rumah Tropis case study')}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="flex -space-x-3">
                <img
                  src="/favicon.svg"
                  alt="Chesta Azka"
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white bg-[#EFEAFB]"
                />
                {!zeeshanImgError ? (
                  <img
                    src="/zeeshan.png"
                    alt="Zeeshan"
                    width={56}
                    height={56}
                    onError={() => setZeeshanImgError(true)}
                    className="w-14 h-14 rounded-full object-cover border-2 border-white bg-[#EFEAFB]"
                  />
                ) : (
                  <div
                    aria-label="Zeeshan"
                    className="w-14 h-14 rounded-full border-2 border-white bg-[#EFEAFB] text-[#5B32B8] font-semibold text-lg flex items-center justify-center"
                  >
                    Z
                  </div>
                )}
              </div>
              <div className="text-[13px]">
                <div className="font-semibold text-[var(--ink)]">
                  Chesta Azka &amp; Zeeshan
                </div>
                <div className="text-[var(--ink-muted)]">
                  Co-founders · BSD, Tangerang Selatan
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="py-16 md:py-24 scroll-mt-24">
        <Container className="max-w-3xl">
          <div className="mb-10">
            <Eyebrow className="mb-3">{t('PERTANYAAN UMUM', 'FAQ')}</Eyebrow>
            <Headline as="h2" className="text-[28px] md:text-[36px]">
              {t(
                'Pertanyaan yang sering diajukan sebelum sesi audit',
                'Common questions before booking the audit'
              )}
            </Headline>
          </div>
          <FAQAccordion
            items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
          />
        </Container>
      </Section>

      <WhatsAppDesktopBridge
        isOpen={heroBridgeOpen}
        onClose={() => setHeroBridgeOpen(false)}
        waUrl={heroWaUrl}
        briefSummary={heroSummaryText}
        locale={locale}
        onOpenWhatsApp={() =>
          trackWaClick({
            page: canonicalUrl,
            locale,
            context: 'audit_hero_desktop_bridge',
          })
        }
      />
    </PageShell>
  );
}
