/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH: data/services — chestaadotcom
 * ============================================================================
 * Bilingual (Indonesian /id and English /en) service dataset.
 * Routes:
 * - /id/jasa/pembuatan-website  | /en/services/website-development
 * - /id/jasa/ai-agent           | /en/services/ai-agents
 * - /id/jasa/software-custom    | /en/services/custom-software
 * - /id/jasa/otomasi-workflow   | /en/services/workflow-automation
 */

export type ServiceSlug =
  | 'pembuatan-website'
  | 'ai-agent'
  | 'software-custom'
  | 'otomasi-workflow';

export type EnglishServiceSlug =
  | 'website-development'
  | 'ai-agents'
  | 'custom-software'
  | 'workflow-automation';

export const SERVICE_ID_TO_EN_SLUG: Record<ServiceSlug, EnglishServiceSlug> = {
  'pembuatan-website': 'website-development',
  'ai-agent': 'ai-agents',
  'software-custom': 'custom-software',
  'otomasi-workflow': 'workflow-automation',
};

export const SERVICE_EN_TO_ID_SLUG: Record<EnglishServiceSlug, ServiceSlug> = {
  'website-development': 'pembuatan-website',
  'ai-agents': 'ai-agent',
  'custom-software': 'software-custom',
  'workflow-automation': 'otomasi-workflow',
};

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  num: string;
  duration: string;
  title: string;
  description: string;
}

export interface ServiceIndustryUseCase {
  industryId: 'klinik' | 'fnb' | 'properti' | 'jasa';
  industryLabel: string;
  scenarioTitle: string;
  workflowLines: string[];
  outcome: string;
}

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export interface WebsiteComparisonRow {
  feature: string;
  landingPage: string;
  companyProfile: string;
  webCustom: string;
}

export interface ChatbotVsAgentRow {
  aspect: string;
  chatbot: string;
  agent: string;
}

export interface AgentGuardrailItem {
  id: 'batas-jelas' | 'serah-manusia' | 'semua-tercatat' | 'data-milikmu';
  title: string;
  description: string;
}

export interface ServiceCaseStudyBlueprint {
  slug: string;
  sector: string;
  title: string;
  problem: string;
  built: string;
  resultPlaceholder: string;
  imageKey: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  enSlug: EnglishServiceSlug;
  urlSlug: string;
  eyebrow: string;
  h1: string;
  sub: string;
  ringkasanSingkat: string;
  cocokKalau: string[];
  kapanTidakPerlu: string;
  yangKamuDapat: ServiceDeliverable[];
  caraKerja: ServiceProcessStep[];
  contohPenggunaan: ServiceIndustryUseCase[];
  comparisonTable?: {
    headers: [string, string, string, string];
    rows: WebsiteComparisonRow[];
  };
  chatbotVsAgentTable?: {
    headers: [string, string, string];
    rows: ChatbotVsAgentRow[];
  };
  guardrails?: AgentGuardrailItem[];
  prinsipTeknis: string;
  hargaDanScope: string;
  siapkanSebelumAudit: string[];
  faq: ServiceFAQItem[];
  hasAreaPages: boolean;
  updatedAt: string;
  // Legacy / shared fields for home bento & SEO helpers
  title: string;
  shortTitle: string;
  tagline: string;
  shortPromise: string;
  summary: string;
  bentoSpan: 'large' | 'small';
  timeline: string;
  bestForSummary: string;
  forWho: string[];
  deliverables: ServiceDeliverable[];
  process: ServiceProcessStep[];
  useCases: ServiceIndustryUseCase[];
  stackChips: string[];
  pricingNote: {
    label: string;
    startingPriceNumeric?: number;
    reason: string;
    scopeNote: string;
  };
  relatedCaseSlugs: string[];
  relatedPostSlugs: string[];
  seo: {
    title: string;
    description: string;
  };
  imageKey: string;
}

export interface ProblemSelectorOption {
  id: string;
  questionChip: string;
  situationDetail: string;
  recommendedSlug: ServiceSlug;
  recommendationNote: string;
}

export const SERVICE_CASE_STUDIES: Record<string, ServiceCaseStudyBlueprint> = {
  'wa-concierge-klinik': {
    slug: 'wa-concierge-klinik',
    sector: 'Contoh proyek · Klinik',
    title: 'WA Concierge: agen booking WhatsApp untuk klinik',
    problem:
      'Pertanyaan perawatan berulang setiap hari, pesan malam hari baru terbalas besok pagi, dan pencatatan jadwal ke spreadsheet masih manual.',
    built:
      'AI agent yang menjawab pertanyaan perawatan, mengecek slot terapis, dan membuat booking dari percakapan WhatsApp.',
    resultPlaceholder:
      'Target desain: pengecekan slot terapis, booking otomatis, dan serah ke staf dengan ringkasan.',
    imageKey: 'projectWaConciergeKlinik',
  },
  'dashboard-kafe': {
    slug: 'dashboard-kafe',
    sector: 'Contoh proyek · F&B',
    title: 'Dashboard Operasional Kafe',
    problem:
      'Stok bahan dan penjualan harian beberapa cabang dicatat di spreadsheet terpisah yang makin berat dan sering salah.',
    built:
      'Stok bahan, penjualan harian, dan laporan beberapa cabang dalam satu dashboard.',
    resultPlaceholder:
      'Target desain: laporan cabang diperbarui dari data yang sama dengan hak akses per peran.',
    imageKey: 'projectDashboardKafe',
  },
  'lead-properti': {
    slug: 'lead-properti',
    sector: 'Contoh proyek · Properti',
    title: 'Alur Lead Properti',
    problem:
      'Data calon pembeli dari formulir iklan dimasukkan manual ke beberapa tempat sehingga tindak lanjut agen terlambat.',
    built:
      'Lead dari formulir iklan masuk ke CRM, agen diberi tahu, dan follow-up terjadwal otomatis.',
    resultPlaceholder:
      'Target desain: pencatatan otomatis ke CRM, notifikasi instan ke agen, dan log eksekusi.',
    imageKey: 'projectLeadProperti',
  },
  'pemroses-dokumen': {
    slug: 'pemroses-dokumen',
    sector: 'Contoh proyek · Jasa Profesional',
    title: 'Pemroses Dokumen AI: ekstraksi data dengan tinjauan manusia',
    problem:
      'Tim administrasi mengetik ulang data dari invoice dan formulir ke tabel, yang lambat dan rawan salah.',
    built:
      'Sistem yang membaca dokumen, mengekstrak kolom penting ke tabel, menandai data yang tidak yakin, dan meminta tinjauan manusia sebelum data dipakai.',
    resultPlaceholder:
      'Target desain: data tidak yakin selalu ditandai, tinjauan manusia sebelum data masuk tabel akhir, dan pencatatan koreksi.',
    imageKey: 'projectPemrosesDokumen',
  },
};

export const PROBLEM_SELECTOR_OPTIONS: ProblemSelectorOption[] = [
  {
    id: 'chat-numpuk',
    questionChip: 'Menjawab pertanyaan yang sama berulang kali di WhatsApp',
    situationDetail:
      'Pesan masuk malam hari baru terbalas besok pagi, dan staf mencatat data dari chat ke spreadsheet secara manual.',
    recommendedSlug: 'ai-agent',
    recommendationNote:
      'AI agent membaca maksud pelanggan, memakai tool seperti kalender dan database, lalu mengerjakan tugasnya sampai selesai.',
  },
  {
    id: 'iklan-boncos',
    questionChip: 'Sudah memasang iklan tapi pengunjung langsung pergi',
    situationDetail:
      'Belum punya website, atau websitemu lambat dan susah dibuka di HP saat calon pelanggan mencari jasamu.',
    recommendedSlug: 'pembuatan-website',
    recommendationNote:
      'Infrastruktur website berkecepatan tinggi (<2 detik), jelas menawarkan nilai bisnis Anda, dan siap dipasangi iklan sesuai skala bisnis.',
  },
  {
    id: 'salin-data',
    questionChip: 'Memasukkan data yang sama ke dua atau tiga tempat',
    situationDetail:
      'Menyusun laporan mingguan secara manual dan mengandalkan ingatan staf untuk pengingat atau pengiriman invoice.',
    recommendedSlug: 'otomasi-workflow',
    recommendationNote:
      'Menyambungkan WhatsApp, Sheets, kalender, dan invoice supaya pekerjaan berulang berjalan otomatis.',
  },
  {
    id: 'spreadsheet-mentok',
    questionChip: 'Memakai spreadsheet yang makin berat dan sering salah',
    situationDetail:
      'Punya beberapa aplikasi yang tidak saling terhubung atau butuh dashboard laporan dan hak akses per peran.',
    recommendedSlug: 'software-custom',
    recommendationNote:
      'Aplikasi web, dashboard, dan sistem operasional yang mengikuti cara kerjamu, dibangun bertahap dari versi kecil.',
  },
];

