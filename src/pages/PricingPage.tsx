import React, { useState, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Check,
  X,
  MessageCircle,
  Clock,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Sparkles,
  Calculator,
  AlertCircle,
  FileText,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';
import SEOMetadata from '../components/atoms/SEOMetadata';
import TrustStrip from '../components/atoms/TrustStrip';
import CommercialProofAndDiagram from '../components/seo/CommercialProofAndDiagram';
import TechnicalFactSheet from '../components/molecules/TechnicalFactSheet';
import WhatsAppDesktopBridge, {
  extractBriefFromWaUrl,
  isDesktopViewport,
} from '../components/molecules/WhatsAppDesktopBridge';
import {
  PRICING_PACKAGES,
  PRICING_CARE_PACKAGES,
  PRICING_ADDONS,
  formatCurrency,
  getPricingPackage,
  PricingPackage,
} from '../data/pricing';
import {
  Container,
  Button,
  Card,
  Badge,
  SectionHeading,
  Reveal,
  FAQAccordion,
  Breadcrumb,
} from '../components/ui/DesignSystem';
import { parseLocalizedPath, toLocalizedHref } from '../lib/i18n';
import {
  buildWhatsAppLink,
  buildWhatsAppMessage,
  getWhatsAppCtaLabel,
} from '../lib/whatsapp';
import { trackWaClick } from '../lib/analytics';

/**
 * Interactive Phase 1 Scope Tier & Timeline Configurator (<2KB gzip, progressive)
 */
function PackageFinder({
  locale,
  onOpenBridge,
}: {
  locale: 'id' | 'en';
  onOpenBridge: (waUrl: string, briefSummary: string, contextTitle: string, source: string) => void;
}) {
  const isEn = locale === 'en';
  const [q1, setQ1] = useState<string>('fast');
  const [q2, setQ2] = useState<string>('chat');
  const [area, setArea] = useState<string>('BSD / Tangerang Selatan');
  const [phaseTier, setPhaseTier] = useState<'starter' | 'growth' | 'enterprise'>('starter');
  const [includeSeoSchema, setIncludeSeoSchema] = useState<boolean>(true);
  const [copiedPreview, setCopiedPreview] = useState<boolean>(false);

  const q1Options = [
    {
      id: 'fast',
      labelId: 'Halaman cepat untuk bisnis baru (Starter)',
      labelEn: 'Fast landing page for a new business (Starter)',
    },
    {
      id: 'ad',
      labelId: 'Halaman untuk kampanye iklan & akuisisi (Growth)',
      labelEn: 'Landing page for ad & acquisition campaigns (Growth)',
    },
    {
      id: 'custom-web',
      labelId: 'Website dengan banyak halaman atau fitur khusus (Custom Web)',
      labelEn: 'Multi-page website or custom features (Custom Web)',
    },
    {
      id: 'automation',
      labelId: 'Mengurangi kerjaan berulang di tim',
      labelEn: 'Reduce repetitive team workload',
    },
    {
      id: 'software',
      labelId: 'Sistem operasional, dashboard, atau aplikasi web custom',
      labelEn: 'Operational system, dashboard, or custom web app',
    },
  ];

  const q2Options = [
    {
      id: 'chat',
      labelId: 'Membalas chat WhatsApp, booking, dan follow-up (AI Agent)',
      labelEn: 'Replying to WhatsApp chats, bookings, follow-ups (AI Agent)',
    },
    {
      id: 'data',
      labelId: 'Memindahkan data antar aplikasi, spreadsheet & notifikasi (Otomasi Workflow)',
      labelEn: 'Syncing data across apps, spreadsheets & notifications (Workflow Automation)',
    },
  ];

  // Determine recommended package based on radio selections
  const recommendedPackageId = useMemo(() => {
    if (q1 === 'fast') return 'starter';
    if (q1 === 'ad') return 'growth';
    if (q1 === 'custom-web') return 'custom-web';
    if (q1 === 'software') return 'software';
    if (q1 === 'automation') {
      if (q2 === 'chat') return 'ai-agent';
      return 'otomasi';
    }
    return 'starter';
  }, [q1, q2]);

  const recommendedPkg = useMemo(
    () => getPricingPackage(recommendedPackageId as PricingPackage['id']),
    [recommendedPackageId]
  );

  const scopeModelLabel = isEn
    ? 'Tailored to Business Scale'
    : 'Solusi Terukur Sesuai Skala Bisnis';
  const timelineLabel = isEn ? recommendedPkg.timeEn : recommendedPkg.timeId;

  const phaseTierLabel = useMemo(() => {
    if (phaseTier === 'starter') {
      return isEn ? 'Starter (Single Unit / Pilot)' : 'Starter (1 Unit / Pilot)';
    }
    if (phaseTier === 'growth') {
      return isEn ? 'Mid-Scale (Active Team)' : 'Menengah (Tim Operasional Aktif)';
    }
    return isEn ? 'Multi-Division (Cross-Branch)' : 'Multi-Divisi (Lintas Cabang)';
  }, [phaseTier, isEn]);

  const reasonText = useMemo(() => {
    if (recommendedPackageId === 'starter') {
      return isEn
        ? 'Best for new businesses needing a fast, high-converting mobile landing page.'
        : 'Cocok untuk bisnis baru yang butuh 1 landing page cepat dan konversi tinggi di HP.';
    }
    if (recommendedPackageId === 'growth') {
      return isEn
        ? 'Best for businesses running ad campaigns with conversion tracking & copywriting.'
        : 'Cocok untuk bisnis yang rutin beriklan dengan tracking konversi & copywriting.';
    }
    if (recommendedPackageId === 'custom-web') {
      return isEn
        ? 'Best for multi-page websites or custom web features with admin management.'
        : 'Cocok untuk website multi-halaman atau fitur khusus dengan panel admin.';
    }
    if (recommendedPackageId === 'ai-agent') {
      return isEn
        ? 'Best for automating repetitive WhatsApp chats, bookings, and customer follow-ups.'
        : 'Cocok untuk membalas chat WhatsApp, booking, dan follow-up pelanggan secara otomatis.';
    }
    if (recommendedPackageId === 'otomasi') {
      return isEn
        ? 'Best for connecting apps, syncing spreadsheets, and automating repetitive tasks.'
        : 'Cocok untuk menyambungkan aplikasi, olah spreadsheet, dan otomasi alur kerja.';
    }
    if (recommendedPackageId === 'software') {
      return isEn
        ? 'Best for custom operational systems, reporting dashboards, or web applications.'
        : 'Cocok untuk sistem operasional, dashboard laporan, atau aplikasi web custom.';
    }
    return '';
  }, [recommendedPackageId, isEn]);

  const estimationContext = useMemo(() => {
    const pkgName = isEn ? recommendedPkg.nameEn : recommendedPkg.nameId;
    const selectedQ1 = q1Options.find((o) => o.id === q1);
    const primaryNeed = selectedQ1
      ? isEn
        ? selectedQ1.labelEn
        : selectedQ1.labelId
      : '';
    const selectedQ2 = q2Options.find((o) => o.id === q2);
    const subFocus =
      q1 === 'automation' && selectedQ2
        ? isEn
          ? selectedQ2.labelEn
          : selectedQ2.labelId
        : undefined;

    const moduleItems: string[] = [
      isEn ? `Phase 1 Tier: ${phaseTierLabel}` : `Skala Fase 1: ${phaseTierLabel}`,
      isEn ? `Estimated Delivery: ${timelineLabel}` : `Estimasi Durasi: ${timelineLabel}`,
    ];
    if (includeSeoSchema) {
      moduleItems.push(
        isEn
          ? 'Local SEO, GEO & AEO structured data readiness'
          : 'Kesiapan SEO Lokal, GEO & AEO (Schema.org + FAQ)'
      );
    }

    return {
      type: 'estimation-form' as const,
      locale,
      estimationForm: {
        packageName: pkgName,
        estimatedPrice: scopeModelLabel,
        primaryNeed,
        subFocus,
        businessLocation: area,
        addonsSummary: moduleItems.join(' · '),
      },
    };
  }, [
    isEn,
    recommendedPkg,
    q1,
    q2,
    phaseTierLabel,
    timelineLabel,
    includeSeoSchema,
    scopeModelLabel,
    area,
    locale,
  ]);

  const finderWaMessage = useMemo(
    () => buildWhatsAppMessage(estimationContext, locale),
    [estimationContext, locale]
  );

  const finderWaUrl = useMemo(
    () => buildWhatsAppLink(estimationContext, locale),
    [estimationContext, locale]
  );

  const handleCopyPreview = async () => {
    try {
      await navigator.clipboard.writeText(finderWaMessage);
      setCopiedPreview(true);
      setTimeout(() => setCopiedPreview(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div id="package-finder" className="p-6 sm:p-8 rounded-[28px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.18)]">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={18} className="text-[#6A3FD0]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
          {isEn ? 'PHASE 1 SCOPE CONFIGURATOR' : 'KONFIGURATOR RUANG LINGKUP FASE 1'}
        </span>
      </div>

      <h3 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#17122B]">
        {isEn ? 'Scope Phase 1 tier & pre-fill WhatsApp brief' : 'Susun skala fase 1 & draf konsultasi WhatsApp'}
      </h3>
      <p className="mt-1 text-[14.5px] text-[#5B5675] mb-6">
        {isEn
          ? 'Select your workflow priority and company tier below. Choices pre-populate your WhatsApp consultation brief for Chesta Azka & Zeeshan.'
          : 'Pilih prioritas alur kerja dan skala operasional di bawah. Pilihan Anda otomatis menyusun draf ringkasan untuk diskusi bersama Chesta Azka & Zeeshan.'}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Questions Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Question 1 */}
          <div className="space-y-2.5">
            <label className="block text-[14px] font-semibold text-[#17122B]">
              {isEn ? '1. What do you need most right now?' : '1. Apa yang paling kamu butuhkan saat ini?'}
            </label>
            <div className="space-y-2">
              {q1Options.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-3 rounded-[14px] border cursor-pointer transition-colors ${
                    q1 === opt.id
                      ? 'bg-[#FFFFFF] border-[#6A3FD0] text-[#17122B] shadow-sm'
                      : 'bg-[#FFFFFF]/60 border-[rgba(91,60,196,0.12)] text-[#5B5675] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <input
                    type="radio"
                    name="finder-q1"
                    value={opt.id}
                    checked={q1 === opt.id}
                    onChange={() => setQ1(opt.id)}
                    className="accent-[#6A3FD0] w-4 h-4"
                  />
                  <span className="text-[13.5px] font-medium leading-snug">
                    {isEn ? opt.labelEn : opt.labelId}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Question 2 (Conditional if Q1 is automation) */}
          {q1 === 'automation' && (
            <div className="space-y-2.5 pt-2 animate-[vt-fade-in_200ms_ease-out_both]">
              <label className="block text-[14px] font-semibold text-[#17122B]">
                {isEn ? '2. What type of repetitive work?' : '2. Kerja berulangnya berupa apa?'}
              </label>
              <div className="space-y-2">
                {q2Options.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-3 p-3 rounded-[14px] border cursor-pointer transition-colors ${
                      q2 === opt.id
                        ? 'bg-[#FFFFFF] border-[#6A3FD0] text-[#17122B] shadow-sm'
                        : 'bg-[#FFFFFF]/60 border-[rgba(91,60,196,0.12)] text-[#5B5675] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-q2"
                      value={opt.id}
                      checked={q2 === opt.id}
                      onChange={() => setQ2(opt.id)}
                      className="accent-[#6A3FD0] w-4 h-4"
                    />
                    <span className="text-[13.5px] font-medium leading-snug">
                      {isEn ? opt.labelEn : opt.labelId}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Question 3: Location & Scope Customizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label
                htmlFor="estimator-area"
                className="block text-[13.5px] font-semibold text-[#17122B] mb-1.5"
              >
                {isEn ? 'Business Location / Area' : 'Area Operasional Bisnis'}
              </label>
              <select
                id="estimator-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] text-[13.5px] text-[#17122B] focus:outline-none focus:border-[#6A3FD0]"
              >
                <option value="BSD / Tangerang Selatan">BSD / Tangerang Selatan</option>
                <option value="Bintaro / Jurang Mangu">Bintaro / Jurang Mangu</option>
                <option value="Alam Sutera / Gading Serpong">Alam Sutera / Gading Serpong</option>
                <option value="Pamulang / Ciputat">Pamulang / Ciputat</option>
                <option value="Lebak Bulus / Jakarta Selatan">Lebak Bulus / Jakarta Selatan</option>
                <option value="Jabodetabek / Lainnya">Jabodetabek / Lainnya</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="estimator-phase-tier"
                className="block text-[13.5px] font-semibold text-[#17122B] mb-1.5"
              >
                {isEn ? 'Phase 1 Scope Tier' : 'Skala Ruang Lingkup Fase 1'}
              </label>
              <select
                id="estimator-phase-tier"
                value={phaseTier}
                onChange={(e) =>
                  setPhaseTier(e.target.value as 'starter' | 'growth' | 'enterprise')
                }
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] text-[13.5px] text-[#17122B] focus:outline-none focus:border-[#6A3FD0]"
              >
                <option value="starter">
                  {isEn ? 'Starter (Single Unit / Pilot)' : 'Starter (1 Unit / Pilot)'}
                </option>
                <option value="growth">
                  {isEn ? 'Mid-Scale (Active Team)' : 'Menengah (Tim Operasional Aktif)'}
                </option>
                <option value="enterprise">
                  {isEn ? 'Multi-Division (Cross-Branch)' : 'Multi-Divisi (Lintas Cabang)'}
                </option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-[14px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] cursor-pointer">
            <input
              type="checkbox"
              checked={includeSeoSchema}
              onChange={(e) => setIncludeSeoSchema(e.target.checked)}
              className="accent-[#6A3FD0] w-4 h-4 rounded"
            />
            <span className="text-[13px] font-medium text-[#17122B]">
              {isEn
                ? 'Include Local SEO, GEO & AEO readiness (Schema.org LocalBusiness + Direct Answer FAQs)'
                : 'Sertakan kesiapan SEO Lokal, GEO & AEO (Schema.org LocalBusiness + FAQ Jawaban Langsung)'}
            </span>
          </label>
        </div>

        {/* Result Card Column with Pre-filled WhatsApp Template Preview */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] shadow-[0_10px_30px_-10px_rgba(106,63,208,0.12)] space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0] bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.14)] inline-block">
              {isEn ? 'RECOMMENDED SCOPE & DRAFT' : 'REKOMENDASI SKALA & DRAF WA'}
            </span>

            <div>
              <h4 className="font-display text-[22px] font-semibold text-[#17122B]">
                {isEn ? recommendedPkg.nameEn : recommendedPkg.nameId}
              </h4>
              <div className="mt-2 space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                    {isEn ? 'Phase 1 Tier:' : 'Skala Fase 1:'}
                  </span>
                  <span className="text-[14px] font-semibold text-[#6A3FD0]">
                    {phaseTierLabel}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                    {isEn ? 'Est. Delivery:' : 'Estimasi Durasi:'}
                  </span>
                  <span className="text-[14px] font-semibold text-[#17122B]">
                    {timelineLabel}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[13.5px] text-[#5B5675] leading-relaxed border-t border-b border-[rgba(91,60,196,0.12)] py-3">
              {reasonText}
            </p>

            {/* Pre-filled WhatsApp Message Preview */}
            <div className="p-3.5 rounded-[14px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#5B5675] font-semibold">
                  {isEn ? 'Auto-Filled WhatsApp Message:' : 'Template Pesan WA Otomatis:'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPreview}
                  className="text-[11.5px] font-medium text-[#6A3FD0] hover:underline cursor-pointer"
                >
                  {copiedPreview
                    ? isEn
                      ? 'Copied!'
                      : 'Tersalin!'
                    : isEn
                    ? 'Copy draft'
                    : 'Salin draf'}
                </button>
              </div>
              <pre className="text-[12px] text-[#17122B] font-mono whitespace-pre-wrap break-words leading-relaxed">
                {finderWaMessage}
              </pre>
            </div>

            <a
              href={finderWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackWaClick('pricing', `finder_${recommendedPkg.id}`, locale);
                if (isDesktopViewport()) {
                  e.preventDefault();
                  onOpenBridge(
                    finderWaUrl,
                    finderWaMessage,
                    isEn
                      ? `Scope Consultation: ${recommendedPkg.nameEn}`
                      : `Konsultasi Ruang Lingkup: ${recommendedPkg.nameId}`,
                    `finder_${recommendedPkg.id}`
                  );
                }
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle size={16} />
              <span>
                {isEn
                  ? 'Send Scope Brief to WhatsApp'
                  : 'Kirim Ringkasan Ruang Lingkup ke WhatsApp'}
              </span>
            </a>

            <p className="text-[11.5px] text-[#5B5675] text-center italic">
              {isEn
                ? 'Initial scope summary. Final module breakdown and terms are locked transparently after a free 30-minute audit.'
                : 'Ringkasan awal. Rincian modul dan termin kerja dikunci transparan setelah audit gratis 30 menit.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const location = useLocation();
  const { locale, prefixMode } = parseLocalizedPath(location.pathname);
  const isEn = locale === 'en';

  const waContext = { type: 'default' as const, url: location.pathname };
  const whatsappUrl = buildWhatsAppLink(waContext, locale);
  const waCtaLabel = getWhatsAppCtaLabel(locale);

  const homeHref = toLocalizedHref('/', locale, prefixMode);
  const faqHref = toLocalizedHref('/faq', locale, prefixMode);
  const howItWorksHref = toLocalizedHref('/cara-kerja', locale, prefixMode);

  // Core packages from pricing data
  const starter = getPricingPackage('starter');
  const growth = getPricingPackage('growth');
  const customWeb = getPricingPackage('custom-web');
  const otomasi = getPricingPackage('otomasi');
  const aiAgent = getPricingPackage('ai-agent');
  const software = getPricingPackage('software');

  // Formatted Prices
  const starterPrice = formatCurrency(starter.from, locale);
  const growthPrice = formatCurrency(growth.from, locale);
  const customWebPrice = formatCurrency(customWeb.from, locale);
  const otomasiPrice = formatCurrency(otomasi.from, locale);
  const aiAgentPrice = formatCurrency(aiAgent.from, locale);
  const softwarePrice = formatCurrency(software.from, locale);

  const pageTitle = isEn
    ? 'Website & AI Agent Scope & Packages | chestaadotcom'
    : 'Model Solusi & Termin Kerja B2B Tangsel | chestaadotcom';

  const pageDescription = isEn
    ? 'Transparent project scoping for high-speed websites, WhatsApp AI agents, workflow automation, and custom software. Tailored to your business scale.'
    : 'Solusi Terukur Sesuai Skala Bisnis: website <2 detik, Internal AI & software custom tanpa biaya per-user. Termin DP 50%/50% & 100% aset milikmu. Audit gratis.';

  const [waBridgeState, setWaBridgeState] = useState<{
    isOpen: boolean;
    waUrl: string;
    briefSummary: string;
    contextTitle: string;
    source: string;
  }>({
    isOpen: false,
    waUrl: '',
    briefSummary: '',
    contextTitle: '',
    source: 'pricing_hero_cta',
  });

  const openDesktopBridge = (
    waUrl: string,
    briefSummary: string,
    contextTitle: string,
    source: string
  ) => {
    setWaBridgeState({
      isOpen: true,
      waUrl,
      briefSummary,
      contextTitle,
      source,
    });
  };

  const handleDesktopWaClick =
    (waUrl: string, contextTitle: string, source: string, category = 'default') =>
    (e: React.MouseEvent<HTMLElement>) => {
      trackWaClick(category, source, locale);
      if (isDesktopViewport()) {
        e.preventDefault();
        openDesktopBridge(waUrl, extractBriefFromWaUrl(waUrl, locale), contextTitle, source);
      }
    };

  const miniFaqs = useMemo(
    () => [
      {
        question: isEn
          ? 'How is the investment for a website determined?'
          : 'Bagaimana estimasi biaya pembuatan website ditentukan?',
        answer: isEn
          ? 'Every website project is scoped transparently as Tailored to Business Scale based on page architecture, system integration depth, copywriting scope, and conversion tracking. Your final implementation plan and timeline are locked in writing after a free 30-minute audit with Chesta Azka and Zeeshan.'
          : 'Setiap proyek website dihitung secara transparan sebagai Solusi Terukur Sesuai Skala Bisnis berdasarkan jumlah halaman, kedalaman integrasi sistem, kebutuhan copywriting, serta pelacakan konversi. Estimasi ruang lingkup final disepakati tertulis setelah Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan.',
      },
      {
        question: isEn ? 'How does payment work?' : 'Bayarnya gimana?',
        answer: isEn
          ? 'Project billing follows a clear two-milestone structure: a 50% deposit is settled before development starts to lock your engineering schedule, and the remaining 50% final balance is paid prior to full system handover after staging testing and your team sign-off, with zero hidden mid-project fees.'
          : 'Pembayaran proyek menerapkan skema dua tahap yang jelas: DP 50% dibayarkan sebelum pengerjaan sistem dimulai untuk mengunci jadwal tim teknik, dan pelunasan 50% dilakukan sebelum handover penuh setelah pengujian akhir serta persetujuan Anda. Tidak ada biaya tersembunyi di tengah pengerjaan.',
      },
      {
        question: isEn
          ? 'Can we adjust the scope to our budget?'
          : 'Boleh menyesuaikan ruang lingkup dengan anggaran?',
        answer: isEn
          ? 'We do not offer arbitrary upfront discounts because forced price cuts silently compromise engineering quality. If your current budget is leaner, we adjust the Phase 1 module scope fairly so your company still ships the highest-impact workflows first under full architecture and security standards.'
          : 'Kami tidak memberikan diskon di depan secara asal karena pemotongan harga paksa sering menurunkan kualitas teknis. Bila anggaran perusahaan lebih ringkas, kami menyesuaikan ruang lingkup fase pertama secara adil agar tetap memprioritaskan modul paling berdampak dengan standar arsitektur dan keamanan penuh.',
      },
      {
        question: isEn ? 'Are there any extra costs outside the package?' : 'Ada biaya lain di luar paket?',
        answer: isEn
          ? 'Third-party infrastructure costs including annual domain registration, hosting servers registered under your company, paid advertising spend, and external API usage such as Meta WhatsApp Business Platform or AI model tokens are paid directly by your company to each provider with zero agency markup.'
          : 'Biaya infrastruktur pihak ketiga seperti pendaftaran domain tahunan, server hosting atas nama perusahaan Anda, anggaran iklan berbayar, serta penggunaan API eksternal seperti Meta WhatsApp Business Platform atau token AI dibayar langsung oleh perusahaan Anda ke masing-masing penyedia tanpa mark-up agensi.',
      },
    ],
    [isEn]
  );

  // Structured Data (JSON-LD @graph with OfferCatalog & 1:1 FAQPage)
  const jsonLdGraph = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `https://www.chestaa.com${location.pathname}#webpage`,
          url: `https://www.chestaa.com${location.pathname}`,
          name: pageTitle,
          description: pageDescription,
          inLanguage: isEn ? 'en' : 'id-ID',
          dateModified: '2026-12-24',
          publisher: { '@id': 'https://www.chestaa.com/#organization' },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.aeo-answer-capsule', 'h1'],
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `https://www.chestaa.com${location.pathname}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isEn ? 'Home' : 'Beranda',
              item: `https://www.chestaa.com${homeHref}`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: isEn ? 'Packages & Scope' : 'Paket & Ruang Lingkup',
              item: `https://www.chestaa.com${location.pathname}`,
            },
          ],
        },
        {
          '@type': 'OfferCatalog',
          '@id': `https://www.chestaa.com${location.pathname}#pricing-catalog`,
          name: isEn ? 'chestaadotcom Service Solutions Catalog' : 'Katalog Solusi Jasa chestaadotcom',
          itemListElement: [
            {
              '@type': 'Offer',
              name: isEn ? starter.nameEn : starter.nameId,
              description: isEn ? starter.forEn : starter.forId,
            },
            {
              '@type': 'Offer',
              name: isEn ? growth.nameEn : growth.nameId,
              description: isEn ? growth.forEn : growth.forId,
            },
            {
              '@type': 'Offer',
              name: isEn ? customWeb.nameEn : customWeb.nameId,
              description: isEn ? customWeb.forEn : customWeb.forId,
            },
            {
              '@type': 'Offer',
              name: isEn ? otomasi.nameEn : otomasi.nameId,
              description: isEn ? otomasi.forEn : otomasi.forId,
            },
            {
              '@type': 'Offer',
              name: isEn ? aiAgent.nameEn : aiAgent.nameId,
              description: isEn ? aiAgent.forEn : aiAgent.forId,
            },
            {
              '@type': 'Offer',
              name: isEn ? software.nameEn : software.nameId,
              description: isEn ? software.forEn : software.forId,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `https://www.chestaa.com${location.pathname}#mini-faq`,
          mainEntity: miniFaqs.map((faqItem) => ({
            '@type': 'Question',
            name: faqItem.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faqItem.answer,
            },
          })),
        },
      ],
    }),
    [location.pathname, isEn, pageTitle, pageDescription, homeHref, starter, growth, customWeb, otomasi, aiAgent, software, miniFaqs]
  );

  return (
    <div className="pt-28 pb-20 bg-[#FFFFFF] text-[#17122B]">
      <SEOMetadata
        title={pageTitle}
        description={pageDescription}
        path={location.pathname}
        jsonLd={jsonLdGraph}
      />

      <Container>
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: isEn ? 'Home' : 'Beranda', href: homeHref },
              { label: isEn ? 'Pricing' : 'Harga & Paket' },
            ]}
          />
        </div>

        {/* 1. HERO SECTION */}
        <section className="mb-12">
          <Reveal>
            <Badge className="mb-3">{isEn ? 'Transparent Scope & Ownership' : 'Transparansi Ruang Lingkup & Aset'}</Badge>
            <h1 className="font-display text-[32px] sm:text-[42px] md:text-[48px] font-semibold tracking-tight text-[#17122B] leading-[1.15] max-w-3xl">
              {isEn
                ? 'Tailored to Business Scale, locked in writing before you pay.'
                : 'Solusi Terukur Sesuai Skala Bisnis, disepakati sebelum pengerjaan.'}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[18px] text-[#5B5675] leading-[1.6] max-w-2xl">
              {isEn
                ? 'Every scope is defined transparently after a free 30-minute audit with zero per-user SaaS fees, 50%/50% milestones, and 100% client ownership of code and domain.'
                : 'Setiap ruang lingkup disusun transparan setelah Audit Gratis 30 Menit: tanpa biaya per-user, skema DP 50% plus pelunasan 50% sebelum handover, dan 100% kepemilikan aset di tangan klien.'}
            </p>

            <div className="pt-6 flex flex-wrap items-center gap-3.5">
              <Button
                href={whatsappUrl}
                onClick={handleDesktopWaClick(
                  whatsappUrl,
                  isEn
                    ? 'Discuss Scope & Pricing Terms'
                    : 'Diskusi Ruang Lingkup & Termin Kerja',
                  'pricing_hero_cta'
                )}
                variant="primary"
              >
                <MessageCircle size={16} />
                <span>{waCtaLabel}</span>
              </Button>

              <a
                href="#package-finder"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[14px] font-medium text-[#17122B] bg-[#F8F6FE] border border-[rgba(91,60,196,0.18)] hover:bg-[#EFEAFB] transition-colors"
              >
                <span>{isEn ? 'Find suitable scope' : 'Cari ruang lingkup yang cocok'}</span>
                <ArrowRight size={15} className="ml-2 text-[#6A3FD0]" />
              </a>
            </div>

            <p className="mt-3 text-[12.5px] text-[#5B5675] font-medium">
              {isEn
                ? 'Directly connected to Co-Founders Chesta Azka & Zeeshan · No sales team · No contract obligation'
                : 'Langsung terhubung dengan Co-Founder Chesta Azka & Zeeshan · Tanpa tenaga sales · Tanpa ikatan kontrak'}
            </p>
          </Reveal>

          <CommercialProofAndDiagram
            variant="pricing-terms"
            locale={locale}
            className="mt-10"
            answerCapsule={
              isEn
                ? 'chestaadotcom scopes engagements as Tailored to Business Scale after a free 30-minute audit. Terms run on a 50% deposit and 50% settlement prior to handover, with zero per-user seat fees and 100% ownership of domains, code, and data, proven across Rumah Tropis (<2s mobile) and three confidential NDA systems.'
                : 'Biaya di chestaadotcom dihitung sebagai Solusi Terukur Sesuai Skala Bisnis setelah Audit Gratis 30 Menit. Skema kerja memakai DP 50% dan pelunasan 50% sebelum serah terima, tanpa biaya langganan per-user, dengan 100% kepemilikan domain, kode, dan data. Bukti nyata mencakup Rumah Tropis (<2 detik mobile) serta tiga sistem operasional NDA.'
            }
          />

          <TechnicalFactSheet locale={locale} className="mt-8" />
        </section>
      </Container>

      {/* TRUST STRIP */}
      <TrustStrip locale={locale} className="my-10" />

      {/* 2. STICKY SEGMENT NAVIGATION */}
      <div className="sticky top-16 md:top-20 z-30 bg-[#FFFFFF]/90 backdrop-blur-md border-y border-[rgba(91,60,196,0.14)] py-3 my-8">
        <Container>
          <nav
            aria-label={isEn ? 'Pricing segments navigation' : 'Navigasi segmen harga'}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 text-[13.5px] font-medium"
          >
            <a
              href="#segment-website"
              className="px-4 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] text-[#17122B] border border-[rgba(91,60,196,0.12)] whitespace-nowrap transition-colors"
            >
              Website
            </a>
            <a
              href="#segment-ai-otomasi"
              className="px-4 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] text-[#17122B] border border-[rgba(91,60,196,0.12)] whitespace-nowrap transition-colors"
            >
              {isEn ? 'AI & Automation' : 'AI & Otomasi'}
            </a>
            <a
              href="#segment-software"
              className="px-4 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] text-[#17122B] border border-[rgba(91,60,196,0.12)] whitespace-nowrap transition-colors"
            >
              {isEn ? 'Custom Software' : 'Software Custom'}
            </a>
            <a
              href="#segment-rawat"
              className="px-4 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] text-[#17122B] border border-[rgba(91,60,196,0.12)] whitespace-nowrap transition-colors"
            >
              {isEn ? 'Care Plans' : 'Rawat'}
            </a>
            <a
              href="#segment-addons"
              className="px-4 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] text-[#17122B] border border-[rgba(91,60,196,0.12)] whitespace-nowrap transition-colors"
            >
              {isEn ? 'Add-on Scope' : 'Harga Satuan'}
            </a>
          </nav>
        </Container>
      </div>

      <Container>
        {/* 3. GROUPED PACKAGE CARDS */}

        {/* A. WEBSITE SEGMENT */}
        <section id="segment-website" className="my-14 scroll-mt-28">
          <SectionHeading
            eyebrow="WEBSITE & LANDING PAGE"
            title={isEn ? 'Website development packages' : 'Paket pembuatan website & landing page'}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* STARTER */}
            <Reveal delay={0.05}>
              <Card variant="soft" className="h-full flex flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                    STARTER
                  </span>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? starter.forEn : starter.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                      {starterPrice}
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${starter.timeEn} · ${starter.revisions} revision round · ${starter.supportEn} support`
                      : `${starter.timeId} · ${starter.revisions} putaran revisi · Dukungan ${starter.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            '1 responsive landing page',
                            'Direct WhatsApp action button',
                            'Core speed optimization (<2s target)',
                            'Foundational SEO: title, description, heading structure',
                            'Domain & hosting setup under your name (annual fee separate)',
                            '1 revision round',
                            '7-day post-launch bugfix support',
                          ]
                        : [
                            '1 landing page responsif',
                            'Tombol WhatsApp',
                            'Optimasi kecepatan dasar',
                            'SEO dasar: judul, deskripsi, struktur heading',
                            'Setup domain dan hosting atas namamu (biaya tahunan terpisah)',
                            '1 putaran revisi',
                            'Dukungan perbaikan 7 hari setelah rilis',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Full copywriting', 'Conversion tracking', 'Additional pages']
                        : ['Copywriting lengkap', 'Tracking', 'Halaman tambahan']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss the STARTER website package for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket STARTER untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss the STARTER website package for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket STARTER untuk perusahaan kami.'
                      )}`,
                      isEn ? 'STARTER Website Package' : 'Paket Website STARTER',
                      'pkg_starter',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#6A3FD0] border border-[#6A3FD0]/30 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>

            {/* GROWTH (FEATURED) */}
            <Reveal delay={0.1}>
              <Card variant="highlighted" className="h-full flex flex-col justify-between p-7 border-t-4 border-t-[#6A3FD0]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#FFFFFF] font-semibold bg-[#6A3FD0] px-2.5 py-1 rounded-full">
                      GROWTH
                    </span>
                    <span className="font-mono text-[11px] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                      {isEn ? 'For advertising businesses' : 'Untuk bisnis yang beriklan'}
                    </span>
                  </div>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? growth.forEn : growth.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                      {growthPrice}
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${growth.timeEn} · ${growth.revisions} revision rounds · ${growth.supportEn} support`
                      : `${growth.timeId} · ${growth.revisions} putaran revisi · Dukungan ${growth.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            'Everything included in Starter',
                            'Copywriting: structure and copy answering prospect questions',
                            'WhatsApp click and form conversion tracking',
                            'Lead form synced to Google Sheets',
                            'PageSpeed Insights performance verification',
                            '2 revision rounds',
                            '14-day post-launch support',
                          ]
                        : [
                            'Semua yang ada di Starter',
                            'Copywriting: struktur dan tulisan yang menjawab pertanyaan calon pelanggan',
                            'Tracking klik WhatsApp dan formulir',
                            'Formulir tersambung ke Google Sheets',
                            'Uji kecepatan di PageSpeed Insights',
                            '2 putaran revisi',
                            'Dukungan perbaikan 14 hari',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Additional pages', 'Admin panel']
                        : ['Halaman tambahan', 'Panel admin']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss the GROWTH website package for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket GROWTH untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss the GROWTH website package for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket GROWTH untuk perusahaan kami.'
                      )}`,
                      isEn ? 'GROWTH Website Package' : 'Paket Website GROWTH',
                      'pkg_growth',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>

            {/* CUSTOM WEB */}
            <Reveal delay={0.15}>
              <Card variant="soft" className="h-full flex flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                    CUSTOM WEB
                  </span>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? customWeb.forEn : customWeb.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                      {customWebPrice}
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${customWeb.timeEn} · ${customWeb.revisions} revision rounds · ${customWeb.supportEn} support`
                      : `${customWeb.timeId} · ${customWeb.revisions} putaran revisi · Dukungan ${customWeb.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            'Up to 6 structured pages',
                            'Essential admin panel',
                            'Form, WhatsApp, and Google Sheets integrations',
                            'Foundational SEO and Schema.org structured data',
                            '3 revision rounds',
                            '30-day post-launch support',
                          ]
                        : [
                            'Sampai 6 halaman',
                            'Panel admin dasar',
                            'Integrasi formulir, WhatsApp, dan Google Sheets',
                            'SEO dasar dan data terstruktur',
                            '3 putaran revisi',
                            'Dukungan perbaikan 30 hari',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Pages beyond 6 (scoped add-on)', 'Bilingual English mirror (scoped add-on)']
                        : ['Halaman di atas 6 (harga satuan)', 'Versi bahasa Inggris (harga satuan)']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss the CUSTOM WEB package for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket CUSTOM WEB untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss the CUSTOM WEB package for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan website paket CUSTOM WEB untuk perusahaan kami.'
                      )}`,
                      isEn ? 'CUSTOM WEB Package' : 'Paket CUSTOM WEB',
                      'pkg_custom_web',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#6A3FD0] border border-[#6A3FD0]/30 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* B. AI & OTOMASI SEGMENT */}
        <section id="segment-ai-otomasi" className="my-16 scroll-mt-28">
          <SectionHeading
            eyebrow={isEn ? 'AI & WORKFLOW AUTOMATION' : 'AI & OTOMASI WORKFLOW'}
            title={isEn ? 'AI Agent & Automation packages' : 'Paket AI agent & otomasi workflow'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* OTOMASI WORKFLOW */}
            <Reveal delay={0.05}>
              <Card variant="soft" className="h-full flex flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                    {isEn ? 'WORKFLOW AUTOMATION (PER FLOW)' : 'OTOMASI WORKFLOW (PER ALUR)'}
                  </span>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? otomasi.forEn : otomasi.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                        {otomasiPrice}
                      </span>
                      <span className="text-[13px] text-[#5B5675]">
                        {isEn ? '/per workflow' : '/per alur'}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${otomasi.timeEn} · ${otomasi.revisions} revision rounds · ${otomasi.supportEn} support`
                      : `${otomasi.timeId} · ${otomasi.revisions} putaran revisi · Dukungan ${otomasi.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            'Workflow mapping',
                            'Automation across 2–3 business apps',
                            'Error handling and failure alerts',
                            'Execution audit log',
                            'Workflow documentation',
                            'Sample dataset validation',
                            '2 revision rounds',
                            '14-day post-launch support',
                          ]
                        : [
                            'Pemetaan alur kerja',
                            'Otomasi antar 2-3 aplikasi',
                            'Penanganan error dan notifikasi kegagalan',
                            'Log eksekusi',
                            'Dokumentasi alur',
                            'Uji dengan data contoh',
                            '2 putaran revisi',
                            'Dukungan perbaikan 14 hari',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Third-party app subscriptions (paid directly by client)']
                        : ['Langganan aplikasi pihak ketiga (dibayar langsung olehmu)']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss WORKFLOW AUTOMATION for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai sistem OTOMASI WORKFLOW untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss WORKFLOW AUTOMATION for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai sistem OTOMASI WORKFLOW untuk perusahaan kami.'
                      )}`,
                      isEn ? 'Workflow Automation Package' : 'Paket Otomasi Workflow',
                      'pkg_otomasi',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#6A3FD0] border border-[#6A3FD0]/30 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>

            {/* AI AGENT WHATSAPP */}
            <Reveal delay={0.1}>
              <Card variant="soft" className="h-full flex flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                    {isEn ? 'WHATSAPP AI AGENT (PER FLOW)' : 'AI AGENT WHATSAPP (PER ALUR)'}
                  </span>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? aiAgent.forEn : aiAgent.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                        {aiAgentPrice}
                      </span>
                      <span className="text-[13px] text-[#5B5675]">
                        {isEn ? '/per workflow' : '/per alur'}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${aiAgent.timeEn} · ${aiAgent.revisions} tuning rounds · ${aiAgent.supportEn} guidance`
                      : `${aiAgent.timeId} · ${aiAgent.revisions} putaran penyesuaian · Pendampingan ${aiAgent.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            'Free 30-minute audit',
                            'Written action boundaries & guardrails defined with your team',
                            '1 structured conversation flow',
                            'Up to 2 connected tools (e.g. calendar and CRM)',
                            'Human handover with structured conversation summary',
                            'Full action logging',
                            'Real-conversation edge-case testing',
                            '2 tuning rounds',
                            '30-day post-launch guidance',
                          ]
                        : [
                            'Audit gratis',
                            'Aturan tindakan tertulis bersama kamu',
                            '1 alur percakapan',
                            'Hingga 2 tool terhubung, misalnya kalender dan CRM',
                            'Serah ke staf dengan ringkasan percakapan',
                            'Log semua tindakan',
                            'Pengujian dengan percakapan nyata',
                            '2 putaran penyesuaian',
                            'Pendampingan 30 hari',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Official WhatsApp Business Platform & AI token fees (paid directly to providers)']
                        : ['Biaya WhatsApp Business Platform dan pemakaian model AI (dibayar langsung olehmu sesuai penyedia)']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss a WHATSAPP AI AGENT for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai implementasi AI AGENT WHATSAPP untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss a WHATSAPP AI AGENT for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai implementasi AI AGENT WHATSAPP untuk perusahaan kami.'
                      )}`,
                      isEn ? 'WhatsApp AI Agent Package' : 'Paket AI Agent WhatsApp',
                      'pkg_ai_agent',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* C. SOFTWARE CUSTOM SEGMENT */}
        <section id="segment-software" className="my-16 scroll-mt-28">
          <SectionHeading
            eyebrow={isEn ? 'CUSTOM SOFTWARE & DASHBOARDS' : 'SOFTWARE CUSTOM & DASHBOARD'}
            title={isEn ? 'Custom software & dashboard packages' : 'Paket software custom & dashboard operasional'}
          />

          <div className="mt-8">
            <Reveal delay={0.05}>
              <Card variant="soft" className="p-7 max-w-2xl">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)]">
                    {isEn ? 'CUSTOM SOFTWARE' : 'SOFTWARE CUSTOM'}
                  </span>

                  <p className="mt-2 text-[13.5px] text-[#5B5675]">
                    {isEn ? software.forEn : software.forId}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)]">
                    <span className="text-[12px] font-mono text-[#5B5675] uppercase">
                      {isEn ? 'Scope Model' : 'Model Solusi'}
                    </span>
                    <div className="font-display text-[26px] font-semibold text-[#17122B] tracking-tight">
                      {softwarePrice}
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11.5px] text-[#5B5675]">
                    {isEn
                      ? `${software.timeEn} · ${software.revisions} revision rounds · ${software.supportEn} support`
                      : `${software.timeId} · ${software.revisions} putaran revisi · Dukungan ${software.supportId}`}
                  </p>

                  {/* Inclusions */}
                  <div className="mt-5 space-y-2 text-[13.5px]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#17122B]">
                      {isEn ? 'Inclusions:' : 'Termasuk:'}
                    </span>
                    <ul className="space-y-1.5 text-[#17122B]">
                      {(isEn
                        ? [
                            'Free audit & clearly written functional specification',
                            'Approved screen layouts & interactive flows',
                            'Usable v1 release delivered in stages',
                            'Authentication and role-based access control (RBAC)',
                            'Operational dashboards and reporting',
                            'Documentation and team onboarding session',
                            '3 revision rounds',
                            '30-day post-launch support',
                            '100% code ownership agreed in writing',
                          ]
                        : [
                            'Audit dan kebutuhan yang ditulis jelas',
                            'Rancangan layar yang kamu setujui',
                            'Versi pertama yang bisa dipakai',
                            'Login dan hak akses per peran',
                            'Dashboard dan laporan',
                            'Dokumentasi dan pelatihan singkat',
                            '3 putaran revisi',
                            'Dukungan perbaikan 30 hari',
                            'Kepemilikan kode disepakati tertulis',
                          ]
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="mt-4 pt-3 border-t border-[rgba(91,60,196,0.12)] space-y-1.5 text-[13px] text-[#5B5675]">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                      {isEn ? 'Exclusions:' : 'Tidak termasuk:'}
                    </span>
                    <ul className="space-y-1 text-[#5B5675]">
                      {(isEn
                        ? ['Features outside initial v1 scope (scoped separately)']
                        : ['Fitur di luar cakupan versi pertama (dihitung terpisah)']
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <X size={14} className="text-[#5B5675]/50 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/6282125447232?text=${encodeURIComponent(
                      isEn
                        ? 'Hello chestaadotcom team, I would like to discuss CUSTOM SOFTWARE & DASHBOARD development for our company.'
                        : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan SOFTWARE CUSTOM & DASHBOARD untuk perusahaan kami.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDesktopWaClick(
                      `https://wa.me/6282125447232?text=${encodeURIComponent(
                        isEn
                          ? 'Hello chestaadotcom team, I would like to discuss CUSTOM SOFTWARE & DASHBOARD development for our company.'
                          : 'Halo tim chestaadotcom, saya tertarik berdiskusi mengenai pembuatan SOFTWARE CUSTOM & DASHBOARD untuk perusahaan kami.'
                      )}`,
                      isEn ? 'Custom Software & Dashboard Package' : 'Paket Software Custom & Dashboard',
                      'pkg_software',
                      'pricing'
                    )}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#6A3FD0] border border-[#6A3FD0]/30 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>{isEn ? 'Consult & Scope on WhatsApp' : 'Konsultasi & Estimasi via WhatsApp'}</span>
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* D. RAWAT SEGMENT */}
        <section id="segment-rawat" className="my-16 scroll-mt-28">
          <SectionHeading
            eyebrow={isEn ? 'MONTHLY CARE PLANS' : 'PAKET RAWAT BULANAN'}
            title={isEn ? 'Monthly care & maintenance plans' : 'Paket rawat bulanan setelah rilis'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {PRICING_CARE_PACKAGES.map((care, idx) => (
              <Reveal key={care.id} delay={0.08 * idx}>
                <Card variant="soft" className="p-7 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold bg-[#EFEAFB] px-2.5 py-1 rounded-full border border-[rgba(91,60,196,0.18)] inline-block mb-3">
                      {isEn ? care.nameEn : care.nameId}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-1.5 mt-1">
                      <span className="font-display text-[24px] font-semibold text-[#17122B] tracking-tight">
                        {formatCurrency(care.perMonth, locale)}
                      </span>
                      <span className="text-[13px] text-[#5B5675]">
                        {isEn ? '/month' : '/bulan'}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px] text-[#5B5675] leading-[1.6]">
                      {isEn
                        ? care.id === 'basic'
                          ? 'Routine updates, monthly backups, speed checks, and minor bug fixes.'
                          : 'Everything in Basic, plus automation/agent log monitoring, rule adjustments, and brief monthly reports.'
                        : care.id === 'basic'
                        ? 'Pembaruan, cadangan, pengecekan kecepatan bulanan, perbaikan bug kecil.'
                        : 'Semua di Basic, ditambah pemantauan log otomasi atau agent, penyesuaian aturan, dan laporan bulanan singkat.'}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. COMPARISON TABLE (Mobile Sticky Metric Labels Column) */}
        <section className="my-16">
          <SectionHeading
            eyebrow={isEn ? 'PACKAGE COMPARISON' : 'PERBANDINGAN PAKET'}
            title={isEn ? 'Package metrics overview' : 'Tabel perbandingan ringkas'}
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] overflow-hidden shadow-sm">
              <div className="overflow-x-auto relative">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <caption className="sr-only">
                    {isEn ? 'chestaadotcom package comparison' : 'Perbandingan paket chestaadotcom'}
                  </caption>
                  <thead>
                    <tr className="bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)] text-[12px] font-mono uppercase text-[#5B5675]">
                      <th scope="col" className="p-4 pl-6 sticky left-0 bg-[#F8F6FE] z-10 border-r border-[rgba(91,60,196,0.14)] font-semibold min-w-[140px]">
                        {isEn ? 'Metric' : 'Metrik'}
                      </th>
                      <th scope="col" className="p-4 font-semibold text-[#17122B]">Starter</th>
                      <th scope="col" className="p-4 font-semibold text-[#6A3FD0]">Growth</th>
                      <th scope="col" className="p-4 font-semibold text-[#17122B]">Custom Web</th>
                      <th scope="col" className="p-4 font-semibold text-[#17122B]">{isEn ? 'Automation' : 'Otomasi'}</th>
                      <th scope="col" className="p-4 font-semibold text-[#17122B]">AI Agent</th>
                      <th scope="col" className="p-4 pr-6 font-semibold text-[#17122B]">{isEn ? 'Software' : 'Software'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(91,60,196,0.12)] text-[13.5px]">
                    <tr>
                      <th scope="row" className="p-4 pl-6 font-semibold text-[#17122B] sticky left-0 bg-[#FFFFFF] z-10 border-r border-[rgba(91,60,196,0.14)]">
                        {isEn ? 'Scope Model' : 'Model Solusi'}
                      </th>
                      <td className="p-4 font-mono font-semibold">{starterPrice}</td>
                      <td className="p-4 font-mono font-semibold text-[#6A3FD0]">{growthPrice}</td>
                      <td className="p-4 font-mono font-semibold">{customWebPrice}</td>
                      <td className="p-4 font-mono font-semibold">{otomasiPrice}</td>
                      <td className="p-4 font-mono font-semibold">{aiAgentPrice}</td>
                      <td className="p-4 pr-6 font-mono font-semibold">{softwarePrice}</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-4 pl-6 font-semibold text-[#17122B] sticky left-0 bg-[#FFFFFF] z-10 border-r border-[rgba(91,60,196,0.14)]">
                        {isEn ? 'Timeline' : 'Waktu'}
                      </th>
                      <td className="p-4">{isEn ? starter.timeEn : starter.timeId}</td>
                      <td className="p-4 text-[#6A3FD0]">{isEn ? growth.timeEn : growth.timeId}</td>
                      <td className="p-4">{isEn ? customWeb.timeEn : customWeb.timeId}</td>
                      <td className="p-4">{isEn ? otomasi.timeEn : otomasi.timeId}</td>
                      <td className="p-4">{isEn ? aiAgent.timeEn : aiAgent.timeId}</td>
                      <td className="p-4 pr-6">{isEn ? software.timeEn : software.timeId}</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-4 pl-6 font-semibold text-[#17122B] sticky left-0 bg-[#FFFFFF] z-10 border-r border-[rgba(91,60,196,0.14)]">
                        {isEn ? 'Revision rounds' : 'Putaran revisi'}
                      </th>
                      <td className="p-4">{starter.revisions} {isEn ? 'round' : 'kali'}</td>
                      <td className="p-4 text-[#6A3FD0]">{growth.revisions} {isEn ? 'rounds' : 'kali'}</td>
                      <td className="p-4">{customWeb.revisions} {isEn ? 'rounds' : 'kali'}</td>
                      <td className="p-4">{otomasi.revisions} {isEn ? 'rounds' : 'kali'}</td>
                      <td className="p-4">{aiAgent.revisions} {isEn ? 'rounds' : 'kali'}</td>
                      <td className="p-4 pr-6">{software.revisions} {isEn ? 'rounds' : 'kali'}</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-4 pl-6 font-semibold text-[#17122B] sticky left-0 bg-[#FFFFFF] z-10 border-r border-[rgba(91,60,196,0.14)]">
                        {isEn ? 'Post-launch support' : 'Dukungan setelah rilis'}
                      </th>
                      <td className="p-4">{isEn ? starter.supportEn : starter.supportId}</td>
                      <td className="p-4 text-[#6A3FD0]">{isEn ? growth.supportEn : growth.supportId}</td>
                      <td className="p-4">{isEn ? customWeb.supportEn : customWeb.supportId}</td>
                      <td className="p-4">{isEn ? otomasi.supportEn : otomasi.supportId}</td>
                      <td className="p-4">{isEn ? aiAgent.supportEn : aiAgent.supportId}</td>
                      <td className="p-4 pr-6">{isEn ? software.supportEn : software.supportId}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. HARGA SATUAN (ADDONS) */}
        <section id="segment-addons" className="my-16 scroll-mt-28">
          <SectionHeading
            eyebrow={isEn ? 'ADD-ON MODULES' : 'HARGA SATUAN'}
            title={isEn ? 'Add-on scope options' : 'Opsi tambahan di luar paket'}
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] overflow-hidden">
              <div className="divide-y divide-[rgba(91,60,196,0.12)]">
                {PRICING_ADDONS.map((addon) => {
                  const formattedAddonPrice = formatCurrency(addon.price, locale);
                  const unit = isEn ? addon.unitEn : addon.unitId;

                  return (
                    <div
                      key={addon.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F8F6FE] transition-colors"
                    >
                      <span className="text-[14.5px] font-medium text-[#17122B]">
                        {isEn ? addon.nameEn : addon.nameId}
                      </span>
                      <div className="font-mono text-[13.5px] font-semibold text-[#6A3FD0] whitespace-nowrap">
                        <span>{formattedAddonPrice}</span>
                        {unit && (
                          <span className="text-[12px] text-[#5B5675] font-normal ml-1.5">
                            ({unit})
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-3 text-[13px] text-[#5B5675] italic">
              {isEn
                ? 'Add-on scoping applies if you require modules outside the core package. Everything is written into the proposal before work begins.'
                : 'Opsi tambahan dipakai kalau kamu butuh fitur di luar paket inti. Semuanya tertulis di proposal sebelum dikerjakan.'}
            </p>
          </Reveal>
        </section>

        {/* 6. CARA MEMBAYAR */}
        <section className="my-16">
          <SectionHeading
            eyebrow={isEn ? 'PAYMENT MILESTONES' : 'TAHAP PEMBAYARAN'}
            title={isEn ? 'Payment steps' : 'Cara membayar'}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card variant="soft" className="p-6">
              <span className="font-mono text-[14px] font-bold text-[#6A3FD0] bg-[#EFEAFB] px-3 py-1 rounded-full inline-block mb-3">
                01
              </span>
              <h4 className="font-display text-[17px] font-semibold text-[#17122B]">
                {isEn ? '50% deposit before work begins' : 'DP 50% sebelum pengerjaan dimulai'}
              </h4>
              <p className="mt-2 text-[13.5px] text-[#5B5675] leading-[1.6]">
                {isEn
                  ? 'Deposit locks your engineering timeline and initiates workflow mapping.'
                  : 'Pembayaran DP mengunci jadwal pengerjaan dan dimulainya riset alur kerja.'}
              </p>
            </Card>

            <Card variant="soft" className="p-6">
              <span className="font-mono text-[14px] font-bold text-[#6A3FD0] bg-[#EFEAFB] px-3 py-1 rounded-full inline-block mb-3">
                02
              </span>
              <h4 className="font-display text-[17px] font-semibold text-[#17122B]">
                {isEn ? 'Build phase with regular progress updates' : 'Pengerjaan dan kabar progres rutin'}
              </h4>
              <p className="mt-2 text-[13.5px] text-[#5B5675] leading-[1.6]">
                {isEn
                  ? 'The system is built and tested, with periodic updates delivered directly via WhatsApp.'
                  : 'Sistem dibangun dan diuji, dengan update berkala yang dikirim lewat WhatsApp.'}
              </p>
            </Card>

            <Card variant="soft" className="p-6">
              <span className="font-mono text-[14px] font-bold text-[#6A3FD0] bg-[#EFEAFB] px-3 py-1 rounded-full inline-block mb-3">
                03
              </span>
              <h4 className="font-display text-[17px] font-semibold text-[#17122B]">
                {isEn ? '50% settlement before full handover' : 'Pelunasan sebelum handover'}
              </h4>
              <p className="mt-2 text-[13.5px] text-[#5B5675] leading-[1.6]">
                {isEn
                  ? 'Once final testing is approved, remaining settlement completes and 100% access is handed over.'
                  : 'Setelah uji akhir disetujui, pelunasan dilakukan dan seluruh akses diserahterimakan.'}
              </p>
            </Card>
          </div>

          <p className="mt-4 text-[13.5px] text-[#5B5675] text-center font-medium">
            {isEn
              ? 'Full scope, delivery schedule, and revision limits are stated in writing in your proposal.'
              : 'Detail ruang lingkup, jadwal, dan batas revisi tertulis di proposal.'}
          </p>
        </section>

        {/* 7. BIAYA DI LUAR PAKET */}
        <section className="my-16">
          <SectionHeading
            eyebrow={isEn ? 'OUTSIDE CORE SCOPE' : 'BIAYA LUAR PAKET'}
            title={isEn ? 'Costs outside the package' : 'Biaya di luar paket'}
          />

          <Reveal delay={0.1}>
            <div className="mt-8 p-6 sm:p-7 rounded-[24px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] space-y-3 text-[14px] text-[#5B5675]">
              <p className="text-[#17122B] font-semibold">
                {isEn
                  ? 'The following third-party or out-of-scope items are paid directly by you to the respective provider:'
                  : 'Biaya berikut tidak termasuk dalam paket jasa pengerjaan dan dibayar langsung olehmu ke penyedia layanan:'}
              </p>
              <ul className="space-y-2 pl-1">
                {(isEn
                  ? [
                      'Annual domain registration and server hosting',
                      'Additional revisions beyond the package allowance',
                      'New features added outside the agreed proposal',
                      'Paid advertising spend (paid directly by you)',
                      'Third-party platform fees such as Meta WhatsApp Business Platform and AI token usage',
                    ]
                  : [
                      'Domain dan hosting tahunan',
                      'Revisi di atas batas paket',
                      'Fitur tambahan di luar proposal',
                      'Iklan berbayar, dibayar langsung olehmu',
                      'Biaya layanan pihak ketiga seperti WhatsApp Business Platform dan pemakaian model AI, dibayar langsung olehmu',
                    ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check size={16} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* 8. KENAPA KAMI TIDAK MEMBERI DISKON DI DEPAN */}
        <section className="my-16">
          <Reveal>
            <div className="p-7 sm:p-9 rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] space-y-3 shadow-sm">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                {isEn ? 'SCOPING PRINCIPLE' : 'PRINSIP SOLUSI'}
              </span>
              <h2 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#17122B]">
                {isEn
                  ? 'Why we adjust scope instead of offering arbitrary discounts'
                  : 'Kenapa kami tidak memberi diskon di depan'}
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#17122B] leading-[1.7] max-w-3xl">
                {isEn
                  ? 'Upfront haggling usually forces corners to be cut silently later. We prefer full transparency: if your current budget is smaller, we reduce the initial module scope fairly and build the highest-impact workflow properly first.'
                  : 'Penawaran yang bisa ditawar asal dari awal biasanya berarti ada kualitas yang dikurangi diam-diam. Kami memilih terbuka: kalau anggaranmu lebih ringkas, kita sesuaikan ruang lingkupnya secara adil dan mulai dari bagian yang paling berdampak, dikerjakan dengan standar penuh.'}
              </p>
            </div>
          </Reveal>
        </section>

        {/* 9. PACKAGE FINDER WIDGET */}
        <section className="my-16">
          <PackageFinder locale={locale} onOpenBridge={openDesktopBridge} />
        </section>

        {/* 10. MINI FAQ */}
        <section className="my-16">
          <SectionHeading
            eyebrow={isEn ? 'PRICING & SCOPE FAQ' : 'FAQ SOLUSI & SKEMA'}
            title={isEn ? 'Frequently asked scoping questions' : 'Pertanyaan ringkas seputar skema kerja'}
          />

          <Reveal delay={0.1}>
            <div className="max-w-3xl mx-auto mt-8">
              <FAQAccordion items={miniFaqs} />

              <div className="mt-6 text-center">
                <Link
                  to={faqHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[14.5px] text-[#6A3FD0] hover:underline"
                >
                  <span>{isEn ? 'View all questions' : 'Lihat semua pertanyaan'}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 11. FINAL CTA */}
        <section className="my-16">
          <Reveal>
            <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-to-b from-[#F8F6FE] via-[#F8F6FE] to-[#FFFFFF] border border-[rgba(91,60,196,0.18)] text-center space-y-4">
              <h2 className="font-display text-[28px] sm:text-[36px] font-semibold text-[#17122B] tracking-tight max-w-2xl mx-auto">
                {isEn
                  ? 'Tell us about the work that tires your team the most.'
                  : 'Ceritakan kerjaan yang paling bikin capek.'}
              </h2>

              <p className="text-[16px] sm:text-[18px] text-[#5B5675] leading-[1.6] max-w-xl mx-auto">
                {isEn
                  ? 'We speak candidly whether it can be built, and roughly what it will cost.'
                  : 'Kami bilang jujur apakah bisa dikerjakan, dan berapa kira-kira biayanya.'}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  href={whatsappUrl}
                  onClick={handleDesktopWaClick(
                    whatsappUrl,
                    isEn
                      ? 'Book Free 30-Minute Scope Audit'
                      : 'Jadwalkan Audit Ruang Lingkup 30 Menit',
                    'pricing_bottom_cta'
                  )}
                  variant="primary"
                  size="lg"
                >
                  <MessageCircle size={18} />
                  <span>{waCtaLabel}</span>
                </Button>

                <Link
                  to={howItWorksHref}
                  className="font-medium text-[15px] text-[#6A3FD0] hover:underline py-2 px-4"
                >
                  {isEn ? 'Or see how we work' : 'Atau lihat cara kerja'}
                </Link>
              </div>

              <p className="text-[12.5px] text-[#5B5675] font-medium pt-1">
                {isEn
                  ? 'Directly connected to Co-Founders Chesta Azka & Zeeshan · No sales team · No contract obligation'
                  : 'Langsung terhubung dengan Co-Founder Chesta Azka & Zeeshan · Tanpa tenaga sales · Tanpa ikatan kontrak'}
              </p>
            </div>
          </Reveal>
        </section>
      </Container>

      <WhatsAppDesktopBridge
        isOpen={waBridgeState.isOpen}
        onClose={() => setWaBridgeState((prev) => ({ ...prev, isOpen: false }))}
        waUrl={waBridgeState.waUrl || whatsappUrl}
        briefSummary={waBridgeState.briefSummary}
        locale={locale}
        contextTitle={waBridgeState.contextTitle}
        onOpenWhatsApp={() =>
          trackWaClick('pricing', `${waBridgeState.source}_desktop_web`, locale)
        }
      />
    </div>
  );
}
