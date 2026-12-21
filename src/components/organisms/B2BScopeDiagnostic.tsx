import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Zap,
  Bot,
  FileText,
  BarChart3,
  Building2,
  Network,
  Warehouse,
  Clock,
  Calendar,
  Compass,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { parseLocalizedPath } from '../../lib/i18n';
import { trackWaClick } from '../../lib/analytics';
import {
  Badge,
  Button,
  Card,
  Tag,
  buildWaUrl,
} from '../ui/DesignSystem';

export type DiagnosticProblemId =
  | 'slow-website-roas'
  | 'wa-sop-repetitive'
  | 'manual-invoice-docs'
  | 'multi-branch-ops';

export type DiagnosticScaleId =
  | 'single-location'
  | 'multi-branch'
  | 'warehouse-b2b-project';

export type DiagnosticTimelineId =
  | 'this-week'
  | 'this-month'
  | 'planning-audit';

export interface B2BScopeDiagnosticProps {
  /** Optional explicit locale override; defaults to current route locale */
  locale?: 'id' | 'en';
  /** Optional wrapper class name for parent section spacing */
  className?: string;
}

interface DiagnosticOption<T extends string> {
  id: T;
  labelId: string;
  labelEn: string;
  descId: string;
  descEn: string;
  icon: React.ReactNode;
}

interface ArchitectureRecommendation {
  titleId: string;
  titleEn: string;
  pillarBadgeId: string;
  pillarBadgeEn: string;
  summaryId: string;
  summaryEn: string;
  modulesId: string[];
  modulesEn: string[];
  guardrailNoteId: string;
  guardrailNoteEn: string;
  servicePathId: string;
  servicePathEn: string;
}

const PROBLEM_OPTIONS: DiagnosticOption<DiagnosticProblemId>[] = [
  {
    id: 'slow-website-roas',
    labelId: 'Website lambat / ROAS iklan bocor',
    labelEn: 'Slow website / leaking ad ROAS',
    descId:
      'Halaman katalog atau landing page lambat terbuka di jaringan seluler sehingga klik iklan keluar sebelum menghubungi WhatsApp.',
    descEn:
      'Catalog or landing pages stall on mobile cellular data so paid ad clicks drop off before reaching WhatsApp.',
    icon: <Zap size={18} />,
  },
  {
    id: 'wa-sop-repetitive',
    labelId: 'Chat WhatsApp luar jam kerja & SOP berulang',
    labelEn: 'After-hours WhatsApp chats & repetitive SOPs',
    descId:
      'Prospek masuk di luar jam kantor tidak terlayani cepat dan tim sering menjawab pertanyaan prosedur kerja yang berulang.',
    descEn:
      'After-hours leads wait too long for replies while staff repeatedly answer standard operating procedure questions.',
    icon: <Bot size={18} />,
  },
  {
    id: 'manual-invoice-docs',
    labelId: 'Input invoice / dokumen manual',
    labelEn: 'Manual invoice & document entry',
    descId:
      'Staf admin menghabiskan puluhan jam per minggu menyalin data faktur pemasok, surat jalan, atau formulir ke spreadsheet.',
    descEn:
      'Admin staff spend dozens of hours weekly copying supplier invoices, delivery notes, or forms into spreadsheets.',
    icon: <FileText size={18} />,
  },
  {
    id: 'multi-branch-ops',
    labelId: 'Laporan operasional & stok multi-cabang',
    labelEn: 'Multi-branch operations & stock reporting',
    descId:
      'Data stok cabang, barang gagal, absensi tim lapangan, atau progres proyek B2B masih tersebar di chat dan file terpisah.',
    descEn:
      'Branch inventory, defective goods logs, field shift reports, or B2B project milestones remain scattered across chats.',
    icon: <BarChart3 size={18} />,
  },
];