// ============================================================================
// INDONESIAN SERVICES DATA (SOURCE OF TRUTH — VERBATIM SECTION 4 COPY)
// ============================================================================
export const SERVICES_DATA_ID: ServiceItem[] = [
  // 1. pembuatan-website
  {
    slug: 'pembuatan-website',
    enSlug: 'website-development',
    urlSlug: 'pembuatan-website',
    eyebrow: 'Pembuatan website dan landing page',
    h1: 'Jasa pembuatan website dan landing page untuk bisnis di Tangerang Selatan',
    sub: 'Website yang cepat dibuka, jelas menawarkan apa, dan siap dipasangi iklan. Dibuat supaya pengunjung benar-benar menghubungi kamu, bukan sekadar melihat.',
    ringkasanSingkat:
      'Jasa pembuatan website B2B chestaadotcom merancang arsitektur cepat di bawah 2 detik di ponsel untuk mengamankan efisiensi dan ROAS iklan Meta Ads maupun Google Ads, seperti terbukti pada studi kasus publik Rumah Tropis (<2 detik). Dibekali struktur Schema.org bersih siap dikutip AI, terhubung langsung ke WhatsApp resmi, dan 100% kepemilikan aset klien melalui Audit Gratis 30 Menit.',
    cocokKalau: [
      'Sudah memasang iklan tapi pengunjung langsung pergi.',
      'Belum punya website, atau websitemu lambat dan susah dibuka di HP.',
      'Ingin calon pelanggan bisa booking atau chat tanpa banyak langkah.',
      'Ingin ditemukan di Google saat orang mencari jasamu di daerahmu.',
    ],
    kapanTidakPerlu:
      'Kalau kamu hanya butuh satu halaman untuk link bio dan belum mengiklankan apa pun, template gratis sudah cukup. Kami lebih berguna saat halaman itu harus menghasilkan pesan, booking, atau pembelian.',
    yangKamuDapat: [
      {
        title: 'Struktur halaman dan tulisan',
        description:
          'Menjawab pertanyaan calon pelanggan sebelum mereka bertanya.',
      },
      {
        title: 'Desain responsif',
        description: 'Rapi di HP, tablet, dan desktop.',
      },
      {
        title: 'Kecepatan',
        description:
          'Gambar dioptimasi, skrip seperlunya, diuji di PageSpeed Insights.',
      },
      {
        title: 'SEO dasar',
        description:
          'Judul dan deskripsi tiap halaman, struktur heading, sitemap, dan data terstruktur.',
      },
      {
        title: 'Tombol WhatsApp dan formulir',
        description: 'Langsung menyampaikan pesan ke kamu.',
      },
      {
        title: 'Pelacakan dasar',
        description:
          'Kalau kamu mau, supaya kelihatan dari mana pengunjung datang.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami lihat tujuan bisnismu, halaman yang ada, dan pesaing di sekitarmu.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description:
          'Kamu melihat struktur dan tampilannya sebelum dibangun penuh.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description:
          'Dibangun, lalu diuji di HP dan di PageSpeed Insights.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description:
          'Online, dipantau, dan diperbaiki setelah data pengunjung masuk.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Klinik',
        scenarioTitle: 'Contoh penggunaan untuk Klinik',
        workflowLines: [
          'Satu halaman per perawatan dengan harga mulai dari, jadwal praktik, dan tombol booking via WhatsApp.',
          'Calon pasien tahu apa yang ditawarkan dan bisa langsung memesan jadwal.',
        ],
        outcome:
          'Contoh: Satu halaman per perawatan dengan harga mulai dari, jadwal praktik, dan tombol booking via WhatsApp. Calon pasien tahu apa yang ditawarkan dan bisa langsung memesan jadwal.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Contoh penggunaan untuk F&B',
        workflowLines: [
          'Menu, jam buka, peta, dan tombol pesan atau reservasi dalam satu halaman ringan.',
          'Orang yang mencari kafe terdekat langsung dapat jawabannya.',
        ],
        outcome:
          'Contoh: Menu, jam buka, peta, dan tombol pesan atau reservasi dalam satu halaman ringan. Orang yang mencari kafe terdekat langsung dapat jawabannya.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Properti',
        scenarioTitle: 'Contoh penggunaan untuk Properti',
        workflowLines: [
          'Halaman per proyek dengan galeri, tipe unit, dan formulir minat.',
          'Pesan calon pembeli masuk lengkap dengan tipe unit yang diminati.',
        ],
        outcome:
          'Contoh: Halaman per proyek dengan galeri, tipe unit, dan formulir minat. Pesan calon pembeli masuk lengkap dengan tipe unit yang diminati.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Jasa profesional',
        scenarioTitle: 'Contoh penggunaan untuk Jasa profesional',
        workflowLines: [
          'Halaman layanan dengan alur kerja yang jelas dan formulir konsultasi.',
          'Pengunjung paham prosesnya sebelum menghubungi.',
        ],
        outcome:
          'Contoh: Halaman layanan dengan alur kerja yang jelas dan formulir konsultasi. Pengunjung paham prosesnya sebelum menghubungi.',
      },
    ],
    comparisonTable: {
      headers: ['Kategori', 'Landing page', 'Company profile', 'Web custom'],
      rows: [
        {
          feature: 'Cocok untuk',
          landingPage: 'Satu tujuan, misalnya booking atau iklan',
          companyProfile: 'Bisnis yang butuh tampil lengkap dan terpercaya',
          webCustom: 'Kebutuhan khusus seperti booking, pembayaran, atau login',
        },
        {
          feature: 'Jumlah halaman',
          landingPage: 'Satu halaman',
          companyProfile: 'Beberapa halaman',
          webCustom: 'Sesuai kebutuhan',
        },
        {
          feature: 'Isi umum',
          landingPage: 'Penawaran, bukti, tombol aksi',
          companyProfile: 'Profil, layanan, galeri, kontak',
          webCustom: 'Fitur khusus dan integrasi',
        },
        {
          feature: 'Estimasi & Ruang Lingkup',
          landingPage: 'Solusi Terukur Sesuai Skala Bisnis',
          companyProfile: 'Dihitung sesuai jumlah halaman',
          webCustom: 'Dihitung setelah audit gratis',
        },
      ],
    },
    prinsipTeknis:
      'Halaman dibuat statis supaya cepat (<2 detik). Gambar dikompres dan diberi ukuran yang tepat. Skrip pihak ketiga dipasang hanya kalau memang perlu. Hasilnya diuji di HP, bukan hanya di laptop.',
    hargaDanScope:
      'Setiap solusi dihitung secara terukur sesuai skala bisnis, jumlah halaman, fitur (misalnya booking atau integrasi sistem), dan kebutuhan alur konversi. Angka pastinya kami sampaikan secara tertulis setelah audit gratis 30 menit, sebelum kamu membayar apa pun.',
    siapkanSebelumAudit: [
      'Tautan media sosial atau website lama',
      'Contoh website pesaing yang kamu suka',
      'Aksi utama yang kamu inginkan dari pengunjung (booking, chat, atau beli)',
      'Foto dan logo yang sudah ada',
    ],
    faq: [
      {
        question: 'Bagaimana skema estimasi biaya pembuatan website?',
        answer:
          'Setiap proyek website dihitung secara terukur sesuai skala bisnis (Solusi Terukur Sesuai Skala Bisnis), baik untuk landing page fokus konversi, company profile korporat, maupun situs berfitur khusus. Estimasi final dan termin DP 50%/50% disampaikan tertulis setelah Audit Gratis 30 Menit tanpa biaya tersembunyi.',
      },
      {
        question: 'Berapa lama pengerjaannya?',
        answer:
          'Landing page fokus konversi umumnya selesai dalam beberapa hari kerja setelah materi dan struktur disepakati, sedangkan website perusahaan multi-halaman atau integrasi sistem khusus memerlukan beberapa minggu. Jadwal tahap demi tahap hingga serah terima dikunci secara tertulis di dalam proposal setelah sesi audit.',
      },
      {
        question: 'Apakah website bisa muncul di Google?',
        answer:
          'Kami membangun fondasi SEO teknis dan AEO meliputi waktu muat di bawah 2 detik di ponsel, metadata unik, struktur heading semantik, sitemap XML, dan Schema.org JSON-LD. Posisi peringkat tetap bergantung pada persaingan pasar sehingga kami menjamin standar teknis tanpa menjanjikan peringkat instan.',
      },
      {
        question: 'Domain dan hosting atas nama siapa?',
        answer:
          'Seluruh domain, akun cloud hosting, repositori kode sumber, dan data website didaftarkan langsung atas nama perusahaan Anda sebagai pemilik sah. Dengan pendekatan 100% kepemilikan aset ini, bisnis Anda memegang kendali penuh infrastruktur digital tanpa ketergantungan vendor maupun biaya sewa per pengguna.',
      },
      {
        question: 'Setelah rilis, siapa yang merawat?',
        answer:
          'Setelah peluncuran dan masa dukungan perbaikan awal berakhir, perusahaan Anda bebas memilih paket pemeliharaan berkala bersama chestaadotcom atau mengelola website secara mandiri dengan tim internal. Seluruh kode disusun rapi serta terdokumentasi agar tim mana pun dapat meneruskannya dengan aman.',
      },
    ],
    hasAreaPages: true,
    updatedAt: '2026-12-24',
    title: 'Pembuatan website dan landing page',
    shortTitle: 'Pembuatan Website',
    tagline: 'Pembuatan website dan landing page',
    shortPromise:
      'Infrastruktur website berkecepatan tinggi (<2 detik) yang menjaga efisiensi iklan dan meningkatkan kepercayaan calon klien B2B.',
    summary:
      'Pembuatan website di chestaadotcom mencakup landing page, company profile, dan web custom untuk bisnis di Tangerang Selatan dan Jabodetabek. Setiap halaman dibuat berkecepatan tinggi (<2 detik), nyaman dibaca di HP, dan punya satu tujuan konversi jelas, misalnya booking atau konsultasi WhatsApp. Solusi terukur sesuai skala bisnis.',
    bentoSpan: 'large',
    timeline: 'Hitungan hari (landing page sederhana)',
    bestForSummary: 'Landing page iklan, company profile, dan web custom bisnis',
    forWho: [
      'Sudah memasang iklan tapi pengunjung langsung pergi.',
      'Belum punya website, atau websitemu lambat dan susah dibuka di HP.',
      'Ingin calon pelanggan bisa booking atau chat tanpa banyak langkah.',
      'Ingin ditemukan di Google saat orang mencari jasamu di daerahmu.',
    ],
    deliverables: [
      {
        title: 'Struktur halaman dan tulisan',
        description: 'Menjawab pertanyaan calon pelanggan sebelum mereka bertanya.',
      },
      {
        title: 'Desain responsif',
        description: 'Rapi di HP, tablet, dan desktop.',
      },
      {
        title: 'Kecepatan',
        description: 'Gambar dioptimasi, skrip seperlunya, diuji di PageSpeed Insights.',
      },
      {
        title: 'SEO dasar',
        description: 'Judul dan deskripsi tiap halaman, struktur heading, sitemap, dan data terstruktur.',
      },
      {
        title: 'Tombol WhatsApp dan formulir',
        description: 'Langsung menyampaikan pesan ke kamu.',
      },
      {
        title: 'Pelacakan dasar',
        description: 'Kalau kamu mau, supaya kelihatan dari mana pengunjung datang.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description: 'Kami lihat tujuan bisnismu, halaman yang ada, dan pesaing di sekitarmu.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description: 'Kamu melihat struktur dan tampilannya sebelum dibangun penuh.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description: 'Dibangun, lalu diuji di HP dan di PageSpeed Insights.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description: 'Online, dipantau, dan diperbaiki setelah data pengunjung masuk.',
      },
    ],
    useCases: [],
    stackChips: ['Halaman Statis', 'Optimasi Gambar', 'Data Terstruktur', 'PageSpeed Insights'],
    pricingNote: {
      label: 'Solusi Terukur Sesuai Skala Bisnis',
      reason:
        'Dihitung secara terukur sesuai skala bisnis, jumlah halaman, fitur khusus, dan integrasi alur konversi WhatsApp.',
      scopeNote:
        'Angka pastinya kami sampaikan setelah audit gratis, sebelum kamu membayar apa pun.',
    },
    relatedCaseSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedPostSlugs: [
      'kenapa-landing-page-lambat-bikin-iklan-boncos',
      'berapa-biaya-bikin-website-bisnis-panduan-harga',
      'checklist-landing-page-konversi-tinggi-bisnis-jasa',
    ],
    seo: {
      title: 'Jasa Website B2B Cepat (<2 Detik) Tangsel | chestaadotcom',
      description:
        'Arsitektur website B2B berkecepatan <2 detik mobile (terbukti pada Rumah Tropis), siap Schema.org & GEO/AEO, 100% kepemilikan aset. Klaim Audit Gratis 30 Menit.',
    },
    imageKey: 'serviceWebLandingPage',
  },

  // 2. ai-agent
  {
    slug: 'ai-agent',
    enSlug: 'ai-agents',
    urlSlug: 'ai-agent',
    eyebrow: 'AI agent',
    h1: 'Jasa AI agent untuk bisnis: balas WhatsApp, booking, dan follow-up berjalan sendiri',
    sub: 'AI agent membaca maksud pelanggan, memakai tool seperti kalender dan database, lalu mengerjakan tugasnya sampai selesai. Kalau perlu manusia, agent menyerahkannya ke timmu beserta ringkasan.',
    ringkasanSingkat:
      'AI Agent WhatsApp B2B dari chestaadotcom membaca maksud pelanggan lalu menjalankan aksi tool-using nyata dari WhatsApp ke Kalender, Database/CRM, hingga draf Invoice. Setiap agen dikunci ketat pada SOP perusahaan dengan kendali Human-in-the-Loop, patuh aturan AI Providers Meta, bebas biaya lisensi per-user, dan 100% kepemilikan aset klien—dimulai dari Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan.',
    cocokKalau: [
      'Menjawab pertanyaan yang sama berulang kali setiap hari.',
      'Punya pesan masuk malam hari yang baru terbalas besok pagi.',
      'Mencatat data dari chat ke spreadsheet secara manual.',
      'Kehilangan calon pelanggan karena tidak ada yang menindaklanjuti setelah mereka bertanya harga.',
    ],
    kapanTidakPerlu:
      'Kalau pesan yang masuk hanya beberapa per hari dan semuanya butuh sentuhan pribadi, agent belum diperlukan. Kami bilang itu terus terang saat audit.',
    yangKamuDapat: [
      {
        title: 'Agent yang terhubung',
        description: 'Ke WhatsApp Business dan tool yang sudah kamu pakai.',
      },
      {
        title: 'Aturan tindakan',
        description:
          'Apa yang boleh dan tidak boleh dilakukan agent, ditulis bersama kamu.',
      },
      {
        title: 'Serah ke staf',
        description:
          'Kasus di luar aturan diteruskan lengkap dengan ringkasan percakapan.',
      },
      {
        title: 'Log semua tindakan',
        description: 'Yang bisa kamu periksa.',
      },
      {
        title: 'Pengujian dengan percakapan nyata',
        description: 'Dari bisnismu sebelum rilis.',
      },
      {
        title: 'Pendampingan dan penyesuaian',
        description: 'Setelah timmu memakainya.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami petakan percakapan dan tugas berulang, lalu bilang jujur mana yang layak diserahkan ke agent dan mana yang tidak.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description:
          'Kamu melihat contoh alur percakapan dan aturan tindakannya sebelum kami bangun penuh.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description:
          'Agent diuji dengan percakapan nyata, termasuk pertanyaan sulit dan permintaan yang aneh.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description:
          'Kami memantau log, memperbaiki jawaban yang meleset, dan menyesuaikan aturan seiring dipakai.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Klinik',
        scenarioTitle: 'Contoh penggunaan untuk Klinik',
        workflowLines: [
          'Pelanggan menulis "besok jam 4 bisa facial?".',
          'Agent mengecek kalender terapis, membuat booking, mengirim konfirmasi, mencatatnya di CRM, dan mengingatkan sehari sebelumnya.',
        ],
        outcome:
          'Contoh: Pelanggan menulis "besok jam 4 bisa facial?". Agent mengecek kalender terapis, membuat booking, mengirim konfirmasi, mencatatnya di CRM, dan mengingatkan sehari sebelumnya.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Contoh penggunaan untuk F&B',
        workflowLines: [
          'Agent menjawab menu, jam buka, dan ketersediaan meja, mencatat reservasi rombongan, lalu meneruskan komplain ke staf dengan konteks lengkap.',
        ],
        outcome:
          'Contoh: Agent menjawab menu, jam buka, dan ketersediaan meja, mencatat reservasi rombongan, lalu meneruskan komplain ke staf dengan konteks lengkap.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Properti',
        scenarioTitle: 'Contoh penggunaan untuk Properti',
        workflowLines: [
          'Agent menanyakan budget, lokasi, dan tipe unit, menjadwalkan survei, dan mengirim data calon pembeli ke agen yang tepat.',
        ],
        outcome:
          'Contoh: Agent menanyakan budget, lokasi, dan tipe unit, menjadwalkan survei, dan mengirim data calon pembeli ke agen yang tepat.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Jasa profesional',
        scenarioTitle: 'Contoh penggunaan untuk Jasa profesional',
        workflowLines: [
          'Agent menerima permintaan konsultasi, mengumpulkan informasi awal, dan menjadwalkan pertemuan di kalender.',
        ],
        outcome:
          'Contoh: Agent menerima permintaan konsultasi, mengumpulkan informasi awal, dan menjadwalkan pertemuan di kalender.',
      },
    ],
    chatbotVsAgentTable: {
      headers: ['Aspek', 'Chatbot', 'AI agent'],
      rows: [
        {
          aspect: 'Memahami konteks percakapan',
          chatbot: 'Terbatas pada daftar jawaban',
          agent: 'Membaca maksud dan riwayat chat',
        },
        {
          aspect: 'Bertindak',
          chatbot: 'Berhenti di balasan',
          agent: 'Membuat booking, mencatat data, mengirim follow-up',
        },
        {
          aspect: 'Memakai tool',
          chatbot: 'Biasanya tidak',
          agent: 'Kalender, database, CRM, invoice',
        },
        {
          aspect: 'Kasus di luar aturan',
          chatbot: 'Jawaban buntu',
          agent: 'Diserahkan ke staf dengan ringkasan',
        },
        {
          aspect: 'Jejak tindakan',
          chatbot: 'Seadanya',
          agent: 'Log lengkap',
        },
        {
          aspect: 'Cocok untuk',
          chatbot: 'Pertanyaan sederhana yang tetap',
          agent: 'Alur kerja yang butuh beberapa langkah',
        },
      ],
    },
    guardrails: [
      {
        id: 'batas-jelas',
        title: 'Batas jelas',
        description:
          'Agent hanya boleh melakukan tindakan yang kita tentukan bersama.',
      },
      {
        id: 'serah-manusia',
        title: 'Serah ke manusia',
        description:
          'Kasus sensitif, seperti komplain, diteruskan ke stafmu otomatis.',
      },
      {
        id: 'semua-tercatat',
        title: 'Semua tercatat',
        description:
          'Setiap tindakan agent punya log yang bisa kamu periksa.',
      },
      {
        id: 'data-milikmu',
        title: 'Data tetap milikmu',
        description:
          'Data bisnismu tetap milikmu, dan akses diberikan hanya seperlunya.',
      },
    ],
    prinsipTeknis:
      'Agent diberi akses seminimal mungkin ke tool yang dibutuhkan. Tindakan berisiko meminta persetujuan manusia. Setiap versi diuji dengan percakapan nyata sebelum rilis. Pengalaman kami mencakup sistem chat berbasis AI, API gateway pintar, pemroses dokumen berbasis AI, dan sistem operasional untuk brand minuman, pondok pesantren, dan gudang logistik.',
    hargaDanScope:
      'Biaya AI agent dihitung setelah audit gratis, karena bergantung pada jumlah tool yang terhubung, banyaknya aturan bisnis, dan volume pesan. Kamu tahu angkanya sebelum membayar apa pun.',
    siapkanSebelumAudit: [
      'Sepuluh pertanyaan yang paling sering masuk dari pelanggan',
      'Jam operasional dan aturan harga',
      'Daftar tindakan yang boleh dilakukan agent',
      'Siapa yang menangani kasus di luar aturan',
    ],
    faq: [
      {
        question: 'Apa bedanya chatbot dan AI agent?',
        answer:
          'Chatbot standar hanya membalas dari skrip statis dan sering buntu di luar kata kunci. AI agent operasional membaca maksud pesan, mengakses SOP perusahaan yang terisolasi, memanggil tool seperti kalender atau CRM, serta menyelesaikan alur kerja lengkap dengan serah terima ke staf manusia.',
      },
      {
        question: 'Berapa biaya membuat AI agent?',
        answer:
          'Investasi pembangunan AI agent dihitung menggunakan pendekatan Solusi Terukur Sesuai Skala Bisnis setelah Audit Gratis 30 Menit. Penentuannya mencakup jumlah integrasi tool, aturan guardrails bisnis, dan volume pesan, dengan termin DP 50% plus pelunasan 50% tanpa biaya per-user meski tim Anda bertumbuh.',
      },
      {
        question: 'Bagaimana kalau agent salah menjawab?',
        answer:
          'Setiap AI agent dilengkapi guardrails deterministik serta mekanisme human-in-the-loop (HITL). Apabila muncul pertanyaan sensitif, keluhan pelanggan, atau nominal di luar SOP perusahaan, agent langsung menghentikan tindakan otomatis dan meneruskan ringkasan percakapan beserta log lengkap kepada staf berwenang untuk verifikasi.',
      },
      {
        question: 'Apakah data pelanggan saya aman?',
        answer:
          'Seluruh data pelanggan, SOP internal, dan riwayat percakapan tetap menjadi hak milik penuh perusahaan Anda sesuai prinsip UU PDP. Tim chestaadotcom menerapkan prinsip akses seminimal mungkin selama masa integrasi dan mencabut seluruh kredensial akses teknis setelah sistem resmi diserahterimakan.',
      },
      {
        question: 'Apakah bisa lewat WhatsApp?',
        answer:
          'Ya, AI agent beroperasi melalui WhatsApp Business Platform resmi dari Meta yang memastikan keamanan nomor perusahaan dan kepatuhan aturan pesan bisnis. Selama Audit Gratis 30 Menit, kami menjelaskan persyaratan registrasi nomor, memilih alur konversi terbaik, serta mendampingi integrasi hingga siap digunakan.',
      },
      {
        question: 'Apakah AI Agent WhatsApp tetap aman dengan aturan AI Providers Meta 2026?',
        answer:
          'Ya. Bagian AI Providers pada ketentuan resmi WhatsApp Business Platform menyasar asisten AI umum ("tanya apa saja") sebagai produk utama, bukan bisnis yang memakai AI untuk melayani pelanggannya sendiri. Agen buatan chestaadotcom dikunci pada SOP resmi bisnis Anda dan tidak memakai data chat untuk melatih model AI umum pihak ketiga.',
      },
      {
        question: 'Tool apa saja yang bisa dihubungkan ke AI Agent (Kalender, Database, hingga Invoice)?',
        answer:
          'AI Agent kami dirancang sebagai agen tool-using yang membaca dan mencatat data secara tervalidasi ke Google Calendar, Google Sheets, CRM, database internal perusahaan, hingga memicu pembuatan draf PDF quotation dan invoice otomatis tanpa salin-tempel manual.',
      },
    ],
    hasAreaPages: true,
    updatedAt: '2026-12-30',
    title: 'AI agent',
    shortTitle: 'AI Agent',
    tagline: 'AI agent',
    shortPromise:
      'AI agent membaca maksud pelanggan, memakai tool seperti kalender dan database, lalu mengerjakan tugasnya sampai selesai.',
    summary:
      'AI agent adalah sistem yang memahami pesan pelanggan, memakai tool seperti kalender, database, atau CRM, lalu menyelesaikan tugas, misalnya membuat booking atau mengirim follow-up. chestaadotcom membangun AI agent untuk bisnis di Tangerang Selatan dan Jabodetabek, lengkap dengan batas tindakan dan serah ke manusia. Biaya dihitung setelah audit gratis.',
    bentoSpan: 'large',
    timeline: 'Hitungan minggu (estimasi pasti setelah audit)',
    bestForSummary: 'Balas WhatsApp, booking kalender, pencatatan CRM, dan follow-up',
    forWho: [
      'Menjawab pertanyaan yang sama berulang kali setiap hari.',
      'Punya pesan masuk malam hari yang baru terbalas besok pagi.',
      'Mencatat data dari chat ke spreadsheet secara manual.',
      'Kehilangan calon pelanggan karena tidak ada yang menindaklanjuti setelah mereka bertanya harga.',
    ],
    deliverables: [
      {
        title: 'Agent yang terhubung',
        description: 'Ke WhatsApp Business dan tool yang sudah kamu pakai.',
      },
      {
        title: 'Aturan tindakan',
        description: 'Apa yang boleh dan tidak boleh dilakukan agent, ditulis bersama kamu.',
      },
      {
        title: 'Serah ke staf',
        description: 'Kasus di luar aturan diteruskan lengkap dengan ringkasan percakapan.',
      },
      {
        title: 'Log semua tindakan',
        description: 'Yang bisa kamu periksa.',
      },
      {
        title: 'Pengujian dengan percakapan nyata',
        description: 'Dari bisnismu sebelum rilis.',
      },
      {
        title: 'Pendampingan dan penyesuaian',
        description: 'Setelah timmu memakainya.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami petakan percakapan dan tugas berulang, lalu bilang jujur mana yang layak diserahkan ke agent dan mana yang tidak.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description:
          'Kamu melihat contoh alur percakapan dan aturan tindakannya sebelum kami bangun penuh.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description:
          'Agent diuji dengan percakapan nyata, termasuk pertanyaan sulit dan permintaan yang aneh.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description:
          'Kami memantau log, memperbaiki jawaban yang meleset, dan menyesuaikan aturan seiring dipakai.',
      },
    ],
    useCases: [],
    stackChips: ['WhatsApp Business', 'Kalender & CRM', 'Batas Tindakan', 'Log Lengkap'],
    pricingNote: {
      label: 'Dihitung setelah audit gratis',
      reason:
        'Biaya AI agent dihitung setelah audit gratis, karena bergantung pada jumlah tool yang terhubung, banyaknya aturan bisnis, dan volume pesan.',
      scopeNote: 'Kamu tahu angkanya sebelum membayar apa pun.',
    },
    relatedCaseSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedPostSlugs: [
      'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
      'agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b',
      'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    ],
    seo: {
      title: 'Jasa AI Agent WhatsApp & Otomasi B2B | chestaadotcom',
      description:
        'Jasa pembuatan AI Agent WhatsApp Indonesia & otomasi B2B terkunci SOP, human-in-the-loop, patuh aturan Meta, tanpa biaya per-user. Audit gratis 30 menit.',
    },
    imageKey: 'serviceAiAgent',
  },

  // 3. software-custom
  {
    slug: 'software-custom',
    enSlug: 'custom-software',
    urlSlug: 'software-custom',
    eyebrow: 'Software custom',
    h1: 'Jasa pembuatan software custom: aplikasi web, dashboard, dan sistem operasional',
    sub: 'Sistem yang mengikuti cara kerjamu, bukan sebaliknya. Dari dashboard laporan sampai aplikasi operasional untuk timmu.',
    ringkasanSingkat:
      'chestaadotcom merancang software custom berbasis web dan kontrol akses RBAC untuk menggantikan spreadsheet berisiko salah ketik tanpa biaya langganan per-user. Berbekal pengalaman tiga proyek nyata (klien dirahasiakan) pada Brand Minuman, Gudang Logistik, dan Pondok Pesantren, seluruh kode sumber diserahkan 100% dengan termin DP 50% plus pelunasan 50% sebelum serah terima.',
    cocokKalau: [
      'Memakai spreadsheet yang makin berat dan sering salah.',
      'Punya beberapa aplikasi yang tidak saling terhubung.',
      'Menemukan aplikasi jadi yang tidak cocok dengan alur kerjamu.',
      'Butuh laporan yang diperbarui otomatis, atau portal untuk pelanggan dan mitra.',
    ],
    kapanTidakPerlu:
      'Kalau alurmu standar dan aplikasi jadi sudah memenuhi kebutuhan dengan biaya wajar, pakai itu. Software custom baru masuk akal saat alurmu khas atau data harus tersambung antar sistem.',
    yangKamuDapat: [
      {
        title: 'Alur dan kebutuhan yang ditulis jelas',
        description: 'Sebelum satu baris kode dibuat.',
      },
      {
        title: 'Aplikasi web responsif',
        description: 'Yang nyaman dipakai di HP dan desktop.',
      },
      {
        title: 'Login dan hak akses per peran',
        description: 'Misalnya admin, staf, dan pelanggan.',
      },
      {
        title: 'Dashboard dan laporan',
        description: 'Yang diperbarui dari data yang sama.',
      },
      {
        title: 'Integrasi dengan tool yang kamu pakai',
        description: 'Lewat API.',
      },
      {
        title: 'Dokumentasi dan pelatihan singkat',
        description: 'Untuk timmu.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami pelajari alur kerjamu dan bilang jujur apakah software custom memang diperlukan atau aplikasi jadi sudah cukup.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description:
          'Kamu mencoba kerangka layar dan alurnya sebelum fitur dibangun.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description:
          'Dibangun bertahap, setiap tahap dicoba oleh orang yang akan memakainya.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description:
          'Versi pertama dirilis lebih dulu, lalu disempurnakan berdasarkan pemakaian nyata.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Klinik',
        scenarioTitle: 'Contoh penggunaan untuk Klinik',
        workflowLines: [
          'Pencatatan pasien dan jadwal dalam satu sistem, dengan laporan harian untuk pemilik.',
        ],
        outcome:
          'Contoh: Pencatatan pasien dan jadwal dalam satu sistem, dengan laporan harian untuk pemilik.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Contoh penggunaan untuk F&B',
        workflowLines: [
          'Stok bahan dan laporan penjualan beberapa cabang di satu dashboard.',
        ],
        outcome:
          'Contoh: Stok bahan dan laporan penjualan beberapa cabang di satu dashboard.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Properti',
        scenarioTitle: 'Contoh penggunaan untuk Properti',
        workflowLines: [
          'Data calon pembeli dan status unit terpusat, sehingga tim tahu siapa yang perlu ditindaklanjuti.',
        ],
        outcome:
          'Contoh: Data calon pembeli dan status unit terpusat, sehingga tim tahu siapa yang perlu ditindaklanjuti.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Jasa profesional',
        scenarioTitle: 'Contoh penggunaan untuk Jasa profesional',
        workflowLines: [
          'Pelacakan proyek, tenggat, dan tagihan di satu tempat.',
        ],
        outcome:
          'Contoh: Pelacakan proyek, tenggat, dan tagihan di satu tempat.',
      },
    ],
    prinsipTeknis:
      'Kami mulai dari versi terkecil yang sudah berguna, lalu menambah fitur bertahap. Kode ditulis supaya mudah dirawat dan hak kepemilikannya disepakati tertulis di awal. Data dicadangkan dan akses dibatasi per peran.',
    hargaDanScope:
      'Dihitung setelah audit gratis. Yang memengaruhi biaya: jumlah peran pengguna, jumlah fitur, integrasi dengan tool lain, dan kebutuhan laporan. Kamu menerima angka dan cakupan kerjanya sebelum membayar apa pun.',
    siapkanSebelumAudit: [
      'Alur kerja sekarang dan aplikasi atau spreadsheet yang dipakai',
      'Siapa saja penggunanya dan perannya',
      'Laporan yang paling kamu butuhkan',
      'Contoh data nyata dengan informasi sensitif disamarkan',
    ],
    faq: [
      {
        question: 'Kapan saya perlu software custom, bukan aplikasi jadi?',
        answer:
          'Pilih aplikasi jadi apabila alur operasional perusahaan Anda masih standar. Software custom diperlukan saat aturan kerja Anda spesifik, data gudang atau keuangan harus terhubung antar divisi dengan kontrol akses RBAC, atau ketika biaya langganan SaaS per pengguna semakin membebani pertumbuhan tim.',
      },
      {
        question: 'Berapa biayanya?',
        answer:
          'Biaya pembangunan software custom diterapkan melalui skema Solusi Terukur Sesuai Skala Bisnis setelah Audit Gratis 30 Menit. Nilainya menyesuaikan jumlah peran pengguna, modul operasional, integrasi API, dan laporan yang dibutuhkan, dengan pembayaran DP 50% plus pelunasan 50% sebelum serah terima.',
      },
      {
        question: 'Apakah bisa dibangun bertahap?',
        answer:
          'Bisa, dan pendekatan bertahap merupakan standar rekayasa yang selalu kami rekomendasikan. Versi fase pertama memprioritaskan modul paling mendesak agar staf lapangan segera merasakan efisiensi nyata, lalu fitur tambahan dikembangkan bertahap berdasarkan hasil pemakaian langsung tanpa mengganggu operasional harian perusahaan.',
      },
      {
        question: 'Bagaimana dengan kepemilikan kode dan data?',
        answer:
          'Seluruh data operasional perusahaan, repositori kode sumber, domain, dan infrastruktur database menjadi 100% milik perusahaan Anda sesuai perjanjian tertulis sejak awal proyek. Tidak ada skema kunci vendor maupun tagihan sewa lisensi per akun meski seluruh karyawan mengakses sistem tersebut.',
      },
      {
        question: 'Siapa yang merawat setelah rilis?',
        answer:
          'Setelah sistem rilis dan melewati masa dukungan perbaikan awal, perusahaan Anda dapat memilih kontrak pemeliharaan berkala bersama tim kami atau menyerahkannya kepada tim IT internal. Karena kode sumber ditulis modular dengan dokumentasi arsitektur jelas, peralihan pengelolaan berlangsung lancar tanpa hambatan.',
      },
    ],
    hasAreaPages: false,
    updatedAt: '2026-12-24',
    title: 'Software custom',
    shortTitle: 'Software Custom',
    tagline: 'Software custom',
    shortPromise:
      'Sistem yang mengikuti cara kerjamu, bukan sebaliknya. Dari dashboard laporan sampai aplikasi operasional untuk timmu.',
    summary:
      'Software custom dari chestaadotcom mencakup aplikasi web, dashboard, dan sistem operasional untuk bisnis di Tangerang Selatan dan Jabodetabek. Dibangun mengikuti alur kerja yang sudah berjalan di timmu, dimulai dari versi kecil yang bisa dipakai cepat lalu dikembangkan bertahap. Biaya dihitung setelah audit gratis.',
    bentoSpan: 'small',
    timeline: 'Hitungan minggu (estimasi pasti setelah audit)',
    bestForSummary: 'Aplikasi web, dashboard laporan, dan sistem operasional',
    forWho: [
      'Memakai spreadsheet yang makin berat dan sering salah.',
      'Punya beberapa aplikasi yang tidak saling terhubung.',
      'Menemukan aplikasi jadi yang tidak cocok dengan alur kerjamu.',
      'Butuh laporan yang diperbarui otomatis, atau portal untuk pelanggan dan mitra.',
    ],
    deliverables: [
      {
        title: 'Alur dan kebutuhan yang ditulis jelas',
        description: 'Sebelum satu baris kode dibuat.',
      },
      {
        title: 'Aplikasi web responsif',
        description: 'Yang nyaman dipakai di HP dan desktop.',
      },
      {
        title: 'Login dan hak akses per peran',
        description: 'Misalnya admin, staf, dan pelanggan.',
      },
      {
        title: 'Dashboard dan laporan',
        description: 'Yang diperbarui dari data yang sama.',
      },
      {
        title: 'Integrasi dengan tool yang kamu pakai',
        description: 'Lewat API.',
      },
      {
        title: 'Dokumentasi dan pelatihan singkat',
        description: 'Untuk timmu.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami pelajari alur kerjamu dan bilang jujur apakah software custom memang diperlukan atau aplikasi jadi sudah cukup.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description: 'Kamu mencoba kerangka layar dan alurnya sebelum fitur dibangun.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description: 'Dibangun bertahap, setiap tahap dicoba oleh orang yang akan memakainya.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description: 'Versi pertama dirilis lebih dulu, lalu disempurnakan berdasarkan pemakaian nyata.',
      },
    ],
    useCases: [],
    stackChips: ['Aplikasi Web', 'Hak Akses Peran', 'Dashboard Laporan', 'Integrasi API'],
    pricingNote: {
      label: 'Dihitung setelah audit gratis',
      reason:
        'Dihitung setelah audit gratis. Yang memengaruhi biaya: jumlah peran pengguna, jumlah fitur, integrasi dengan tool lain, dan kebutuhan laporan.',
      scopeNote: 'Kamu menerima angka dan cakupan kerjanya sebelum membayar apa pun.',
    },
    relatedCaseSlugs: ['dashboard-kafe', 'pemroses-dokumen'],
    relatedPostSlugs: [
      'berapa-biaya-bikin-website-bisnis-panduan-harga',
      'vibe-coding-untuk-bisnis-kapan-cukup-kapan-berbahaya',
    ],
    seo: {
      title: 'Jasa Software Custom & RBAC B2B Tangsel | chestaadotcom',
      description:
        'Software custom web, dashboard RBAC & sistem gudang tanpa biaya langganan per-user. Teruji di proyek NDA logistik, F&B & pesantren. Audit Gratis 30 Menit.',
    },
    imageKey: 'serviceSoftwareCustom',
  },

  // 4. otomasi-workflow
  {
    slug: 'otomasi-workflow',
    enSlug: 'workflow-automation',
    urlSlug: 'otomasi-workflow',
    eyebrow: 'Otomasi workflow',
    h1: 'Jasa otomasi workflow bisnis: sambungkan WhatsApp, Sheets, kalender, dan invoice',
    sub: 'Pekerjaan berulang yang selama ini disalin manual antar aplikasi jadi berjalan otomatis, lengkap dengan notifikasi kalau ada yang gagal.',
    ringkasanSingkat:
      'Jasa otomasi workflow B2B chestaadotcom mengotomatiskan rekap prospek WhatsApp ke spreadsheet/CRM, pengingat follow-up terjadwal, hingga pembuatan PDF quotation dan invoice otomatis tanpa salin-tempel manual—lengkap dengan audit log dan notifikasi gagal. Tanpa biaya per pengguna, termin DP 50%/50%, 100% kepemilikan aset klien, dimulai dari Audit Gratis 30 Menit.',
    cocokKalau: [
      'Memasukkan data yang sama ke dua atau tiga tempat.',
      'Menyusun laporan mingguan secara manual.',
      'Mengandalkan ingatan staf untuk pengingat dan notifikasi.',
      'Sering terlambat mengirim invoice atau tagihan.',
    ],
    kapanTidakPerlu:
      'Kalau tugasnya hanya muncul beberapa kali sebulan, mengerjakannya manual lebih murah daripada membangun otomasi. Kami akan bilang begitu kalau memang itu jawabannya.',
    yangKamuDapat: [
      {
        title: 'Pemetaan alur kerja',
        description: 'Sebelum otomasi dibuat.',
      },
      {
        title: 'Otomasi antar tool',
        description: 'Yang kamu pakai.',
      },
      {
        title: 'Penanganan error dan notifikasi',
        description: 'Saat ada langkah yang gagal.',
      },
      {
        title: 'Log eksekusi',
        description: 'Yang bisa diperiksa.',
      },
      {
        title: 'Dokumentasi alur',
        description: 'Supaya timmu paham apa yang berjalan.',
      },
      {
        title: 'Opsional: AI untuk langkah teks',
        description:
          'Untuk langkah yang perlu memahami teks, misalnya mengelompokkan pesan masuk.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description:
          'Kami catat tugas berulang timmu dan pilih yang paling banyak memakan waktu.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description:
          'Kamu melihat diagram alurnya dan memastikan aturannya benar.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description:
          'Otomasi dijalankan dengan data contoh, termasuk skenario gagal.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description:
          'Kami memantau log dan memperbaiki saat tool pihak ketiga berubah.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Klinik',
        scenarioTitle: 'Contoh penggunaan untuk Klinik',
        workflowLines: [
          'Pengingat janji temu terkirim otomatis, dan rekap harian masuk ke pemilik setiap malam.',
        ],
        outcome:
          'Contoh: Pengingat janji temu terkirim otomatis, dan rekap harian masuk ke pemilik setiap malam.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Contoh penggunaan untuk F&B',
        workflowLines: [
          'Penjualan harian terekap ke Google Sheets, dan notifikasi muncul saat stok bahan menipis.',
        ],
        outcome:
          'Contoh: Penjualan harian terekap ke Google Sheets, dan notifikasi muncul saat stok bahan menipis.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Properti',
        scenarioTitle: 'Contoh penggunaan untuk Properti',
        workflowLines: [
          'Calon pembeli dari formulir iklan masuk ke CRM dan agen yang bertugas langsung diberi tahu.',
        ],
        outcome:
          'Contoh: Calon pembeli dari formulir iklan masuk ke CRM dan agen yang bertugas langsung diberi tahu.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Jasa profesional',
        scenarioTitle: 'Contoh penggunaan untuk Jasa profesional',
        workflowLines: [
          'Invoice terkirim otomatis setelah proyek selesai, lalu pengingat pembayaran dikirim sesuai jadwal.',
        ],
        outcome:
          'Contoh: Invoice terkirim otomatis setelah proyek selesai, lalu pengingat pembayaran dikirim sesuai jadwal.',
      },
    ],
    prinsipTeknis:
      'Setiap alur punya penanganan kegagalan dan notifikasi, jadi masalah ketahuan sebelum pelanggan yang menemukannya. Akses ke tiap aplikasi dibatasi seperlunya. Alur didokumentasikan supaya tidak bergantung pada satu orang.',
    hargaDanScope:
      'Dihitung secara terukur sesuai skala bisnis setelah Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan, berdasarkan jumlah alur integrasi, aplikasi yang dihubungkan, dan volume pemrosesan data. Pembayaran mengikuti termin DP 50% di awal dan pelunasan 50% sebelum serah terima, tanpa biaya per pengguna dan 100% kepemilikan alur milik perusahaan Anda.',
    siapkanSebelumAudit: [
      'Daftar tugas berulang dan seberapa sering terjadi',
      'Aplikasi yang dipakai di tiap langkah',
      'Aturan pengecualian, misalnya kapan harus ditangani manual',
      'Siapa yang diberi tahu kalau ada langkah yang gagal',
    ],
    faq: [
      {
        question: 'Apa bedanya otomasi workflow dan AI agent?',
        answer:
          'Otomasi workflow menjalankan urutan tugas beraturan deterministik, seperti menyalin pesanan masuk ke Google Sheets atau mengirim invoice tepat waktu. Sebaliknya, AI agent digunakan saat proses butuh memahami bahasa alami pesan pelanggan, membaca dokumen bebas, serta mengambil keputusan bertahap dengan pengawasan human-in-the-loop.',
      },
      {
        question: 'Aplikasi apa saja yang bisa dihubungkan?',
        answer:
          'Hampir seluruh perangkat lunak modern yang menyediakan API resmi, webhook, atau konektor terstandar dapat kami hubungkan, mulai dari WhatsApp Business, Google Sheets, kalender, software akuntansi, hingga sistem CRM internal. Kelayakan dan batas integrasinya selalu kami periksa tuntas saat Audit Gratis 30 Menit.',
      },
      {
        question: 'Bagaimana kalau satu langkah gagal?',
        answer:
          'Setiap alur otomasi dirancang dengan mekanisme retry terukur, log eksekusi yang mudah diaudit, serta notifikasi kegagalan seketika ke penanggung jawab tim Anda. Dengan sistem monitoring ini, kendala integrasi pihak ketiga langsung terdeteksi lebih cepat sebelum memengaruhi pelayanan pelanggan maupun pencatatan keuangan.',
      },
      {
        question: 'Apakah ada biaya bulanan?',
        answer:
          'Pembangunan otomasi kami mengikuti skema Solusi Terukur Sesuai Skala Bisnis tanpa biaya per-user yang membebani tim Anda. Langganan aplikasi pihak ketiga dibayarkan langsung oleh perusahaan Anda ke penyedia terkait, sedangkan biaya pemeliharaan berkala dari kami hanya berlaku jika Anda memilih kontrak perawatan.',
      },
      {
        question: 'Berapa lama pengerjaannya?',
        answer:
          'Satu alur otomasi tunggal yang jelas aturannya umumnya selesai dalam hitungan hari kerja, sedangkan rangkaian beberapa alur lintas divisi dan integrasi sistem internal memerlukan beberapa minggu hingga uji coba penuh. Estimasi jadwal terukur kami cantumkan tertulis di proposal setelah sesi audit selesai.',
      },
    ],
    hasAreaPages: false,
    updatedAt: '2026-12-24',
    title: 'Otomasi workflow',
    shortTitle: 'Otomasi Workflow',
    tagline: 'Otomasi workflow',
    shortPromise:
      'Pekerjaan berulang yang selama ini disalin manual antar aplikasi jadi berjalan otomatis, lengkap dengan notifikasi kalau ada yang gagal.',
    summary:
      'Otomasi workflow chestaadotcom menghubungkan WhatsApp Business, Google Sheets, kalender, dan invoice agar pekerjaan berulang berjalan otomatis lengkap dengan audit log serta notifikasi gagal. Melayani perusahaan di Tangerang Selatan dan Jabodetabek dengan skema Solusi Terukur Sesuai Skala Bisnis, 100% kepemilikan aset, dan Audit Gratis 30 Menit.',
    bentoSpan: 'small',
    timeline: 'Hitungan hari hingga minggu (estimasi setelah audit)',
    bestForSummary: 'Sambungkan WhatsApp, Sheets, kalender, dan invoice otomatis',
    forWho: [
      'Memasukkan data yang sama ke dua atau tiga tempat.',
      'Menyusun laporan mingguan secara manual.',
      'Mengandalkan ingatan staf untuk pengingat dan notifikasi.',
      'Sering terlambat mengirim invoice atau tagihan.',
    ],
    deliverables: [
      {
        title: 'Pemetaan alur kerja',
        description: 'Sebelum otomasi dibuat.',
      },
      {
        title: 'Otomasi antar tool',
        description: 'Yang kamu pakai.',
      },
      {
        title: 'Penanganan error dan notifikasi',
        description: 'Saat ada langkah yang gagal.',
      },
      {
        title: 'Log eksekusi',
        description: 'Yang bisa diperiksa.',
      },
      {
        title: 'Dokumentasi alur',
        description: 'Supaya timmu paham apa yang berjalan.',
      },
      {
        title: 'Opsional: AI untuk langkah teks',
        description: 'Untuk langkah yang perlu memahami teks, misalnya mengelompokkan pesan masuk.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 menit',
        title: 'Audit gratis (30 menit)',
        description: 'Kami catat tugas berulang timmu dan pilih yang paling banyak memakan waktu.',
      },
      {
        num: '2',
        duration: 'Tahap 2',
        title: 'Rancang dan prototipe',
        description: 'Kamu melihat diagram alurnya dan memastikan aturannya benar.',
      },
      {
        num: '3',
        duration: 'Tahap 3',
        title: 'Bangun dan uji',
        description: 'Otomasi dijalankan dengan data contoh, termasuk skenario gagal.',
      },
      {
        num: '4',
        duration: 'Tahap 4',
        title: 'Rilis dan rawat',
        description: 'Kami memantau log dan memperbaiki saat tool pihak ketiga berubah.',
      },
    ],
    useCases: [],
    stackChips: ['WhatsApp', 'Google Sheets', 'Kalender & Invoice', 'Log & Notifikasi'],
    pricingNote: {
      label: 'Solusi Terukur Sesuai Skala Bisnis',
      reason:
        'Dihitung sesuai skala bisnis berdasarkan jumlah alur kerja, integrasi API, dan mekanisme log kegagalan setelah audit gratis 30 menit.',
      scopeNote:
        'Termin DP 50%/50%, tanpa biaya per-user, dan seluruh dokumentasi alur diserahkan 100% milik perusahaan Anda.',
    },
    relatedCaseSlugs: ['lead-properti'],
    relatedPostSlugs: [
      'Cara-Otomasi-Workflow-Bisnis-Tanpa-Harus-Ganti-Semua-Aplikasi-Lama',
      'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    ],
    seo: {
      title: 'Jasa Otomasi Workflow Bisnis B2B Tangsel | chestaadotcom',
      description:
        'Jasa otomasi workflow B2B sambungkan WhatsApp, Sheets, kalender & invoice dengan log gagal. Tanpa biaya per-user, 100% kepemilikan. Audit gratis 30 menit.',
    },
    imageKey: 'serviceOtomasiWorkflow',
  },
];

// ============================================================================
// ENGLISH SERVICES DATA (1:1 FAITHFUL TRANSLATION OF SECTION 4)
// ============================================================================
export const SERVICES_DATA_EN: ServiceItem[] = [
  // 1. website-development (pembuatan-website)
  {
    slug: 'pembuatan-website',
    enSlug: 'website-development',
    urlSlug: 'website-development',
    eyebrow: 'Website and landing page development',
    h1: 'Website and landing page development for businesses in South Tangerang',
    sub: 'Websites that open quickly, state clearly what you offer, and are ready for ads. Built so visitors actually contact you, not just browse.',
    ringkasanSingkat:
      'chestaadotcom engineers B2B websites using static and server-side architecture loading in <2 seconds on mobile, proven on the public Rumah Tropis case study. Every site ships with clean Schema.org for AI citation, direct WhatsApp conversion, Tailored to Business Scale scoping, and 100% client ownership via a Free 30-Minute Audit.',
    cocokKalau: [
      'You are already running ads, but visitors leave right away.',
      'You do not have a website yet, or your current site is slow and hard to open on mobile phones.',
      'You want prospective customers to book or chat without taking many steps.',
      'You want to be found on Google when people search for your service in your area.',
    ],
    kapanTidakPerlu:
      'If you only need a single page for a bio link and are not advertising anything yet, a free template is enough. We are much more useful when that page needs to generate messages, bookings, or purchases.',
    yangKamuDapat: [
      {
        title: 'Page structure and copy',
        description:
          'Answers prospective customers’ questions before they have to ask.',
      },
      {
        title: 'Responsive design',
        description: 'Clean and tidy on mobile phones, tablets, and desktops.',
      },
      {
        title: 'Speed',
        description:
          'Optimized images, only necessary scripts, tested on PageSpeed Insights.',
      },
      {
        title: 'Foundational SEO',
        description:
          'Titles and descriptions for each page, heading structure, sitemap, and structured data.',
      },
      {
        title: 'WhatsApp buttons and forms',
        description: 'Deliver messages straight to you.',
      },
      {
        title: 'Basic tracking',
        description:
          'If you want it, so you can see where your visitors come from.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We look at your business goals, your existing pages, and competitors around you.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description:
          'You review the structure and layout before we build it in full.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description:
          'Built, then tested on mobile phones and on PageSpeed Insights.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description:
          'Live online, monitored, and refined after visitor data comes in.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Clinic',
        scenarioTitle: 'Example use case for Clinics',
        workflowLines: [
          'One page per treatment with starting prices, practice hours, and a booking button via WhatsApp.',
          'Prospective patients know what is offered and can book a slot right away.',
        ],
        outcome:
          'Example: One page per treatment with starting prices, practice hours, and a booking button via WhatsApp. Prospective patients know what is offered and can book a slot right away.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Example use case for F&B',
        workflowLines: [
          'Menu, opening hours, map, and an order or reservation button on one lightweight page.',
          'People searching for a nearby cafe get their answer immediately.',
        ],
        outcome:
          'Example: Menu, opening hours, map, and an order or reservation button on one lightweight page. People searching for a nearby cafe get their answer immediately.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Property',
        scenarioTitle: 'Example use case for Property',
        workflowLines: [
          'A page per project with a gallery, unit types, and an interest form.',
          'Prospective buyer messages arrive complete with the unit type they are interested in.',
        ],
        outcome:
          'Example: A page per project with a gallery, unit types, and an interest form. Prospective buyer messages arrive complete with the unit type they are interested in.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Professional services',
        scenarioTitle: 'Example use case for Professional services',
        workflowLines: [
          'A service page with a clear workflow and a consultation form.',
          'Visitors understand the process before reaching out.',
        ],
        outcome:
          'Example: A service page with a clear workflow and a consultation form. Visitors understand the process before reaching out.',
      },
    ],
    comparisonTable: {
      headers: ['Category', 'Landing page', 'Company profile', 'Custom web'],
      rows: [
        {
          feature: 'Best for',
          landingPage: 'One goal, such as bookings or ads',
          companyProfile: 'Businesses that need a complete, credible presence',
          webCustom: 'Specific needs such as booking, payments, or login',
        },
        {
          feature: 'Number of pages',
          landingPage: 'One page',
          companyProfile: 'Multiple pages',
          webCustom: 'As needed',
        },
        {
          feature: 'Common contents',
          landingPage: 'Offer, proof, action button',
          companyProfile: 'Profile, services, gallery, contact',
          webCustom: 'Custom features and integrations',
        },
        {
          feature: 'Scope & Estimate',
          landingPage: 'Tailored to Business Scale',
          companyProfile: 'Calculated by number of pages',
          webCustom: 'Calculated after free audit',
        },
      ],
    },
    prinsipTeknis:
      'Pages are built statically so they stay fast (<2 seconds). Images are compressed and sized properly. Third-party scripts are added only when truly needed. Results are tested on mobile phones, not just on laptops.',
    hargaDanScope:
      'Tailored to your business scale based on page architecture, features (such as booking or system integrations), and conversion workflows. We share the exact written proposal after the free 30-minute audit, before you pay anything.',
    siapkanSebelumAudit: [
      'Links to your social media or old website',
      'Examples of competitor websites you like',
      'The main action you want from visitors (book, chat, or buy)',
      'Existing photos and logo',
    ],
    faq: [
      {
        question: 'How is website development investment calculated?',
        answer:
          'Every website project follows our Tailored to Business Scale model, covering conversion landing pages, corporate company profiles, or custom-feature builds. Exact scope, deliverable specifications, and 50%/50% milestone terms are provided transparently in writing right after your Free 30-Minute Audit.',
      },
      {
        question: 'How long does it take to build?',
        answer:
          'Focused B2B landing pages typically launch within a few business days once copy and wireframes are approved, while multi-page corporate sites or integrated web platforms take a few weeks. Every phase includes real-device mobile speed testing before going live.',
      },
      {
        question: 'Can my website appear on Google?',
        answer:
          'We engineer complete technical SEO and AEO foundations covering sub-2-second mobile load speed, unique metadata, semantic HTML headings, XML sitemaps, and Schema.org JSON-LD. Because search rankings also reflect market competition, we guarantee clean engineering standards without promising instant rank positions.',
      },
      {
        question: 'Whose name are the domain and hosting registered under?',
        answer:
          'All domain names, cloud hosting accounts, source code repositories, and operational databases are registered directly under your company’s legal name. Your organization retains 100% asset ownership and infrastructure control from day one with zero vendor lock-in or recurring per-user licensing fees.',
      },
      {
        question: 'After release, who maintains the website?',
        answer:
          'After launch and your initial post-release support window, your company can freely choose a monthly care plan with chestaadotcom or transition ongoing management to an internal team. Every project ships with clean, documented code so handovers remain completely seamless.',
      },
    ],
    hasAreaPages: true,
    updatedAt: '2026-12-24',
    title: 'Website and landing page development',
    shortTitle: 'Website Development',
    tagline: 'Website and landing page development',
    shortPromise:
      'High-speed web infrastructure (<2 seconds) that keeps ad spend efficient and builds B2B client trust.',
    summary:
      'Website development at chestaadotcom covers landing pages, company profiles, and custom websites for businesses in South Tangerang and Greater Jakarta. Every page is engineered to load fast (<2 seconds), read comfortably on mobile phones, and focus on one clear conversion goal, such as a booking or a WhatsApp consultation. Tailored to your business scale.',
    bentoSpan: 'large',
    timeline: 'Days (simple landing page)',
    bestForSummary: 'Ad landing pages, company profiles, and custom business websites',
    forWho: [
      'You are already running ads, but visitors leave right away.',
      'You do not have a website yet, or your current site is slow and hard to open on mobile phones.',
      'You want prospective customers to book or chat without taking many steps.',
      'You want to be found on Google when people search for your service in your area.',
    ],
    deliverables: [
      {
        title: 'Page structure and copy',
        description: 'Answers prospective customers’ questions before they have to ask.',
      },
      {
        title: 'Responsive design',
        description: 'Clean and tidy on mobile phones, tablets, and desktops.',
      },
      {
        title: 'Speed',
        description: 'Optimized images, only necessary scripts, tested on PageSpeed Insights.',
      },
      {
        title: 'Foundational SEO',
        description: 'Titles and descriptions for each page, heading structure, sitemap, and structured data.',
      },
      {
        title: 'WhatsApp buttons and forms',
        description: 'Deliver messages straight to you.',
      },
      {
        title: 'Basic tracking',
        description: 'If you want it, so you can see where your visitors come from.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description: 'We look at your business goals, your existing pages, and competitors around you.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description: 'You review the structure and layout before we build it in full.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description: 'Built, then tested on mobile phones and on PageSpeed Insights.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description: 'Live online, monitored, and refined after visitor data comes in.',
      },
    ],
    useCases: [],
    stackChips: ['Static Pages', 'Image Compression', 'Structured Data', 'PageSpeed Insights'],
    pricingNote: {
      label: 'Tailored to Business Scale',
      reason:
        'Scoped according to your business scale, page architecture, custom features, and WhatsApp conversion integrations.',
      scopeNote:
        'We share the exact figure after the free audit, before you pay anything.',
    },
    relatedCaseSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedPostSlugs: [
      'kenapa-landing-page-lambat-bikin-iklan-boncos',
      'berapa-biaya-bikin-website-bisnis-panduan-harga',
      'checklist-landing-page-konversi-tinggi-umkm-b2b',
    ],
    seo: {
      title: 'Fast B2B Website Development (<2s) Tangsel | chestaadotcom',
      description:
        'High-speed B2B web architecture (<2s mobile, proven on Rumah Tropis), Schema.org & GEO/AEO ready, 100% client asset ownership. Book a Free 30-Minute Audit.',
    },
    imageKey: 'serviceWebLandingPage',
  },

  // 2. ai-agents (ai-agent)
  {
    slug: 'ai-agent',
    enSlug: 'ai-agents',
    urlSlug: 'ai-agents',
    eyebrow: 'AI agent',
    h1: 'AI agent services for business: automated WhatsApp replies, bookings, and follow-ups',
    sub: 'An AI agent reads customer intent, uses tools like your calendar and database, and completes the task through to the end. When a human is needed, the agent hands it over to your team with a summary.',
    ringkasanSingkat:
      'chestaadotcom engineers tool-using WhatsApp AI Agents for B2B companies across Indonesia that connect WhatsApp directly to your Calendar, Database/CRM, and draft Invoices. Every agent is strictly SOP-locked with Human-in-the-Loop controls, complies with Meta AI Providers terms, eliminates per-user SaaS fees, and grants 100% asset ownership—starting with a Free 30-Minute Audit with Chesta Azka and Zeeshan.',
    cocokKalau: [
      'You answer the exact same questions repeatedly every day.',
      'You receive incoming messages at night that only get answered the next morning.',
      'You copy data from chats into spreadsheets manually.',
      'You lose prospective customers because no one follows up after they ask for prices.',
    ],
    kapanTidakPerlu:
      'If you only receive a few messages a day and every single one needs a personal touch, an agent is not needed yet. We will tell you that openly during the audit.',
    yangKamuDapat: [
      {
        title: 'A connected agent',
        description:
          'Linked to WhatsApp Business and the tools you already use.',
      },
      {
        title: 'Action rules',
        description:
          'What the agent may and may not do, written together with you.',
      },
      {
        title: 'Staff handover',
        description:
          'Out-of-rule cases are forwarded complete with a conversation summary.',
      },
      {
        title: 'Complete action log',
        description: 'Every action is recorded so you can inspect it.',
      },
      {
        title: 'Real-conversation testing',
        description: 'Tested with real conversations from your business before release.',
      },
      {
        title: 'Support and adjustments',
        description: 'Ongoing tuning after your team starts using it.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We map your recurring conversations and tasks, then tell you honestly which ones should be handled by an agent and which should not.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description:
          'You see sample conversation flows and action rules before we build the full system.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description:
          'The agent is tested with real conversations, including tough questions and unusual requests.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description:
          'We monitor the logs, fix off-target replies, and adjust the rules as it gets used.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Clinic',
        scenarioTitle: 'Example use case for Clinics',
        workflowLines: [
          'A customer writes "can I book a facial tomorrow at 4 PM?".',
          'The agent checks the therapist calendar, creates the booking, sends a confirmation, records it in the CRM, and sends a reminder the day before.',
        ],
        outcome:
          'Example: A customer writes "can I book a facial tomorrow at 4 PM?". The agent checks the therapist calendar, creates the booking, sends a confirmation, records it in the CRM, and sends a reminder the day before.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Example use case for F&B',
        workflowLines: [
          'The agent answers menu, opening hour, and table availability questions, records group reservations, and forwards complaints to staff with full context.',
        ],
        outcome:
          'Example: The agent answers menu, opening hour, and table availability questions, records group reservations, and forwards complaints to staff with full context.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Property',
        scenarioTitle: 'Example use case for Property',
        workflowLines: [
          'The agent asks about budget, location, and unit type, schedules a site visit, and sends the prospective buyer’s details to the right agent.',
        ],
        outcome:
          'Example: The agent asks about budget, location, and unit type, schedules a site visit, and sends the prospective buyer’s details to the right agent.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Professional services',
        scenarioTitle: 'Example use case for Professional services',
        workflowLines: [
          'The agent receives consultation requests, gathers initial information, and schedules a meeting on the calendar.',
        ],
        outcome:
          'Example: The agent receives consultation requests, gathers initial information, and schedules a meeting on the calendar.',
      },
    ],
    chatbotVsAgentTable: {
      headers: ['Aspect', 'Chatbot', 'AI agent'],
      rows: [
        {
          aspect: 'Understanding conversation context',
          chatbot: 'Limited to a preset list of answers',
          agent: 'Reads intent and chat history',
        },
        {
          aspect: 'Taking action',
          chatbot: 'Stops at replying',
          agent: 'Creates bookings, logs data, sends follow-ups',
        },
        {
          aspect: 'Using tools',
          chatbot: 'Usually no',
          agent: 'Calendar, database, CRM, invoice',
        },
        {
          aspect: 'Out-of-rule cases',
          chatbot: 'Dead-end answer',
          agent: 'Handed over to staff with a summary',
        },
        {
          aspect: 'Action trail',
          chatbot: 'Minimal',
          agent: 'Complete log',
        },
        {
          aspect: 'Best for',
          chatbot: 'Simple, fixed questions',
          agent: 'Workflows that require multiple steps',
        },
      ],
    },
    guardrails: [
      {
        id: 'batas-jelas',
        title: 'Clear boundaries',
        description:
          'The agent may only perform actions we explicitly agree on together.',
      },
      {
        id: 'serah-manusia',
        title: 'Human handover',
        description:
          'Sensitive cases, such as complaints, are forwarded to your staff automatically.',
      },
      {
        id: 'semua-tercatat',
        title: 'Everything logged',
        description:
          'Every action taken by the agent has a log you can inspect.',
      },
      {
        id: 'data-milikmu',
        title: 'Your data stays yours',
        description:
          'Your business data remains yours, and access is granted only as needed.',
      },
    ],
    prinsipTeknis:
      'The agent is given the minimum access needed for its tools. High-risk actions ask for human approval. Every version is tested with real conversations before release. Our experience includes AI-based chat systems, smart API gateways, and AI-based document processors.',
    hargaDanScope:
      'AI agent pricing is calculated after the free audit, because it depends on the number of connected tools, business rules, and message volume. You know the figure before paying anything.',
    siapkanSebelumAudit: [
      'The ten questions customers ask most frequently',
      'Operating hours and pricing rules',
      'The list of actions the agent is allowed to take',
      'Who handles cases that fall outside the rules',
    ],
    faq: [
      {
        question: 'What is the difference between a chatbot and an AI agent?',
        answer:
          'Standard chatbots reply only from rigid preset scripts and break on unfamiliar phrasing. An operational AI agent reads customer intent, retrieves strictly from your isolated company SOP knowledge base, invokes tools like calendars or CRMs, and escalates complex cases cleanly to staff.',
      },
      {
        question: 'How much does it cost to build an AI agent?',
        answer:
          'AI agent projects are scoped transparently under our Tailored to Business Scale model after a Free 30-Minute Audit. Final scope reflects connected business tools, deterministic guardrail complexity, and message volume, billed on 50% deposit and 50% handover terms with zero per-user fees.',
      },
      {
        question: 'What if the agent gives a wrong answer?',
        answer:
          'Every agent enforces deterministic guardrails and mandatory human-in-the-loop (HITL) handover protocols. Whenever customer requests involve edge-case pricing, sensitive complaints, or ambiguous inputs, the agent halts automated replies and sends a structured conversation summary plus action logs to your authorized staff.',
      },
      {
        question: 'Is my customer data safe?',
        answer:
          'Your company retains 100% ownership of all customer records, internal SOP documents, and conversation histories in compliance with Indonesian PDP principles. Our engineers enforce strict least-privilege access during integration and revoke all technical credentials immediately upon handover or plan completion.',
      },
      {
        question: 'Can it run on WhatsApp?',
        answer:
          'Yes, our AI agents operate over Meta’s official WhatsApp Business Platform to protect your business phone number and maintain messaging compliance. During the Free 30-Minute Audit, we explain verification policies, map optimal booking flows, and guide your onboarding end to end.',
      },
      {
        question: 'Does a custom WhatsApp AI Agent remain compliant with Meta 2026 AI Providers rules?',
        answer:
          'Yes. The AI Providers section of Meta WhatsApp Business Platform terms targets standalone general-purpose ("ask anything") assistants as the primary product, not businesses using AI to serve their own customers. Our agents stay strictly locked to your company SOP and never train external models on your chat data.',
      },
      {
        question: 'Which operational tools can the AI Agent connect to (Calendar, Database, Invoices)?',
        answer:
          'Our tool-using AI Agents read and write validated records across Google Calendar, Google Sheets, CRMs, internal operational databases, and automated PDF quotation or invoice drafts without manual copy-paste.',
      },
    ],
    hasAreaPages: true,
    updatedAt: '2026-12-30',
    title: 'AI agent',
    shortTitle: 'AI Agent',
    tagline: 'AI agent',
    shortPromise:
      'An AI agent reads customer intent, uses tools like your calendar and database, and completes the task through to the end.',
    summary:
      'An AI agent is a system that understands customer messages, uses tools like calendars, databases, or CRMs, and completes tasks such as creating a booking or sending a follow-up. chestaadotcom builds AI agents for businesses in South Tangerang and Greater Jakarta, complete with action boundaries and human handover. Pricing is calculated after a free audit.',
    bentoSpan: 'large',
    timeline: 'Weeks (exact estimate after audit)',
    bestForSummary: 'WhatsApp replies, calendar bookings, CRM logging, and follow-ups',
    forWho: [
      'You answer the exact same questions repeatedly every day.',
      'You receive incoming messages at night that only get answered the next morning.',
      'You copy data from chats into spreadsheets manually.',
      'You lose prospective customers because no one follows up after they ask for prices.',
    ],
    deliverables: [
      {
        title: 'A connected agent',
        description: 'Linked to WhatsApp Business and the tools you already use.',
      },
      {
        title: 'Action rules',
        description: 'What the agent may and may not do, written together with you.',
      },
      {
        title: 'Staff handover',
        description: 'Out-of-rule cases are forwarded complete with a conversation summary.',
      },
      {
        title: 'Complete action log',
        description: 'Every action is recorded so you can inspect it.',
      },
      {
        title: 'Real-conversation testing',
        description: 'Tested with real conversations from your business before release.',
      },
      {
        title: 'Support and adjustments',
        description: 'Ongoing tuning after your team starts using it.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We map your recurring conversations and tasks, then tell you honestly which ones should be handled by an agent and which should not.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description:
          'You see sample conversation flows and action rules before we build the full system.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description:
          'The agent is tested with real conversations, including tough questions and unusual requests.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description:
          'We monitor the logs, fix off-target replies, and adjust the rules as it gets used.',
      },
    ],
    useCases: [],
    stackChips: ['WhatsApp Business', 'Calendar & CRM', 'Action Guardrails', 'Complete Log'],
    pricingNote: {
      label: 'Tailored to Business Scale',
      reason:
        'Scoped to your business scale based on connected tools, deterministic guardrails, and WhatsApp message workflows.',
      scopeNote: 'You receive the written scope before paying anything.',
    },
    relatedCaseSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedPostSlugs: [
      'meta-whatsapp-business-api-ai-provider-policy-2026-safe-sop',
      'agentic-ai-vs-legacy-faq-chatbot-b2b-whatsapp-automation',
      'whatsapp-ai-automation-for-clinics-and-fnb-workflows',
    ],
    seo: {
      title: 'WhatsApp AI Agent & B2B Automation Agency | chestaadotcom',
      description:
        'Custom WhatsApp AI Agent & B2B automation locked to your SOP with human-in-the-loop, Meta policy compliance, and zero per-user fees. Free 30-min audit.',
    },
    imageKey: 'serviceAiAgent',
  },

  // 3. custom-software (software-custom)
  {
    slug: 'software-custom',
    enSlug: 'custom-software',
    urlSlug: 'custom-software',
    eyebrow: 'Custom software',
    h1: 'Custom software development: web applications, dashboards, and operational systems',
    sub: 'Systems that follow the way you work, not the other way around. From reporting dashboards to operational applications for your team.',
    ringkasanSingkat:
      'chestaadotcom engineers web-based custom software and RBAC portals to replace error-prone spreadsheets with zero per-user SaaS fees. Proven across three real NDA engagements (confidential clients) in Beverage Brand operations, Logistics Warehousing, and Islamic Boarding Schools, full source code is handed over 100% on 50% deposit and 50% settlement before handover.',
    cocokKalau: [
      'You use spreadsheets that are getting heavier and prone to errors.',
      'You have several applications that do not connect to one another.',
      'Off-the-shelf software does not fit the way your team works.',
      'You need reports that update automatically, or a portal for customers and partners.',
    ],
    kapanTidakPerlu:
      'If your workflow is standard and off-the-shelf software already meets your needs at a reasonable cost, use that. Custom software only makes sense when your workflow is specific or data must connect across systems.',
    yangKamuDapat: [
      {
        title: 'Clear workflow and requirements',
        description: 'Written down clearly before a single line of code is built.',
      },
      {
        title: 'Responsive web application',
        description: 'Comfortable to use on both mobile phones and desktops.',
      },
      {
        title: 'Role-based login and permissions',
        description: 'For example admin, staff, and customers.',
      },
      {
        title: 'Dashboards and reports',
        description: 'Updated from the same underlying data.',
      },
      {
        title: 'Integration with the tools you use',
        description: 'Connected via API.',
      },
      {
        title: 'Documentation and brief training',
        description: 'Prepared for your team.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We study your workflow and tell you honestly whether custom software is truly needed or off-the-shelf software is enough.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description:
          'You try out the screen layouts and flow before the features are built.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description:
          'Built step by step, with each stage tested by the people who will actually use it.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description:
          'The first version is released early, then refined based on real usage.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Clinic',
        scenarioTitle: 'Example use case for Clinics',
        workflowLines: [
          'Patient records and schedules in one system, with daily reports for the owner.',
        ],
        outcome:
          'Example: Patient records and schedules in one system, with daily reports for the owner.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Example use case for F&B',
        workflowLines: [
          'Ingredient stock and sales reports across multiple branches in a single dashboard.',
        ],
        outcome:
          'Example: Ingredient stock and sales reports across multiple branches in a single dashboard.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Property',
        scenarioTitle: 'Example use case for Property',
        workflowLines: [
          'Centralized buyer leads and unit status, so the team knows who needs follow-up.',
        ],
        outcome:
          'Example: Centralized buyer leads and unit status, so the team knows who needs follow-up.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Professional services',
        scenarioTitle: 'Example use case for Professional services',
        workflowLines: [
          'Project tracking, deadlines, and billing in one place.',
        ],
        outcome:
          'Example: Project tracking, deadlines, and billing in one place.',
      },
    ],
    prinsipTeknis:
      'We start from the smallest useful version, then add features step by step. Code is written to be easy to maintain, with code ownership agreed in writing upfront. Data is backed up and access is restricted by role.',
    hargaDanScope:
      'Calculated after the free audit. What affects the cost: number of user roles, number of features, integrations with other tools, and reporting needs. You receive the figure and scope of work before paying anything.',
    siapkanSebelumAudit: [
      'Your current workflow and the apps or spreadsheets you use',
      'Who the users are and their roles',
      'The reports you need most',
      'Sample real data with sensitive information masked',
    ],
    faq: [
      {
        question: 'When do I need custom software instead of off-the-shelf apps?',
        answer:
          'Off-the-shelf SaaS works well when your workflow is completely standard. Custom operational software makes strong business sense when company rules are specific, warehouse or finance data must unify across divisions under strict RBAC, or recurring per-user seat fees keep multiplying.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'Custom software engagements follow our Tailored to Business Scale model scoped transparently after your Free 30-Minute Audit. Final terms reflect user role count, core workflow modules, API integrations, and reporting requirements—billed on 50% deposit and 50% final settlement prior to handover.',
      },
      {
        question: 'Can it be built in stages?',
        answer:
          'Yes, phased modular delivery is our recommended engineering practice. Phase one deploys the highest-impact operational screens so field and office teams realize immediate workflow reliability, while subsequent modules expand incrementally based on validated production usage without disrupting daily business.',
      },
      {
        question: 'What about code and data ownership?',
        answer:
          'Your organization holds 100% legal ownership of custom source code, Git repositories, domains, cloud infrastructure, and all operational databases under written agreement from day one. You can scale staff logins freely with zero per-seat licensing fees or vendor lock-in.',
      },
      {
        question: 'Who maintains it after release?',
        answer:
          'Once your initial post-launch support window concludes, you may opt into a recurring chestaadotcom care plan or transition stewardship to an internal engineering team. Every codebase ships modular, typed, and well-documented so ongoing maintenance remains straightforward and predictable.',
      },
    ],
    hasAreaPages: false,
    updatedAt: '2026-12-24',
    title: 'Custom software',
    shortTitle: 'Custom Software',
    tagline: 'Custom software',
    shortPromise:
      'Systems that follow the way you work, not the other way around. From reporting dashboards to operational applications for your team.',
    summary:
      'Custom software from chestaadotcom covers web applications, dashboards, and operational systems for businesses in South Tangerang and Greater Jakarta. Built around the workflows already running in your team, starting from a small version you can use quickly and expanded step by step. Pricing is calculated after a free audit.',
    bentoSpan: 'small',
    timeline: 'Weeks (exact estimate after audit)',
    bestForSummary: 'Web applications, reporting dashboards, and operational systems',
    forWho: [
      'You use spreadsheets that are getting heavier and prone to errors.',
      'You have several applications that do not connect to one another.',
      'Off-the-shelf software does not fit the way your team works.',
      'You need reports that update automatically, or a portal for customers and partners.',
    ],
    deliverables: [
      {
        title: 'Clear workflow and requirements',
        description: 'Written down clearly before a single line of code is built.',
      },
      {
        title: 'Responsive web application',
        description: 'Comfortable to use on both mobile phones and desktops.',
      },
      {
        title: 'Role-based login and permissions',
        description: 'For example admin, staff, and customers.',
      },
      {
        title: 'Dashboards and reports',
        description: 'Updated from the same underlying data.',
      },
      {
        title: 'Integration with the tools you use',
        description: 'Connected via API.',
      },
      {
        title: 'Documentation and brief training',
        description: 'Prepared for your team.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We study your workflow and tell you honestly whether custom software is truly needed or off-the-shelf software is enough.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description: 'You try out the screen layouts and flow before the features are built.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description: 'Built step by step, with each stage tested by the people who will actually use it.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description: 'The first version is released early, then refined based on real usage.',
      },
    ],
    useCases: [],
    stackChips: ['Web Application', 'Role Permissions', 'Reporting Dashboard', 'API Integration'],
    pricingNote: {
      label: 'Tailored to Business Scale',
      reason:
        'Scoped to your business scale based on user roles, operational modules, API integrations, and reporting requirements.',
      scopeNote: 'You receive the written scope and milestone plan before paying anything.',
    },
    relatedCaseSlugs: ['dashboard-kafe', 'pemroses-dokumen'],
    relatedPostSlugs: [
      'berapa-biaya-bikin-website-bisnis-panduan-harga',
      'Vibe-Coding-untuk-Bisnis-Kapan-Pakai-AI-dan-Kapan-Harus-Rekayasa-Software-Asli',
    ],
    seo: {
      title: 'B2B Custom Software & RBAC Systems Tangsel | chestaadotcom',
      description:
        'Custom web software, RBAC dashboards & warehouse systems with zero per-user fees. Proven across logistics, F&B & boarding school NDA projects. Free 30-min audit.',
    },
    imageKey: 'serviceSoftwareCustom',
  },

  // 4. workflow-automation (otomasi-workflow)
  {
    slug: 'otomasi-workflow',
    enSlug: 'workflow-automation',
    urlSlug: 'workflow-automation',
    eyebrow: 'Workflow automation',
    h1: 'Business workflow automation: connect WhatsApp, Sheets, calendar, and invoices',
    sub: 'Repetitive tasks that used to be copied manually between apps now run automatically, complete with notifications if anything fails.',
    ringkasanSingkat:
      'chestaadotcom connects WhatsApp Business, Google Sheets, calendars, and invoicing systems so repetitive operations run automatically with execution logs and failure alerts. Delivered under a Tailored to Business Scale model with zero per-user fees, 50%/50% milestone payments, 100% asset ownership, and a Free 30-Minute Audit for companies in Greater Jakarta.',
    cocokKalau: [
      'You enter the exact same data into two or three different places.',
      'You compile weekly reports manually.',
      'You rely on staff memory for reminders and notifications.',
      'You frequently send out invoices or billing reminders late.',
    ],
    kapanTidakPerlu:
      'If a task only happens a few times a month, doing it manually is cheaper than building automation. We will tell you so if that is the case.',
    yangKamuDapat: [
      {
        title: 'Workflow mapping',
        description: 'Mapped clearly before automation is built.',
      },
      {
        title: 'Cross-tool automation',
        description: 'Connecting the tools you already use.',
      },
      {
        title: 'Error handling and notifications',
        description: 'Alerts whenever a step fails.',
      },
      {
        title: 'Execution logs',
        description: 'Recorded so you can inspect every run.',
      },
      {
        title: 'Workflow documentation',
        description: 'So your team understands what is running.',
      },
      {
        title: 'Optional: AI for text steps',
        description:
          'For steps that need to understand text, such as categorizing incoming messages.',
      },
    ],
    caraKerja: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description:
          'We list your team’s repetitive tasks and pick the ones that consume the most time.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description:
          'You review the workflow diagram and confirm the rules are right.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description:
          'The automation is tested with sample data, including failure scenarios.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description:
          'We monitor the logs and update the flow when third-party tools change.',
      },
    ],
    contohPenggunaan: [
      {
        industryId: 'klinik',
        industryLabel: 'Clinic',
        scenarioTitle: 'Example use case for Clinics',
        workflowLines: [
          'Appointment reminders are sent automatically, and a daily summary arrives for the owner every evening.',
        ],
        outcome:
          'Example: Appointment reminders are sent automatically, and a daily summary arrives for the owner every evening.',
      },
      {
        industryId: 'fnb',
        industryLabel: 'F&B',
        scenarioTitle: 'Example use case for F&B',
        workflowLines: [
          'Daily sales are recorded to Google Sheets, and a notification appears when ingredient stock runs low.',
        ],
        outcome:
          'Example: Daily sales are recorded to Google Sheets, and a notification appears when ingredient stock runs low.',
      },
      {
        industryId: 'properti',
        industryLabel: 'Property',
        scenarioTitle: 'Example use case for Property',
        workflowLines: [
          'Prospective buyers from ad forms enter the CRM and the assigned agent is notified immediately.',
        ],
        outcome:
          'Example: Prospective buyers from ad forms enter the CRM and the assigned agent is notified immediately.',
      },
      {
        industryId: 'jasa',
        industryLabel: 'Professional services',
        scenarioTitle: 'Example use case for Professional services',
        workflowLines: [
          'Invoices are sent automatically after a project finishes, and payment reminders are sent on schedule.',
        ],
        outcome:
          'Example: Invoices are sent automatically after a project finishes, and payment reminders are sent on schedule.',
      },
    ],
    prinsipTeknis:
      'Every workflow includes failure handling and notifications, so issues are caught before customers notice them. Access to each application is limited strictly to what is needed. Workflows are documented so they never depend on a single person.',
    hargaDanScope:
      'Scoped transparently under our Tailored to Business Scale model after a Free 30-Minute Audit with Chesta Azka and Zeeshan, based on workflow count, connected tools, and operational data volume. Terms follow a 50% deposit and 50% settlement prior to handover, with zero per-user SaaS fees and 100% client ownership.',
    siapkanSebelumAudit: [
      'A list of repetitive tasks and how often they happen',
      'The applications used at each step',
      'Exception rules, such as when a case must be handled manually',
      'Who should be notified if a step fails',
    ],
    faq: [
      {
        question: 'What is the difference between workflow automation and an AI agent?',
        answer:
          'Workflow automation executes deterministic rule-based steps, such as syncing incoming orders to Google Sheets or dispatching scheduled invoices. By contrast, an AI agent is deployed when workflows require parsing natural-language customer inquiries, reading unstructured documents, or escalating edge cases under human-in-the-loop review.',
      },
      {
        question: 'Which applications can be connected?',
        answer:
          'Virtually any modern business application exposing an official API, webhook, or standardized connector can be integrated, including WhatsApp Business, Google Sheets, calendars, accounting tools, and internal CRMs. We audit exact API availability and rate limits during your Free 30-Minute Audit.',
      },
      {
        question: 'What happens if one step fails?',
        answer:
          'Every automated pipeline includes bounded retry logic, auditable execution logs, and instant failure alerts sent directly to your designated operations lead. When a third-party service hiccups or inputs look anomalous, issues surface immediately before impacting customer communication or financial records.',
      },
      {
        question: 'Are there monthly fees?',
        answer:
          'Our workflow builds follow a Tailored to Business Scale model with zero recurring per-user seat fees from chestaadotcom. Third-party software subscriptions are billed directly by each vendor to your company, while optional ongoing monitoring or maintenance plans apply only if requested.',
      },
      {
        question: 'How long does it take to build?',
        answer:
          'A single focused workflow with clear business rules typically ships within a few business days, while interconnected multi-department automations integrated with internal software span a few weeks including exception testing. Exact milestone schedules are locked in your written proposal after the audit.',
      },
    ],
    hasAreaPages: false,
    updatedAt: '2026-12-24',
    title: 'Workflow automation',
    shortTitle: 'Workflow Automation',
    tagline: 'Workflow automation',
    shortPromise:
      'Repetitive tasks that used to be copied manually between apps now run automatically, complete with notifications if anything fails.',
    summary:
      'chestaadotcom connects WhatsApp Business, Google Sheets, calendars, and invoicing systems so repetitive tasks run automatically with execution logs and failure alerts. Delivered across South Tangerang and Greater Jakarta under a Tailored to Business Scale model with 100% client ownership and a Free 30-Minute Audit.',
    bentoSpan: 'small',
    timeline: 'Days to weeks (exact estimate after audit)',
    bestForSummary: 'Connect WhatsApp, Sheets, calendars, and invoices automatically',
    forWho: [
      'You enter the exact same data into two or three different places.',
      'You compile weekly reports manually.',
      'You rely on staff memory for reminders and notifications.',
      'You frequently send out invoices or billing reminders late.',
    ],
    deliverables: [
      {
        title: 'Workflow mapping',
        description: 'Mapped clearly before automation is built.',
      },
      {
        title: 'Cross-tool automation',
        description: 'Connecting the tools you already use.',
      },
      {
        title: 'Error handling and notifications',
        description: 'Alerts whenever a step fails.',
      },
      {
        title: 'Execution logs',
        description: 'Recorded so you can inspect every run.',
      },
      {
        title: 'Workflow documentation',
        description: 'So your team understands what is running.',
      },
      {
        title: 'Optional: AI for text steps',
        description: 'For steps that need to understand text, such as categorizing incoming messages.',
      },
    ],
    process: [
      {
        num: '1',
        duration: '30 minutes',
        title: 'Free audit (30 minutes)',
        description: 'We list your team’s repetitive tasks and pick the ones that consume the most time.',
      },
      {
        num: '2',
        duration: 'Step 2',
        title: 'Design and prototype',
        description: 'You review the workflow diagram and confirm the rules are right.',
      },
      {
        num: '3',
        duration: 'Step 3',
        title: 'Build and test',
        description: 'The automation is tested with sample data, including failure scenarios.',
      },
      {
        num: '4',
        duration: 'Step 4',
        title: 'Release and maintain',
        description: 'We monitor the logs and update the flow when third-party tools change.',
      },
    ],
    useCases: [],
    stackChips: ['WhatsApp', 'Google Sheets', 'Calendar & Invoice', 'Logs & Alerts'],
    pricingNote: {
      label: 'Tailored to Business Scale',
      reason:
        'Scoped to your business scale based on workflow complexity, connected tools, and operational data volume.',
      scopeNote:
        '50%/50% milestone terms, zero per-user fees, and full workflow documentation owned 100% by your company.',
    },
    relatedCaseSlugs: ['lead-properti'],
    relatedPostSlugs: [
      'Cara-Otomasi-Workflow-Bisnis-Tanpa-Harus-Ganti-Semua-Aplikasi-Lama',
      'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    ],
    seo: {
      title: 'B2B Workflow Automation Services Tangsel | chestaadotcom',
      description:
        'B2B workflow automation linking WhatsApp, Google Sheets, calendars & invoices with failure logs. Zero per-user fees, 100% client owned. Free 30-minute audit.',
    },
    imageKey: 'serviceOtomasiWorkflow',
  },
];

export const SERVICES_DATA: ServiceItem[] = SERVICES_DATA_ID;

const LEGACY_SERVICE_SLUG_ALIASES: Record<string, ServiceSlug> = {
  'website-development': 'pembuatan-website',
  'ai-agents': 'ai-agent',
  'custom-software': 'software-custom',
  'workflow-automation': 'otomasi-workflow',
  'web-landing-page': 'pembuatan-website',
  'custom-web-development': 'pembuatan-website',
  'landing-page': 'pembuatan-website',
  'ai-integration': 'ai-agent',
  'whatsapp-ai-agent': 'ai-agent',
};

export function resolveCanonicalServiceSlug(slug?: string): ServiceSlug | undefined {
  if (!slug) return undefined;
  const clean = slug.trim().toLowerCase();
  if (
    clean === 'pembuatan-website' ||
    clean === 'ai-agent' ||
    clean === 'software-custom' ||
    clean === 'otomasi-workflow'
  ) {
    return clean;
  }
  return LEGACY_SERVICE_SLUG_ALIASES[clean];
}

export function getLocalizedServiceUrlSlug(
  serviceSlug: ServiceSlug,
  locale: 'id' | 'en' = 'id'
): string {
  return locale === 'en' ? SERVICE_ID_TO_EN_SLUG[serviceSlug] : serviceSlug;
}

export function getServicePath(
  serviceSlug: ServiceSlug,
  locale: 'id' | 'en' = 'id'
): string {
  if (locale === 'en') {
    return `/en/services/${SERVICE_ID_TO_EN_SLUG[serviceSlug]}`;
  }
  return `/id/jasa/${serviceSlug}`;
}

export function getServiceAreaPath(
  serviceSlug: ServiceSlug,
  areaSlug: string,
  locale: 'id' | 'en' = 'id'
): string {
  if (locale === 'en') {
    return `/en/services/${SERVICE_ID_TO_EN_SLUG[serviceSlug]}/${areaSlug}`;
  }
  return `/id/jasa/${serviceSlug}/${areaSlug}`;
}

export function getAllServices(locale: 'id' | 'en' = 'id'): ServiceItem[] {
  return locale === 'en' ? SERVICES_DATA_EN : SERVICES_DATA_ID;
}

export function getServiceBySlug(
  slug?: string,
  locale: 'id' | 'en' = 'id'
): ServiceItem | undefined {
  const canonical = resolveCanonicalServiceSlug(slug);
  if (!canonical) return undefined;
  const list = locale === 'en' ? SERVICES_DATA_EN : SERVICES_DATA_ID;
  return list.find((item) => item.slug === canonical);
}

export function getAdjacentServices(
  slug: ServiceSlug,
  locale: 'id' | 'en' = 'id'
): {
  prev: ServiceItem;
  next: ServiceItem;
} {
  const list = locale === 'en' ? SERVICES_DATA_EN : SERVICES_DATA_ID;
  const index = list.findIndex((item) => item.slug === slug);
  const currentIdx = index === -1 ? 0 : index;
  const prevIdx = (currentIdx - 1 + list.length) % list.length;
  const nextIdx = (currentIdx + 1) % list.length;
  return {
    prev: list[prevIdx],
    next: list[nextIdx],
  };
}
