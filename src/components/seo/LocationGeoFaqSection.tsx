import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronDown, ArrowRight } from 'lucide-react';

export interface LocationGeoFaqItem {
  question: string;
  answer: string;
  areaLinkLabel?: string;
  areaLinkHref?: string;
}

export function getLocationGeoFaqItems(locale: 'id' | 'en' = 'id'): LocationGeoFaqItem[] {
  if (locale === 'en') {
    return [
      {
        question:
          'How does CHESTAADOTCOM collaborate with business owners across South Tangerang, BSD, and Alam Sutera?',
        answer:
          'We are based in BSD, South Tangerang, and serve business owners across South Tangerang (BSD City, Alam Sutera, Bintaro, Pamulang, Jurang Mangu) and Greater Jakarta. Daily collaboration runs efficiently via WhatsApp and video calls, and we also schedule in-person scoping meetings in South Tangerang by mutual agreement.',
        areaLinkLabel: 'View South Tangerang area hub',
        areaLinkHref: '/en/areas/south-tangerang',
      },
      {
        question:
          'Does a website starting from Rp1,200,000 already include local SEO and GEO structure for BSD and South Tangerang?',
        answer:
          'Yes. Every website we build starting from Rp1,200,000 includes mobile-fast HTML structure, explicit operating area declarations (such as BSD, Alam Sutera, Bintaro, or Pamulang), Schema.org LocalBusiness JSON-LD markup, and direct answer capsules so Google Search, Google Maps, and AI assistants accurately verify your local coverage.',
        areaLinkLabel: 'Explore BSD City service coverage',
        areaLinkHref: '/en/areas/bsd-city',
      },
      {
        question:
          'Can clinics, contractors, and F&B businesses in BSD and Alam Sutera request a free 30-minute audit before deciding on scope?',
        answer:
          'Yes. Before spending any budget, business owners in BSD, Alam Sutera, and South Tangerang can join a free 30-minute audit session directly with co-founders Chesta Azka and Zeeshan to map out the exact page scope, starting price tier, and 50% down payment / 50% pre-handover schedule.',
        areaLinkLabel: 'Check website development service details',
        areaLinkHref: '/en/services/web-development',
      },
    ];
  }

  return [
    {
      question:
        'Bagaimana cara kerja kolaborasi CHESTAADOTCOM untuk pemilik bisnis di Tangerang Selatan, BSD, dan Alam Sutera?',
      answer:
        'Kami berbasis di BSD, Tangerang Selatan, dan melayani pemilik usaha di seluruh Tangerang Selatan (BSD City, Alam Sutera, Bintaro, Pamulang, Jurang Mangu) serta Jabodetabek. Koordinasi sehari-hari berjalan praktis lewat WhatsApp dan video call, serta dapat dijadwalkan tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      areaLinkLabel: 'Lihat halaman area Tangerang Selatan',
      areaLinkHref: '/id/area/tangerang-selatan',
    },
    {
      question:
        'Apakah website mulai Rp1.200.000 sudah dilengkapi struktur SEO lokal dan GEO untuk area BSD serta Tangerang Selatan?',
      answer:
        'Ya. Website bisnis mulai dari Rp1.200.000 sudah mencakup struktur HTML ringan yang cepat di jaringan seluler, pencantuman wilayah layanan spesifik (seperti BSD, Alam Sutera, Bintaro, atau Pamulang), penanda Schema.org LocalBusiness JSON-LD, serta format tanya-jawab faktual agar mudah diverifikasi oleh Google dan asisten AI.',
      areaLinkLabel: 'Lihat cakupan layanan area BSD City',
      areaLinkHref: '/id/area/bsd-city',
    },
    {
      question:
        'Apakah pemilik klinik, kontraktor, atau usaha kuliner di BSD dan Alam Sutera bisa meminta audit gratis 30 menit lebih dulu?',
      answer:
        'Bisa. Sebelum mengeluarkan biaya apa pun, pemilik bisnis di BSD, Alam Sutera, dan Tangerang Selatan dapat mengikuti sesi audit gratis 30 menit langsung bersama co-founder Chesta Azka dan Zeeshan untuk memetakan ruang lingkup halaman yang paling pas beserta skema DP 50% dan pelunasan 50% sebelum serah terima.',
      areaLinkLabel: 'Pelajari layanan pembuatan website',
      areaLinkHref: '/id/layanan/pembuatan-website',
    },
  ];
}

export default function LocationGeoFaqSection({
  locale = 'id',
  className = '',
}: {
  locale?: 'id' | 'en';
  className?: string;
}) {
  const isEn = locale === 'en';
  const items = getLocationGeoFaqItems(locale);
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
