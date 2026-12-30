import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Code2,
  FileCheck2,
  FileWarning,
  Gauge,
  MessageCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { Card, Badge } from '../ui/DesignSystem';
import { buildWhatsAppLink, WHATSAPP_NUMBER } from '../../lib/whatsapp';
import { trackWaClick } from '../../lib/analytics';
import { getCurrentPath, trackAnalyticsEvent } from '../../lib/analytics/trackAnalyticsEvent';
import WhatsAppDesktopBridge, {
  isDesktopViewport,
} from '../molecules/WhatsAppDesktopBridge';

export type SandboxServiceSlug =
  | 'ai-agent'
  | 'otomasi-workflow'
  | 'pembuatan-website';

export type SandboxTab = 'sop-compare' | 'hitl' | 'calculator';

export interface B2BProofSandboxProps {
  serviceSlug: SandboxServiceSlug;
  isEn: boolean;
  initialTab?: SandboxTab;
  onRequestWhatsAppBridge?: (
    waUrl: string,
    briefSummary: string,
    contextTitle: string
  ) => void;
}

type InvoiceSampleId = 'normal' | 'discrepancy';
type SopScenarioId = 'after_hours' | 'off_sop_discount' | 'sensitive_complaint';
type DailyVolumeOption = '20' | '50' | '100+';
type WebSpeedOption = 'slow_4_6s' | 'target_sub_2s';

interface SopCompareScenario {
  id: SopScenarioId;
  shortLabelId: string;
  shortLabelEn: string;
  timestamp: string;
  customerMessageId: string;
  customerMessageEn: string;
  rigidBotReplyId: string;
  rigidBotReplyEn: string;
  rigidBotFailureId: string;
  rigidBotFailureEn: string;
  aiAgentReplyId: string;
  aiAgentReplyEn: string;
  guardrailBadgeId: string;
  guardrailBadgeEn: string;
  actionLogId: string;
  actionLogEn: string;
  isHardStop: boolean;
}

const SOP_COMPARE_SCENARIOS: readonly SopCompareScenario[] = [
  {
    id: 'after_hours',
    shortLabelId: '1. Tanya Jadwal & Syarat Jam 22.00',
    shortLabelEn: '1. Schedule & Prerequisites at 10 PM',
    timestamp: '22:14 WIB',
    customerMessageId:
      'Malam kak, untuk besok sore sekitar jam 16.00 apakah masih ada slot kosong? Dan sebelum datang apakah ada syarat persiapan khusus?',
    customerMessageEn:
      'Hi, do you still have an open slot tomorrow around 4:00 PM? Also, are there any preparation prerequisites before arriving?',
    rigidBotReplyId:
      'Maaf, pesan Anda tidak dikenali. Silakan ketik angka:\n1. Info Alamat\n2. Jam Operasional\n3. Hubungi Admin (aktif pukul 09.00–17.00)',
    rigidBotReplyEn:
      'Sorry, your message was not recognized. Please reply with a number:\n1. Address\n2. Office Hours\n3. Contact Admin (09:00–17:00)',
    rigidBotFailureId:
      'Gagal membaca pertanyaan natural. Calon klien harus menunggu sampai besok pagi dan berisiko berpindah ke kompetitor.',
    rigidBotFailureEn:
      'Fails to parse natural questions. Prospect waits until morning and risks booking with a faster competitor.',
    aiAgentReplyId:
      'Selamat malam. Berdasarkan kalender layanan resmi, besok tersedia slot pukul 16.00 dan 16.30 WIB. Sesuai SOP persiapan layanan, mohon hadir 10 menit sebelumnya dan membawa identitas atau catatan kebutuhan awal. Apakah ingin saya kunci slot pukul 16.00 atas nama Anda?',
    aiAgentReplyEn:
      'Good evening. Checking our live service calendar, tomorrow has open slots at 4:00 PM and 4:30 PM WIB. Per our official preparation SOP, please arrive 10 minutes early with your ID and initial notes. Would you like me to reserve the 4:00 PM slot under your name?',
    guardrailBadgeId: 'SOP-LOCKED · KALENDER TERVALIDASI',
    guardrailBadgeEn: 'SOP-LOCKED · LIVE CALENDAR CHECK',
    actionLogId:
      'Tool checkCalendarSlot(tomorrow, 16:00) -> 2 slot valid | Rujukan: SOP-Persiapan-Layanan v2 | Zero halusinasi.',
    actionLogEn:
      'Tool checkCalendarSlot(tomorrow, 16:00) -> 2 valid slots | Source: Service-Prep-SOP v2 | Zero hallucination.',
    isHardStop: false,
  },
  {
    id: 'off_sop_discount',
    shortLabelId: '2. Minta Diskon Khusus di Luar SOP',
    shortLabelEn: '2. Custom Discount Outside Official SOP',
    timestamp: '14:32 WIB',
    customerMessageId:
      'Kalau kami langsung pesan paket untuk 3 cabang bulan ini, bisa dikasih potongan khusus 30% dan ubah termin bayar di belakang semua?',
    customerMessageEn:
      'If we book for 3 branches this month, can you give us a special 30% discount and shift full payment to post-delivery?',
    rigidBotReplyId:
      'Terima kasih telah menghubungi kami! Untuk promo terbaru silakan klik menu 2, atau tunggu admin membalas saat jam sibuk selesai.',
    rigidBotReplyEn:
      'Thank you for messaging us! Reply 2 for general promos, or wait until an admin finishes the current queue.',
    rigidBotFailureId:
      'Tidak bisa membedakan permintaan negosiasi B2B bernilai tinggi vs chat biasa; atau pada bot AI tanpa guardrail justru berisiko mengiyakan diskon palsu.',
    rigidBotFailureEn:
      'Cannot distinguish high-value B2B negotiation from routine chat—while an unguarded AI bot risks agreeing to unauthorized discounts.',
    aiAgentReplyId:
      'Terima kasih atas ketertarikannya untuk kebutuhan 3 cabang. Sesuai kebijakan resmi perusahaan, penyesuaian ruang lingkup multi-cabang maupun skema termin khusus hanya ditetapkan melalui peninjauan tim operasional kami. Saya sudah meneruskan ringkasan permintaan Anda agar tim kami segera menghubungi Anda langsung.',
    aiAgentReplyEn:
      'Thank you for your interest across 3 branches. Under official company policy, custom multi-branch commercial terms are reviewed directly by our operations leads. I have escalated your structured brief so our team can follow up directly.',
    guardrailBadgeId: 'TOLAK SOPAN SESUAI SOP · ESKALASI MANUSIA',
    guardrailBadgeEn: 'SOP POLICY REFUSAL · HUMAN ESCALATION',
    actionLogId:
      'Rule commercial_negotiation_guardrail -> Tolak janji diskon sepihak | Trigger notifyHumanSales(priority=HIGH, branches=3).',
    actionLogEn:
      'Rule commercial_negotiation_guardrail -> Blocked unauthorized discount | Triggered notifyHumanSales(priority=HIGH, branches=3).',
    isHardStop: true,
  },
  {
    id: 'sensitive_complaint',
    shortLabelId: '3. Keluhan / Ubah Transaksi Sensitif',
    shortLabelEn: '3. Complaint / Sensitive Revision',
    timestamp: '11:08 WIB',
    customerMessageId:
      'Halo, pengiriman kemarin untuk PO-0894 jumlah dusnya kurang 4 karton dan tolong revisi invoice sebelum kami proses transfer.',
    customerMessageEn:
      'Hello, yesterday delivery for PO-0894 arrived 4 cartons short—please revise our invoice before we process payment.',
    rigidBotReplyId:
      'Untuk cek status pesanan ketik: CEK [Nomor Resi]. Mohon maaf jika terjadi ketidaknyamanan.',
    rigidBotReplyEn:
      'To check order status type: TRACK [Order ID]. We apologize for any inconvenience.',
    rigidBotFailureId:
      'Membuat pelanggan kesal dengan balasan template kaku; admin tetap harus menggali ulang nomor PO dan rincian selisih dari nol.',
    rigidBotFailureEn:
      'Frustrates an urgent client with a template loop; admin still has to re-collect PO numbers and discrepancy details from scratch.',
    aiAgentReplyId:
      'Mohon maaf atas kekurangan 4 karton pada pengiriman PO-0894. Untuk keamanan verifikasi barang dan revisi invoice, saya menghentikan balasan otomatis di sini dan langsung menyerahkan laporan terstruktur ini ke staf operasional kami agar segera ditindaklanjuti.',
    aiAgentReplyEn:
      'We apologize for the 4-carton shortage on PO-0894. For delivery verification and invoice revision safety, automated replies are paused here and your structured ticket has been handed directly to our operations coordinator.',
    guardrailBadgeId: 'HARD STOP · HUMAN-IN-THE-LOOP AKTIF',
    guardrailBadgeEn: 'HARD STOP · HUMAN-IN-THE-LOOP ACTIVE',
    actionLogId:
      'HITL Hard Stop aktif | Auto-reply dibekukan | Ringkasan siap tindak lanjut ke Admin: PO-0894, selisih -4 karton, butuh revisi invoice.',
    actionLogEn:
      'HITL Hard Stop engaged | Auto-reply paused | Admin handoff summary ready: PO-0894, -4 cartons shortage, invoice revision required.',
    isHardStop: true,
  },
];

