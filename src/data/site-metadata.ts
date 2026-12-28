export interface SiteMetadata {
  siteName: string;
  siteUrl: string;
  author: string;
  defaultTitle: string;
  defaultDescription: string;
  ogImage: string;
  twitterHandle: string;
  socials: {
    instagram: string;
    whatsapp: string;
    email: string;
  };
}

export const SITE_METADATA: SiteMetadata = {
  siteName: 'chestaadotcom',
  siteUrl: 'https://www.chestaa.com',
  author: 'Chesta Azka & Zeeshan (chestaadotcom)',
  defaultTitle: 'Jasa Website, AI Agent, dan Software Custom di Tangsel | chestaadotcom',
  defaultDescription: 'Infrastruktur website cepat (<2 detik), AI agent WhatsApp, otomasi workflow internal, dan software custom untuk efisiensi bisnis di BSD, Tangsel & Jabodetabek.',
  ogImage: 'https://www.chestaa.com/images/og/id/index.png',
  twitterHandle: '@chestaadotcom',
  socials: {
    instagram: 'https://instagram.com/chestaadotcom',
    whatsapp: 'https://wa.me/6282125447232',
    email: 'chestacode@gmail.com'
  }
};

export const GLOBAL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": "https://www.chestaa.com/#organization",
  "name": SITE_METADATA.siteName,
  "alternateName": ["CHESTAADOTCOM", "chestaa.com"],
  "url": SITE_METADATA.siteUrl,
  "logo": "https://www.chestaa.com/favicon.svg",
  "email": "chestacode@gmail.com",
  "telephone": "+62-821-2544-7232",
  "founder": [
    {
      "@type": "Person",
      "@id": "https://www.chestaa.com/#founder-chesta-azka",
      "name": "Chesta Azka",
      "jobTitle": "Co-Founder — Arsitektur, Produk, Teknologi"
    },
    {
      "@type": "Person",
      "@id": "https://www.chestaa.com/#founder-zeeshan",
      "name": "Zeeshan",
      "jobTitle": "Co-Founder — Operasional & Client Success"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "BSD, Tangerang Selatan",
    "addressRegion": "Banten",
    "addressCountry": "ID"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "contactType": "customer service",
    "areaServed": "ID",
    "availableLanguage": ["id-ID", "en"]
  },
  "sameAs": [
    "https://instagram.com/chestaadotcom"
  ]
};

export const ROUTE_SITE_METADATA: Record<string, { title: string; description: string; ogImage?: string }> = {
  '/': {
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
    ogImage: 'https://www.chestaa.com/images/og/id/index.png',
  },
  '/blog': {
    title: 'Jurnal Website B2B, AI Agent & Software | chestaadotcom',
    description: 'Panduan praktis seputar optimasi website cepat (<2 detik), Internal AI guardrails, dan otomasi workflow bisnis di Tangerang Selatan & Jabodetabek.',
    ogImage: 'https://www.chestaa.com/images/og/id/blog.png',
  },
  '/portfolio': {
    title: 'Proyek Nyata & Contoh Arsitektur | chestaadotcom',
    description: 'Eksplorasi studi kasus Rumah Tropis (<2 detik) dan tiga proyek nyata NDA bersama arsitektur contoh buatan chestaadotcom.',
    ogImage: 'https://www.chestaa.com/images/og/id/portfolio.png',
  },
  '/about': {
    title: 'Tentang Chesta Azka & Zeeshan — Partner Digital | chestaadotcom',
    description: 'Kenali Chesta Azka dan Zeeshan, rekam jejak membangun sistem operasional sejak 2021, serta prinsip transparansi chestaadotcom.',
    ogImage: 'https://www.chestaa.com/images/og/id/tentang.png',
  },
  '/cara-kerja': {
    title: 'Cara Kerja & Tahap Audit 30 Menit | chestaadotcom',
    description: 'Alur kerja 4 tahap dari Audit Gratis 30 Menit, prototipe, pembangunan terstruktur, hingga serah terima 100% hak milik klien.',
    ogImage: 'https://www.chestaa.com/images/og/id/cara-kerja.png',
  },
  '/case-studies': {
    title: 'Studi Kasus Contoh & Arsitektur Sistem | chestaadotcom',
    description: 'Analisis teknis masalah operasional dan target desain arsitektur web cepat serta AI guardrails untuk perusahaan B2B.',
    ogImage: 'https://www.chestaa.com/images/og/id/studi-kasus.png',
  }
};
