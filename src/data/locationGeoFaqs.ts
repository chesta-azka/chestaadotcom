import { resolveUnifiedAreaPage } from './unified-areas';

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
          'How does chestaadotcom collaborate with business owners across South Tangerang, BSD, and Alam Sutera?',
        answer:
          'We are based in BSD, South Tangerang, and serve business owners across South Tangerang (BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu) and Lebak Bulus in South Jakarta. Daily collaboration runs efficiently via WhatsApp and video calls, and in-person scoping meetings in South Tangerang can be scheduled by agreement.',
        areaLinkLabel: 'View South Tangerang area hub',
        areaLinkHref: '/en/areas/tangerang-selatan',
      },
      {
        question:
          'Does every business website built by chestaadotcom include local SEO and GEO structure for BSD and South Tangerang?',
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
        'Bagaimana cara kerja kolaborasi chestaadotcom untuk pemilik bisnis di Tangerang Selatan, BSD, dan Alam Sutera?',
      answer:
        'Kami berbasis di BSD, Tangerang Selatan, dan melayani perusahaan di seluruh Tangerang Selatan (BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu) serta Lebak Bulus di Jakarta Selatan. Koordinasi sehari-hari berjalan praktis lewat WhatsApp dan video call, serta dapat dijadwalkan tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      areaLinkLabel: 'Lihat halaman area Tangerang Selatan',
      areaLinkHref: '/id/area/tangerang-selatan',
    },
    {
      question:
        'Apakah setiap website bisnis dari chestaadotcom sudah dilengkapi struktur SEO lokal dan GEO untuk area BSD serta Tangerang Selatan?',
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
