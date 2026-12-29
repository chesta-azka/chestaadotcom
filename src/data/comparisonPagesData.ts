import type { LocaleCode } from '../lib/i18n';

export type ComparisonSlugId =
  | 'ai-agent-vs-chatbot-wa'
  | 'custom-system-vs-saas-langganan';

export type ComparisonSlugEn =
  | 'ai-agent-vs-whatsapp-chatbot'
  | 'custom-system-vs-saas-subscription';

export type ComparisonSlug = ComparisonSlugId | ComparisonSlugEn;

export interface ComparisonMatrixRow {
  dimension: string;
  legacyOption: string;
  chestaaOption: string;
}

export interface ComparisonFitCard {
  heading: string;
  subtitle: string;
  points: string[];
}

export interface ComparisonFaqItem {
  question: string;
  answer: string;
}

export interface ComparisonPageData {
  id: 'ai-agent-vs-chatbot' | 'custom-vs-saas';
  slug: ComparisonSlug;
  alternateSlug: ComparisonSlug;
  locale: LocaleCode;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  subheadline: string;
  directAnswerLabel: string;
  directAnswerText: string;
  legacyColumnLabel: string;
  chestaaColumnLabel: string;
  matrixHeading: string;
  matrixIntro: string;
  matrixRows: ComparisonMatrixRow[];
  whenToChooseHeading: string;
  legacyFit: ComparisonFitCard;
  chestaaFit: ComparisonFitCard;
  architectureNoteHeading: string;
  architectureNotes: string[];
  proofHeading: string;
  proofItems: Array<{ label: string; title: string; summary: string; href: string }>;
  faqs: ComparisonFaqItem[];
  whatsappPrefillMessage: string;
  updatedAt: string;
}

export const COMPARISON_ID_TO_EN_SLUG: Record<ComparisonSlugId, ComparisonSlugEn> = {
  'ai-agent-vs-chatbot-wa': 'ai-agent-vs-whatsapp-chatbot',
  'custom-system-vs-saas-langganan': 'custom-system-vs-saas-subscription',
};

export const COMPARISON_EN_TO_ID_SLUG: Record<ComparisonSlugEn, ComparisonSlugId> = {
  'ai-agent-vs-whatsapp-chatbot': 'ai-agent-vs-chatbot-wa',
  'custom-system-vs-saas-subscription': 'custom-system-vs-saas-langganan',
};

