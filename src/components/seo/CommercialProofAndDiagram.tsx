import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';
import { Badge, Card } from '../ui/DesignSystem';

export type ArchitectureDiagramVariant =
  | 'pricing-terms'
  | 'faq-governance'
  | 'website-geo'
  | 'ai-guardrails'
  | 'software-rbac'
  | 'workflow-automation';

interface CommercialProofAndDiagramProps {
  variant: ArchitectureDiagramVariant;
  locale?: 'id' | 'en';
  answerCapsule?: string;
  showProofCards?: boolean;
  className?: string;
}

interface DiagramNode {
  step: string;
  title: string;
  sub: string;
  accent?: boolean;
}

function getDiagramMeta(
  variant: ArchitectureDiagramVariant,
  isEn: boolean
): {
  eyebrow: string;
  heading: string;
  ariaLabel: string;
  nodes: [DiagramNode, DiagramNode, DiagramNode, DiagramNode];
} {
  switch (variant) {
    case 'pricing-terms':
      return {
        eyebrow: isEn ? 'ARCHITECTURE: SCOPE & OWNERSHIP' : 'DIAGRAM ARSITEKTUR: TERMIN & HAK MILIK',
        heading: isEn
          ? 'Commercial Terms, Zero Per-User Fees & 100% Ownership'
          : 'Alur Termin DP 50%/50% & Kepemilikan Aset 100%',
        ariaLabel: isEn
          ? 'Architecture diagram showing 30-minute free audit, fixed scope, 50% upfront and 50% handover settlement, and 100% client asset ownership'
          : 'Diagram alur termin chestaadotcom: Audit Gratis 30 Menit, Ruang Lingkup Tetap, DP 50%, Pelunasan 50%, dan 100% Aset Milik Klien',
        nodes: isEn
          ? [
              { step: '01 · AUDIT', title: 'Free 30m Audit', sub: 'Scope & bottleneck check' },
              { step: '02 · START', title: '50% Deposit', sub: 'Lock written deliverables' },
              { step: '03 · BUILD', title: 'Test & 50% Final', sub: 'Zero per-user seat fees', accent: true },
              { step: '04 · OWN', title: '100% Client Asset', sub: 'Domain, code & data' },
            ]
          : [
              { step: '01 · AUDIT', title: 'Audit Gratis 30m', sub: 'Bedah alur & titik bocor' },
              { step: '02 · MULAI', title: 'DP 50% Awal', sub: 'Kunci ruang lingkup tertulis' },
              { step: '03 · UJI', title: 'Uji & Pelunasan 50%', sub: 'Tanpa biaya per-user', accent: true },
              { step: '04 · MILIK', title: '100% Aset Klien', sub: 'Domain, kode & data' },
            ],
      };

    case 'faq-governance':
      return {
        eyebrow: isEn ? 'GOVERNANCE MATRIX' : 'DIAGRAM TATA KELOLA & KEAMANAN B2B',
        heading: isEn
          ? 'Four Protections Behind Every chestaadotcom Engagement'
          : 'Empat Lapis Perlindungan Teknis & Hukum untuk Klien B2B',
        ariaLabel: isEn
          ? 'Governance matrix diagram covering NDA confidentiality, UU PDP compliance, deterministic AI guardrails, and 100% code ownership'
          : 'Diagram matriks tata kelola B2B mencakup kerahasiaan NDA, kepatuhan UU PDP, guardrails AI, dan 100% kepemilikan kode',
        nodes: isEn
          ? [
              { step: 'OWNERSHIP', title: '100% Source Code', sub: 'Registered in client name' },
              { step: 'PRIVACY', title: 'UU PDP & NDA', sub: 'Isolated SOP & least privilege' },
              { step: 'SAFETY', title: 'AI Guardrails + HITL', sub: 'Human review & audit log', accent: true },
              { step: 'COMMERCIAL', title: 'DP 50% / 50%', sub: 'Zero per-seat SaaS fees' },
            ]
          : [
              { step: 'HAK MILIK', title: '100% Kode & Domain', sub: 'Terdaftar atas nama klien' },
              { step: 'PRIVASI', title: 'Kepatuhan UU PDP', sub: 'Isolasi SOP & perjanjian NDA' },
              { step: 'KENDALI AI', title: 'Guardrails + HITL', sub: 'Validasi aturan & audit log', accent: true },
              { step: 'KOMERSIAL', title: 'Termin DP 50%/50%', sub: 'Tanpa biaya sewa per-user' },
            ],
      };

    case 'website-geo':
      return {
        eyebrow: isEn ? 'ARCHITECTURE: SUB-2S WEB & GEO' : 'DIAGRAM ARSITEKTUR: WEB <2 DETIK & GEO/AEO',
        heading: isEn
          ? 'Rumah Tropis Benchmark Pipeline (<2s Mobile & AI-Ready Markup)'
          : 'Pipeline Arsitektur Web Cepat (<2 Detik) & Siap Dikutip AI',
        ariaLabel: isEn
          ? 'Architecture diagram for sub-2-second B2B website pipeline covering SSR, image optimization, Schema.org, and WhatsApp conversion'
          : 'Diagram arsitektur pipeline website B2B sub-2 detik mulai dari SSR, kompresi WebP/AVIF, Schema.org, hingga konversi WhatsApp',
        nodes: isEn
          ? [
              { step: 'EDGE', title: 'SSR & Static Shell', sub: 'Zero heavy page-builders' },
              { step: 'MEDIA', title: 'WebP/AVIF <2s', sub: 'Proven on Rumah Tropis', accent: true },
              { step: 'GEO/AEO', title: 'Schema & Capsules', sub: 'Cited by Google & AI' },
              { step: 'CONVERT', title: 'WhatsApp B2B', sub: 'Direct lead capture' },
            ]
          : [
              { step: 'SERVER', title: 'SSR & Static Shell', sub: 'Tanpa bloat plugin berat' },
              { step: 'MEDIA', title: 'WebP/AVIF <2 Detik', sub: 'Teruji di Rumah Tropis', accent: true },
              { step: 'GEO/AEO', title: 'Schema.org & Kapsul', sub: 'Mudah dikutip Google & AI' },
              { step: 'KONVERSI', title: 'WhatsApp Resmi', sub: 'Brief B2B langsung masuk' },
            ],
      };

    case 'ai-guardrails':
      return {
        eyebrow: isEn ? 'ARCHITECTURE: INTERNAL AI & WHATSAPP' : 'DIAGRAM ARSITEKTUR: INTERNAL AI & AGENT WHATSAPP',
        heading: isEn
          ? 'SOP-Isolated Agentic Execution with Human-in-the-Loop'
          : 'Eksekusi AI Berpagar SOP Resmi dengan Persetujuan Manusia (HITL)',
        ariaLabel: isEn
          ? 'Architecture diagram of Internal AI and WhatsApp agent showing incoming chats or invoices, SOP isolation, deterministic tool validation, and human-in-the-loop approval'
          : 'Diagram arsitektur Internal AI dan Agent WhatsApp mencakup pesan masuk, isolasi SOP, validasi deterministik, dan review human-in-the-loop',
        nodes: isEn
          ? [
              { step: 'INPUT', title: 'WhatsApp / Invoice', sub: 'Official Meta API & docs' },
              { step: 'ISOLATE', title: 'SOP & UU PDP Gate', sub: 'Strictly scoped retrieval' },
              { step: 'GUARDRAIL', title: 'Deterministic Rules', sub: 'Tool-calling & validation', accent: true },
              { step: 'HANDOVER', title: 'HITL + Audit Log', sub: 'Staff approval & CRM sync' },
            ]
          : [
              { step: 'MASUK', title: 'WA / Dokumen SOP', sub: 'API Meta resmi & faktur' },
              { step: 'ISOLASI', title: 'Filter SOP & UU PDP', sub: 'Baca data terotorisasi saja' },
              { step: 'GUARDRAIL', title: 'Aturan Deterministik', sub: 'Tool-calling & cek selisih', accent: true },
              { step: 'KENDALI', title: 'HITL + Audit Log', sub: 'Persetujuan staf & CRM' },
            ],
      };

    case 'software-rbac':
      return {
        eyebrow: isEn ? 'ARCHITECTURE: CUSTOM RBAC & ZERO SEAT FEES' : 'DIAGRAM ARSITEKTUR: RBAC & KEPEMILIKAN KODE',
        heading: isEn
          ? 'Mobile-First Operations Built Around Exact Field SOPs'
          : 'Sistem Operasional RBAC Ringan di HP Tanpa Biaya Per-User',
        ariaLabel: isEn
          ? 'Architecture diagram of custom operational software with mobile browser entry, server-side RBAC, timestamp audit trail, and 100% client ownership'
          : 'Diagram arsitektur software custom RBAC mencakup akses browser HP, otorisasi peran server-side, jejak audit stempel waktu, dan 100% kepemilikan klien',
        nodes: isEn
          ? [
              { step: 'FIELD UI', title: 'Mobile Browser <2s', sub: 'Checker, kitchen & admin' },
              { step: 'ACCESS', title: 'Server RBAC', sub: 'Strict role permissions' },
              { step: 'LEDGER', title: 'Timestamp & Audit', sub: 'Tamper-resistant records', accent: true },
              { step: 'OWNERSHIP', title: 'Zero Seat Fees', sub: '100% client code & DB' },
            ]
          : [
              { step: 'LAPANGAN', title: 'Browser HP <2 Detik', sub: 'Checker, admin & pimpinan' },
              { step: 'OTORISASI', title: 'Middleware RBAC', sub: 'Hak akses ketat per peran' },
              { step: 'INTEGRITAS', title: 'Timestamp & Audit', sub: 'Validasi anti-selisih server', accent: true },
              { step: 'ASET KLIEN', title: '0 Biaya Per-User', sub: '100% kode & DB milik klien' },
            ],
      };

    case 'workflow-automation':
      return {
        eyebrow: isEn ? 'ARCHITECTURE: WORKFLOW AUTOMATION & LOGS' : 'DIAGRAM ARSITEKTUR: OTOMASI WORKFLOW & AUDIT LOG',
        heading: isEn
          ? 'Cross-Tool B2B Automation with Failure Alerts & Human Escalation'
          : 'Integrasi WhatsApp, Sheets, Kalender & Invoice Anti-Gagal',
        ariaLabel: isEn
          ? 'Architecture diagram of B2B workflow automation showing trigger event, deterministic validation, multi-app sync, and error alerts with audit log'
          : 'Diagram arsitektur otomasi workflow B2B meliputi pemicu pesan atau faktur, validasi aturan, sinkronisasi Sheets/Kalender/Invoice, dan notifikasi gagal',
        nodes: isEn
          ? [
              { step: 'TRIGGER', title: 'WA / Form / Invoice', sub: 'Event arrives cleanly' },
              { step: 'VALIDATE', title: 'Deterministic Check', sub: 'Verify rules & duplicates' },
              { step: 'SYNC', title: 'Sheets, CRM & Billing', sub: 'Zero manual copy-paste', accent: true },
              { step: 'MONITOR', title: 'Alert & Audit Log', sub: 'Escalates exceptions fast' },
            ]
          : [
              { step: 'PEMICU', title: 'WA / Form / Faktur', sub: 'Data masuk real-time' },
              { step: 'VALIDASI', title: 'Cek Aturan & Duplikat', sub: 'Filter anomali sebelum jalan' },
              { step: 'SINKRON', title: 'Sheets, Kalender & Invoice', sub: 'Tanpa salin-tempel manual', accent: true },
              { step: 'PANTAU', title: 'Log & Notifikasi Gagal', sub: 'Eskalasi cepat ke tim' },
            ],
      };
  }
}

