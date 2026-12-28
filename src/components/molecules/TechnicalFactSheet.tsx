import React from 'react';
import { ShieldCheck } from 'lucide-react';
import type { SupportedLocale } from '../../lib/i18n';

export interface TechnicalFactItem {
  term: string;
  detail: string;
}

export interface TechnicalFactSheetProps {
  locale?: SupportedLocale;
  id?: string;
  title?: string;
  eyebrow?: string;
  facts?: TechnicalFactItem[];
  className?: string;
}

export function getDefaultTechnicalFacts(
  locale: SupportedLocale = 'id'
): TechnicalFactItem[] {
  if (locale === 'en') {
    return [
      {
        term: 'Studio Base',
        detail:
          'BSD, South Tangerang (Online across Greater Jakarta & scheduled in-person)',
      },
      {
        term: 'Direct Co-Founders',
        detail:
          'Chesta Azka (Architecture, Product, Tech) & Zeeshan (Operations & Client Success)',
      },
      {
        term: 'Commercial Model',
        detail:
          'Tailored to Business Scale (scoped transparently after Free 30-Minute Audit)',
      },
      {
        term: 'Payment Milestones',
        detail: '50% upfront deposit + 50% settlement prior to handover',
      },
      {
        term: 'Asset Ownership',
        detail:
          '100% client ownership of domain, hosting, source code & data (zero per-user fees)',
      },
      {
        term: 'Safety & Privacy',
        detail:
          'Deterministic AI guardrails, Human-in-the-Loop (HITL), UU PDP & NDA protection',
      },
    ];
  }

  return [
    {
      term: 'Basis Studio',
      detail:
        'BSD, Tangerang Selatan (Online Jabodetabek & tatap muka terjadwal)',
    },
    {
      term: 'Co-Founders Langsung',
      detail:
        'Chesta Azka (Arsitektur, Produk, Teknologi) & Zeeshan (Operasional & Client Success)',
    },
    {
      term: 'Skema Komersial',
      detail:
        'Solusi Terukur Sesuai Skala Bisnis (dihitung transparan setelah Audit Gratis 30 Menit)',
    },
    {
      term: 'Termin Pembayaran',
      detail: 'DP 50% sebelum pengerjaan + pelunasan 50% sebelum serah terima',
    },
    {
      term: 'Kepemilikan Aset',
      detail:
        '100% domain, server, kode sumber & data milik klien (tanpa biaya per-user)',
    },
    {
      term: 'Pengendalian & Privasi',
      detail:
        'Guardrails deterministik, Human-in-the-Loop (HITL), kepatuhan UU PDP & NDA',
    },
  ];
}

export default function TechnicalFactSheet({
  locale = 'id',
  id = 'ringkasan-fakta',
  title,
  eyebrow,
  facts,
  className = '',
}: TechnicalFactSheetProps) {
  const isEn = locale === 'en';
  const items = facts && facts.length > 0 ? facts : getDefaultTechnicalFacts(locale);
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`rounded-[22px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] p-5 md:p-6 shadow-[0_6px_22px_-10px_rgba(23,18,43,0.06)] space-y-4 scroll-mt-24 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(91,60,196,0.12)]">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
            {eyebrow ||
              (isEn
                ? 'TECHNICAL & COMMERCIAL FACT SHEET'
                : 'LEMBAR FAKTA TEKNIS & KOMERSIAL')}
          </p>
          <h2
            id={headingId}
            className="font-display text-[18px] md:text-[20px] font-semibold text-[#17122B] leading-snug"
          >
            {title ||
              (isEn
                ? 'Key operational standards & ownership terms'
                : 'Ringkasan standar teknis, kepemilikan & termin kerja')}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] font-mono text-[11px] text-[#5B5675]">
          <ShieldCheck size={13} className="text-[#6A3FD0]" />
          <span>{isEn ? 'Verified Standard' : 'Standar Terverifikasi'}</span>
        </span>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {items.map((item) => (
          <div
            key={item.term}
            className="p-4 rounded-[16px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)]"
          >
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {item.term}
            </dt>
            <dd className="mt-1.5 text-[13.5px] md:text-[14px] font-medium text-[#17122B] leading-[1.55]">
              {item.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