interface ExtractedLineItem {
  sku: string;
  itemId: string;
  itemEn: string;
  poQty: number;
  invoiceQty: number;
  unit: string;
  poRateIndex: number;
  invoiceRateIndex: number;
  status: 'MATCH' | 'QTY_MISMATCH' | 'PRICE_MISMATCH';
}

interface InvoiceSample {
  id: InvoiceSampleId;
  docNumber: string;
  poNumber: string;
  vendorId: string;
  vendorEn: string;
  date: string;
  labelId: string;
  labelEn: string;
  subtitleId: string;
  subtitleEn: string;
  guardrailStatus: 'PASS' | 'BLOCKED_DISCREPANCY';
  discrepancyCount: number;
  alertSummaryId: string;
  alertSummaryEn: string;
  items: ExtractedLineItem[];
}

const INVOICE_SAMPLES: Record<InvoiceSampleId, InvoiceSample> = {
  normal: {
    id: 'normal',
    docNumber: 'INV-MKI-2026-0418',
    poNumber: 'PO-B2B-2026-0891',
    vendorId: 'PT Mitra Kemasan Industri — Serpong',
    vendorEn: 'PT Mitra Kemasan Industri — Serpong',
    date: '2026-12-10',
    labelId: 'Faktur Normal (Sesuai PO)',
    labelEn: 'Normal Invoice (Matches PO)',
    subtitleId: '0 selisih kuantitas & indeks satuan',
    subtitleEn: '0 quantity & unit index discrepancies',
    guardrailStatus: 'PASS',
    discrepancyCount: 0,
    alertSummaryId:
      'Semua baris faktur cocok 100% dengan Purchase Order. Menunggu konfirmasi Human-in-the-Loop sebelum dicatat ke pembukuan.',
    alertSummaryEn:
      'All invoice line items match the Purchase Order 100%. Ready for Human-in-the-Loop confirmation before bookkeeping write.',
    items: [
      {
        sku: 'BOX-COR-40',
        itemId: 'Karton Corrugated Double Wall 40x30',
        itemEn: 'Double-Wall Corrugated Carton 40x30',
        poQty: 120,
        invoiceQty: 120,
        unit: 'pack',
        poRateIndex: 100.0,
        invoiceRateIndex: 100.0,
        status: 'MATCH',
      },
      {
        sku: 'LBL-THM-100',
        itemId: 'Label Thermal Pengiriman 100x150mm',
        itemEn: 'Thermal Shipping Label 100x150mm',
        poQty: 45,
        invoiceQty: 45,
        unit: 'roll',
        poRateIndex: 100.0,
        invoiceRateIndex: 100.0,
        status: 'MATCH',
      },
      {
        sku: 'STR-WRP-50',
        itemId: 'Stretch Film Gudang Industrial 50cm',
        itemEn: 'Industrial Warehouse Stretch Film 50cm',
        poQty: 30,
        invoiceQty: 30,
        unit: 'roll',
        poRateIndex: 100.0,
        invoiceRateIndex: 100.0,
        status: 'MATCH',
      },
    ],
  },
  discrepancy: {
    id: 'discrepancy',
    docNumber: 'INV-SBK-2026-0419',
    poNumber: 'PO-B2B-2026-0894',
    vendorId: 'CV Sumber Komponen Komersial — Alam Sutera',
    vendorEn: 'CV Sumber Komponen Komersial — Alam Sutera',
    date: '2026-12-11',
    labelId: 'Faktur Selisih Harga/Kuantitas',
    labelEn: 'Price/Quantity Discrepancy Invoice',
    subtitleId: '2 anomali terdeteksi oleh guardrail deterministik',
    subtitleEn: '2 anomalies caught by deterministic guardrail',
    guardrailStatus: 'BLOCKED_DISCREPANCY',
    discrepancyCount: 2,
    alertSummaryId:
      'Peringatan Deterministik: Ditemukan selisih kuantitas (+6 unit pada SKU-ALM-12) dan kenaikan indeks satuan (+12.5% pada SKU-VLV-08) terhadap PO-B2B-2026-0894. Penulisan otomatis diblokir sampai ditinjau tim keuangan.',
    alertSummaryEn:
      'Deterministic Alert: Detected quantity mismatch (+6 units on SKU-ALM-12) and unit rate variance (+12.5% on SKU-VLV-08) against PO-B2B-2026-0894. Automatic ledger write is blocked pending finance review.',
    items: [
      {
        sku: 'SKU-ALM-12',
        itemId: 'Profil Aluminium Komersial 12mm',
        itemEn: 'Commercial Aluminum Profile 12mm',
        poQty: 40,
        invoiceQty: 46,
        unit: 'batang',
        poRateIndex: 100.0,
        invoiceRateIndex: 100.0,
        status: 'QTY_MISMATCH',
      },
      {
        sku: 'SKU-VLV-08',
        itemId: 'Katup Tekanan Pendingin Grade-B',
        itemEn: 'Cold-Chain Pressure Valve Grade-B',
        poQty: 24,
        invoiceQty: 24,
        unit: 'unit',
        poRateIndex: 100.0,
        invoiceRateIndex: 112.5,
        status: 'PRICE_MISMATCH',
      },
      {
        sku: 'SKU-GSK-04',
        itemId: 'Seal Gasket Karet Industrial 4mm',
        itemEn: 'Industrial Rubber Gasket Seal 4mm',
        poQty: 80,
        invoiceQty: 80,
        unit: 'pcs',
        poRateIndex: 100.0,
        invoiceRateIndex: 100.0,
        status: 'MATCH',
      },
    ],
  },
};