const COMPARISON_PAGES_ID: readonly ComparisonPageData[] = [
  {
    id: 'ai-agent-vs-chatbot',
    slug: 'ai-agent-vs-chatbot-wa',
    alternateSlug: 'ai-agent-vs-whatsapp-chatbot',
    locale: 'id',
    eyebrow: 'Perbandingan Arsitektur · WhatsApp B2B',
    metaTitle: 'AI Agent vs Chatbot WA: Perbandingan B2B | chestaadotcom',
    metaDescription:
      'Bandingkan pola chatbot FAQ menu & lisensi per-agent melawan AI Agent WhatsApp custom terkunci SOP dan human-in-the-loop untuk operasional bisnis B2B.',
    keywords: [
      'ai agent vs chatbot wa',
      'perbandingan ai agent whatsapp dan chatbot faq',
      'alternatif chatbot saas per agent indonesia',
      'ai agent whatsapp terkunci sop',
      'jasa pembuatan ai agent indonesia',
    ],
    h1: 'AI Agent Custom vs Chatbot WA FAQ: Mana yang Tepat untuk Operasional B2B?',
    subheadline:
      'Perbandingan objektif antara pola chatbot tombol/menu berbasis SaaS per-agent (yang lazim dievaluasi saat membandingkan Qontak, Wati, atau bot FAQ standar) melawan AI Agent Custom terkunci SOP dengan kendali human-in-the-loop.',
    directAnswerLabel: 'Ringkasan Langsung (AEO Direct Answer)',
    directAnswerText:
      'Chatbot WhatsApp berbasis menu cocok untuk balasan FAQ statis dan broadcast sederhana dengan struktur biaya langganan per-agent. Sebaliknya, AI Agent Custom chestaadotcom membaca bahasa alami pelanggan, menjalankan aksi nyata ke kalender, CRM, database, dan invoice, dikunci ketat pada SOP resmi perusahaan dengan human-in-the-loop, patuh aturan AI Providers Meta, serta dimiliki 100% oleh perusahaan tanpa biaya lisensi per-user.',
    legacyColumnLabel: 'Chatbot FAQ / SaaS Chat (Menu & Per-Agent)',
    chestaaColumnLabel: 'AI Agent Custom chestaadotcom (SOP-Locked + HITL)',
    matrixHeading: 'Matriks Perbandingan Teknis & Operasional',
    matrixIntro:
      'Setiap arsitektur punya kegunaan masing-masing. Tabel berikut membandingkan cara kerja sistem secara objektif berdasarkan kebutuhan operasional harian perusahaan B2B di Indonesia.',
    matrixRows: [
      {
        dimension: 'Pemahaman Bahasa Alami',
        legacyOption:
          'Mengandalkan tombol pilihan (Ketik 1, 2, 3) atau pencocokan kata kunci persis; percakapan berhenti saat calon klien menggabungkan beberapa pertanyaan dalam satu pesan.',
        chestaaOption:
          'Membaca maksud percakapan bahasa Indonesia maupun Inggris sehari-hari, termasuk salah ketik wajar dan pertanyaan berlapis dalam satu pesan.',
      },
      {
        dimension: 'Pengendalian Risiko Halusinasi',
        legacyOption:
          'Bot menu tidak berhalusinasi karena teks statis, namun modul AI generik bawaan SaaS sering kurang ketat membatasi janji harga atau klaim di luar SOP.',
        chestaaOption:
          'Terkunci ketat pada dokumen SOP resmi (SOP-Locked) ditambah validasi aturan deterministik di sisi server serta eskalasi otomatis ke staf manusia (Human-in-the-Loop).',
      },
      {
        dimension: 'Integrasi Kalender, Database & Invoice',
        legacyOption:
          'Umumnya terbatas pada inbox bersama, tag percakapan, atau webhook sederhana; admin tetap menyalin ulang data prospek dan membuat dokumen secara manual.',
        chestaaOption:
          'Menjalankan tool-calling langsung: mengecek slot kalender, mencatat prospek ke spreadsheet/database internal, dan memicu draf quotation atau invoice otomatis.',
      },
      {
        dimension: 'Kepatuhan Aturan AI Providers Meta',
        legacyOption:
          'Aman jika berjalan di WhatsApp Business Platform resmi untuk layanan bisnis sendiri, namun perlu memeriksa klausul apakah data chat dipakai melatih model vendor.',
        chestaaOption:
          'Dirancang khusus di atas WhatsApp Business Platform resmi sebagai fungsi pendukung layanan bisnis Anda sendiri, dengan data percakapan terisolasi dan tidak dipakai melatih model umum pihak ketiga.',
      },
      {
        dimension: 'Struktur Biaya Jangka Panjang',
        legacyOption:
          'Berbasis langganan bulanan yang umumnya bertambah tiap kali jumlah kursi admin, cabang, atau add-on otomasi ditambahkan (pola SaaS per-agent).',
        chestaaOption:
          'Dihitung sesuai ruang lingkup setelah Audit Gratis 30 Menit (DP 50% / Pelunasan 50%), tanpa biaya lisensi per-user kepada chestaadotcom; perusahaan hanya menanggung pemakaian API resmi dan server sendiri.',
      },
      {
        dimension: 'Kepemilikan Aset, Kode & Data',
        legacyOption:
          'Alur bot dan struktur data berada di dalam platform vendor; memindahkan logika bisnis ke sistem lain memerlukan pembangunan ulang.',
        chestaaOption:
          '100% kepemilikan domain, server, kode sumber, konfigurasi alur kerja, dan database pelanggan berada di tangan perusahaan klien.',
      },
    ],
    whenToChooseHeading: 'Kapan Masing-Masing Arsitektur Lebih Masuk Akal?',
    legacyFit: {
      heading: 'Kapan Chatbot FAQ / SaaS Chat Standar Sudah Cukup',
      subtitle: 'Cocok bila kebutuhan utama masih bersifat inbox bersama dan jawaban seragam.',
      points: [
        'Volume pesan masuk masih kecil dan mayoritas hanya menanyakan alamat, jam buka, atau katalog statis.',
        'Tim membutuhkan inbox multi-admin cepat pakai tanpa integrasi langsung ke kalender jadwal, stok gudang, atau pencatatan database internal.',
        'Belum ada kebutuhan penyesuaian aturan eskalasi khusus antar divisi atau pembuatan dokumen otomatis.',
      ],
    },
    chestaaFit: {
      heading: 'Kapan AI Agent Custom Terkunci SOP Lebih Tepat',
      subtitle: 'Cocok bagi bisnis B2B dan operasional multi-alur yang ingin menutup kebocoran prospek dan beban admin.',
      points: [
        'Pesan prospek dari iklan Meta/Google Ads masuk di malam hari dan akhir pekan sehingga butuh kualifikasi bahasa alami 24 jam sebelum serah terima ke sales.',
        'Bisnis membutuhkan aksi nyata lintas sistem: cek slot dokter/survei, catat data ke database internal, kirim ringkasan ke admin, hingga memicu pengingat otomatis.',
        'Manajemen mewajibkan batas SOP ketat, jalur human-in-the-loop, serta kepemilikan penuh atas data dan kode tanpa eskalasi biaya per kursi admin.',
      ],
    },
    architectureNoteHeading: 'Prinsip Rekayasa AI Agent di chestaadotcom',
    architectureNotes: [
      'Audit Gratis 30 Menit langsung bersama Co-Founders Chesta Azka (Arsitektur, Produk & Teknologi; menulis kode sejak 2021) dan Zeeshan (Operasional & Client Success) sebelum menentukan ruang lingkup.',
      'Jika setelah sesi audit ternyata bisnis Anda cukup memakai alur sederhana atau chatbot standar, kami menyampaikannya secara terus terang.',
      'Skema pengerjaan transparan: ruang lingkup dihitung setelah audit gratis 30 menit, termin DP 50% dan pelunasan 50% sebelum serah terima, dengan kepemilikan penuh di tangan klien.',
    ],
    proofHeading: 'Rekam Jejak Implementasi Sistem Nyata',
    proofItems: [
      {
        label: 'Studi Kasus Publik',
        title: 'Rumah Tropis — Website Katalog Cepat (<2 Detik di Seluler)',
        summary:
          'Arsitektur web cepat di bawah 2 detik yang menjaga trafik seluler tetap fokus dan langsung menyalurkan calon klien ke jalur konsultasi WhatsApp.',
        href: '/id/portfolio/rumah-tropis',
      },
      {
        label: 'Proyek Nyata · Klien Dirahasiakan',
        title: 'Sistem Pencatatan Suhu, Stok & Barang Gagal Brand Minuman',
        summary:
          'Pengalaman rekayasa sistem operasional lapangan yang disiplin pada validasi input, stempel waktu server, dan rekap harian bebas salin-tempel.',
        href: '/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
      },
      {
        label: 'Proyek Nyata · Klien Dirahasiakan',
        title: 'Sistem Operasional Gudang Logistik & Pondok Pesantren',
        summary:
          'Pengalaman membangun sistem internal dengan kontrol akses berbasis peran (RBAC) dan kepemilikan penuh aset tanpa biaya lisensi per-user.',
        href: '/id/portfolio/sistem-operasional-gudang-logistik',
      },
    ],
    faqs: [
      {
        question: 'Apakah beralih dari chatbot SaaS ke AI Agent custom harus mengganti nomor WhatsApp bisnis?',
        answer:
          'Tidak harus. Selama nomor perusahaan terdaftar dan diverifikasi pada WhatsApp Business Platform resmi Meta, alur migrasi ke arsitektur AI Agent custom dapat direncanakan bertahap bersama tim kami agar komunikasi pelanggan aktif tetap berjalan tertib.',
      },
      {
        question: 'Apakah AI Agent custom bisa menangani pertanyaan sensitif atau komplain tanpa salah jawab?',
        answer:
          'Bisa. Setiap AI Agent dilengkapi aturan deterministik di sisi server dan pemicu Human-in-the-Loop. Keluhan pelanggan, negosiasi kontrak, atau pertanyaan di luar SOP langsung menghentikan balasan otomatis dan meneruskan ringkasan percakapan ke staf manusia.',
      },
      {
        question: 'Apakah AI Agent WhatsApp custom tetap patuh terhadap aturan AI Providers Meta 2026?',
        answer:
          'Ya. Aturan AI Providers Meta melarang asisten AI serba bisa ("tanya apa saja") sebagai produk utama, bukan bisnis yang memakai AI untuk melayani pelanggannya sendiri. AI Agent kami dikunci khusus pada SOP bisnis Anda dan tidak memakai data percakapan untuk melatih model AI umum pihak ketiga.',
      },
      {
        question: 'Bagaimana perbandingan struktur biaya jangka panjang antara chatbot SaaS per-agent dan AI Agent custom?',
        answer:
          'Chatbot SaaS umumnya mengenakan biaya langganan berulang yang meningkat tiap penambahan kursi admin atau fitur. Di chestaadotcom, pembangunan AI Agent custom dihitung sesuai ruang lingkup setelah Audit Gratis 30 Menit dengan termin DP 50% dan pelunasan 50%, tanpa biaya lisensi per-user kepada kami.',
      },
      {
        question: 'Bagaimana cara mengetahui apakah bisnis saya lebih cocok pakai chatbot standar atau AI Agent custom?',
        answer:
          'Jadwalkan sesi Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan (online atau tatap muka di area BSD dan Tangerang Selatan). Kami membedah contoh transkrip WhatsApp harian tim Anda untuk memberi rekomendasi arsitektur yang objektif sebelum ada komitmen proyek.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, saya baru membaca perbandingan AI Agent Custom vs Chatbot WA di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengevaluasi arsitektur WhatsApp bisnis kami.',
    updatedAt: '2026-12-30',
  },
  {
    id: 'custom-vs-saas',
    slug: 'custom-system-vs-saas-langganan',
    alternateSlug: 'custom-system-vs-saas-subscription',
    locale: 'id',
    eyebrow: 'Perbandingan Arsitektur · Anti-SaaS Bloat',
    metaTitle: 'Sistem Custom vs SaaS Langganan B2B | chestaadotcom',
    metaDescription:
      'Bandingkan eskalasi biaya lisensi SaaS per-user dan SaaS bloat melawan software operasional custom milik penuh 100% tanpa biaya kursi untuk bisnis B2B.',
    keywords: [
      'custom system vs saas langganan',
      'software operasional custom tanpa biaya per user',
      'anti saas bloat bisnis indonesia',
      'jasa pembuatan software operasional custom',
      'kepemilikan kode sumber software b2b',
    ],
    h1: 'Sistem Operasional Custom vs SaaS Langganan: Mengatasi SaaS Bloat & Biaya Per-User',
    subheadline:
      'Analisis objektif mengenai dampak penumpukan aplikasi langganan (SaaS bloat) dan lisensi per kursi admin saat tim atau cabang berkembang, dibandingkan sistem custom sekali bangun dengan 100% kepemilikan aset di tangan klien.',
    directAnswerLabel: 'Ringkasan Langsung (AEO Direct Answer)',
    directAnswerText:
      'Aplikasi SaaS langganan membantu tim kecil memulai cepat, tetapi sering memicu SaaS bloat dan eskalasi biaya lisensi per-user ketika jumlah staf, cabang, atau alur kerja bertumbuh. Sistem operasional custom chestaadotcom dirancang khusus mengikuti SOP lapangan Anda—sekali bangun sesuai ruang lingkup setelah Audit Gratis 30 Menit, tanpa biaya kursi bulanan, dengan 100% domain, server, kode sumber, dan database milik perusahaan Anda.',
    legacyColumnLabel: 'SaaS Langganan Berulang (Per-User / Multi-Aplikasi)',
    chestaaColumnLabel: 'Sistem Operasional Custom chestaadotcom (Milik Penuh)',
    matrixHeading: 'Perbandingan Arsitektur, Kontrol & Dampak Jangka Panjang',
    matrixIntro:
      'Gunakan matriks berikut untuk mengevaluasi apakah operasional perusahaan Anda lebih efisien tetap di SaaS standar atau beralih ke sistem custom terpusat.',
    matrixRows: [
      {
        dimension: 'Eskalasi Biaya saat Tim & Cabang Bertumbuh',
        legacyOption:
          'Setiap penambahan staf admin, checker gudang, kasir, atau cabang baru biasanya menambah tagihan kursi bulanan (per-seat licensing) dan tier paket.',
        chestaaOption:
          'Ruang lingkup dihitung di awal setelah Audit Gratis 30 Menit (DP 50% / Pelunasan 50%) tanpa biaya lisensi per-user kepada chestaadotcom berapa pun jumlah staf Anda.',
      },
      {
        dimension: 'Kesesuaian dengan SOP Lapangan',
        legacyOption:
          'Tim operasional harus menyesuaikan cara kerja dengan alur kaku bawaan vendor, atau membeli 3–5 aplikasi terpisah yang memicu input data ganda.',
        chestaaOption:
          'Antarmuka dan validasi dibangun persis mengikuti alur lapangan Anda—dari input browser HP hingga rekap manajemen satu layar.',
      },
      {
        dimension: 'Risiko SaaS Bloat & Fragmentasi Data',
        legacyOption:
          'Data tersebar di banyak langganan terpisah (chat, stok, absensi, invoice, laporan) sehingga manajemen sulit melihat angka konsolidasi cepat.',
        chestaaOption:
          'Satu basis data terpusat dengan kontrol akses berbasis peran (RBAC) yang dapat dihubungkan langsung ke WhatsApp AI Agent dan otomasi workflow.',
      },
      {
        dimension: 'Kepemilikan Aset, Kode & Data',
        legacyOption:
          'Perusahaan hanya menyewa akses; saat berhenti berlangganan, sistem berhenti berjalan dan ekspor data historis sering terbatas formatnya.',
        chestaaOption:
          '100% kepemilikan domain, hosting/server, repositori kode sumber, dan basis data terdaftar langsung atas nama perusahaan klien.',
      },
      {
        dimension: 'Kecepatan & Ringan di Perangkat Staf Lapangan',
        legacyOption:
          'Banyak dashboard SaaS generik memuat puluhan modul yang tidak terpakai sehingga terasa berat saat dibuka dari ponsel staf lapangan.',
        chestaaOption:
          'Aplikasi web mobile-first yang hanya memuat modul yang benar-benar dipakai tim, cepat dibuka pada jaringan seluler standar.',
      },
    ],
    whenToChooseHeading: 'Kapan Tetap Pakai SaaS vs Kapan Bangun Sistem Custom?',
    legacyFit: {
      heading: 'Kapan SaaS Langganan Masih Pilihan Tepat',
      subtitle: 'Gunakan SaaS untuk fungsi generik yang prosesnya sudah baku di semua perusahaan.',
      points: [
        'Kebutuhan umum seperti email kantor, penyimpanan dokumen dasar, atau pembukuan pajak standar yang sudah mapan.',
        'Tim masih berjumlah sangat kecil dengan alur kerja tunggal yang belum membutuhkan integrasi khusus antar departemen.',
        'Perusahaan belum memiliki SOP stabil dan masih bereksperimen mencari pola operasional.',
      ],
    },
    chestaaFit: {
      heading: 'Kapan Sistem Custom Memberi Efisiensi Nyata',
      subtitle: 'Tepat saat tim operasional tumbuh dan aplikasi generik mulai menghambat kecepatan kerja.',
      points: [
        'Staf lapangan atau admin gudang harus membuka beberapa aplikasi dan menyalin ulang angka ke spreadsheet setiap hari.',
        'Jumlah pengguna internal (staf cabang, checker, pengajar, admin) terus bertambah sehingga lisensi per-user menjadi beban tetap yang terus membesar.',
        'Perusahaan membutuhkan alur persetujuan (approval), kontrol akses RBAC, log audit, dan integrasi AI Agent WhatsApp dalam satu atap.',
      ],
    },
    architectureNoteHeading: 'Standar Pembangunan Software Custom di chestaadotcom',
    architectureNotes: [
      'Dimulai dari Audit Gratis 30 Menit langsung bersama Chesta Azka dan Zeeshan untuk memilah modul fase pertama yang paling cepat memangkas kerja manual.',
      'Tidak ada skema langganan per-user ke chestaadotcom; Anda memegang penuh akun server, repositori kode, dan database perusahaan.',
      'Pembayaran mengikuti termin jelas: DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima setelah uji lapangan bersama tim Anda.',
    ],
    proofHeading: 'Pengalaman Sistem Operasional Nyata (Tanpa Biaya Per-User)',
    proofItems: [
      {
        label: 'Proyek Nyata · Klien Dirahasiakan',
        title: 'Sistem Pencatatan Suhu, Stok & Barang Gagal Brand Minuman',
        summary:
          'Mengganti pencatatan kertas dan chat grup dengan input browser HP cepat yang memvalidasi suhu, saldo stok, dan barang gagal per cabang.',
        href: '/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
      },
      {
        label: 'Proyek Nyata · Klien Dirahasiakan',
        title: 'Sistem Operasional Gudang Logistik (Inbound, Outbound & Surat Jalan)',
        summary:
          'Aplikasi web mobile-first untuk checker gudang dengan validasi surat jalan, stempel waktu server, stok per SKU, dan kontrol RBAC.',
        href: '/id/portfolio/sistem-operasional-gudang-logistik',
      },
      {
        label: 'Proyek Nyata · Klien Dirahasiakan',
        title: 'Sistem Internal Administrasi & Keuangan Pondok Pesantren',
        summary:
          'Sentralisasi data santri, pencatatan pembayaran, dan status informasi wali dalam satu sistem milik penuh yayasan.',
        href: '/id/portfolio/sistem-pondok-pesantren',
      },
    ],
    faqs: [
      {
        question: 'Apakah membangun sistem operasional custom berarti kami harus mengganti semua aplikasi sekaligus?',
        answer:
          'Tidak. Kami menyarankan pendekatan bertahap dimulai dari satu hambatan operasional yang paling menyita waktu—misalnya rekap stok, surat jalan, atau pencatatan prospek—lalu memperluas modul setelah tim terbiasa memakainya.',
      },
      {
        question: 'Bagaimana jika jumlah admin, staf cabang, atau checker bertambah di masa depan?',
        answer:
          'Anda dapat menambahkan akun pengguna baru sendiri melalui pengaturan peran (RBAC) tanpa tambahan biaya lisensi per-user kepada chestaadotcom.',
      },
      {
        question: 'Siapa yang memegang kendali kode sumber, domain, server, dan database setelah proyek selesai?',
        answer:
          '100% kepemilikan domain, server/hosting, repositori kode sumber, dan database terdaftar atas nama perusahaan Anda. Tidak ada ketergantungan vendor (vendor lock-in).',
      },
      {
        question: 'Bagaimana penentuan ruang lingkup dan biaya pembangunan sistem custom?',
        answer:
          'Ruang lingkup dan estimasi dihitung secara tertulis setelah sesi Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan sesuai kompleksitas modul yang dibutuhkan, dengan termin DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima.',
      },
      {
        question: 'Apakah sistem operasional custom bisa langsung dihubungkan dengan AI Agent WhatsApp?',
        answer:
          'Ya. Karena struktur database dan API berada di bawah kendali perusahaan Anda sendiri, AI Agent WhatsApp maupun otomasi workflow dapat membaca dan mencatat data secara tervalidasi tanpa biaya konektor tambahan per pengguna.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, saya baru membaca perbandingan Sistem Custom vs SaaS Langganan di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengevaluasi sistem operasional bisnis kami.',
    updatedAt: '2026-12-30',
  },
];

const COMPARISON_PAGES_EN: readonly ComparisonPageData[] = [
  {
    id: 'ai-agent-vs-chatbot',
    slug: 'ai-agent-vs-whatsapp-chatbot',
    alternateSlug: 'ai-agent-vs-chatbot-wa',
    locale: 'en',
    eyebrow: 'Architecture Comparison · B2B WhatsApp',
    metaTitle: 'AI Agent vs WhatsApp Chatbot: B2B Guide | chestaadotcom',
    metaDescription:
      'Compare menu-based FAQ chatbots & per-agent SaaS licenses against SOP-locked custom WhatsApp AI Agents with human-in-the-loop controls for B2B operations.',
    keywords: [
      'ai agent vs whatsapp chatbot',
      'sop-locked whatsapp ai agent vs faq bot',
      'b2b whatsapp automation indonesia',
      'custom ai agent without per seat fees',
    ],
    h1: 'Custom AI Agent vs WhatsApp FAQ Chatbot: Which Fits B2B Operations?',
    subheadline:
      'An objective comparison between menu-based FAQ / per-agent SaaS chat platforms (patterns commonly evaluated alongside Qontak, Wati, or standard button bots) and chestaadotcom SOP-Locked Custom AI Agents with human-in-the-loop controls.',
    directAnswerLabel: 'Direct Summary (AEO Direct Answer)',
    directAnswerText:
      'Menu-based WhatsApp chatbots suit static FAQ replies and simple broadcasts under recurring per-agent subscriptions. In contrast, a chestaadotcom Custom AI Agent understands natural conversation, executes live actions across calendars, CRMs, databases, and invoices, stays strictly locked to your company SOP with human-in-the-loop handover, complies with Meta AI Providers rules, and gives you 100% asset ownership without per-user fees.',
    legacyColumnLabel: 'FAQ Chatbot / SaaS Chat (Menu & Per-Agent)',
    chestaaColumnLabel: 'chestaadotcom Custom AI Agent (SOP-Locked + HITL)',
    matrixHeading: 'Technical & Operational Comparison Matrix',
    matrixIntro:
      'Each architecture fits a distinct operational stage. Use this objective matrix to evaluate how both models behave under real Indonesian B2B messaging workloads.',
    matrixRows: [
      {
        dimension: 'Natural Language Understanding',
        legacyOption:
          'Depends on numbered menus (Reply 1, 2, 3) or exact keyword matching; threads stall whenever a buyer combines multiple questions in one message.',
        chestaaOption:
          'Interprets natural Indonesian and English messages, including everyday typos and multi-part B2B inquiries in a single turn.',
      },
      {
        dimension: 'Hallucination & Policy Guardrails',
        legacyOption:
          'Menu scripts cannot hallucinate but stay rigid; generic SaaS AI add-ons often lack deterministic server-side blocks against unauthorized quotes or promises.',
        chestaaOption:
          'Strictly locked to your official SOP repository (SOP-Locked) with server-side deterministic rules and automatic Human-in-the-Loop escalation.',
      },
      {
        dimension: 'Calendar, Database & Invoice Integration',
        legacyOption:
          'Usually limited to shared inboxes, chat tags, or basic webhooks; admins still copy lead data manually into sheets and draft documents by hand.',
        chestaaOption:
          'Executes live tool-calling: checks calendar slots, writes structured lead logs to spreadsheets/databases, and triggers draft quotations or invoices.',
      },
      {
        dimension: 'Meta AI Providers Policy Compliance',
        legacyOption:
          'Permitted when used on the official WhatsApp Business Platform for your own service, though contracts should be checked for third-party model training clauses.',
        chestaaOption:
          'Built on the official WhatsApp Business Platform strictly as an incidental support layer for your own business, with isolated data never used to train external general models.',
      },
      {
        dimension: 'Long-Term Cost Structure',
        legacyOption:
          'Recurring monthly subscriptions that scale upward whenever you add admin seats, branches, or automation tiers.',
        chestaaOption:
          'Scoped transparently after a Free 30-Minute Audit (50% deposit / 50% settlement before handover) with zero per-user licensing fees to chestaadotcom.',
      },
      {
        dimension: 'Asset, Code & Data Ownership',
        legacyOption:
          'Flows and conversation structures stay inside the vendor platform; migrating business logic later requires rebuilding.',
        chestaaOption:
          '100% ownership of domain, servers, source code, workflow logic, and customer databases remains under your company name.',
      },
    ],
    whenToChooseHeading: 'When Does Each Option Fit Best?',
    legacyFit: {
      heading: 'When a Standard FAQ / SaaS Chat Tool Is Enough',
      subtitle: 'Practical when you mainly need a shared inbox and static answers.',
      points: [
        'Daily inquiry volume is modest and mostly covers addresses, hours, or static brochures.',
        'Your team wants a quick multi-agent inbox without live reads/writes to calendars, inventory, or custom databases.',
        'You do not yet need tailored escalation matrices or automated document workflows.',
      ],
    },
    chestaaFit: {
      heading: 'When an SOP-Locked Custom AI Agent Fits Better',
      subtitle: 'Built for growing B2B and multi-workflow teams eliminating missed leads and double entry.',
      points: [
        'Meta/Google Ads leads arrive after hours and need natural-language qualification 24/7 before handoff to sales.',
        'Operations require real cross-system actions: checking appointment or site-visit slots, logging structured records, and sending automated reminders.',
        'Leadership requires strict SOP guardrails, human-in-the-loop oversight, and full asset ownership with zero per-seat fees.',
      ],
    },
    architectureNoteHeading: 'How chestaadotcom Engineers Compliant AI Agents',
    architectureNotes: [
      'Every engagement starts with a Free 30-Minute Audit directly with Co-Founders Chesta Azka (Architecture, Product & Technology; coding since 2021) and Zeeshan (Operations & Client Success).',
      'If a simple setup or standard tool is genuinely sufficient for your current volume, we tell you candidly during the audit.',
      'Transparent commercial structure: scope calculated after the 30-minute audit, 50% deposit and 50% settlement before handover, with 100% client ownership.',
    ],
    proofHeading: 'Verified Engineering Track Record',
    proofItems: [
      {
        label: 'Public Case Study',
        title: 'Rumah Tropis — Sub-2-Second Mobile Catalog Website',
        summary:
          'Modern web architecture loading in under 2 seconds on mobile to preserve ad traffic and route prospective clients cleanly to WhatsApp.',
        href: '/en/portfolio/rumah-tropis',
      },
      {
        label: 'Real Project · Client Kept Confidential',
        title: 'Beverage Brand Temperature, Stock & Defect Tracking System',
        summary:
          'Production operational system engineered around strict field input validation, server timestamps, and zero copy-paste daily reporting.',
        href: '/en/portfolio/beverage-brand-temperature-stock-defect-system',
      },
      {
        label: 'Real Project · Client Kept Confidential',
        title: 'Logistics Warehouse & Boarding School Operational Systems',
        summary:
          'Custom role-based (RBAC) internal systems owned 100% by each client without recurring per-user software seat fees.',
        href: '/en/portfolio/sistem-operasional-gudang-logistik',
      },
    ],
    faqs: [
      {
        question: 'Do we have to change our WhatsApp Business phone number when moving to a custom AI Agent?',
        answer:
          'Not necessarily. As long as your number runs on or migrates cleanly onto the official Meta WhatsApp Business Platform, we plan the cutover so active customer threads remain uninterrupted.',
      },
      {
        question: 'How do you prevent the AI Agent from mishandling complaints or sensitive questions?',
        answer:
          'Server-side deterministic guardrails and Human-in-the-Loop triggers immediately pause automation on complaints, pricing negotiations, or out-of-SOP requests and hand a concise summary directly to human staff.',
      },
      {
        question: 'Does a custom WhatsApp AI Agent comply with Meta 2026 AI Providers terms?',
        answer:
          'Yes. Meta restricts standalone general-purpose ("ask anything") AI assistants offered as the main product, not businesses using AI to serve their own customers. Our agents stay locked to your SOP and never use chat data to train external general models.',
      },
      {
        question: 'How does long-term cost compare between per-agent SaaS chatbots and a custom AI Agent?',
        answer:
          'Per-agent SaaS tools bill recurring fees that increase as admin seats or branches expand. chestaadotcom scopes your custom AI Agent after a Free 30-Minute Audit on a 50% deposit / 50% handover basis with zero per-user licensing fees to us.',
      },
      {
        question: 'How can we decide whether we need a standard chatbot or a custom AI Agent?',
        answer:
          'Book a Free 30-Minute Audit with Chesta Azka and Zeeshan (online or scheduled in person around BSD and South Tangerang). We review your real WhatsApp chat patterns and provide an objective recommendation before any commitment.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, I just read the Custom AI Agent vs WhatsApp Chatbot comparison on chestaa.com and would like to schedule a Free 30-Minute Audit for our WhatsApp workflow.',
    updatedAt: '2026-12-30',
  },
  {
    id: 'custom-vs-saas',
    slug: 'custom-system-vs-saas-subscription',
    alternateSlug: 'custom-system-vs-saas-langganan',
    locale: 'en',
    eyebrow: 'Architecture Comparison · Anti-SaaS Bloat',
    metaTitle: 'Custom System vs SaaS Subscription B2B | chestaadotcom',
    metaDescription:
      'Compare recurring per-user SaaS licensing and SaaS bloat against a once-built custom operational system with 100% client asset ownership for B2B teams.',
    keywords: [
      'custom system vs saas subscription',
      'custom operational software without per user fees',
      'anti saas bloat b2b indonesia',
      'full source code ownership software',
    ],
    h1: 'Custom Operational System vs SaaS Subscription: Avoiding SaaS Bloat & Per-User Escalation',
    subheadline:
      'An objective look at how stacked subscriptions (SaaS bloat) and per-seat fees compound as teams and branches expand, compared to a custom operational system owned 100% by your company.',
    directAnswerLabel: 'Direct Summary (AEO Direct Answer)',
    directAnswerText:
      'Subscription SaaS helps small teams start quickly, but often creates SaaS bloat and rising per-user seat fees as staff, branches, and workflows expand. A chestaadotcom custom operational system is engineered around your exact field SOP—scoped once after a Free 30-Minute Audit, free from recurring per-user seat fees, with 100% ownership of domain, servers, source code, and database under your company.',
    legacyColumnLabel: 'Recurring SaaS Subscriptions (Per-User / Multi-App)',
    chestaaColumnLabel: 'chestaadotcom Custom Operational System (100% Owned)',
    matrixHeading: 'Architecture, Governance & Long-Term Impact Matrix',
    matrixIntro:
      'Evaluate whether your current workflows belong in off-the-shelf SaaS tools or a unified custom operational system.',
    matrixRows: [
      {
        dimension: 'Cost Scaling as Staff & Branches Grow',
        legacyOption:
          'Adding admins, warehouse checkers, clinic staff, or new branches typically increases monthly per-seat invoices and tier upgrades.',
        chestaaOption:
          'Scoped transparently after a Free 30-Minute Audit (50% deposit / 50% settlement before handover) with zero per-user licensing fees to chestaadotcom.',
      },
      {
        dimension: 'Alignment with Field SOPs',
        legacyOption:
          'Teams bend daily workflows to fit generic templates or stack 3 to 5 disconnected apps, creating manual re-entry.',
        chestaaOption:
          'Screens, validations, and approvals match your real field workflow from mobile browser input to management summary.',
      },
      {
        dimension: 'SaaS Bloat & Data Fragmentation',
        legacyOption:
          'Records scatter across separate chat, stock, attendance, billing, and reporting tools, slowing consolidated decisions.',
        chestaaOption:
          'One unified database with role-based access control (RBAC), ready to connect cleanly to WhatsApp AI Agents and workflow automation.',
      },
      {
        dimension: 'Asset, Code & Data Ownership',
        legacyOption:
          'You rent ongoing access; canceling a plan stops the software and often restricts structured historical exports.',
        chestaaOption:
          '100% ownership of domain, hosting/servers, source code repository, and database registered directly under your company.',
      },
      {
        dimension: 'Speed on Field Staff Phones',
        legacyOption:
          'All-in-one SaaS suites load dozens of unused modules that feel sluggish on standard mobile connections.',
        chestaaOption:
          'Mobile-first web apps containing only the operational modules your team uses every day.',
      },
    ],
    whenToChooseHeading: 'When to Stay on SaaS vs When to Build Custom',
    legacyFit: {
      heading: 'When Off-the-Shelf SaaS Remains Practical',
      subtitle: 'Keep standard SaaS for commodity back-office functions.',
      points: [
        'Commodity utilities such as company email, basic file storage, or standardized tax accounting.',
        'Very small teams with a single straightforward workflow and minimal cross-department handoffs.',
        'Early-stage operations whose SOPs are still changing every week.',
      ],
    },
    chestaaFit: {
      heading: 'When a Custom Operational System Pays Off',
      subtitle: 'Ideal once growing staff counts and disconnected apps slow daily execution.',
      points: [
        'Field staff or warehouse admins juggle multiple apps and manually copy daily numbers into spreadsheets.',
        'Internal user counts (branch admins, checkers, educators, coordinators) keep rising, making per-seat subscriptions a growing fixed overhead.',
        'Leadership needs approval trails, RBAC permissions, audit logs, and WhatsApp AI Agent integration under one roof.',
      ],
    },
    architectureNoteHeading: 'How chestaadotcom Delivers Custom Operational Systems',
    architectureNotes: [
      'Every project begins with a Free 30-Minute Audit directly with Chesta Azka and Zeeshan to isolate the highest-impact Phase 1 module.',
      'Zero per-user fees to chestaadotcom; your company holds full administrative control of servers, repositories, and databases.',
      'Clear milestone terms: 50% upfront deposit and 50% settlement prior to handover after field validation with your team.',
    ],
    proofHeading: 'Real Operational Systems Built Without Per-User Licensing',
    proofItems: [
      {
        label: 'Real Project · Client Kept Confidential',
        title: 'Beverage Brand Temperature, Stock & Defect Tracking System',
        summary:
          'Replaced paper logs and chat groups with fast mobile-browser entry validating temperature, stock levels, and defects per outlet.',
        href: '/en/portfolio/beverage-brand-temperature-stock-defect-system',
      },
      {
        label: 'Real Project · Client Kept Confidential',
        title: 'Logistics Warehouse Operations System (Inbound, Outbound & Delivery Notes)',
        summary:
          'Mobile-first web system for warehouse checkers featuring delivery-note verification, server timestamps, real-time SKU balances, and RBAC.',
        href: '/en/portfolio/sistem-operasional-gudang-logistik',
      },
      {
        label: 'Real Project · Client Kept Confidential',
        title: 'Islamic Boarding School Internal Operations & Finance System',
        summary:
          'Centralized student records, payment tracking, and guardian updates owned 100% by the institution without per-student SaaS fees.',
        href: '/en/portfolio/islamic-boarding-school-system',
      },
    ],
    faqs: [
      {
        question: 'Does building custom operational software mean replacing all our tools at once?',
        answer:
          'No. We recommend a phased rollout starting with the single workflow draining the most staff hours—such as inventory logs, delivery notes, or lead tracking—and expanding once your team adopts Phase 1.',
      },
      {
        question: 'What happens when we add more admins, branches, or field staff later?',
        answer:
          'You create new user accounts directly under your role-based access control (RBAC) settings with zero additional per-user fees to chestaadotcom.',
      },
      {
        question: 'Who owns the source code, domain, servers, and database after handover?',
        answer:
          'Your company holds 100% ownership of domains, hosting/servers, source code repositories, and databases with zero vendor lock-in.',
      },
      {
        question: 'How are project scope and investment determined?',
        answer:
          'Scope and estimates are calculated transparently in writing after a Free 30-Minute Audit with Chesta Azka and Zeeshan, billed at 50% upfront deposit and 50% settlement prior to handover.',
      },
      {
        question: 'Can a custom operational system connect directly to a WhatsApp AI Agent?',
        answer:
          'Yes. Because your company owns the database and API layer, WhatsApp AI Agents and workflow automations read and write validated records directly without per-seat connector markups.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, I just read the Custom System vs SaaS Subscription comparison on chestaa.com and would like to schedule a Free 30-Minute Audit for our operational workflow.',
    updatedAt: '2026-12-30',
  },
];

export function getAllComparisonPages(locale: LocaleCode = 'id'): readonly ComparisonPageData[] {
  return locale === 'en' ? COMPARISON_PAGES_EN : COMPARISON_PAGES_ID;
}

export function getComparisonPageBySlug(
  slug: string,
  locale: LocaleCode = 'id'
): ComparisonPageData | undefined {
  const normalized = (slug || '').trim().toLowerCase();
  if (!normalized) return undefined;
  const list = getAllComparisonPages(locale);
  const direct = list.find((item) => item.slug === normalized);
  if (direct) return direct;
  const byAlternate = list.find((item) => item.alternateSlug === normalized);
  return byAlternate;
}

export function resolveComparisonAlternateSlug(
  slug: string,
  targetLocale: LocaleCode
): ComparisonSlug | null {
  const normalized = (slug || '').trim().toLowerCase();
  if (targetLocale === 'en') {
    if (normalized in COMPARISON_ID_TO_EN_SLUG) {
      return COMPARISON_ID_TO_EN_SLUG[normalized as ComparisonSlugId];
    }
    if (normalized in COMPARISON_EN_TO_ID_SLUG) {
      return normalized as ComparisonSlugEn;
    }
    return null;
  }
  if (normalized in COMPARISON_EN_TO_ID_SLUG) {
    return COMPARISON_EN_TO_ID_SLUG[normalized as ComparisonSlugEn];
  }
  if (normalized in COMPARISON_ID_TO_EN_SLUG) {
    return normalized as ComparisonSlugId;
  }
  return null;
}

export function getComparisonPath(slug: ComparisonSlug, locale: LocaleCode): string {
  const resolved = resolveComparisonAlternateSlug(slug, locale) || slug;
  return locale === 'en' ? `/en/comparison/${resolved}` : `/id/perbandingan/${resolved}`;
}