export default function CommercialProofAndDiagram({
  variant,
  locale = 'id',
  answerCapsule,
  showProofCards = true,
  className = '',
}: CommercialProofAndDiagramProps) {
  const isEn = locale === 'en';
  const meta = getDiagramMeta(variant, isEn);

  const proofItems = isEn
    ? [
        {
          badge: 'Public Case Study · <2s Mobile',
          title: 'Rumah Tropis',
          summary:
            'PropTech architecture sustaining sub-2-second mobile load speed for high-res property catalogs with direct WhatsApp lead routing.',
          href: '/en/portfolio/rumah-tropis',
        },
        {
          badge: 'Real project · client kept confidential',
          title: 'Beverage Cold-Chain Ops',
          summary:
            'Mobile-first chiller temperature logging (<2s), batch stock ledger, and photo-verified defect tracking with RBAC.',
          href: '/en/portfolio/beverage-cold-chain-temperature-inventory-defect-tracking',
        },
        {
          badge: 'Real project · client kept confidential',
          title: 'B2B Logistics Warehouse',
          summary:
            'Inbound/outbound floor logging, anti-variance delivery-note (DO) checks, live SKU stock, and immutable audit logs.',
          href: '/en/portfolio/sistem-operasional-gudang-logistik',
        },
        {
          badge: 'Real project · client kept confidential',
          title: 'Islamic Boarding School',
          summary:
            'Centralized institutional administration replacing scattered manual spreadsheets with role-based permissions and zero seat fees.',
          href: '/en/portfolio/islamic-boarding-school-system',
        },
      ]
    : [
        {
          badge: 'Studi Kasus Publik · <2 Detik',
          title: 'Rumah Tropis',
          summary:
            'Arsitektur web PropTech dengan kecepatan muat <2 detik di HP untuk katalog visual resolusi tinggi yang terhubung ke WhatsApp.',
          href: '/id/portfolio/rumah-tropis',
        },
        {
          badge: 'Proyek nyata · klien dirahasiakan',
          title: 'Operasional Brand Minuman',
          summary:
            'Pencatatan suhu chiller real-time (<2 detik), mutasi stok per batch, serta pelacakan barang gagal berfoto kamera & RBAC.',
          href: '/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
        },
        {
          badge: 'Proyek nyata · klien dirahasiakan',
          title: 'Gudang Logistik B2B',
          summary:
            'Input inbound/outbound dari HP checker, validasi surat jalan (DO) anti-selisih, saldo stok per SKU, serta jejak audit server.',
          href: '/id/portfolio/sistem-operasional-gudang-logistik',
        },
        {
          badge: 'Proyek nyata · klien dirahasiakan',
          title: 'Pondok Pesantren',
          summary:
            'Sistem administrasi operasional terpusat berbasis web dan kontrol peran (RBAC) yang menggantikan rekap manual tanpa biaya per-user.',
          href: '/id/portfolio/sistem-pondok-pesantren',
        },
      ];

  const boxXs = [10, 200, 390, 580];

  return (
    <div className={`space-y-6 ${className}`}>
      {answerCapsule && (
        <div
          data-aeo-capsule="true"
          className="aeo-answer-capsule p-5 sm:p-6 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.18)] border-l-4 border-l-[#6A3FD0]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mb-1.5">
            {isEn ? 'QUICK ANSWER CAPSULE' : 'RINGKASAN JAWABAN CEPAT'}
          </p>
          <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#17122B] leading-[1.65]">
            {answerCapsule}
          </p>
        </div>
      )}

      {/* Inline Architecture SVG Diagram */}
      <div className="p-5 sm:p-6 rounded-[22px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {meta.eyebrow}
            </span>
            <h2 className="font-display text-[17px] sm:text-[19px] font-semibold text-[#17122B] mt-0.5">
              {meta.heading}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] font-mono text-[11px] text-[#5B5675]">
            <Lock size={12} className="text-[#6A3FD0]" />
            <span>{isEn ? 'Production Standard' : 'Standar Produksi'}</span>
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 760 124"
            width={760}
            height={124}
            role="img"
            aria-label={meta.ariaLabel}
            className="w-full min-w-[620px] h-auto block"
          >
            {meta.nodes.map((node, i) => {
              const x = boxXs[i];
              const isAccent = Boolean(node.accent);
              return (
                <g key={node.step}>
                  <rect
                    x={x}
                    y={12}
                    width={170}
                    height={100}
                    rx={14}
                    fill={isAccent ? '#EFEAFB' : '#F8F6FE'}
                    stroke={isAccent ? '#6A3FD0' : 'rgba(91,60,196,0.22)'}
                    strokeWidth={isAccent ? '2' : '1.25'}
                  />
                  <text
                    x={x + 14}
                    y={34}
                    fill="#6A3FD0"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {node.step}
                  </text>
                  <text
                    x={x + 14}
                    y={60}
                    fill="#17122B"
                    fontSize="13.5"
                    fontWeight="700"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + 14}
                    y={83}
                    fill="#5B5675"
                    fontSize="11"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {node.sub}
                  </text>
                  {i < 3 && (
                    <g>
                      <line
                        x1={x + 172}
                        y1={62}
                        x2={x + 195}
                        y2={62}
                        stroke="#6A3FD0"
                        strokeWidth="1.75"
                      />
                      <polygon
                        points={`${x + 198},62 ${x + 191},57 ${x + 191},67`}
                        fill="#6A3FD0"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {showProofCards && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#6A3FD0]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                {isEn
                  ? 'VERIFIED TRACK RECORD (ZERO FABRICATED TESTIMONIALS)'
                  : 'BUKTI NYATA TERVERIFIKASI (TANPA ULASAN FABRIKASI)'}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#5B5675]">
              {isEn ? '1 Public Case Study + 3 NDA Systems' : '1 Studi Kasus Publik + 3 Sistem NDA'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            {proofItems.map((item, idx) => (
              <Card
                key={item.href}
                variant={idx === 0 ? 'highlighted' : 'soft'}
                className="p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <Badge variant={idx === 0 ? 'tint' : 'outline'} className="text-[10.5px]">
                    {idx === 0 && <Zap size={11} className="mr-1 inline" />}
                    {item.badge}
                  </Badge>
                  <h3 className="font-display text-[15.5px] font-semibold text-[#17122B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-[#5B5675] leading-[1.55]">{item.summary}</p>
                </div>
                <Link
                  to={item.href}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6A3FD0] hover:underline pt-1"
                >
                  <span>{isEn ? 'Inspect architecture' : 'Lihat detail sistem'}</span>
                  <ArrowRight size={13} />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
