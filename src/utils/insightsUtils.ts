export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: string[];
  mentions: {
    term: string;
    slug: string;
    serviceLink: string;
    serviceName: string;
  }[];
}

export const insightsDatabase: Record<string, InsightArticle> = {
  'cara-pangkas-biaya-operasional-dengan-ai': {
    slug: 'cara-pangkas-biaya-operasional-dengan-ai',
    title: 'Cara Pangkas Biaya Operasional Korporat Hingga 60 Persen dengan AI Automation',
    subtitle: 'Contoh skenario bagaimana perusahaan mengotomatisasi proses manual menggunakan arsitektur agen AI.',
    category: 'AI Automation & Efficiency',
    readTime: '6 menit baca',
    publishedDate: '2026-09-28',
    author: {
      name: 'Chesta Azka',
      role: 'Principal AI System Architect',
      avatar: 'CA'
    },
    content: [
      'Banyak perusahaan menengah dan korporasi masih mengalokasikan biaya besar setiap bulan untuk pekerjaan administratif yang sifatnya berulang. Di era otomasi workflow dan Internal AI, proses manual tersebut dapat dipangkas secara signifikan.',
      'Melalui penerapan ekstraksi dokumen otomatis dan workflow automation yang terukur, tugas seperti validasi invoice, entri data prospek ke spreadsheet/database, hingga asisten pencarian SOP internal dapat diselesaikan dengan cepat dan meminimalkan human error.',
      'Arsitektur yang kami bangun di Chestaa memastikan bahwa sistem otomasi terintegrasi langsung dengan basis data perusahaan Anda secara aman dengan batas tindakan (guardrails) yang jelas.'
    ],
    mentions: [
      { term: 'Machine Learning', slug: 'machine-learning', serviceLink: '/services/karyawan-digital-ai', serviceName: 'Karyawan Digital & AI Automation' },
      { term: 'Automation', slug: 'automation', serviceLink: '/services/karyawan-digital-ai', serviceName: 'Karyawan Digital & AI Automation' }
    ]
  },
  'mengapa-website-lambat-bakar-duit-iklan': {
    slug: 'mengapa-website-lambat-bakar-duit-iklan',
    title: 'Mengapa Website Lambat Menurunkan Efisiensi Anggaran Iklan Meta & Google Anda',
    subtitle: 'Analisis teknis dampak kecepatan muat halaman terhadap tingkat konversi B2B dan efisiensi anggaran CPC.',
    category: 'Performance Marketing & Web Architecture',
    readTime: '5 menit baca',
    publishedDate: '2026-09-27',
    author: {
      name: 'Chesta Azka',
      role: 'Principal AI System Architect',
      avatar: 'CA'
    },
    content: [
      'Setiap detik keterlambatan muat halaman website Anda berakibat pada hilangnya calon klien potensial. Ketika Anda menjalankan kampanye iklan berbayar dengan CPC tinggi, halaman yang lambat membuat anggaran iklan tidak menghasilkan konversi optimal.',
      'Dengan beralih ke arsitektur web berkecepatan tinggi (<2 detik) dan optimasi Core Web Vitals, perusahaan mendapatkan efisiensi biaya iklan yang jauh lebih baik karena halaman langsung terbuka di perangkat mobile.',
      'Optimasi Search Engine Optimization (SEO), Generative Engine Optimization (GEO), dan Answer Engine Optimization (AEO) juga sangat bergantung pada seberapa cepat dan terstruktur halaman Anda merespons peramban maupun mesin pencari.'
    ],
    mentions: [
      { term: 'Next.js 15', slug: 'nextjs-15', serviceLink: '/services/website-mesin-konversi', serviceName: 'Website Mesin Konversi' },
      { term: 'ROAS', slug: 'roas', serviceLink: '/services/mesin-pelipatganda-roas', serviceName: 'Mesin Pelipatganda ROAS' },
      { term: 'SEO', slug: 'seo', serviceLink: '/services/dominasi-pencarian-seo-aeo', serviceName: 'Dominasi Pencarian SEO & AEO' }
    ]
  }
};

export function getInsightArticle(slug: string): InsightArticle {
  const normalized = slug.toLowerCase();
  if (insightsDatabase[normalized]) {
    return insightsDatabase[normalized];
  }
  
  const formattedTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return {
    slug,
    title: `${formattedTitle} | Executive Insights Chestaa`,
    subtitle: 'Analisis strategis arsitektur digital dan transformasi operasional untuk bisnis menengah & B2B.',
    category: 'Executive Insights',
    readTime: '5 menit baca',
    publishedDate: '2026-09-28',
    author: {
      name: 'Chesta Azka',
      role: 'Principal AI System Architect',
      avatar: 'CA'
    },
    content: [
      `Kebutuhan teknologi untuk topik ${formattedTitle} menuntut pendekatan arsitektur yang terukur dan sesuai dengan alur kerja nyata di lapangan. Pendekatan template lambat sudah tidak lagi memadai di tengah kompetisi bisnis saat ini.`,
      'Tim Chestaa merancang solusi terukur yang mengintegrasikan infrastruktur website cepat (<2 detik), kepemilikan penuh atas data dan domain, serta otomasi berbasis AI internal.',
      'Hubungi tim kami via WhatsApp untuk menjadwalkan sesi audit gratis 30 menit terhadap infrastruktur digital perusahaan Anda.'
    ],
    mentions: [
      { term: 'Automation', slug: 'automation', serviceLink: '/services/karyawan-digital-ai', serviceName: 'Karyawan Digital & AI Automation' },
      { term: 'Next.js 15', slug: 'nextjs-15', serviceLink: '/services/website-mesin-konversi', serviceName: 'Website Mesin Konversi' }
    ]
  };
}