const SCALE_OPTIONS: DiagnosticOption<DiagnosticScaleId>[] = [
  {
    id: 'single-location',
    labelId: '1 lokasi / tim inti',
    labelEn: '1 location / core team',
    descId:
      'Fokus pada fondasi akuisisi prospek dan pengurangan pekerjaan administrasi berulang untuk tim inti perusahaan Anda.',
    descEn:
      'Focused on lead-acquisition foundations and eliminating repetitive admin bottlenecks for your core team.',
    icon: <Building2 size={18} />,
  },
  {
    id: 'multi-branch',
    labelId: '2–5 cabang / banyak admin',
    labelEn: '2–5 branches / multiple admins',
    descId:
      'Membutuhkan penyeragaman SOP lintas admin, pembagian hak akses berbasis peran, dan rekap harian terpusat.',
    descEn:
      'Requires standardized SOP execution across admins, role-based access control, and centralized daily summaries.',
    icon: <Network size={18} />,
  },
  {
    id: 'warehouse-b2b-project',
    labelId: 'Gudang / dapur produksi / proyek B2B',
    labelEn: 'Warehouse / production kitchen / B2B projects',
    descId:
      'Memerlukan kontrol akurasi stok, verifikasi dokumen bervolume tinggi, dan tampilan ringan di ponsel staf lapangan.',
    descEn:
      'Requires strict stock traceability, high-volume document verification, and fast mobile screens for field staff.',
    icon: <Warehouse size={18} />,
  },
];

const TIMELINE_OPTIONS: DiagnosticOption<DiagnosticTimelineId>[] = [
  {
    id: 'this-week',
    labelId: 'Minggu ini',
    labelEn: 'This week',
    descId:
      'Prioritas segera melakukan audit 30 menit untuk memetakan modul fase pertama yang paling cepat berdampak.',
    descEn:
      'Immediate priority to run a 30-minute audit and scope the highest-impact phase-one module.',
    icon: <Clock size={18} />,
  },
  {
    id: 'this-month',
    labelId: 'Bulan ini',
    labelEn: 'This month',
    descId:
      'Menyiapkan struktur ruang lingkup tertulis, prototipe alur kerja, dan jadwal implementasi bertahap bulan ini.',
    descEn:
      'Preparing a written scope blueprint, workflow prototype, and phased implementation schedule this month.',
    icon: <Calendar size={18} />,
  },
  {
    id: 'planning-audit',
    labelId: 'Tahap perencanaan & audit',
    labelEn: 'Planning & audit stage',
    descId:
      'Memetakan bottleneck paling mahal dan menyiapkan dokumen internal sebelum mengambil keputusan implementasi.',
    descEn:
      'Mapping the costliest operational bottlenecks and preparing internal documentation ahead of execution.',
    icon: <Compass size={18} />,
  },
];

