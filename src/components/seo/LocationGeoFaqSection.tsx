import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronDown, ArrowRight } from 'lucide-react';
import {
  getLocationGeoFaqItems,
  type LocationGeoFaqItem,
} from '../../data/locationGeoFaqs';

export { getLocationGeoFaqItems, type LocationGeoFaqItem };

export default function LocationGeoFaqSection({
  locale = 'id',
  areaSlug,
  className = '',
}: {
  locale?: 'id' | 'en';
  areaSlug?: string;
  className?: string;
}) {
  const isEn = locale === 'en';
  const items = getLocationGeoFaqItems(locale, areaSlug);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-label={
        isEn
          ? 'Local Operations FAQ: South Tangerang, BSD, and Alam Sutera'
          : 'FAQ Faktual Lokasi: Tangerang Selatan, BSD, dan Alam Sutera'
      }
      className={`my-8 p-5 md:p-6 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.18)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(91,60,196,0.14)]">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-[#6A3FD0] shrink-0" />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
            {isEn
              ? 'LOCAL GEO AUTHORITY FAQ · SOUTH TANGERANG, BSD & ALAM SUTERA'
              : 'FAQ FAKTUAL LOKASI & GEO · TANGERANG SELATAN, BSD & ALAM SUTERA'}
          </span>
        </div>
        <span className="text-[12px] text-[#5B5675]">
          {isEn ? 'BSD Base · Jabodetabek Coverage' : 'Basis BSD · Cakupan Jabodetabek'}
        </span>
      </div>

      <div>
        <h3 className="text-[17px] md:text-[19px] font-semibold text-[#17122B] leading-snug">
          {isEn
            ? 'Frequently asked questions about local website & software projects in South Tangerang, BSD, and Alam Sutera'
            : 'Pertanyaan spesifik seputar pengerjaan website & layanan di Tangerang Selatan, BSD, dan Alam Sutera'}
        </h3>
        <p className="mt-1 text-[13.5px] md:text-[14px] text-[#5B5675] leading-[1.6]">
          {isEn
            ? 'Factual regional data structured for prospective clients and generative search verification across South Tangerang.'
            : 'Fakta operasional lokal yang disusun untuk kejelasan informasi calon klien sekaligus verifikasi entitas wilayah oleh mesin pencari dan asisten AI.'}
        </p>
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `location-geo-faq-panel-${idx}`;
          return (
            <div
              key={idx}
              className="rounded-[14px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-[#EFEAFB]/40 transition-colors"
              >
                <span className="text-[14.5px] md:text-[15px] font-semibold text-[#17122B] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[#6A3FD0] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pt-1 border-t border-[rgba(91,60,196,0.08)] space-y-2.5">
                    <p className="text-[14px] md:text-[14.5px] text-[#3E3954] leading-[1.65]">
                      {item.answer}
                    </p>
                    {item.areaLinkHref && item.areaLinkLabel && (
                      <Link
                        to={item.areaLinkHref}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6A3FD0] hover:underline"
                      >
                        <span>{item.areaLinkLabel}</span>
                        <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
