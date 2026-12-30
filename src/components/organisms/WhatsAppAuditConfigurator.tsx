import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  Clock,
  Code2,
  Copy,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  Video,
  Workflow,
} from 'lucide-react';
import type { SupportedLocale } from '../../lib/i18n';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { trackAuditFormCompose, trackWaClick } from '../../lib/analytics';
import { getCurrentPath, trackPlausibleEvent } from '../../lib/analytics/trackPlausibleEvent';
import WhatsAppDesktopBridge, {
  isDesktopViewport,
} from '../molecules/WhatsAppDesktopBridge';

export type AuditNeedKey = 'website' | 'internal-ai' | 'automation' | 'custom-software';
export type MeetingPreferenceKey = 'online' | 'in-person';

export interface WhatsAppAuditConfiguratorProps {
  locale: SupportedLocale;
  id?: string;
  pageUrl?: string;
  embedded?: boolean;
  compact?: boolean;
  defaultNeed?: AuditNeedKey;
}

interface NeedOption {
  key: AuditNeedKey;
  labelId: string;
  labelEn: string;
  subId: string;
  subEn: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const NEED_OPTIONS: NeedOption[] = [
  {
    key: 'internal-ai',
    labelId: 'Chat WA Luar Jam Kerja (AI Agent SOP)',
    labelEn: 'After-Hours WhatsApp Chats (SOP AI Agent)',
    subId: 'Booking, kualifikasi prospek & human-in-the-loop',
    subEn: 'Booking, lead qualification & human-in-the-loop',
    icon: Bot,
  },
  {
    key: 'automation',
    labelId: 'Rekap Sheet / Invoice Manual',
    labelEn: 'Manual Sheet / Invoice Recaps',
    subId: 'Otomasi alur WA ke kalender, sheet & dokumen',
    subEn: 'Automate WhatsApp to calendar, sheets & docs',
    icon: Workflow,
  },
  {
    key: 'website',
    labelId: 'Web Iklan Lambat di HP (<2 Detik)',
    labelEn: 'Slow Ad Website on Mobile (<2 Seconds)',
    subId: 'Katalog cepat, Core Web Vitals & SEO/AEO',
    subEn: 'Fast catalog, Core Web Vitals & SEO/AEO',
    icon: Globe,
  },
  {
    key: 'custom-software',
    labelId: 'Sistem Internal Custom (Tanpa Per-User)',
    labelEn: 'Custom Internal System (Zero Seat Fees)',
    subId: 'Stok cabang, gudang & dashboard RBAC milik sendiri',
    subEn: 'Branch stock, warehouse & owned RBAC portal',
    icon: Code2,
  },
];

const QUICK_INDUSTRY_OPTIONS: Array<{ id: string; labelId: string; labelEn: string }> = [
  { id: 'klinik', labelId: 'Klinik Gigi / Estetika', labelEn: 'Dental / Aesthetic Clinic' },
  { id: 'properti', labelId: 'Properti / Developer', labelEn: 'Property / Developer' },
  { id: 'fnb', labelId: 'F&B Multi-Cabang', labelEn: 'Multi-Branch F&B' },
  { id: 'logistik', labelId: 'Gudang & Logistik', labelEn: 'Warehouse & Logistics' },
  { id: 'arsitektur', labelId: 'Arsitektur / Kontraktor', labelEn: 'Architecture / Contractor' },
  { id: 'pendidikan', labelId: 'Sekolah / Pesantren', labelEn: 'School / Boarding' },
  { id: 'b2b-lain', labelId: 'Jasa / Distribusi B2B', labelEn: 'B2B Services / Trade' },
];

const QUICK_CITY_OPTIONS: string[] = [
  'BSD City',
  'Alam Sutera',
  'Bintaro',
  'Serpong',
  'Pamulang',
  'Jakarta Selatan',
  'Jabodetabek',
];

export const WhatsAppAuditConfigurator: React.FC<WhatsAppAuditConfiguratorProps> = ({
  locale,
  id = 'susun-ringkasan',
  pageUrl,
  embedded = false,
  compact = false,
  defaultNeed = 'internal-ai',
}) => {
  const isEn = locale === 'en';

  const [selectedNeed, setSelectedNeed] = useState<AuditNeedKey>(defaultNeed);
  const [companyField, setCompanyField] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('BSD City');
  const [meetingMode, setMeetingMode] = useState<MeetingPreferenceKey>('online');
  const [notes, setNotes] = useState<string>('');
  const [copiedPreview, setCopiedPreview] = useState<boolean>(false);
  const [bridgeOpen, setBridgeOpen] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedNeed(defaultNeed);
  }, [defaultNeed]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const activeNeedOption = useMemo(
    () => NEED_OPTIONS.find((item) => item.key === selectedNeed) || NEED_OPTIONS[0],
    [selectedNeed]
  );