const VOLUME_METRICS: Record<
  DailyVolumeOption,
  {
    labelId: string;
    labelEn: string;
    monthlyHoursSaved: number;
    monthlyTasks: string;
    reworkDropId: string;
    reworkDropEn: string;
  }
> = {
  '20': {
    labelId: '20 dokumen / chat per hari',
    labelEn: '20 documents / chats per day',
    monthlyHoursSaved: 33,
    monthlyTasks: '~440',
    reworkDropId: 'Mengurangi input manual berulang pada 1–2 staf admin',
    reworkDropEn: 'Cuts repetitive manual entry across 1–2 admin staff',
  },
  '50': {
    labelId: '50 dokumen / chat per hari',
    labelEn: '50 documents / chats per day',
    monthlyHoursSaved: 82,
    monthlyTasks: '~1.100',
    reworkDropId: 'Membebaskan kapasitas setara setengah tenaga kerja admin per bulan',
    reworkDropEn: 'Reclaims roughly half an admin FTE capacity every month',
  },
  '100+': {
    labelId: '100+ dokumen / chat per hari',
    labelEn: '100+ documents / chats per day',
    monthlyHoursSaved: 168,
    monthlyTasks: '2.200+',
    reworkDropId: 'Mencegah bottleneck rekonsiliasi & keterlambatan respons prospek B2B',
    reworkDropEn: 'Eliminates reconciliation bottlenecks & slow B2B lead response',
  },
};