function buildRecommendation(
  problem: DiagnosticProblemId,
  scale: DiagnosticScaleId
): ArchitectureRecommendation {
  const scaleContextId =
    scale === 'single-location'
      ? 'dirancang ramping untuk langsung dipakai tim inti tanpa kerumitan berlapis.'
      : scale === 'multi-branch'
      ? 'dilengkapi pemisahan hak akses antar cabang dan sinkronisasi laporan terpusat.'
      : 'dirancang ringan di perangkat seluler staf lapangan dengan alur verifikasi berlapis.';

  const scaleContextEn =
    scale === 'single-location'
      ? 'kept lean so your core team adopts it immediately without unnecessary complexity.'
      : scale === 'multi-branch'
      ? 'equipped with per-branch role permissions and centralized daily executive reporting.'
      : 'optimized for field staff smartphones with structured multi-step verification.';

  switch (problem) {
    case 'slow-website-roas':
      return {
        titleId: 'Arsitektur Web & Katalog B2B Berkecepatan <2 Detik',
        titleEn: 'Sub-2-Second B2B Web & Visual Catalog Architecture',
        pillarBadgeId: 'Pembuatan Website & Performa',
        pillarBadgeEn: 'Web Architecture & Speed',
        summaryId: `Infrastruktur website modern dengan rendering sisi server, optimasi gambar dinamis, struktur SEO/GEO/AEO, dan tombol konsultasi WhatsApp kontekstual — ${scaleContextId}`,
        summaryEn: `Modern server-rendered web infrastructure featuring dynamic image optimization, SEO/GEO/AEO structure, and contextual WhatsApp consultation routing — ${scaleContextEn}`,
        modulesId: [
          'Optimasi Core Web Vitals (<2 detik LCP di jaringan seluler) tanpa menurunkan ketajaman foto proyek.',
          'Struktur HTML semantik, Answer Capsule AEO, dan JSON-LD Schema.org agar mudah dikutip Google & asisten AI.',
          'Alur konversi WhatsApp kontekstual di tiap halaman layanan atau katalog proyek.',
        ],
        modulesEn: [
          'Core Web Vitals optimization (<2s mobile LCP) while preserving full high-res project clarity.',
          'Semantic HTML, AEO Answer Capsules, and Schema.org JSON-LD ready for Google & AI engines.',
          'Contextual WhatsApp consultation entry points on every service and project detail page.',
        ],
        guardrailNoteId:
          'Domain, hosting, kode sumber, dan seluruh data tetap 100% terdaftar atas nama perusahaan Anda.',
        guardrailNoteEn:
          'Domain, hosting, source code, and all assets remain 100% registered under your company name.',
        servicePathId: '/id/layanan/pembuatan-website',
        servicePathEn: '/en/services/web-development',
      };

    case 'wa-sop-repetitive':
      return {
        titleId: 'Internal AI SOP & Kualifikasi Prospek WhatsApp 24/7',
        titleEn: 'Internal SOP AI & 24/7 WhatsApp Lead Qualification',
        pillarBadgeId: 'AI Agent & Internal AI',
        pillarBadgeEn: 'AI Agent & Internal AI',
        summaryId: `Asisten AI berbasis dokumen SOP resmi perusahaan dengan batas tindakan (guardrails) ketat dan eskalasi manusia (human handoff) — ${scaleContextId}`,
        summaryEn: `AI assistant grounded strictly in official company SOP documents with firm action guardrails and human handoff — ${scaleContextEn}`,
        modulesId: [
          'Asisten pencarian SOP dan kebijakan resmi perusahaan untuk staf baru maupun tim layanan pelanggan.',
          'Kualifikasi prospek WhatsApp luar jam kerja yang merangkum kebutuhan calon klien ke database terstruktur.',
          'Guardrails berbasis dokumen resmi agar AI tidak mengarang kebijakan, harga, atau janji di luar SOP.',
        ],
        modulesEn: [
          'Official SOP and policy retrieval assistant for onboarding staff and customer support teams.',
          'After-hours WhatsApp lead qualification summarizing buyer intent directly into your database.',
          'Strict document-grounded guardrails preventing off-policy answers or hallucinated commitments.',
        ],
        guardrailNoteId:
          'Dilengkapi isolasi hak akses berbasis peran (RBAC) dan protokol serah terima instan ke staf manusia.',
        guardrailNoteEn:
          'Includes role-based access control (RBAC) and instant escalation protocols to human staff.',
        servicePathId: '/id/layanan/ai-agent',
        servicePathEn: '/en/services/ai-agent',
      };

    case 'manual-invoice-docs':
      return {
        titleId: 'Otomasi Ekstraksi Invoice & Dokumen + Human-in-the-Loop',
        titleEn: 'Automated Invoice & Document Extraction + Human-in-the-Loop',
        pillarBadgeId: 'Otomasi Workflow & Internal AI',
        pillarBadgeEn: 'Workflow Automation & Internal AI',
        summaryId: `Alur ekstraksi otomatis faktur pemasok, surat jalan, dan dokumen berulang ke tabel kerja dengan layar tinjauan manusia sebelum disahkan — ${scaleContextId}`,
        summaryEn: `Automated extraction pipeline for supplier invoices, delivery notes, and recurring forms into structured tables with human verification before commit — ${scaleContextEn}`,
        modulesId: [
          'Pembacaan variasi format foto/PDF invoice pemasok dan surat jalan langsung ke kolom spreadsheet/database.',
          'Layar tinjauan cepat (human-in-the-loop) bagi admin keuangan sebelum data transaksi dikunci ke sistem utama.',
          'Sinkronisasi otomatis ke ringkasan operasional harian dan notifikasi persetujuan manajemen.',
        ],
        modulesEn: [
          'Automated parsing of varied PDF/photo supplier invoices and delivery notes into structured columns.',
          'Fast human-in-the-loop review screen for finance admins before committing figures to the main ledger.',
          'Automated sync to daily operational summaries and management approval notifications.',
        ],
        guardrailNoteId:
          'Data dokumen keuangan terisolasi pada server perusahaan Anda tanpa dibagikan ke layanan AI publik.',
        guardrailNoteEn:
          'Financial documents remain isolated on your company infrastructure without exposure to public AI tools.',
        servicePathId: '/id/layanan/otomasi-workflow',
        servicePathEn: '/en/services/workflow-automation',
      };

    case 'multi-branch-ops':
      return {
        titleId: 'Aplikasi Operasional Custom & Dashboard Manajemen Mobile',
        titleEn: 'Custom Operational Web App & Mobile Executive Dashboard',
        pillarBadgeId: 'Software Custom Operasional',
        pillarBadgeEn: 'Custom Operational Software',
        summaryId: `Sistem web operasional ringan untuk pencatatan stok, barang gagal, jadwal tim lapangan, dan pemantauan harian manajemen dari ponsel — ${scaleContextId}`,
        summaryEn: `Lightweight mobile-ready operational web app for inventory tracking, defect logs, field reporting, and daily executive visibility — ${scaleContextEn}`,
        modulesId: [
          'Input cepat dari ponsel staf cabang, gudang, atau dapur produksi dengan validasi data otomatis.',
          'Pembagian hak akses berbasis peran (staf lapangan, admin operasional, dan pimpinan perusahaan).',
          'Dashboard ringkasan harian terstruktur agar manajemen memantau anomali tanpa menunggu rekap akhir pekan.',
        ],
        modulesEn: [
          'Fast smartphone data entry for branch, warehouse, or kitchen staff with automated validation.',
          'Role-based access boundaries separating field operators, operational admins, and executives.',
          'Structured daily management dashboard surfacing bottlenecks without waiting for weekly manual recaps.',
        ],
        guardrailNoteId:
          'Dibangun bertahap per modul prioritas dengan kontrol keamanan OWASP dan 100% kepemilikan kode sumber.',
        guardrailNoteEn:
          'Delivered in priority phases with OWASP security controls and 100% client source-code ownership.',
        servicePathId: '/id/layanan/software-custom',
        servicePathEn: '/en/services/custom-software',
      };
  }
}