  const agendaCards = useMemo(
    () =>
      isEn
        ? [
            {
              timeframe: 'Minutes 00–10',
              title: 'Workflow & Bottleneck Audit',
              description:
                'Together with Chesta Azka and Zeeshan, we trace repetitive admin tasks, manual invoice re-entry, slow mobile acquisition pages, or customer chat bottlenecks draining team hours.',
            },
            {
              timeframe: 'Minutes 10–20',
              title: 'Architecture & Guardrails Blueprint',
              description:
                'We outline a concrete technical design: sub-2-second B2B web architecture (like Rumah Tropis), SOP-isolated Internal AI with Human-in-the-Loop verification, or custom software without per-seat fees.',
            },
            {
              timeframe: 'Minutes 20–30',
              title: 'Scope Lock & Engagement Terms',
              description:
                'We define first-phase priorities under a Tailored to Business Scale model—scoped after a free 30-minute audit—with transparent 50/50 payment terms and 100% client asset ownership.',
            },
          ]
        : [
            {
              timeframe: 'Menit 00–10',
              title: 'Bedah Alur & Titik Bocor',
              description:
                'Bersama Chesta Azka dan Zeeshan, kami menelusuri proses operasional berulang, rekap invoice manual, halaman website lambat di ponsel, atau alur layanan pelanggan yang menyita jam kerja tim.',
            },
            {
              timeframe: 'Menit 10–20',
              title: 'Rancangan Arsitektur & Guardrails',
              description:
                'Kami menyusun rancangan teknis yang terukur: arsitektur web B2B <2 detik (seperti studi kasus Rumah Tropis), Internal AI berpagar SOP resmi dengan tinjauan Human-in-the-Loop, atau software operasional tanpa biaya per pengguna.',
            },
            {
              timeframe: 'Menit 20–30',
              title: 'Kunci Ruang Lingkup & Termin Kerja',
              description:
                'Kami menetapkan prioritas fase pertama dengan pendekatan Solusi Terukur Sesuai Skala Bisnis—dihitung sesuai ruang lingkup setelah audit gratis 30 menit—skema DP 50% dan pelunasan 50% sebelum serah terima, serta 100% kepemilikan aset oleh klien.',
            },
          ],
    [isEn]
  );

  const previewMessage = useMemo(() => {
    const needLabel = isEn ? activeNeedOption.labelEn : activeNeedOption.labelId;
    const companyClean = companyField.trim();
    const cityClean = selectedCity.trim();
    const notesClean = notes.trim();
    const modeLabel =
      meetingMode === 'online'
        ? 'Online via Google Meet / Video Call'
        : isEn
          ? 'In-Person Meeting in BSD / South Tangerang'
          : 'Tatap Muka di Area BSD / Tangerang Selatan';

    if (isEn) {
      const lines: string[] = [
        'Hello chestaadotcom team, our company would like to schedule a Free 30-Minute Workflow Audit.',
        `Primary Need: ${needLabel}`,
      ];
      if (companyClean) {
        lines.push(`Company / Industry: ${companyClean}`);
      }
      if (cityClean) {
        lines.push(`Operational Area: ${cityClean}`);
      }
      lines.push(`Preferred Discussion Format: ${modeLabel}`);
      if (notesClean) {
        lines.push(`Current Operational Bottleneck: ${notesClean}`);
      }
      lines.push(
        'Commercial Approach: Tailored to Business Scale (scoped after a free 30-minute audit).'
      );
      return lines.join('\n');
    }

    const lines: string[] = [
      'Halo tim chestaadotcom, perusahaan kami ingin menjadwalkan Audit Gratis 30 Menit.',
      `Kebutuhan Utama: ${needLabel}`,
    ];
    if (companyClean) {
      lines.push(`Perusahaan / Bidang Usaha: ${companyClean}`);
    }
    if (cityClean) {
      lines.push(`Lokasi Operasional: ${cityClean}`);
    }
    lines.push(`Preferensi Diskusi: ${modeLabel}`);
    if (notesClean) {
      lines.push(`Catatan Kendala Operasional: ${notesClean}`);
    }
    lines.push(
      'Pendekatan Komersial: Solusi Terukur Sesuai Skala Bisnis (dihitung sesuai ruang lingkup setelah audit gratis 30 menit).'
    );
    return lines.join('\n');
  }, [activeNeedOption, companyField, selectedCity, meetingMode, notes, isEn]);