export const B2BProofSandbox: React.FC<B2BProofSandboxProps> = ({
  serviceSlug,
  isEn,
  initialTab,
  onRequestWhatsAppBridge,
}) => {
  const resolveDefaultTab = (slug: SandboxServiceSlug, explicit?: SandboxTab): SandboxTab => {
    if (explicit) return explicit;
    if (slug === 'ai-agent') return 'sop-compare';
    if (slug === 'pembuatan-website') return 'calculator';
    return 'hitl';
  };

  const [activeTab, setActiveTab] = useState<SandboxTab>(() =>
    resolveDefaultTab(serviceSlug, initialTab)
  );
  const [selectedSopScenarioId, setSelectedSopScenarioId] =
    useState<SopScenarioId>('after_hours');
  const [selectedSample, setSelectedSample] =
    useState<InvoiceSampleId>('discrepancy');
  const [viewMode, setViewMode] = useState<'table' | 'json'>('table');
  const [supervisorVerified, setSupervisorVerified] = useState(false);
  const [hitlDecision, setHitlDecision] = useState<
    Record<InvoiceSampleId, 'pending' | 'approved' | 'held'>
  >({
    normal: 'pending',
    discrepancy: 'pending',
  });

  // Tab B state
  const [dailyVolume, setDailyVolume] = useState<DailyVolumeOption>('50');
  const [webSpeed, setWebSpeed] = useState<WebSpeedOption>('slow_4_6s');

  // Local fallback desktop bridge state if parent didn't pass handler
  const [localBridgeOpen, setLocalBridgeOpen] = useState(false);

  useEffect(() => {
    setActiveTab(resolveDefaultTab(serviceSlug, initialTab));
  }, [serviceSlug, initialTab]);

  const activeSopScenario = useMemo(
    () =>
      SOP_COMPARE_SCENARIOS.find((s) => s.id === selectedSopScenarioId) ||
      SOP_COMPARE_SCENARIOS[0],
    [selectedSopScenarioId]
  );

  const sopSandboxWaUrl = useMemo(
    () =>
      buildWhatsAppLink(
        {
          type: 'custom',
          message: isEn
            ? `Hello Chesta & Zeeshan, I tested the SOP-Locked AI Agent vs FAQ Chatbot sandbox ("${activeSopScenario.shortLabelEn}") on chestaa.com and would like to schedule a Free 30-Minute Audit for our WhatsApp workflow.`
            : `Halo Chesta & Zeeshan, saya baru mencoba simulasi AI Agent Terkunci SOP vs Chatbot FAQ ("${activeSopScenario.shortLabelId}") di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk alur WhatsApp bisnis kami.`,
        },
        isEn ? 'en' : 'id'
      ),
    [activeSopScenario, isEn]
  );

  const currentSample = INVOICE_SAMPLES[selectedSample];
  const currentDecision = hitlDecision[selectedSample];
  const isDiscrepancy = currentSample.guardrailStatus === 'BLOCKED_DISCREPANCY';
  const canApprove = !isDiscrepancy || supervisorVerified;

  const structuredJsonPreview = useMemo(() => {
    return JSON.stringify(
      {
        documentNumber: currentSample.docNumber,
        referencePO: currentSample.poNumber,
        vendor: isEn ? currentSample.vendorEn : currentSample.vendorId,
        documentDate: currentSample.date,
        guardrailCheck: {
          engine: 'deterministic-po-matcher-v2',
          status: currentSample.guardrailStatus,
          discrepanciesFound: currentSample.discrepancyCount,
          autoPostPermitted: false,
          humanInTheLoopRequired: true,
        },
        lineItems: currentSample.items.map((item) => ({
          sku: item.sku,
          poQty: item.poQty,
          invoiceQty: item.invoiceQty,
          poRateIndex: item.poRateIndex,
          invoiceRateIndex: item.invoiceRateIndex,
          verification: item.status,
        })),
      },
      null,
      2
    );
  }, [currentSample, isEn]);

  const selectedMetrics = VOLUME_METRICS[dailyVolume];
  const webBonusHours = webSpeed === 'slow_4_6s' ? 14 : 0;
  const totalEstimatedHours = selectedMetrics.monthlyHoursSaved + webBonusHours;

  const calculatorWaBrief = useMemo(() => {
    const speedLabelId =
      webSpeed === 'slow_4_6s'
        ? '4–6 detik (Template Berat — perlu migrasi ke target <2 detik)'
        : 'Sudah <2 detik (fokus penguatan Internal AI & otomasi SOP)';
    const speedLabelEn =
      webSpeed === 'slow_4_6s'
        ? '4–6 seconds (Heavy Template — migrating toward <2s target)'
        : 'Already <2 seconds (focusing on Internal AI & SOP automation)';

    if (isEn) {
      return [
        'Hello Chesta Azka & Zeeshan (chestaadotcom),',
        'I completed the Interactive B2B Proof Sandbox and would like to schedule a Free 30-Minute Audit.',
        '',
        'Simulation Summary:',
        `- Daily admin/chat volume: ${selectedMetrics.labelEn}`,
        `- Current mobile website speed: ${speedLabelEn}`,
        `- Estimated admin time reclaimed: ~${totalEstimatedHours} hours/month (design target)`,
        '- Commercial model: Tailored to Business Scale (scoped after a free 30-minute audit)',
      ].join('\n');
    }

    return [
      'Halo Chesta Azka & Zeeshan (chestaadotcom),',
      'Saya baru mencoba Interactive B2B Proof Sandbox dan ingin menjadwalkan Audit Gratis 30 Menit.',
      '',
      'Ringkasan Hasil Simulasi:',
      `- Volume dokumen/chat harian: ${selectedMetrics.labelId}`,
      `- Kondisi kecepatan mobile website: ${speedLabelId}`,
      `- Estimasi penghematan jam kerja admin: ~${totalEstimatedHours} jam/bulan (target desain)`,
      '- Skema proyek: Solusi Terukur Sesuai Skala Bisnis (dihitung sesuai ruang lingkup setelah audit gratis 30 menit)',
    ].join('\n');
  }, [isEn, selectedMetrics, totalEstimatedHours, webSpeed]);

  const calculatorWaUrl = useMemo(
    () =>
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(calculatorWaBrief)}`,
    [calculatorWaBrief]
  );

  const handleCalculatorCtaClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    trackWaClick('service', `sandbox_${serviceSlug}_${activeTab}`, isEn ? 'en' : 'id');
    if (isDesktopViewport()) {
      e.preventDefault();
      const modalTitle = isEn
        ? 'Book Your Free 30-Minute B2B Audit'
        : 'Jadwalkan Audit Gratis 30 Menit Bersama Tim chestaadotcom';
      if (onRequestWhatsAppBridge) {
        onRequestWhatsAppBridge(calculatorWaUrl, calculatorWaBrief, modalTitle);
      } else {
        setLocalBridgeOpen(true);
      }
    }
  };

  const handleApproveHitl = () => {
    if (!canApprove) return;
    setHitlDecision((prev) => ({ ...prev, [selectedSample]: 'approved' }));
  };

  const handleHoldHitl = () => {
    setHitlDecision((prev) => ({ ...prev, [selectedSample]: 'held' }));
  };

  const handleResetHitl = () => {
    setHitlDecision((prev) => ({ ...prev, [selectedSample]: 'pending' }));
    setSupervisorVerified(false);
  };

  return (
    <div id="b2b-proof-sandbox" className="mt-10 scroll-mt-28">
      <Card
        variant="white"
        padding="lg"
        className="border-[rgba(91,60,196,0.18)] shadow-[0_12px_32px_rgba(23,18,43,0.05)] space-y-6"
      >
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[rgba(91,60,196,0.14)]">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="tint">
                {isEn ? 'INTERACTIVE B2B PROOF SANDBOX' : 'SIMULASI INTERAKTIF B2B'}
              </Badge>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5B5675]">
                {isEn ? '100% Deterministic · Client-Side Preview' : '100% Deterministik · Uji Langsung di Browser'}
              </span>
            </div>
            <h3 className="text-[21px] md:text-[24px] font-bold text-[#17122B] leading-[1.3]">
              {isEn
                ? 'Test SOP-Locked AI Agent vs FAQ Chatbot & HITL Guardrails'
                : 'Uji AI Agent Terkunci SOP vs Chatbot FAQ & Guardrails HITL'}
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#5B5675] leading-[1.65]">
              {isEn
                ? 'Compare side-by-side how an SOP-locked WhatsApp AI Agent with human-in-the-loop stops behaves against a rigid menu bot, or inspect deterministic invoice validation.'
                : 'Bandingkan langsung respons AI Agent WhatsApp terkunci SOP + human-in-the-loop melawan chatbot FAQ kaku pada 3 skenario lapangan bisnis Indonesia.'}
            </p>
          </div>

          {/* 3-Tab Switcher */}
          <div
            role="tablist"
            aria-label={isEn ? 'B2B Proof Sandbox Tabs' : 'Tab Simulasi B2B'}
            className="inline-flex flex-wrap gap-1.5 bg-[#F8F6FE] p-1.5 rounded-full border border-[rgba(91,60,196,0.14)] self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'sop-compare'}
              onClick={() => setActiveTab('sop-compare')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                activeTab === 'sop-compare'
                  ? 'bg-[#6A3FD0] text-[#FFFFFF] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                  : 'text-[#5B5675] hover:text-[#17122B]'
              }`}
            >
              <MessageCircle size={14} />
              <span>
                {isEn ? 'AI Agent vs FAQ Bot' : 'AI Agent SOP vs Bot FAQ'}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hitl'}
              onClick={() => setActiveTab('hitl')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                activeTab === 'hitl'
                  ? 'bg-[#6A3FD0] text-[#FFFFFF] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                  : 'text-[#5B5675] hover:text-[#17122B]'
              }`}
            >
              <ShieldCheck size={14} />
              <span>
                {isEn ? 'Invoice HITL Check' : 'Validasi Faktur (HITL)'}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calculator'}
              onClick={() => setActiveTab('calculator')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-[#6A3FD0] text-[#FFFFFF] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                  : 'text-[#5B5675] hover:text-[#17122B]'
              }`}
            >
              <Calculator size={14} />
              <span>
                {isEn ? 'Ops Impact' : 'Dampak Web <2 Detik'}
              </span>
            </button>
          </div>
        </div>

        {/* =====================================================
            TAB 0: SOP-LOCKED AI AGENT VS RIGID FAQ CHATBOT (3 SCENARIOS)
            ===================================================== */}
        {activeTab === 'sop-compare' && (
          <div className="space-y-5">
            {/* 3 Instant Clickable Scenarios */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SOP_COMPARE_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === activeSopScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => {
                      setSelectedSopScenarioId(scenario.id);
                      trackAnalyticsEvent('sandbox_scenario_click', {
                        scenario: scenario.id,
                        path: getCurrentPath(),
                      });
                    }}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-[16px] border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] ring-1 ring-[#6A3FD0] shadow-[0_6px_16px_-6px_rgba(106,63,208,0.22)]'
                        : 'bg-[#FFFFFF] border-[#EFEAFB] hover:border-[#6A3FD0]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] font-semibold text-[#6A3FD0]">
                        {scenario.timestamp}
                      </span>
                      {scenario.isHardStop && (
                        <span className="px-2 py-0.5 rounded-full bg-[#EFEAFB] text-[#6A3FD0] font-mono text-[10px] font-semibold">
                          HITL
                        </span>
                      )}
                    </div>
                    <p className="text-[13.5px] font-bold text-[#17122B] leading-snug">
                      {isEn ? scenario.shortLabelEn : scenario.shortLabelId}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Incoming Customer WhatsApp Bubble */}
            <div className="p-4 sm:p-5 rounded-[16px] bg-[#F8F6FE] border border-[#EFEAFB] space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5B5675]">
                {isEn
                  ? `INCOMING WHATSAPP MESSAGE · ${activeSopScenario.timestamp}`
                  : `PESAN WHATSAPP MASUK DARI PELANGGAN · ${activeSopScenario.timestamp}`}
              </p>
              <p className="text-[14.5px] sm:text-[15px] font-medium text-[#17122B] leading-[1.6]">
                &ldquo;{isEn ? activeSopScenario.customerMessageEn : activeSopScenario.customerMessageId}&rdquo;
              </p>
            </div>

            {/* Side-by-Side Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* Left: Rigid FAQ Chatbot */}
              <div className="p-5 rounded-[18px] bg-[#FFFFFF] border border-[#EFEAFB] flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFEAFB]">
                    <span className="text-[14px] font-bold text-[#17122B] inline-flex items-center gap-2">
                      <AlertTriangle size={15} className="text-[#DC2626]" />
                      <span>{isEn ? 'Rigid FAQ Chatbot' : 'Chatbot FAQ Kaku'}</span>
                    </span>
                    <span className="font-mono text-[10.5px] uppercase px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#991B1B] font-semibold">
                      {isEn ? 'MENU TREE ONLY' : 'MENU TOMBOL STATIS'}
                    </span>
                  </div>
                  <div className="p-4 rounded-[14px] bg-[#F8F6FE] border border-[#EFEAFB] text-[13.5px] text-[#5B5675] leading-[1.65] whitespace-pre-line">
                    {isEn ? activeSopScenario.rigidBotReplyEn : activeSopScenario.rigidBotReplyId}
                  </div>
                </div>
                <p className="text-[12.5px] text-[#991B1B] bg-[#FEF2F2] border border-[#DC2626]/20 rounded-[12px] p-3 leading-[1.55]">
                  <strong>{isEn ? 'Operational Impact:' : 'Dampak Lapangan:'}</strong>{' '}
                  {isEn ? activeSopScenario.rigidBotFailureEn : activeSopScenario.rigidBotFailureId}
                </p>
              </div>

              {/* Right: SOP-Locked AI Agent chestaadotcom */}
              <div className="p-5 rounded-[18px] bg-[#F8F6FE] border-2 border-[#6A3FD0]/35 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EFEAFB]">
                    <span className="text-[14px] font-bold text-[#17122B] inline-flex items-center gap-2">
                      <ShieldCheck size={15} className="text-[#6A3FD0]" />
                      <span>
                        {isEn
                          ? 'SOP-Locked AI Agent (chestaadotcom)'
                          : 'AI Agent Terkunci SOP (chestaadotcom)'}
                      </span>
                    </span>
                    <span className="font-mono text-[10.5px] uppercase px-2.5 py-0.5 rounded-full bg-[#EFEAFB] text-[#6A3FD0] font-semibold">
                      {isEn ? activeSopScenario.guardrailBadgeEn : activeSopScenario.guardrailBadgeId}
                    </span>
                  </div>
                  <div className="p-4 rounded-[14px] bg-[#FFFFFF] border border-[#EFEAFB] text-[13.5px] text-[#17122B] leading-[1.65]">
                    {isEn ? activeSopScenario.aiAgentReplyEn : activeSopScenario.aiAgentReplyId}
                  </div>
                </div>
                <div className="p-3 rounded-[12px] bg-[#FFFFFF] border border-[#6A3FD0]/20 font-mono text-[11.5px] text-[#5B5675] leading-[1.55]">
                  <span className="text-[#6A3FD0] font-semibold">[GUARDRAIL LOG] </span>
                  {isEn ? activeSopScenario.actionLogEn : activeSopScenario.actionLogId}
                </div>
              </div>
            </div>

            {/* Sandbox CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#EFEAFB]">
              <p className="text-[13px] text-[#5B5675]">
                {isEn
                  ? 'Every guardrail rule is locked to your official company SOP and reviewed directly with Chesta Azka & Zeeshan.'
                  : 'Seluruh aturan guardrail dikunci pada SOP resmi bisnis Anda dan dirancang langsung bersama Chesta Azka & Zeeshan.'}
              </p>
              <a
                href={sopSandboxWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWaClick('service', `sandbox_sop_${activeSopScenario.id}`, isEn ? 'en' : 'id');
                  trackAnalyticsEvent('wa_cta_click', {
                    source: `sandbox_sop_${activeSopScenario.id}`,
                    path: getCurrentPath(),
                  });
                }}
                className="inline-flex items-center justify-center gap-2 shrink-0 min-h-[44px] px-5 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] text-[13.5px] font-semibold transition-colors"
              >
                <MessageCircle size={15} />
                <span>
                  {isEn
                    ? 'Test Your SOP in a Free 30-Min Audit'
                    : 'Uji SOP Bisnis Anda di Audit Gratis 30 Menit'}
                </span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB A: INTERNAL AI — INVOICE EXTRACTION & HITL GUARDRAILS
            ===================================================== */}
        {activeTab === 'hitl' && (
          <div className="space-y-5">
            {/* Sample Selector + View Toggle */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                {(['normal', 'discrepancy'] as InvoiceSampleId[]).map((id) => {
                  const sample = INVOICE_SAMPLES[id];
                  const isActive = selectedSample === id;
                  const isWarn = id === 'discrepancy';
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setSelectedSample(id);
                        setSupervisorVerified(false);
                        trackAnalyticsEvent('sandbox_scenario_click', {
                          scenario: `invoice_${id}`,
                          path: getCurrentPath(),
                        });
                      }}
                      className={`text-left p-4 rounded-[16px] border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F8F6FE] border-[#6A3FD0] shadow-[0_4px_14px_rgba(106,63,208,0.1)]'
                          : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#17122B]">
                          {isWarn ? (
                            <FileWarning size={16} className="text-[#DC2626]" />
                          ) : (
                            <FileCheck2 size={16} className="text-[#15803D]" />
                          )}
                          <span>{isEn ? sample.labelEn : sample.labelId}</span>
                        </span>
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#EFEAFB] text-[#6A3FD0] font-semibold">
                          {sample.docNumber}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-[#5B5675]">
                        {isEn ? sample.subtitleEn : sample.subtitleId}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1 bg-[#F8F6FE] p-1 rounded-full border border-[rgba(91,60,196,0.14)] self-start">
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-[#FFFFFF] text-[#17122B] shadow-xs'
                      : 'text-[#5B5675] hover:text-[#17122B]'
                  }`}
                >
                  <Table2 size={13} />
                  <span>{isEn ? 'Structured Table' : 'Tabel Terstruktur'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('json')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    viewMode === 'json'
                      ? 'bg-[#FFFFFF] text-[#17122B] shadow-xs'
                      : 'text-[#5B5675] hover:text-[#17122B]'
                  }`}
                >
                  <Code2 size={13} />
                  <span>JSON</span>
                </button>
              </div>
            </div>

            {/* Deterministic Guardrail Alert Banner */}
            <div
              className={`rounded-[16px] p-4 border flex items-start gap-3 ${
                isDiscrepancy
                  ? 'bg-[#FEF2F2] border-[#DC2626]/35 text-[#991B1B]'
                  : 'bg-[#F0FDF4] border-[#16A34A]/30 text-[#166534]'
              }`}
              role="status"
            >
              {isDiscrepancy ? (
                <ShieldAlert size={20} className="text-[#DC2626] shrink-0 mt-0.5" />
              ) : (
                <ShieldCheck size={20} className="text-[#16A34A] shrink-0 mt-0.5" />
              )}
              <div className="space-y-1 text-[13.5px] leading-[1.6]">
                <p className="font-bold">
                  {isDiscrepancy
                    ? isEn
                      ? `DETERMINISTIC GUARDRAIL TRIGGERED (${currentSample.discrepancyCount} PO Discrepancies)`
                      : `PERINGATAN GUARDRAIL DETERMINISTIK (${currentSample.discrepancyCount} Selisih Terhadap PO)`
                    : isEn
                      ? 'PO VERIFICATION PASSED (0 Discrepancies Detected)'
                      : 'VERIFIKASI PO LOLOS (0 Selisih Terdeteksi)'}
                </p>
                <p>{isEn ? currentSample.alertSummaryEn : currentSample.alertSummaryId}</p>
              </div>
            </div>

            {/* Extracted Metadata Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-[12px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.12)] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#5B5675]">
                  {isEn ? 'Supplier' : 'Pemasok'}
                </p>
                <p className="text-[13.5px] font-semibold text-[#17122B] mt-0.5">
                  {isEn ? currentSample.vendorEn : currentSample.vendorId}
                </p>
              </div>
              <div className="rounded-[12px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.12)] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#5B5675]">
                  {isEn ? 'Invoice / PO Ref' : 'Nomor Faktur / PO'}
                </p>
                <p className="font-mono text-[13px] font-semibold text-[#17122B] mt-0.5">
                  {currentSample.docNumber} · {currentSample.poNumber}
                </p>
              </div>
              <div className="rounded-[12px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.12)] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#5B5675]">
                  {isEn ? 'Auto-Write Policy' : 'Kebijakan Penulisan'}
                </p>
                <p className="text-[13.5px] font-semibold text-[#6A3FD0] mt-0.5">
                  {isEn ? 'Human-in-the-Loop Mandatory' : 'Wajib Tinjauan Manusia (HITL)'}
                </p>
              </div>
            </div>

            {/* Structured Extraction Output (Table or JSON) */}
            {viewMode === 'table' ? (
              <div className="overflow-x-auto rounded-[16px] border border-[rgba(91,60,196,0.14)]">
                <table className="w-full text-left border-collapse text-[13px]">
                  <caption className="sr-only">
                    {isEn
                      ? 'Structured extraction comparison between Purchase Order and Supplier Invoice under Human-in-the-Loop guardrails'
                      : 'Tabel perbandingan ekstraksi terstruktur antara Purchase Order dan Faktur Pemasok dengan guardrail Human-in-the-Loop'}
                  </caption>
                  <thead>
                    <tr className="bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)] text-[#17122B]">
                      <th scope="col" className="py-3 px-4 font-semibold">SKU & Item</th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        {isEn ? 'PO Qty vs Invoice' : 'Qty PO vs Faktur'}
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        {isEn ? 'PO Rate Index vs Invoice' : 'Indeks Satuan PO vs Faktur'}
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        {isEn ? 'Guardrail Status' : 'Status Guardrail'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(91,60,196,0.1)] bg-[#FFFFFF]">
                    {currentSample.items.map((item) => {
                      const hasQtyDiff = item.invoiceQty !== item.poQty;
                      const hasPriceDiff =
                        item.invoiceRateIndex !== item.poRateIndex;
                      const isRowMismatch = hasQtyDiff || hasPriceDiff;

                      return (
                        <tr
                          key={item.sku}
                          className={isRowMismatch ? 'bg-[#FEF2F2]/60' : ''}
                        >
                          <th scope="row" className="py-3 px-4 text-left font-normal">
                            <p className="font-mono text-[11px] text-[#6A3FD0] font-semibold">
                              {item.sku}
                            </p>
                            <p className="font-medium text-[#17122B]">
                              {isEn ? item.itemEn : item.itemId}
                            </p>
                          </th>
                          <td className="py-3 px-4 font-mono">
                            <span className="text-[#5B5675]">{item.poQty}</span>
                            <span className="mx-1.5 text-[#5B5675]">→</span>
                            <span
                              className={
                                hasQtyDiff
                                  ? 'font-bold text-[#DC2626]'
                                  : 'font-semibold text-[#17122B]'
                              }
                            >
                              {item.invoiceQty} {item.unit}
                            </span>
                            {hasQtyDiff && (
                              <span className="ml-1.5 text-[11px] font-bold text-[#DC2626]">
                                (+{item.invoiceQty - item.poQty})
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            <span className="text-[#5B5675]">
                              {item.poRateIndex.toFixed(1)}
                            </span>
                            <span className="mx-1.5 text-[#5B5675]">→</span>
                            <span
                              className={
                                hasPriceDiff
                                  ? 'font-bold text-[#DC2626]'
                                  : 'font-semibold text-[#17122B]'
                              }
                            >
                              {item.invoiceRateIndex.toFixed(1)}
                            </span>
                            {hasPriceDiff && (
                              <span className="ml-1.5 text-[11px] font-bold text-[#DC2626]">
                                (+
                                {(
                                  ((item.invoiceRateIndex - item.poRateIndex) /
                                    item.poRateIndex) *
                                  100
                                ).toFixed(1)}
                                %)
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            {isRowMismatch ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#991B1B] font-mono text-[11px] font-semibold">
                                <AlertTriangle size={12} />
                                <span>
                                  {hasQtyDiff
                                    ? isEn
                                      ? 'QTY MISMATCH'
                                      : 'SELISIH QTY'
                                    : isEn
                                      ? 'RATE MISMATCH'
                                      : 'SELISIH HARGA'}
                                </span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-semibold">
                                <CheckCircle2 size={12} />
                                <span>{isEn ? 'MATCHED' : 'SESUAI PO'}</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <pre className="rounded-[16px] bg-[#17122B] text-[#EFEAFB] p-4 text-[12px] font-mono leading-[1.6] overflow-x-auto max-h-[290px]">
                <code>{structuredJsonPreview}</code>
              </pre>
            )}

            {/* HITL Approval Control Bar */}
            <div className="rounded-[16px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] p-4 md:p-5 space-y-4">
              {currentDecision === 'pending' ? (
                <>
                  {isDiscrepancy && (
                    <label className="flex items-start gap-2.5 text-[13.5px] text-[#17122B] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={supervisorVerified}
                        onChange={(e) => setSupervisorVerified(e.target.checked)}
                        className="mt-1 accent-[#6A3FD0] w-4 h-4 shrink-0"
                      />
                      <span>
                        {isEn
                          ? 'I have manually verified the variance note with procurement/vendor and authorize saving with an audit exception log.'
                          : 'Saya telah memverifikasi catatan selisih secara manual bersama tim pengadaan/pemasok dan menyetujui pencatatan dengan log pengecualian audit.'}
                      </span>
                    </label>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={!canApprove}
                      onClick={handleApproveHitl}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] disabled:opacity-45 disabled:pointer-events-none text-[#FFFFFF] text-[13.5px] font-semibold transition-colors cursor-pointer"
                    >
                      <CheckCircle2 size={16} />
                      <span>
                        {isEn
                          ? 'Approve & Save to Bookkeeping (Human-in-the-Loop)'
                          : 'Setujui & Simpan ke Pembukuan (Human-in-the-Loop)'}
                      </span>
                    </button>

                    {isDiscrepancy && (
                      <button
                        type="button"
                        onClick={handleHoldHitl}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#FEF2F2] text-[#991B1B] border border-[#DC2626]/35 text-[13.5px] font-semibold transition-colors cursor-pointer"
                      >
                        <ShieldAlert size={15} />
                        <span>
                          {isEn
                            ? 'Hold Invoice & Flag Vendor'
                            : 'Tahan Faktur & Kirim Catatan Selisih'}
                        </span>
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {currentDecision === 'approved' ? (
                      <CheckCircle2
                        size={19}
                        className="text-[#15803D] shrink-0 mt-0.5"
                      />
                    ) : (
                      <ShieldAlert
                        size={19}
                        className="text-[#DC2626] shrink-0 mt-0.5"
                      />
                    )}
                    <div className="text-[13.5px] text-[#17122B] leading-[1.6]">
                      <p className="font-bold">
                        {currentDecision === 'approved'
                          ? isEn
                            ? `Saved to bookkeeping ledger with HITL audit log (${currentSample.docNumber}).`
                            : `Tersimpan ke pembukuan dengan jejak audit HITL (${currentSample.docNumber}).`
                          : isEn
                            ? `Invoice ${currentSample.docNumber} placed on hold. Discrepancy report queued for vendor clarification.`
                            : `Faktur ${currentSample.docNumber} ditahan. Laporan selisih disiapkan untuk klarifikasi pemasok.`}
                      </p>
                      <p className="text-[12.5px] text-[#5B5675]">
                        {isEn
                          ? 'Every AI extraction action is logged with reviewer ID, PO snapshot, and timestamp.'
                          : 'Setiap tindakan ekstraksi tercatat lengkap dengan identitas peninjau, referensi PO, dan stempel waktu.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetHitl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] text-[12.5px] font-semibold text-[#5B5675] hover:text-[#6A3FD0] hover:border-[#6A3FD0] transition-colors shrink-0 cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>{isEn ? 'Reset simulation' : 'Ulangi simulasi'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =====================================================
            TAB B: OPERATIONAL & WEB SPEED IMPACT CALCULATOR
            ===================================================== */}
        {activeTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-5">
              {/* Control 1: Daily Volume */}
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
                  {isEn
                    ? '1. Daily Operational Documents / WhatsApp Chats'
                    : '1. Volume Dokumen / Chat Operasional Harian'}
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['20', '50', '100+'] as DailyVolumeOption[]).map((opt) => {
                    const active = dailyVolume === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDailyVolume(opt)}
                        className={`p-3.5 rounded-[14px] border text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#6A3FD0] text-[#FFFFFF] border-[#6A3FD0] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                            : 'bg-[#F8F6FE] text-[#17122B] border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]'
                        }`}
                      >
                        <div className="font-mono text-[18px] font-bold">
                          {opt}
                        </div>
                        <div
                          className={`text-[11.5px] mt-0.5 ${
                            active ? 'text-[#EFEAFB]' : 'text-[#5B5675]'
                          }`}
                        >
                          {isEn ? 'items / day' : 'item / hari'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control 2: Current Mobile Website Speed */}
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
                  {isEn
                    ? '2. Current Mobile Website Load Condition'
                    : '2. Kondisi Kecepatan Mobile Website Saat Ini'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setWebSpeed('slow_4_6s')}
                    className={`text-left p-4 rounded-[16px] border transition-all cursor-pointer ${
                      webSpeed === 'slow_4_6s'
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] shadow-[0_4px_14px_rgba(106,63,208,0.1)]'
                        : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-[14.5px] text-[#17122B]">
                        {isEn ? '4–6 Seconds (Slow)' : '4–6 Detik (Lambat)'}
                      </span>
                      <Gauge size={16} className="text-[#DC2626]" />
                    </div>
                    <p className="text-[12.5px] text-[#5B5675] leading-[1.55]">
                      {isEn
                        ? 'Heavy template/page-builder site causing mobile ad bounce before inquiries reach WhatsApp.'
                        : 'Website template berat yang membuat prospek seluler menutup halaman sebelum menekan tombol konsultasi.'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWebSpeed('target_sub_2s')}
                    className={`text-left p-4 rounded-[16px] border transition-all cursor-pointer ${
                      webSpeed === 'target_sub_2s'
                        ? 'bg-[#F8F6FE] border-[#6A3FD0] shadow-[0_4px_14px_rgba(106,63,208,0.1)]'
                        : 'bg-[#FFFFFF] border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-[14.5px] text-[#17122B]">
                        {isEn ? '<2 Seconds (Target)' : '<2 Detik (Target)'}
                      </span>
                      <Gauge size={16} className="text-[#15803D]" />
                    </div>
                    <p className="text-[12.5px] text-[#5B5675] leading-[1.55]">
                      {isEn
                        ? 'Fast Core Web Vitals mobile foundation ready to pair with Internal AI & automated SOP routing.'
                        : 'Fondasi Core Web Vitals cepat yang siap disambungkan dengan Internal AI dan otomasi alur kerja.'}
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Output Card */}
            <div className="lg:col-span-5 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] p-5 md:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(91,60,196,0.14)]">
                <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'OPERATIONAL IMPACT ESTIMATE' : 'ESTIMASI DAMPAK OPERASIONAL'}
                </span>
                <span className="font-mono text-[11px] text-[#5B5675]">
                  {selectedMetrics.monthlyTasks} {isEn ? 'items/mo' : 'item/bln'}
                </span>
              </div>

              <div>
                <p className="text-[12.5px] text-[#5B5675]">
                  {isEn
                    ? 'Estimated admin hours reclaimed per month'
                    : 'Estimasi penghematan jam kerja admin per bulan'}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-[36px] font-bold tracking-tight text-[#17122B]">
                    ~{totalEstimatedHours}
                  </span>
                  <span className="text-[15px] font-semibold text-[#6A3FD0]">
                    {isEn ? 'hours / month' : 'jam / bulan'}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] text-[#5B5675] leading-[1.55]">
                  {isEn
                    ? selectedMetrics.reworkDropEn
                    : selectedMetrics.reworkDropId}
                </p>
              </div>

              <div className="rounded-[12px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] p-3.5 space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'ARCHITECTURE RECOMMENDATION' : 'REKOMENDASI ARSITEKTUR'}
                </p>
                <p className="text-[13px] text-[#17122B] leading-[1.55]">
                  {webSpeed === 'slow_4_6s'
                    ? isEn
                      ? 'Prioritize migrating to <2s mobile web architecture (such as our Rumah Tropis setup) while automating lead qualification & admin extraction.'
                      : 'Prioritaskan migrasi ke arsitektur website <2 detik (seperti studi kasus Rumah Tropis) sekaligus otomasi kualifikasi prospek & ekstraksi dokumen.'
                    : isEn
                      ? 'Your web load target is healthy—prioritize Internal AI document extraction with HITL guardrails and WhatsApp workflow automation.'
                      : 'Target kecepatan web sudah solid—prioritaskan implementasi Internal AI ekstraksi dokumen dengan guardrails HITL dan otomasi workflow WhatsApp.'}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={calculatorWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCalculatorCtaClick}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_4px_14px_rgba(106,63,208,0.2)] transition-colors text-center"
                >
                  <MessageCircle size={16} />
                  <span>
                    {isEn
                      ? 'Schedule Free 30-Minute Audit via WhatsApp'
                      : 'Jadwalkan Audit Gratis 30 Menit via WhatsApp'}
                  </span>
                  <ArrowUpRight size={15} />
                </a>

                <p className="text-[11.5px] text-[#5B5675] text-center leading-[1.5]">
                  {isEn
                    ? 'Tailored to Business Scale — scoped after a free 30-minute audit directly with Chesta Azka and Zeeshan.'
                    : 'Solusi Terukur Sesuai Skala Bisnis — dihitung sesuai ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Self-contained Desktop Bridge Fallback if parent doesn't supply one */}
      {!onRequestWhatsAppBridge && (
        <WhatsAppDesktopBridge
          isOpen={localBridgeOpen}
          onClose={() => setLocalBridgeOpen(false)}
          waUrl={calculatorWaUrl}
          briefSummary={calculatorWaBrief}
          locale={isEn ? 'en' : 'id'}
          contextTitle={
            isEn
              ? 'Book Your Free 30-Minute B2B Audit'
              : 'Jadwalkan Audit Gratis 30 Menit Bersama Tim chestaadotcom'
          }
          onOpenWhatsApp={() =>
            trackWaClick('service', `sandbox_bridge_${serviceSlug}`, isEn ? 'en' : 'id')
          }
        />
      )}
    </div>
  );
};

export default B2BProofSandbox;
