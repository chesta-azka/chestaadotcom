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
import { WHATSAPP_NUMBER } from '../../lib/whatsapp';
import { trackWaClick } from '../../lib/analytics';
import WhatsAppDesktopBridge, {
  isDesktopViewport,
} from '../molecules/WhatsAppDesktopBridge';

export type SandboxServiceSlug =
  | 'ai-agent'
  | 'otomasi-workflow'
  | 'pembuatan-website';

export interface B2BProofSandboxProps {
  serviceSlug: SandboxServiceSlug;
  isEn: boolean;
  onRequestWhatsAppBridge?: (
    waUrl: string,
    briefSummary: string,
    contextTitle: string
  ) => void;
}

type SandboxTab = 'hitl' | 'calculator';
type InvoiceSampleId = 'normal' | 'discrepancy';
type DailyVolumeOption = '20' | '50' | '100+';
type WebSpeedOption = 'slow_4_6s' | 'target_sub_2s';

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
  onRequestWhatsAppBridge,
}) => {
  const defaultTab: SandboxTab =
    serviceSlug === 'pembuatan-website' ? 'calculator' : 'hitl';

  const [activeTab, setActiveTab] = useState<SandboxTab>(defaultTab);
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
    setActiveTab(serviceSlug === 'pembuatan-website' ? 'calculator' : 'hitl');
  }, [serviceSlug]);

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
                {isEn ? 'Tailored to Business Scale' : 'Solusi Terukur Sesuai Skala Bisnis'}
              </span>
            </div>
            <h3 className="text-[21px] md:text-[24px] font-bold text-[#17122B] leading-[1.3]">
              {isEn
                ? 'Test our HITL Guardrails & Estimate Operational Time Saved'
                : 'Uji Guardrails Human-in-the-Loop & Hitung Dampak Operasional'}
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#5B5675] leading-[1.65]">
              {isEn
                ? 'Inspect how our deterministic checks stop mismatched invoices before bookkeeping entry, or estimate monthly admin hours reclaimed alongside sub-2-second web architecture.'
                : 'Lihat cara validasi deterministik kami menahan faktur selisih sebelum masuk pembukuan, atau ukur estimasi penghematan jam kerja admin bulanan serta dampak kecepatan web <2 detik.'}
            </p>
          </div>

          {/* 2-Tab Switcher */}
          <div
            role="tablist"
            aria-label={isEn ? 'B2B Proof Sandbox Tabs' : 'Tab Simulasi B2B'}
            className="inline-flex flex-wrap gap-2 bg-[#F8F6FE] p-1.5 rounded-full border border-[rgba(91,60,196,0.14)] self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hitl'}
              onClick={() => setActiveTab('hitl')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === 'hitl'
                  ? 'bg-[#6A3FD0] text-[#FFFFFF] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                  : 'text-[#5B5675] hover:text-[#17122B]'
              }`}
            >
              <ShieldCheck size={15} />
              <span>
                {isEn
                  ? 'Internal AI & HITL Guardrails'
                  : 'Simulasi Internal AI (HITL)'}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calculator'}
              onClick={() => setActiveTab('calculator')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-[#6A3FD0] text-[#FFFFFF] shadow-[0_6px_16px_-4px_rgba(106,63,208,0.4)]'
                  : 'text-[#5B5675] hover:text-[#17122B]'
              }`}
            >
              <Calculator size={15} />
              <span>
                {isEn
                  ? 'Ops & Web Speed Calculator'
                  : 'Kalkulator Dampak & Web <2 Detik'}
              </span>
            </button>
          </div>
        </div>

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