  const waUrl = useMemo(
    () =>
      buildWhatsAppLink(
        {
          type: 'custom',
          message: previewMessage,
        },
        locale
      ),
    [locale, previewMessage]
  );

  const resolvedContextPage =
    pageUrl ||
    (isEn ? 'https://www.chestaa.com/en/free-audit' : 'https://www.chestaa.com/id/audit-gratis');

  const handleCopyPreview = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(previewMessage);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = previewMessage;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedPreview(true);
      if (typeof window !== 'undefined') {
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = window.setTimeout(() => {
          setCopiedPreview(false);
          copyTimerRef.current = null;
        }, 3000);
      }
    } catch {
      setCopiedPreview(false);
    }
  };

  const handlePrimaryCtaClick = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    const needLabel = isEn ? activeNeedOption.labelEn : activeNeedOption.labelId;
    trackAuditFormCompose(needLabel, Boolean(notes.trim() || companyField.trim()), locale);
    trackWaClick({
      page: resolvedContextPage,
      locale,
      context: `audit_configurator_${selectedNeed}`,
    });
    trackPlausibleEvent('audit_configurator_click', {
      industry: companyField.trim() || 'unspecified',
      need: selectedNeed,
      path: getCurrentPath(resolvedContextPage),
    });

    if (isDesktopViewport()) {
      event.preventDefault();
      setBridgeOpen(true);
    }
  };

  return (
    <div id={id} className="space-y-12">
      {/* BAGIAN A: AGENDA TRANSPARAN 30 MENIT */}
      {!compact && (
      <div>
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.18)] font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {isEn ? 'TRANSPARENT 30-MINUTE AGENDA' : 'AGENDA TRANSPARAN 30 MENIT'}
            </span>
          </div>

          <h2
            className={
              embedded
                ? 'text-[26px] md:text-[34px] font-bold text-[#17122B] leading-[1.2] tracking-tight'
                : 'text-[28px] md:text-[36px] font-bold text-[#17122B] leading-[1.2] tracking-tight'
            }
          >
            {isEn
              ? 'What happens in our 30-minute audit session?'
              : 'Apa yang Dibedah dalam 30 Menit?'}
          </h2>
          <p className="mt-3 text-[15.5px] md:text-[16px] text-[#5B5675] leading-[1.65]">
            {isEn
              ? 'Structured engineering diagnostics directly with co-founders Chesta Azka & Zeeshan—zero generic sales pitch and zero upfront obligation.'
              : 'Sesi bedah alur teknis terstruktur langsung bersama Chesta Azka dan Zeeshan—tanpa presentasi penjualan generik dan tanpa kewajiban kontrak.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {agendaCards.map((card, idx) => (
            <div
              key={card.timeframe}
              className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] shadow-[0_8px_24px_-16px_rgba(23,18,43,0.08)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFEAFB] text-[#5B32B8] font-mono text-[12px] font-semibold">
                    {card.timeframe}
                  </span>
                  <span className="font-mono text-[12px] text-[#5B5675]">
                    0{idx + 1}/03
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold text-[#17122B] leading-snug mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[14.5px] text-[#5B5675] leading-[1.65]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* BAGIAN B: CONFIGURATOR KONSULTASI WHATSAPP B2B */}
      <div className="p-6 sm:p-8 md:p-10 rounded-[24px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.18)] space-y-7">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mb-2">
            {isEn ? 'B2B WHATSAPP AUDIT CONFIGURATOR' : 'KONFIGURATOR KONSULTASI WHATSAPP B2B'}
          </p>
          <h3 className="text-[22px] md:text-[28px] font-bold text-[#17122B] leading-[1.25]">
            {isEn
              ? 'Configure your brief in 60 seconds (no login required)'
              : 'Susun kebutuhan perusahaan Anda dalam 60 detik (tanpa login)'}
          </h3>
          <p className="mt-2 text-[15px] text-[#5B5675] leading-[1.6]">
            {isEn
              ? 'Select your priority bottleneck and industry below. No form data is stored on any server—your structured brief opens directly in WhatsApp (+62 821-2544-7232).'
              : 'Pilih satu kendala utama dan jenis industri Anda di bawah. Sistem ini tidak menyimpan data ke server—ringkasan langsung dirangkai ke WhatsApp resmi (+62 821-2544-7232).'}
          </p>
        </div>

        {/* 1. Kendala Utama Selector */}
        <div className="space-y-3">
          <label className="block text-[14px] font-semibold text-[#17122B]">
            {isEn ? '1. Primary Operational Bottleneck' : '1. Pilih 1 Kendala Utama Operasional'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {NEED_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedNeed === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setSelectedNeed(option.key)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-[16px] border transition-all flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFFFF] border-[#6A3FD0] shadow-[0_6px_18px_-6px_rgba(106,63,208,0.22)] ring-1 ring-[#6A3FD0]'
                      : 'bg-[#FFFFFF]/80 border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/55 hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? 'bg-[#6A3FD0] text-[#FFFFFF] border-[#6A3FD0]'
                        : 'bg-[#EFEAFB] text-[#6A3FD0] border-[rgba(91,60,196,0.14)]'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-semibold text-[#17122B] leading-snug">
                      {isEn ? option.labelEn : option.labelId}
                    </div>
                    <div className="mt-1 text-[13px] text-[#5B5675] leading-snug">
                      {isEn ? option.subEn : option.subId}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Jenis Industri + Pilihan Cepat Kota */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-2.5">
            <label
              htmlFor={`${id}-company-input`}
              className="flex items-center gap-2 text-[14px] font-semibold text-[#17122B]"
            >
              <Building2 size={15} className="text-[#6A3FD0]" />
              <span>
                {isEn ? '2. Select Industry / Company Type' : '2. Pilih Jenis Industri / Bidang Usaha'}
              </span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_INDUSTRY_OPTIONS.map((ind) => {
                const label = isEn ? ind.labelEn : ind.labelId;
                const isSelected = companyField === label;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setCompanyField(label)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#6A3FD0] text-[#FFFFFF] border-[#6A3FD0]'
                        : 'bg-[#FFFFFF] text-[#17122B] border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] hover:text-[#6A3FD0]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <input
              id={`${id}-company-input`}
              type="text"
              value={companyField}
              onChange={(e) => setCompanyField(e.target.value)}
              placeholder={
                isEn
                  ? 'Or type your company / industry name...'
                  : 'Atau ketik nama perusahaan / bidang usaha Anda...'
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] text-[14px] text-[#17122B] placeholder:text-[#5B5675]/60 focus:outline-none focus:border-[#6A3FD0]"
            />
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#17122B]">
              <MapPin size={15} className="text-[#6A3FD0]" />
              <span>
                {isEn ? '3. Quick Location Selector' : '3. Pilihan Cepat Kota / Area'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_CITY_OPTIONS.map((city) => {
                const isActive = selectedCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#6A3FD0] text-[#FFFFFF] border-[#6A3FD0]'
                        : 'bg-[#FFFFFF] text-[#17122B] border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] hover:text-[#6A3FD0]'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. Preferensi Diskusi + Catatan Singkat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <span className="block text-[14px] font-semibold text-[#17122B]">
              {isEn ? '4. Discussion Format Preference' : '4. Preferensi Format Diskusi'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMeetingMode('online')}
                aria-pressed={meetingMode === 'online'}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  meetingMode === 'online'
                    ? 'bg-[#FFFFFF] border-[#6A3FD0] text-[#17122B] ring-1 ring-[#6A3FD0]'
                    : 'bg-[#FFFFFF]/80 border-[rgba(91,60,196,0.16)] text-[#5B5675] hover:border-[#6A3FD0]'
                }`}
              >
                <Video
                  size={16}
                  className={meetingMode === 'online' ? 'text-[#6A3FD0] shrink-0' : 'shrink-0'}
                />
                <span className="text-[13.5px] font-medium leading-snug">
                  Online via Google Meet / Video Call
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMeetingMode('in-person')}
                aria-pressed={meetingMode === 'in-person'}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  meetingMode === 'in-person'
                    ? 'bg-[#FFFFFF] border-[#6A3FD0] text-[#17122B] ring-1 ring-[#6A3FD0]'
                    : 'bg-[#FFFFFF]/80 border-[rgba(91,60,196,0.16)] text-[#5B5675] hover:border-[#6A3FD0]'
                }`}
              >
                <Users
                  size={16}
                  className={meetingMode === 'in-person' ? 'text-[#6A3FD0] shrink-0' : 'shrink-0'}
                />
                <span className="text-[13.5px] font-medium leading-snug">
                  {isEn
                    ? 'In-Person in BSD / South Tangerang'
                    : 'Tatap Muka di Area BSD / Tangerang Selatan'}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <label
              htmlFor={`${id}-notes-input`}
              className="block text-[14px] font-semibold text-[#17122B]"
            >
              {isEn ? '5. Operational Context' : '5. Ringkasan Kendala Operasional'}{' '}
              <span className="font-normal text-[#5B5675]">
                ({isEn ? 'optional' : 'opsional'})
              </span>
            </label>
            <input
              id={`${id}-notes-input`}
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isEn
                  ? 'e.g. Manual supplier invoice reconciliation or slow mobile catalog'
                  : 'Contoh: Rekap faktur pemasok masih manual atau katalog web lambat di ponsel'
              }
              className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] text-[14.5px] text-[#17122B] placeholder:text-[#5B5675]/60 focus:outline-none focus:border-[#6A3FD0]"
            />
          </div>
        </div>

        {/* Live Message Preview Box */}
        <div className="p-5 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {isEn ? 'LIVE WHATSAPP MESSAGE PREVIEW' : 'PRATINJAU PESAN WHATSAPP LANGSUNG'}
            </span>
            <button
              type="button"
              onClick={handleCopyPreview}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] text-[12px] font-medium text-[#6A3FD0] transition-colors cursor-pointer"
            >
              {copiedPreview ? (
                <>
                  <Check size={13} className="text-[#15803D]" />
                  <span className="text-[#15803D]">
                    {isEn ? 'Summary copied' : 'Ringkasan tersalin'}
                  </span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>{isEn ? 'Copy brief' : 'Salin ringkasan'}</span>
                </>
              )}
            </button>
          </div>
          <p className="text-[13.5px] text-[#17122B] font-mono leading-[1.65] whitespace-pre-line break-words">
            {previewMessage}
          </p>
        </div>

        {/* Footer Action Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[rgba(91,60,196,0.14)]">
          <div className="flex items-start sm:items-center gap-2.5 text-[13px] text-[#5B5675]">
            <ShieldCheck className="w-4 h-4 text-[#6A3FD0] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              {isEn
                ? 'Tailored to Business Scale · Scoped after free 30-minute audit · Zero server storage.'
                : 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit.'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener"
              onClick={handlePrimaryCtaClick}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#6A3FD0] hover:bg-[#5B32B8] text-[#FFFFFF] text-[15px] font-medium shadow-[0_8px_20px_-4px_rgba(106,63,208,0.28)] transition-colors cursor-pointer"
            >
              <MessageCircle size={17} />
              <span>
                {isEn
                  ? 'Consult Your Needs on WhatsApp'
                  : 'Konsultasi Kebutuhan via WhatsApp'}
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Bridge Modal */}
      <WhatsAppDesktopBridge
        isOpen={bridgeOpen}
        onClose={() => setBridgeOpen(false)}
        waUrl={waUrl}
        briefSummary={previewMessage}
        locale={locale}
        onOpenWhatsApp={() =>
          trackWaClick({
            page: resolvedContextPage,
            locale,
            context: `desktop_bridge_${selectedNeed}`,
          })
        }
      />
    </div>
  );
};

export default WhatsAppAuditConfigurator;