export default function B2BScopeDiagnostic({
  locale: localeProp,
  className = '',
}: B2BScopeDiagnosticProps) {
  const location = useLocation();
  const routeLocale = parseLocalizedPath(location.pathname).locale;
  const isEn = (localeProp ?? routeLocale) === 'en';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [problemId, setProblemId] = useState<DiagnosticProblemId | null>(null);
  const [scaleId, setScaleId] = useState<DiagnosticScaleId | null>(null);
  const [timelineId, setTimelineId] = useState<DiagnosticTimelineId | null>(null);

  const selectedProblem = useMemo(
    () => PROBLEM_OPTIONS.find((item) => item.id === problemId) ?? null,
    [problemId]
  );
  const selectedScale = useMemo(
    () => SCALE_OPTIONS.find((item) => item.id === scaleId) ?? null,
    [scaleId]
  );
  const selectedTimeline = useMemo(
    () => TIMELINE_OPTIONS.find((item) => item.id === timelineId) ?? null,
    [timelineId]
  );

  const isComplete = Boolean(selectedProblem && selectedScale && selectedTimeline);

  const recommendation = useMemo(() => {
    if (!problemId || !scaleId) return null;
    return buildRecommendation(problemId, scaleId);
  }, [problemId, scaleId]);

  const waHref = useMemo(() => {
    if (!selectedProblem || !selectedScale || !selectedTimeline || !recommendation) {
      const fallbackMsg = isEn
        ? 'Hello Chesta Azka & Zeeshan (CHESTAADOTCOM), I would like to schedule a free 30-minute B2B architecture audit for our company.'
        : 'Halo Chesta Azka & Zeeshan (tim CHESTAADOTCOM), saya ingin menjadwalkan Audit Gratis 30 Menit untuk memetakan solusi digital bisnis kami.';
      return buildWaUrl(fallbackMsg);
    }

    const message = isEn
      ? [
          'Hello Chesta Azka & Zeeshan (CHESTAADOTCOM), I would like to schedule a Free 30-Minute Audit based on our B2B scope diagnostic:',
          `- Primary Bottleneck: ${selectedProblem.labelEn}`,
          `- Operational Scale: ${selectedScale.labelEn}`,
          `- Target Start Timeline: ${selectedTimeline.labelEn}`,
          `- Recommended Architecture: ${recommendation.titleEn}`,
          'Please let us know available slots for our audit session.',
        ].join('\n')
      : [
          'Halo Chesta Azka & Zeeshan (tim CHESTAADOTCOM), saya ingin menjadwalkan Audit Gratis 30 Menit berdasarkan hasil diagnostik ruang lingkup B2B kami:',
          `- Fokus Masalah Utama: ${selectedProblem.labelId}`,
          `- Skala Operasional: ${selectedScale.labelId}`,
          `- Target Waktu Mulai: ${selectedTimeline.labelId}`,
          `- Rekomendasi Arsitektur: ${recommendation.titleId}`,
          'Mohon informasi jadwal sesi audit yang tersedia.',
        ].join('\n');

    return buildWaUrl(message);
  }, [isEn, recommendation, selectedProblem, selectedScale, selectedTimeline]);

  const handleSelectProblem = (id: DiagnosticProblemId) => {
    setProblemId(id);
    setStep(2);
  };

  const handleSelectScale = (id: DiagnosticScaleId) => {
    setScaleId(id);
    setStep(3);
  };

  const handleSelectTimeline = (id: DiagnosticTimelineId) => {
    setTimelineId(id);
  };

  const handleReset = () => {
    setProblemId(null);
    setScaleId(null);
    setTimelineId(null);
    setStep(1);
  };

  const stepMeta = [
    {
      num: 1 as const,
      title: isEn ? 'Primary Bottleneck' : 'Fokus Masalah Utama',
      done: Boolean(problemId),
    },
    {
      num: 2 as const,
      title: isEn ? 'Operational Scale' : 'Skala Operasional',
      done: Boolean(scaleId),
    },
    {
      num: 3 as const,
      title: isEn ? 'Start Timeline' : 'Target Waktu Mulai',
      done: Boolean(timelineId),
    },
  ];

  return (
    <div className={`w-full ${className}`} data-component="b2b-scope-diagnostic">
      <Card
        padding="lg"
        className="bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] rounded-[24px] shadow-[0_8px_30px_rgba(23,18,43,0.04)]"
      >
        {/* Header & Step Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[rgba(91,60,196,0.14)]">
          <div className="space-y-2 max-w-[640px]">
            <Badge variant="tint">
              {isEn ? '3-Step B2B Scope Diagnostic' : 'Diagnostik Ruang Lingkup B2B (3 Langkah)'}
            </Badge>
            <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#17122B]">
              {isEn
                ? 'Map the right technical scope before your free 30-minute audit'
                : 'Petakan ruang lingkup arsitektur yang tepat sebelum audit gratis 30 menit'}
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#5B5675]">
              {isEn
                ? 'Select your operational bottleneck, scale, and target start timeline. Our recommendation is scoped to your business scale with 100% client asset ownership.'
                : 'Pilih kendala operasional utama, skala bisnis, dan target waktu mulai perusahaan Anda. Rekomendasi disusun terukur sesuai skala bisnis dengan 100% kepemilikan aset klien.'}
            </p>
          </div>

          {(problemId || scaleId || timelineId) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 self-start md:self-auto px-3.5 py-2 rounded-full text-[13px] font-medium text-[#5B5675] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/40 hover:text-[#17122B] transition-colors"
            >
              <RotateCcw size={14} />
              <span>{isEn ? 'Reset choices' : 'Ulang pilihan'}</span>
            </button>
          )}
        </div>

        {/* Interactive Step Tabs */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6"
          role="tablist"
          aria-label={isEn ? 'Diagnostic steps' : 'Langkah diagnostik'}
        >
          {stepMeta.map((item) => {
            const isActive = step === item.num;
            const canJump =
              item.num === 1 ||
              (item.num === 2 && Boolean(problemId)) ||
              (item.num === 3 && Boolean(problemId && scaleId));

            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={!canJump}
                onClick={() => canJump && setStep(item.num)}
                className={`flex items-center gap-3 p-3.5 rounded-[16px] border text-left transition-all ${
                  isActive
                    ? 'bg-[#EFEAFB] border-[#6A3FD0] text-[#17122B]'
                    : item.done
                    ? 'bg-[#F8F6FE] border-[rgba(91,60,196,0.22)] text-[#17122B] hover:border-[#6A3FD0]/50'
                    : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] text-[#5B5675] opacity-70 cursor-not-allowed'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[12px] font-semibold shrink-0 ${
                    isActive
                      ? 'bg-[#6A3FD0] text-[#FFFFFF]'
                      : item.done
                      ? 'bg-[#6A3FD0]/15 text-[#6A3FD0]'
                      : 'bg-[#F8F6FE] text-[#5B5675] border border-[rgba(91,60,196,0.14)]'
                  }`}
                >
                  {item.done && !isActive ? <CheckCircle2 size={15} /> : item.num}
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#5B5675]">
                    {isEn ? `Step ${item.num}` : `Langkah ${item.num}`}
                  </span>
                  <span className="block text-[13px] font-semibold truncate">{item.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Step 1: Primary Bottleneck */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-[14px] font-semibold text-[#17122B]">
              {isEn
                ? '1. Which operational or acquisition bottleneck hurts your company most right now?'
                : '1. Kendala operasional atau akuisisi mana yang paling menghambat perusahaan Anda saat ini?'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {PROBLEM_OPTIONS.map((opt) => {
                const selected = problemId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectProblem(opt.id)}
                    className={`group p-4 rounded-[18px] border text-left transition-all ${
                      selected
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] ring-1 ring-[#6A3FD0]/20'
                        : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:bg-[#F8F6FE]/70 hover:border-[#6A3FD0]/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? 'bg-[#6A3FD0] text-[#FFFFFF]'
                            : 'bg-[#EFEAFB] text-[#6A3FD0] group-hover:bg-[#6A3FD0] group-hover:text-[#FFFFFF]'
                        }`}
                      >
                        {opt.icon}
                      </span>
                      <div className="space-y-1">
                        <span className="block text-[15px] font-semibold text-[#17122B]">
                          {isEn ? opt.labelEn : opt.labelId}
                        </span>
                        <span className="block text-[13px] leading-[1.55] text-[#5B5675]">
                          {isEn ? opt.descEn : opt.descId}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Operational Scale */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[14px] font-semibold text-[#17122B]">
                {isEn
                  ? '2. What is your company’s current operational scale?'
                  : '2. Bagaimana skala operasional perusahaan Anda saat ini?'}
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6A3FD0] hover:text-[#5230B0]"
              >
                <ArrowLeft size={14} />
                <span>{isEn ? 'Back' : 'Kembali'}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {SCALE_OPTIONS.map((opt) => {
                const selected = scaleId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectScale(opt.id)}
                    className={`group p-4 rounded-[18px] border text-left transition-all ${
                      selected
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] ring-1 ring-[#6A3FD0]/20'
                        : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:bg-[#F8F6FE]/70 hover:border-[#6A3FD0]/40'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-[12px] flex items-center justify-center mb-3 transition-colors ${
                        selected
                          ? 'bg-[#6A3FD0] text-[#FFFFFF]'
                          : 'bg-[#EFEAFB] text-[#6A3FD0] group-hover:bg-[#6A3FD0] group-hover:text-[#FFFFFF]'
                      }`}
                    >
                      {opt.icon}
                    </span>
                    <span className="block text-[15px] font-semibold text-[#17122B] mb-1">
                      {isEn ? opt.labelEn : opt.labelId}
                    </span>
                    <span className="block text-[13px] leading-[1.55] text-[#5B5675]">
                      {isEn ? opt.descEn : opt.descId}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Target Start Timeline */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[14px] font-semibold text-[#17122B]">
                {isEn
                  ? '3. When does your team aim to start the audit and implementation?'
                  : '3. Kapan target waktu perusahaan Anda untuk memulai audit dan pengerjaan?'}
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6A3FD0] hover:text-[#5230B0]"
              >
                <ArrowLeft size={14} />
                <span>{isEn ? 'Back' : 'Kembali'}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {TIMELINE_OPTIONS.map((opt) => {
                const selected = timelineId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectTimeline(opt.id)}
                    className={`group p-4 rounded-[18px] border text-left transition-all ${
                      selected
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] ring-1 ring-[#6A3FD0]/20'
                        : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:bg-[#F8F6FE]/70 hover:border-[#6A3FD0]/40'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-[12px] flex items-center justify-center mb-3 transition-colors ${
                        selected
                          ? 'bg-[#6A3FD0] text-[#FFFFFF]'
                          : 'bg-[#EFEAFB] text-[#6A3FD0] group-hover:bg-[#6A3FD0] group-hover:text-[#FFFFFF]'
                      }`}
                    >
                      {opt.icon}
                    </span>
                    <span className="block text-[15px] font-semibold text-[#17122B] mb-1">
                      {isEn ? opt.labelEn : opt.labelId}
                    </span>
                    <span className="block text-[13px] leading-[1.55] text-[#5B5675]">
                      {isEn ? opt.descEn : opt.descId}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Recommendation Summary & Pre-filled WhatsApp CTA */}
        {isComplete && recommendation && selectedProblem && selectedScale && selectedTimeline && (
          <div className="mt-7 p-5 md:p-6 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.22)] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(91,60,196,0.14)]">
              <div className="flex flex-wrap items-center gap-2">
                <Tag>{isEn ? recommendation.pillarBadgeEn : recommendation.pillarBadgeId}</Tag>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold">
                  {isEn
                    ? 'Tailored Solution Matched to Business Scale'
                    : 'Solusi Terukur Sesuai Skala Bisnis'}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#5B5675]">
                {isEn
                  ? 'Scoped after free 30-minute audit'
                  : 'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-[#17122B]">
                {isEn ? recommendation.titleEn : recommendation.titleId}
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#5B5675]">
                {isEn ? recommendation.summaryEn : recommendation.summaryId}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 p-4 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] space-y-2.5">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'Priority Architecture Scope' : 'Ruang Lingkup Arsitektur Prioritas'}
                </span>
                <ul className="space-y-2">
                  {(isEn ? recommendation.modulesEn : recommendation.modulesId).map((mod) => (
                    <li
                      key={mod}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#17122B]"
                    >
                      <CheckCircle2 size={16} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 p-4 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                    {isEn ? 'Your Selected Profile' : 'Ringkasan Pilihan Anda'}
                  </span>
                  <div className="space-y-1.5 text-[13px] text-[#17122B]">
                    <div>
                      <span className="text-[#5B5675]">
                        {isEn ? 'Focus: ' : 'Fokus: '}
                      </span>
                      <span className="font-medium">
                        {isEn ? selectedProblem.labelEn : selectedProblem.labelId}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#5B5675]">
                        {isEn ? 'Scale: ' : 'Skala: '}
                      </span>
                      <span className="font-medium">
                        {isEn ? selectedScale.labelEn : selectedScale.labelId}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#5B5675]">
                        {isEn ? 'Timeline: ' : 'Target: '}
                      </span>
                      <span className="font-medium">
                        {isEn ? selectedTimeline.labelEn : selectedTimeline.labelId}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-[12px] bg-[#EFEAFB]/70 border border-[rgba(91,60,196,0.14)] flex items-start gap-2.5 text-[12.5px] leading-[1.5] text-[#17122B]">
                  <ShieldCheck size={16} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                  <span>
                    {isEn ? recommendation.guardrailNoteEn : recommendation.guardrailNoteId}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <div className="text-[13px] leading-[1.5] text-[#5B5675]">
                {isEn
                  ? 'Discuss directly with Co-Founders Chesta Azka & Zeeshan (BSD, South Tangerang) — 50% DP, 50% before handover.'
                  : 'Diskusi langsung bersama Co-Founders Chesta Azka & Zeeshan (BSD, Tangerang Selatan) — skema DP 50% & 50% sebelum serah terima.'}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button
                  variant="secondary"
                  size="sm"
                  to={isEn ? recommendation.servicePathEn : recommendation.servicePathId}
                >
                  <span>{isEn ? 'View service scope' : 'Lihat ruang lingkup'}</span>
                  <ArrowRight size={15} />
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  href={waHref}
                  onClick={() =>
                    trackWaClick('b2b_scope_diagnostic_cta', {
                      problem: selectedProblem.id,
                      scale: selectedScale.id,
                      timeline: selectedTimeline.id,
                    })
                  }
                >
                  <MessageCircle size={17} />
                  <span>
                    {isEn
                      ? 'Book Free 30-Min Audit via WhatsApp'
                      : 'Jadwalkan Audit Gratis 30 Menit (WA)'}
                  </span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
