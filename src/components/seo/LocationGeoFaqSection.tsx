import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronDown, ArrowRight } from 'lucide-react';
import { resolveUnifiedAreaPage } from '../../data/unified-areas';

export interface LocationGeoFaqItem {
  question: string;
  answer: string;
  areaLinkLabel?: string;
  areaLinkHref?: string;
}

export function getLocationGeoFaqItems(
  locale: 'id' | 'en' = 'id',
  areaSlug?: string,
): LocationGeoFaqItem[] {
  if (areaSlug) {
    const resolved = resolveUnifiedAreaPage(areaSlug, locale);
    if (resolved && resolved.faqs.length > 0) {
      return resolved.faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
        areaLinkLabel: faq.linkLabel,
        areaLinkHref: faq.linkHref,
      }));
    }
  }

  if (locale === 'en') {
    return [
      {
        question:
          'How does CHESTAADOTCOM collaborate with business owners across South Tangerang, BSD, and Alam Sutera?',
        answer:
          'We are based in BSD, South Tangerang, and serve business owners across South Tangerang (BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu) and Lebak Bulus in South Jakarta. Daily collaboration runs efficiently via WhatsApp and video calls, and in-person scoping meetings in South Tangerang can be scheduled by agreement.',
        areaLinkLabel: 'View South Tangerang area hub',
        areaLinkHref: '/en/areas/south-tangerang',
      },
      {
        question:
          'Does every business website built by CHESTAADOTCOM include local SEO and GEO structure for BSD and South Tangerang?',
        answer:
          'Yes. Every website we engineer includes high-speed mobile HTML structure (<2 seconds load time), explicit operating area declarations (such as BSD City, Alam Sutera, Bintaro, Serpong, or Pamulang), Schema.org LocalBusiness JSON-LD markup, and direct answer capsules so Google Search, Google Maps, and AI assistants accurately verify your local coverage.',
        areaLinkLabel: 'Explore BSD City service coverage',
        areaLinkHref: '/en/areas/bsd-city',
      },
      {
        question:
          'Can clinics, contractors, and B2B companies in BSD and Alam Sutera request a free 30-minute audit before deciding on scope?',
        answer:
          'Yes. Every engagement is Tailored to Business Scale with deliverables scoped after a free 30-minute audit directly with co-founders Chesta Azka and Zeeshan. Business owners across BSD, Alam Sutera, and South Tangerang receive clear technical milestones and a 50% down payment / 50% pre-handover schedule before committing budget.',
        areaLinkLabel: 'View the Rumah Tropis case study',
        areaLinkHref: '/en/portfolio/rumah-tropis',
      },
    ];
  }

  return [
    {
      question:
        'Bagaimana cara kerja kolaborasi CHESTAADOTCOM untuk pemilik bisnis di Tangerang Selatan, BSD, dan Alam Sutera?',
      answer:
        'Kami berbasis di BSD, Tangerang Selatan, dan melayani perusahaan di seluruh Tangerang Selatan (BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu) serta Lebak Bulus di Jakarta Selatan. Koordinasi sehari-hari berjalan praktis lewat WhatsApp dan video call, serta dapat dijadwalkan tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      areaLinkLabel: 'Lihat halaman area Tangerang Selatan',
      areaLinkHref: '/id/area/tangerang-selatan',
    },
    {
      question:
        'Apakah setiap website bisnis dari CHESTAADOTCOM sudah dilengkapi struktur SEO lokal dan GEO untuk area BSD serta Tangerang Selatan?',
      answer:
        'Ya. Setiap infrastruktur website bisnis yang kami bangun sudah mencakup struktur HTML ringan berkecepatan tinggi (<2 detik) di jaringan seluler, pencantuman wilayah layanan spesifik (seperti BSD City, Alam Sutera, Bintaro, Serpong, atau Pamulang), penanda Schema.org LocalBusiness JSON-LD, serta kapsul jawaban faktual agar mudah diverifikasi oleh Google dan asisten AI.',
      areaLinkLabel: 'Lihat cakupan layanan area BSD City',
      areaLinkHref: '/id/area/bsd-city',
    },
    {
      question:
        'Apakah pemilik klinik, kontraktor, atau perusahaan B2B di BSD dan Alam Sutera bisa meminta audit gratis 30 menit lebih dulu?',
      answer:
        'Bisa. Seluruh layanan kami merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit bersama co-founder Chesta Azka dan Zeeshan. Perusahaan di BSD, Alam Sutera, dan Tangerang Selatan memperoleh pemetaan arsitektur jelas beserta skema DP 50% dan pelunasan 50% sebelum serah terima.',
      areaLinkLabel: 'Lihat studi kasus Rumah Tropis',
      areaLinkHref: '/id/portfolio/rumah-tropis',
    },
  ];
}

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
          return (
            <div
              key={idx}
              className="rounded-[14px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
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

              {isOpen && (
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
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
