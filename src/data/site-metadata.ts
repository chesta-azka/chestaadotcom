export interface SiteMetadata {
  siteName: string;
  siteUrl: string;
  author: string;
  defaultTitle: string;
  defaultDescription: string;
  ogImage: string;
  twitterHandle: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
  };
}

export const SITE_METADATA: SiteMetadata = {
  siteName: 'CHESTAADOTCOM',
  siteUrl: 'https://www.chestaa.com',
  author: 'Chesta Azka Sofyan',
  defaultTitle: 'Jasa Website, AI Agent, dan Software Custom di Tangsel | CHESTAADOTCOM',
  defaultDescription: 'Infrastruktur website cepat (<2 detik), AI agent WhatsApp, otomasi workflow internal, dan software custom untuk efisiensi bisnis di BSD, Tangsel & Jabodetabek.',
  ogImage: 'https://www.chestaa.com/og-image.jpg',
  twitterHandle: '@chestaadotcom',
  socials: {
    github: 'https://github.com/chestacode',
    linkedin: 'https://linkedin.com/in/chesta-azka',
    instagram: 'https://instagram.com/chestaadotcom',
    whatsapp: 'https://wa.me/6282125447232'
  }
};

export const GLOBAL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": "https://www.chestaa.com/#organization",
  "name": SITE_METADATA.siteName,
  "url": SITE_METADATA.siteUrl,
  "logo": "https://www.chestaa.com/favicon.svg",
  "email": "chestacode@gmail.com",
  "telephone": "+62-821-2544-7232",
  "founder": [
    {
      "@type": "Person",
      "name": "Chesta Azka",
      "jobTitle": "Co-Founder — Arsitektur, Produk, Teknologi"
    },
    {
      "@type": "Person",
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
    "availableLanguage": ["id", "en"]
  },
  "sameAs": [
    "https://instagram.com/chestaadotcom"
  ]
};

export const ROUTE_SITE_METADATA: Record<string, { title: string; description: string; ogImage?: string }> = {
  '/': {
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
  },
  '/blog': {
    title: 'Insights & Artikel Arsitektur Digital | CHESTAADOTCOM',
    description: 'Kumpulan artikel mendalam seputar optimasi SEO lokal Cisauk/BSD, arsitektur web berperforma tinggi, dan automasi AI bisnis.',
  },
  '/portfolio': {
    title: 'Showcase Portofolio Proyek Kustom | CHESTAADOTCOM',
    description: 'Eksplorasi karya nyata pembuatan website perusahaan, e-commerce, dan aplikasi enterprise berstandar internasional.',
  },
  '/about': {
    title: 'Tentang Chesta Azka Sofyan — Founder & Principal Engineer',
    description: 'Mengenal rekam jejak, visi, dan standar kualitas rekayasa digital di balik CHESTAADOTCOM.',
  },
  '/workflow': {
    title: 'Metodologi & Workflow Pengerjaan Proyek | CHESTAADOTCOM',
    description: 'Transparansi penuh dari tahap arsitektur, development, stress testing, hingga deployment global di cloud edge.',
  },
  '/academy': {
    title: 'Academy & Masterclass Rekayasa Perangkat Lunak | CHESTAADOTCOM',
    description: 'Program pembelajaran eksklusif untuk menguasai arsitektur web modern, sistem cloud terpadu, dan AI integration.',
  },
  '/quiz': {
    title: 'Kuis & Uji Kompetensi Arsitektur Web | CHESTAADOTCOM',
    description: 'Uji kemampuan teknis Anda seputar pengembangan web, arsitektur frontend, dan optimasi performa digital.',
  },
  '/case-studies': {
    title: 'Studi Kasus & Kenaikan ROI Klien | CHESTAADOTCOM',
    description: 'Bukti terukur bagaimana website cepat dan sistem otomatisasi AI melipatgandakan konversi bisnis klien.',
  }
};
