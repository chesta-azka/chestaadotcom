/**
 * ============================================================================
 * REAL PROJECT EXPERIENCE DATASET: data/experience — chestaadotcom
 * ============================================================================
 * Contains strictly verified facts for real projects ("Proyek nyata · klien dirahasiakan").
 * Never invent outcomes, client names, reviews, ratings, or nominal Rupiah prices.
 */

import type { ServiceSlug } from './services';

export interface RealProjectSolvedProblem {
  number: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  keyControlId: string;
  keyControlEn: string;
}

export interface RealProjectFaqItem {
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

export interface RealProjectExperience {
  id: 'minuman' | 'pesantren' | 'gudang' | 'rumah-tropis';
  slugId: string;
  slugEn: string;
  slugAliases?: string[];
  tagId: string;
  tagEn: string;
  industryLabelId?: string;
  industryLabelEn?: string;
  titleId: string;
  titleEn: string;
  oneLinerId: string;
  oneLinerEn: string;
  descriptionId: string;
  descriptionEn: string;
  valueNoteId?: string;
  valueNoteEn?: string;
  projectValueNoteId?: string;
  projectValueNoteEn?: string;
  ndaNoticeId?: string;
  ndaNoticeEn?: string;
  answerCapsuleId?: string;
  answerCapsuleEn?: string;
  challengeId?: string;
  challengeEn?: string;
  solvedProblems?: RealProjectSolvedProblem[];
  operationalImpactId?: string[];
  operationalImpactEn?: string[];
  techStack?: string[];
  architectureSvgPath?: string;
  architectureSvgAltId?: string;
  architectureSvgAltEn?: string;
  faqs?: RealProjectFaqItem[];
  waMessageId?: string;
  waMessageEn?: string;
  relatedAreaSlugs?: string[];
  workItemsId: string[];
  workItemsEn: string[];
  confidentialLabelId: string;
  confidentialLabelEn: string;
  ctaPromptId: string;
  ctaPromptEn: string;
  seoTitleId: string;
  seoTitleEn: string;
  seoDescriptionId: string;
  seoDescriptionEn: string;
  illustrationVariant: 'software' | 'automation' | 'ai-agent' | 'website';
  serviceSlugs: ServiceSlug[];
  updatedAt?: string;
}

export const REAL_PROJECT_BADGE = {
  id: 'Proyek nyata · klien dirahasiakan',
  en: 'Real project · client kept confidential',
} as const;

export const REAL_PROJECT_BADGE_ID = REAL_PROJECT_BADGE.id;
export const REAL_PROJECT_BADGE_EN = REAL_PROJECT_BADGE.en;

export const REAL_PROJECTS_EXPERIENCE: RealProjectExperience[] = [
  {
    id: 'minuman',
    slugId: 'sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
    slugEn: 'beverage-cold-chain-temperature-inventory-defect-tracking',
    slugAliases: [
      'sistem-pencatatan-brand-minuman',
      'beverage-brand-recording-system',
      'sistem-pencatatan-suhu-stok-barang-gagal',
    ],
    tagId: REAL_PROJECT_BADGE.id,
    tagEn: REAL_PROJECT_BADGE.en,
    industryLabelId: 'F&B / Operasional Cold-Chain & Distribusi Minuman',
    industryLabelEn: 'F&B / Beverage Cold-Chain Operations & Distribution',
    titleId: 'Sistem Pencatatan Suhu, Stok & Barang Gagal — Operasional Brand Minuman',
    titleEn: 'Cold-Storage Temperature, Inventory & Defective-Goods Tracking System — Beverage Brand Operations',
    oneLinerId:
      'Sistem web mobile-first khusus untuk mencatat suhu chiller/freezer secara real-time, membukukan mutasi stok keluar-masuk per batch, dan melacak barang gagal beserta foto bukti di lapangan.',
    oneLinerEn:
      'Custom mobile-first web system for real-time chiller/freezer temperature logging, centralized batch inventory bookkeeping, and categorized defective-goods tracking with field camera evidence.',
    descriptionId:
      'Sistem web operasional khusus yang dirancang dan dibangun oleh chestaadotcom untuk menggantikan pencatatan kertas dan grup WhatsApp acak pada operasional penyimpanan dingin, mutasi stok, serta pelacakan barang gagal sebuah brand minuman.',
    descriptionEn:
      'Custom operational web software engineered by chestaadotcom to replace fragmented paper sheets and unindexed WhatsApp chats across cold-storage temperature monitoring, inventory bookkeeping, and defective-goods tracking for a beverage brand.',
    valueNoteId: 'Solusi Terukur Sesuai Skala Bisnis',
    valueNoteEn: 'Tailored to Business Scale',
    projectValueNoteId: 'Solusi Terukur Sesuai Skala Bisnis',
    projectValueNoteEn: 'Tailored to Business Scale',
    ndaNoticeId:
      'Catatan Kerahasiaan Klien (NDA): Atas permintaan klien, nama merek, identitas perusahaan, dan tangkapan layar data operasional asli tidak dipublikasikan. Ringkasan di halaman ini memaparkan secara transparan masalah operasional yang diselesaikan, pendekatan arsitektur teknis, serta dampak sistem yang dibangun oleh chestaadotcom.',
    ndaNoticeEn:
      'Client Confidentiality Notice (NDA): Per client request, the brand name, company identity, and live operational screenshots are kept strictly confidential. This overview transparently documents the operational bottlenecks solved, technical architecture, and system outcomes engineered by chestaadotcom.',
    answerCapsuleId:
      'chestaadotcom membangun sistem web mobile-first khusus bagi operasional brand minuman di Tangerang Selatan untuk mencatat suhu penyimpanan dingin secara real-time, membukukan pergerakan stok keluar-masuk, serta melacak barang gagal beserta foto penyebabnya. Identitas klien dirahasiakan sesuai perjanjian kerahasiaan (NDA), dengan kepemilikan sistem penuh tanpa biaya langganan per pengguna.',
    answerCapsuleEn:
      "chestaadotcom engineered a custom mobile-first web system for a beverage brand's cold-chain operations to log chiller and freezer temperatures in real time, centralize inbound-outbound stock ledgers, and track defective goods with categorized photo evidence. Client identity remains confidential under NDA, delivered with 100% system ownership and zero per-user SaaS subscription fees.",
    challengeId:
      'Sebelum sistem khusus dibangun, pencatatan suhu ruang penyimpanan dingin (chiller dan freezer), pergerakan stok bahan maupun produk jadi, serta laporan barang rusak masih dilakukan secara terpisah menggunakan lembar kertas harian dan pengiriman foto acak ke grup WhatsApp operasional. Alur manual ini memicu selisih catatan stok antar-shift, menyulitkan pelacakan akar penyebab kerusakan produk, serta memperlambat rapat evaluasi manajemen karena admin harus menyalin ulang data secara manual setiap hari.',
    challengeEn:
      'Before this custom system was engineered, chiller and freezer temperature checks, inbound-outbound stock logs, and damaged-product reports were scattered across daily paper clipboards and unindexed WhatsApp group photos. This fragmented manual workflow caused cross-shift stock discrepancies, obscured the root causes of product spoilage, and delayed operational review meetings because staff had to manually re-key records every day.',
    solvedProblems: [
      {
        number: '01',
        titleId: 'Pencatatan Suhu Penyimpanan Real-Time Anti-Manipulasi',
        titleEn: 'Anti-Manipulation Real-Time Cold-Storage Temperature Logging',
        summaryId:
          'Antarmuka web mobile ergonomis yang terbuka kurang dari 2 detik di ponsel staf lapangan untuk mencatat suhu chiller dan freezer per shift, dilengkapi cap waktu otomatis dari sisi server (server-side timestamp) serta penanda peringatan saat angka berada di luar ambang batas aman.',
        summaryEn:
          'Ergonomic mobile web form loading in under 2 seconds on staff smartphones to record chiller and freezer readings per shift, enforced with automatic server-side timestamps and threshold alerts whenever temperatures drift outside safe cold-chain limits.',
        keyControlId: 'Server-side timestamp & deteksi ambang batas suhu',
        keyControlEn: 'Server-side timestamps & cold-chain threshold alerts',
      },
      {
        number: '02',
        titleId: 'Pembukuan Pergerakan Stok Masuk & Keluar Terpusat',
        titleEn: 'Centralized Inbound & Outbound Batch Inventory Ledger',
        summaryId:
          'Buku besar stok terpusat yang merekam setiap pergerakan barang masuk dan keluar berdasarkan item serta batch secara konsisten, menghilangkan kebutuhan salin-ulang data dari catatan kertas maupun tangkapan layar chat operasional.',
        summaryEn:
          'Centralized relational inventory ledger tracking every inbound and outbound stock movement by item and batch, eliminating manual re-entry from paper clipboards and unsearchable chat screenshots.',
        keyControlId: 'Pelacakan mutasi stok real-time per batch & shift',
        keyControlEn: 'Real-time stock movement ledger per batch & shift',
      },
      {
        number: '03',
        titleId: 'Pelacakan Barang Gagal (Defective & Spoilage) Terkategorisasi',
        titleEn: 'Categorized Defective-Goods & Spoilage Tracking with Photo Proof',
        summaryId:
          'Modul pelaporan khusus barang gagal yang mewajibkan operator memilih kategori penyebab kerusakan (misalnya kemasan bocor, masa simpan habis, atau penyimpanan tidak sesuai), memasukkan jumlah unit terdampak, dan mengunggah foto bukti langsung dari kamera ponsel.',
        summaryEn:
          'Structured defective-goods reporting module requiring operators to select a mandatory cause category (such as leaking packaging, expiration, or storage deviation), enter affected unit counts, and attach live mobile camera photo proof.',
        keyControlId: 'Kategori penyebab wajib, jumlah unit & bukti foto kamera',
        keyControlEn: 'Mandatory cause taxonomy, unit counts & camera proof',
      },
      {
        number: '04',
        titleId: 'Kontrol Akses Peran (RBAC), Jejak Audit & Kepemilikan Penuh',
        titleEn: 'Strict Role-Based Access Control (RBAC), Audit Trail & 100% Ownership',
        summaryId:
          'Pemisahan hak akses tegas antara operator lapangan, supervisor operasional, dan manajemen beserta riwayat perubahan data yang dapat ditelusuri. Dibangun sebagai aset internal milik klien sepenuhnya tanpa biaya langganan bulanan per pengguna.',
        summaryEn:
          'Strict permission boundaries separating field operators, operational supervisors, and management with traceable audit trails. Delivered as a dedicated internal asset owned 100% by the client with zero recurring per-seat SaaS subscription fees.',
        keyControlId: 'RBAC multi-peran, audit trail & 0 biaya langganan per akun',
        keyControlEn: 'Multi-role RBAC, audit trail & zero per-seat SaaS fees',
      },
    ],
    operationalImpactId: [
      'Seluruh catatan suhu cold-storage, mutasi stok masuk-keluar, dan laporan barang gagal terkumpul dalam satu dasbor terpusat yang dapat dipantau secara real-time oleh manajemen dari perangkat seluler maupun desktop.',
      'Staf lapangan menyelesaikan pencatatan shift langsung melalui browser ponsel tanpa mengunduh aplikasi berat, menjaga kepatuhan pencatatan di area gudang maupun penyimpanan dingin.',
      'Mengurangi risiko selisih stok dan kesalahan input berulang yang sebelumnya timbul saat admin menyalin catatan kertas dan foto dari grup WhatsApp.',
      'Memberikan jejak kategori penyebab serta bukti foto yang jelas untuk setiap barang gagal sehingga evaluasi kualitas operasional berjalan berbasis data aktual.',
    ],
    operationalImpactEn: [
      'Consolidates cold-storage temperature logs, inbound-outbound stock movements, and defective-goods reports inside one real-time operational dashboard accessible across mobile and desktop.',
      'Allows warehouse and field staff to complete shift entries straight from smartphone browsers without installing heavy native apps, maintaining logging discipline on the floor.',
      'Eliminates manual transcription errors and stock discrepancies previously caused by copying paper sheets and scattered WhatsApp group photos into spreadsheets.',
      'Provides traceable cause categories and camera photo proof for every defective-item event so management quality reviews rely on verifiable operational records.',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Relational Database (PostgreSQL)',
      'Role-Based Access Control (RBAC)',
      'Mobile-First Web Architecture',
    ],
    architectureSvgPath: '/images/portfolio/sistem-suhu-stok-barang-gagal-architecture.svg',
    architectureSvgAltId:
      'Diagram arsitektur sistem web mobile-first pencatatan suhu penyimpanan dingin, mutasi stok terpusat, pelacakan barang gagal, dan kontrol akses RBAC yang dibangun oleh chestaadotcom',
    architectureSvgAltEn:
      'Architecture diagram of the mobile-first web system for cold-storage temperature logging, centralized inventory tracking, defective-goods reporting, and RBAC built by chestaadotcom',
    faqs: [
      {
        questionId:
          'Mengapa nama merek klien dan tangkapan layar data operasional dirahasiakan pada proyek ini?',
        questionEn:
          "Why are the client's brand name and live operational screenshots kept confidential on this project?",
        answerId:
          'Kami menghormati perjanjian kerahasiaan (NDA) dan keamanan operasional setiap klien B2B. Pencatatan suhu penyimpanan, pergerakan stok harian, dan volume barang gagal merupakan data bisnis sensitif yang melindungi keunggulan kompetitif perusahaan. Oleh karena itu, chestaadotcom hanya mempublikasikan arsitektur teknis, alur kerja sistem, dan masalah operasional yang berhasil diselesaikan secara transparan.',
        answerEn:
          'We strictly honor client Non-Disclosure Agreements (NDAs) and B2B operational privacy. Cold-storage temperature logs, daily inventory volumes, and defective-goods records represent proprietary business data tied to a company\'s competitive advantage. Accordingly, chestaadotcom transparently documents the operational bottlenecks solved, system architecture, and workflow design without exposing any confidential client identifiers or live production records.',
      },
      {
        questionId:
          'Apakah chestaadotcom bersedia menandatangani NDA untuk proyek sistem internal perusahaan kami?',
        questionEn:
          'Is chestaadotcom willing to sign an NDA for our company\'s internal operational software project?',
        answerId:
          'Ya, chestaadotcom siap menandatangani Non-Disclosure Agreement (NDA) sebelum tahap audit teknis mendalam maupun pengembangan dimulai. Seluruh data operasional, struktur basis data, dan kode sumber sistem internal perusahaan Anda dijaga ketat serta tidak pernah dibagikan kepada pihak ketiga. Anda dapat membahas kebutuhan awal secara aman bersama Chesta Azka dan Zeeshan.',
        answerEn:
          'Yes, chestaadotcom readily signs a mutual Non-Disclosure Agreement (NDA) prior to deep technical discovery or software engineering. All operational records, database schemas, and custom source code remain strictly confidential and are never shared with third parties. You can safely review initial requirements directly with co-founders Chesta Azka and Zeeshan before committing.',
      },
      {
        questionId:
          'Apakah staf gudang atau lapangan harus mengunduh aplikasi berat untuk mencatat suhu, stok, dan barang gagal?',
        questionEn:
          'Do warehouse or field staff need to download a heavy mobile app to record temperature, stock, and defects?',
        answerId:
          'Tidak perlu. Sistem dibangun sebagai aplikasi web mobile-first yang langsung dibuka melalui browser ponsel staf lapangan tanpa proses instalasi berat atau pembaruan manual di toko aplikasi. Antarmuka dirancang ergonomis agar pencatatan suhu, mutasi stok, maupun unggah foto barang gagal langsung dari kamera ponsel selesai dalam hitungan detik di lapangan.',
        answerEn:
          'No installation is required. The system is engineered as a lightweight mobile-first web application accessible directly from any staff smartphone browser without app-store downloads or manual updates. Forms are intentionally streamlined so operators can log temperatures, record inventory movements, and capture defective-item camera photos within seconds during active warehouse shifts.',
      },
      {
        questionId:
          'Bagaimana skema investasi dan kepemilikan untuk pengembangan software operasional custom seperti ini?',
        questionEn:
          'How are project investment and ownership structured for custom operational software like this?',
        answerId:
          'Kami menerapkan kebijakan Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Pembayaran dibagi 50% DP sebelum pengerjaan dimulai dan 50% pelunasan sebelum serah terima, tanpa biaya langganan per pengguna serta 100% kepemilikan penuh atas kode sumber dan basis data.',
        answerEn:
          'We follow a Tailored to Business Scale policy calculated strictly from project scope after a free 30-minute audit with Chesta Azka and Zeeshan. Payment is structured as 50% upfront before development begins and 50% prior to handover, with zero per-user SaaS fees and 100% full ownership of source code and database.',
      },
    ],
    waMessageId:
      'Halo tim chestaadotcom, saya melihat rincian proyek nyata (NDA) sistem pencatatan suhu, stok, dan barang gagal di chestaa.com. Perusahaan kami membutuhkan solusi operasional serupa yang terjaga kerahasiaannya dan ingin menjadwalkan audit gratis 30 menit.',
    waMessageEn:
      'Hello chestaadotcom team, I reviewed your confidential real project for cold-storage temperature, inventory, and defective-goods tracking on chestaa.com. We need a similar private operational system and would like to schedule a free 30-minute audit.',
    relatedAreaSlugs: ['serpong', 'bsd-city', 'alam-sutera'],
    workItemsId: [
      'Pencatatan dan validasi suhu chiller & freezer real-time anti-manipulasi (server-side timestamp)',
      'Pembukuan mutasi stok keluar-masuk terpusat per item dan batch',
      'Pelacakan barang gagal (defective/spoilage) dengan kategori penyebab wajib dan foto kamera',
      'Kontrol akses peran (RBAC), jejak audit operasional, dan kepemilikan sistem 100% oleh klien',
    ],
    workItemsEn: [
      'Real-time anti-manipulation chiller & freezer temperature logging (server-side timestamps)',
      'Centralized inbound & outbound stock bookkeeping by item and batch',
      'Categorized defective-goods & spoilage tracking with mandatory cause codes and camera proof',
      'Role-based access control (RBAC), operational audit trails, and 100% client ownership',
    ],
    confidentialLabelId: 'Klien dirahasiakan',
    confidentialLabelEn: 'Client kept confidential',
    ctaPromptId: 'Punya kebutuhan serupa? Ceritakan ke kami.',
    ctaPromptEn: 'Have a similar need? Tell us about it.',
    seoTitleId: 'Sistem Pencatatan Suhu, Stok & Barang Gagal | chestaadotcom',
    seoTitleEn: 'Cold-Chain Stock, Temperature & Defect System | chestaadotcom',
    seoDescriptionId:
      'Studi kasus nyata (klien dirahasiakan): sistem web mobile pencatatan suhu, stok & barang gagal untuk brand minuman di Tangerang Selatan. Audit gratis 30 menit.',
    seoDescriptionEn:
      'Confidential real project: mobile web system for temperature, stock & defective-goods tracking built by chestaadotcom in South Tangerang. Free 30-min audit.',
    illustrationVariant: 'software',
    serviceSlugs: ['software-custom', 'otomasi-workflow', 'ai-agent', 'pembuatan-website'],
    updatedAt: '2026-04-12',
  },
  {
    id: 'pesantren',
    slugId: 'sistem-pondok-pesantren',
    slugEn: 'islamic-boarding-school-system',
    tagId: REAL_PROJECT_BADGE.id,
    tagEn: REAL_PROJECT_BADGE.en,
    industryLabelId: 'Pendidikan & Operasional Pondok Pesantren',
    industryLabelEn: 'Education & Islamic Boarding School (Pesantren) Operations',
    titleId: 'Sistem operasional pondok pesantren',
    titleEn: 'Operational system for an Islamic boarding school (pesantren)',
    oneLinerId:
      'Sistem web operasional pondok pesantren yang menata administrasi data santri, rekap iuran/keuangan tertib, komunikasi wali santri terstruktur, dan hak akses RBAC tanpa biaya per-user.',
    oneLinerEn:
      'Custom operational web system for an Islamic boarding school organizing student records, tuition/fee ledgers, structured guardian updates, and RBAC without per-user fees.',
    descriptionId:
      'Sistem operasional pondok pesantren berbasis web khusus yang menggantikan pencatatan buku manual dan chat acak dengan administrasi terpusat, kontrol akses peran (RBAC), serta kepemilikan penuh atas kode dan data lembaga.',
    descriptionEn:
      'Custom operational web system replacing fragmented manual registers and scattered chat threads with centralized student/fee records, role-based permissions (RBAC), and 100% institutional asset ownership.',
    valueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
    valueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
    projectValueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
    projectValueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
    ndaNoticeId:
      'Catatan Kerahasiaan Lembaga (NDA): Nama pondok pesantren, lokasi detail, identitas pengurus maupun santri, serta tangkapan layar data asli dirahasiakan sesuai kesepakatan privasi. Halaman ini hanya memaparkan ruang lingkup fungsional dan arsitektur sistem secara objektif.',
    ndaNoticeEn:
      'Institutional Confidentiality Notice (NDA): The boarding school name, exact location, staff and student identities, and live production records are kept confidential. This overview outlines only the functional architecture and operational workflows solved.',
    answerCapsuleId:
      'Dalam proyek nyata berkewajiban NDA ini, chestaadotcom membangun sistem web operasional pondok pesantren untuk menyatukan administrasi santri, pencatatan pembayaran, komunikasi wali santri terstruktur, dan pembatasan akses RBAC pengurus—dibangun dengan skema Solusi Terukur Sesuai Skala Bisnis tanpa biaya per-user dan 100% kepemilikan aset lembaga.',
    answerCapsuleEn:
      'In this confidential real project under NDA, chestaadotcom engineered a custom web operational system for an Islamic boarding school (pesantren) unifying student records, structured fee tracking, coordinated guardian communication, and strict role-based access control—delivered under a Tailored to Business Scale model with zero per-user fees and 100% institutional code ownership.',
    challengeId:
      'Pengurus dan tata usaha pondok pesantren sebelumnya memproses administrasi data santri, status pembayaran bulanan, serta pengumuman kepada wali santri melalui buku catatan terpisah dan grup pesan instan. Kondisi ini menyulitkan penelusuran histori tagihan, rentan salah catat antar-bagian, dan tidak memiliki pemisahan akses data antara bendahara, pengasuh, dan staf administrasi.',
    challengeEn:
      'School administrators previously tracked student records, monthly fee statuses, and parent communications across separate notebooks and chat groups, making historical verification slow, error-prone, and difficult to separate by staff role.',
    solvedProblems: [
      {
        number: '01',
        titleId: 'Sentralisasi Data Santri & Histori Operasional',
        titleEn: 'Centralized Student Records & Operational History',
        summaryId:
          'Basis data terpadu menyimpan profil santri, status kepengurusan, serta riwayat pencatatan administrasi sehingga pengurus tidak lagi mencari arsip di banyak file atau buku fisik.',
        summaryEn:
          'A unified database organizes student profiles, administrative status, and operational logs so staff no longer search across disconnected books or files.',
        keyControlId: 'Arsip terpusat & pencarian instan per santri',
        keyControlEn: 'Centralized records & instant lookup',
      },
      {
        number: '02',
        titleId: 'Pencatatan Pembayaran & Rekap Keuangan Tertib',
        titleEn: 'Structured Tuition & Operational Ledger',
        summaryId:
          'Pencatatan pemasukan dan status tagihan santri dilengkapi validasi input dan penanda waktu server sehingga bendahara mudah menyusun rekap berkala tanpa salin-tempel berulang.',
        summaryEn:
          'Fee tracking and payment logs feature clean input validation and server timestamps so finance teams reconcile periodic summaries without manual copy-paste.',
        keyControlId: 'Validasi status tagihan & rekap real-time',
        keyControlEn: 'Validated fee status & real-time ledger',
      },
      {
        number: '03',
        titleId: 'Alur Informasi & Koordinasi Wali Santri Terarah',
        titleEn: 'Structured Guardian Information Flow',
        summaryId:
          'Pengurus memiliki acuan status yang seragam saat menanggapi pertanyaan wali santri sehingga informasi administrasi tidak tumpang-tindih antar-admin.',
        summaryEn:
          'Staff share a single source of truth when answering guardian inquiries, preventing conflicting information across administrators.',
        keyControlId: 'Satu sumber data resmi lintas admin',
        keyControlEn: 'Single source of truth across admins',
      },
      {
        number: '04',
        titleId: 'Kontrol Akses Peran (RBAC) & Bebas Biaya Per-User',
        titleEn: 'Role-Based Access Control (RBAC) & Zero Per-User Fees',
        summaryId:
          'Hak akses dibagi tegas antara pimpinan, bendahara, pengasuh asrama, dan tata usaha. Seluruh kode sumber dan data diserahkan 100% milik lembaga tanpa biaya sewa per akun pengurus.',
        summaryEn:
          'Server-enforced permissions separate leadership, treasury, dormitory supervisors, and clerks, with 100% ownership of source code and data and zero per-seat SaaS fees.',
        keyControlId: 'RBAC per peran · 0 biaya per-user · 100% hak milik',
        keyControlEn: 'Role-based RBAC · zero seat fees · 100% owned',
      },
    ],
    techStack: [
      'Web Application Architecture',
      'TypeScript',
      'Role-Based Access Control (RBAC)',
      'Relational Database',
      'Mobile-Responsive UI',
    ],
    workItemsId: [
      'Sentralisasi data administrasi santri & riwayat operasional harian',
      'Pencatatan pembayaran dan rekap keuangan tertib bebas salah salin',
      'Satu sumber status resmi untuk koordinasi pertanyaan wali santri',
      'Pembatasan hak akses berbasis peran (RBAC) tanpa biaya langganan per pengguna',
    ],
    workItemsEn: [
      'Centralized student administration and daily operational history',
      'Structured fee logging and periodic financial reconciliation',
      'Unified source of truth for parent and guardian coordination',
      'Role-based access control (RBAC) with zero per-user subscription fees',
    ],
    confidentialLabelId: 'Klien dirahasiakan',
    confidentialLabelEn: 'Client kept confidential',
    ctaPromptId: 'Punya kebutuhan serupa? Ceritakan ke kami.',
    ctaPromptEn: 'Have a similar need? Tell us about it.',
    seoTitleId: 'Sistem Operasional Pesantren — Proyek Nyata | chestaadotcom',
    seoTitleEn: 'Pesantren Operations System — Real Project | chestaadotcom',
    seoDescriptionId:
      'Proyek nyata klien dirahasiakan: pengembangan sistem operasional pondok pesantren berbasis web & RBAC tanpa biaya per-user oleh chestaadotcom di Tangsel.',
    seoDescriptionEn:
      'Real project (client kept confidential): operational web software with RBAC and zero per-user fees built for a boarding school by chestaadotcom.',
    illustrationVariant: 'software',
    serviceSlugs: ['software-custom', 'pembuatan-website'],
    updatedAt: '2026-12-23',
  },
  {
    id: 'gudang',
    slugId: 'sistem-operasional-gudang-logistik',
    slugEn: 'sistem-operasional-gudang-logistik',
    slugAliases: ['sistem-gudang-logistik', 'logistics-warehouse-system'],
    tagId: REAL_PROJECT_BADGE.id,
    tagEn: REAL_PROJECT_BADGE.en,
    industryLabelId: 'Gudang Logistik, Distribusi B2B & Rantai Pasok',
    industryLabelEn: 'Logistics Warehouse, B2B Distribution & Supply Chain',
    titleId: 'Sistem Manajemen Operasional Gudang Logistik (Inbound, Outbound & Surat Jalan)',
    titleEn:
      'Warehouse & Logistics Operational Management System (Inbound, Outbound & Delivery Notes)',
    oneLinerId:
      'Sistem web mobile-first (<2 detik) untuk pencatatan inbound, outbound, validasi surat jalan (DO), saldo stok real-time, dan kontrol akses RBAC bagi operasional gudang logistik.',
    oneLinerEn:
      'A mobile-first (<2s) web system for inbound/outbound tracking, delivery-note (DO) validation, real-time SKU balances, and RBAC for a B2B logistics warehouse.',
    descriptionId:
      'Sistem operasional gudang logistik berbasis web mobile-first yang menggantikan formulir kertas dan foto serah terima di grup chat dengan validasi surat jalan, saldo stok real-time per SKU, serta pembatasan hak akses RBAC tanpa biaya langganan per pengguna.',
    descriptionEn:
      'A mobile-first warehouse and logistics operational web system replacing paper clipboards and scattered WhatsApp delivery photos with structured delivery-note validation, live SKU balances, and role-based access control without per-user subscription fees.',
    valueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
    valueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
    projectValueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
    projectValueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
    ndaNoticeId:
      'Catatan Kerahasiaan Perusahaan (NDA): Atas permintaan perusahaan klien, nama perusahaan, lokasi detail gudang, data klien akhir, dan tangkapan layar produksi tidak dipublikasikan. Halaman ini memaparkan secara terbuka masalah operasional logistik yang berhasil kami selesaikan, struktur arsitektur teknisnya, serta dampak kerja yang dicapai bersama chestaadotcom.',
    ndaNoticeEn:
      "Company Confidentiality Notice (NDA): Per the client company's request, the brand name, exact warehouse coordinates, end-customer records, and live production screenshots are not published. This page transparently documents the logistics bottlenecks we solved, our technical architecture, and the operational outcomes delivered by chestaadotcom.",
    answerCapsuleId:
      'Pada proyek nyata berkewajiban NDA ini, chestaadotcom merancang sistem web operasional gudang logistik berbasis mobile-first (<2 detik) untuk menyelesaikan empat hambatan kunci: pencatatan inbound dan outbound dari ponsel checker, validasi surat jalan otomatis, pemantauan saldo stok real-time, serta kontrol akses RBAC—bebas biaya langganan per pengguna dengan 100% kepemilikan aset klien.',
    answerCapsuleEn:
      'In this confidential real project under NDA, chestaadotcom engineered a mobile-first (<2s) warehouse and logistics web system solving four core bottlenecks: smartphone inbound and outbound logging, anti-variance delivery-note validation, real-time SKU stock visibility, and server-enforced RBAC—built with zero per-user SaaS fees and 100% client ownership of code, servers, and operational data.',
    challengeId:
      'Operasional sebuah gudang logistik mengalami hambatan harian akibat proses pencatatan barang masuk (inbound), pelepasan muatan (outbound), dan pencocokan surat jalan masih bergantung pada formulir kertas, foto serah terima di grup chat, serta penyalinan manual ke spreadsheet di akhir shift. Akibatnya, tim administrasi kewalahan merekonsiliasi stok fisik terhadap catatan komputer, kerap terjadi selisih pengiriman antar-armada, dan manajemen tidak memiliki visibilitas saldo stok aktual secara langsung saat menerima pesanan mendesak.',
    challengeEn:
      'A logistics warehouse faced recurring daily bottlenecks because inbound receiving, outbound dispatch, and delivery-note matching relied on paper forms, fleet handoff photos posted inside chat groups, and end-of-shift spreadsheet transcription. Administrative staff struggled to reconcile physical shelves against computer ledgers, dispatch discrepancies occurred across fleets, and management lacked real-time stock visibility when urgent commercial orders arrived.',
    solvedProblems: [
      {
        number: '01',
        titleId: 'Pencatatan Inbound & Outbound Cepat dari Ponsel (<2 Detik)',
        titleEn: 'Fast Mobile Inbound & Outbound Logging (<2 Seconds)',
        summaryId:
          'Antarmuka web mobile-first yang ringan dibuka langsung di browser ponsel staf checker gudang pada jaringan seluler biasa, menggantikan formulir kertas dan memangkas penumpukan input di akhir shift.',
        summaryEn:
          'A lightweight mobile-first web interface opens directly inside warehouse checkers\' smartphone browsers over everyday cellular networks, replacing paper clipboards and eliminating end-of-shift data backlogs.',
        keyControlId: 'Browser HP <2 detik · tanpa install aplikasi berat',
        keyControlEn: 'Sub-2s mobile browser UI · zero native app install',
      },
      {
        number: '02',
        titleId: 'Validasi Surat Jalan & Delivery Order (DO) Anti-Selisih',
        titleEn: 'Anti-Variance Delivery Note & Delivery Order (DO) Validation',
        summaryId:
          'Setiap pelepasan barang tercatat dengan pencocokan kuantitas sistematis, stempel waktu server otomatis (server-side timestamp), dan unggahan bukti serah terima armada langsung ke entri transaksi—bukan tercecer di grup WhatsApp.',
        summaryEn:
          'Every outbound dispatch records systematic quantity checks, automatic server-side timestamps, and fleet handover photo proof attached directly to each transaction entry instead of getting buried in WhatsApp threads.',
        keyControlId: 'Server-side timestamp & foto serah terima armada',
        keyControlEn: 'Server-side timestamp & attached fleet handover photo',
      },
      {
        number: '03',
        titleId: 'Visibilitas Saldo Stok Real-Time & Penanda Batas Minimum',
        titleEn: 'Real-Time Stock Visibility & Minimum Threshold Alerts',
        summaryId:
          'Setiap mutasi masuk dan keluar langsung memperbarui saldo stok per SKU secara seketika sehingga admin logistik dan pimpinan gudang dapat mengambil keputusan pengiriman tanpa menunggu opname akhir pekan.',
        summaryEn:
          'Every inbound and outbound movement updates live per-SKU balances instantaneously so logistics coordinators and warehouse directors make dispatch decisions immediately without waiting for weekend physical counts.',
        keyControlId: 'Saldo SKU real-time + peringatan stok minimum',
        keyControlEn: 'Live per-SKU ledger + minimum threshold flags',
      },
      {
        number: '04',
        titleId: 'Kontrol Akses Berbasis Peran (RBAC) & Bebas Biaya Sewa Per Pengguna',
        titleEn: 'Role-Based Access Control (RBAC) & Zero Per-User Fees',
        summaryId:
          'Pemisahan hak akses ketat antara staf checker lapangan, kepala gudang, admin operasional, dan manajemen lengkap dengan jejak audit (audit trail). Sistem dibangun mengikuti alur gudang klien tanpa biaya langganan per pengguna, dengan 100% kepemilikan domain, server, kode sumber, dan basis data di tangan perusahaan klien.',
        summaryEn:
          'Strict server-side permission boundaries separate floor checkers, warehouse heads, operations admins, and executives with full audit trails. Engineered around the client\'s exact warehouse SOP with zero per-user subscription fees and 100% ownership of domain, servers, source code, and database.',
        keyControlId: 'RBAC + audit trail · 0 biaya per-user · 100% milik klien',
        keyControlEn: 'RBAC + audit trail · zero seat fees · 100% client-owned',
      },
    ],
    operationalImpactId: [
      'Alur kerja penerimaan barang masuk (inbound) dan pelepasan muatan (outbound) di lantai gudang menjadi jauh lebih tertib, cepat, dan terukur pada setiap shift.',
      'Staf administrasi terbebas dari penyalinan ulang kertas surat jalan dan penelusuran foto serah terima di grup chat yang sebelumnya rawan salah ketik.',
      'Pimpinan gudang memperoleh laporan mutasi barang dan saldo stok aktual per SKU secara langsung dari perangkat seluler untuk menanggapi pesanan mendesak.',
      'Risiko selisih stok saat audit bulanan berkurang secara nyata sekaligus menjaga kerahasiaan data distribusi perusahaan melalui arsitektur RBAC dan perjanjian NDA.',
    ],
    operationalImpactEn: [
      'Makes daily inbound receiving and outbound dispatch routines significantly more disciplined, faster, and traceable across every warehouse shift.',
      'Frees administrative staff from re-typing paper delivery notes and digging through chat groups for fleet handover photos prone to transcription errors.',
      'Equips warehouse directors with live SKU stock balances and mutation summaries directly on smartphones to answer urgent dispatch decisions.',
      'Meaningfully reduces monthly stock-audit variance while safeguarding proprietary distribution records through server-enforced RBAC and NDA governance.',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Relational Database (PostgreSQL)',
      'Role-Based Access Control (RBAC)',
      'Mobile-First Web Architecture',
    ],
    architectureSvgPath: '/images/portfolio/sistem-operasional-gudang-logistik-architecture.svg',
    architectureSvgAltId:
      'Diagram arsitektur sistem web mobile-first operasional gudang logistik mencakup alur inbound, outbound, validasi surat jalan, saldo stok real-time, dan kontrol akses RBAC oleh chestaadotcom',
    architectureSvgAltEn:
      'Architecture diagram of the mobile-first logistics warehouse web system illustrating inbound, outbound, delivery-note validation, live stock balances, and RBAC built by chestaadotcom',
    faqs: [
      {
        questionId:
          'Mengapa nama perusahaan gudang logistik dan tampilan data asli pada studi kasus ini dirahasiakan?',
        questionEn:
          'Why are the logistics warehouse company name and live data screens kept confidential in this case study?',
        answerId:
          'Kami mematuhi perjanjian kerahasiaan perusahaan (NDA) yang melindungi keunggulan kompetitif klien logistik B2B. Lokasi detail gudang, volume pengiriman harian, daftar pelanggan distribusi, serta tangkapan layar transaksi merupakan rahasia dagang sensitif. Karena itu, chestaadotcom hanya memaparkan arsitektur teknis, alur validasi, dan empat masalah operasional yang diselesaikan secara objektif.',
        answerEn:
          'We strictly honor binding Non-Disclosure Agreements (NDAs) protecting our B2B logistics client\'s commercial confidentiality. Exact warehouse coordinates, daily shipment volumes, customer directories, and live production screens are sensitive operational records. Accordingly, chestaadotcom openly documents only the system architecture, validation workflows, and four operational bottlenecks resolved.',
      },
      {
        questionId:
          'Apakah staf checker gudang bisa mencatat barang masuk, keluar, dan surat jalan langsung dari HP tanpa aplikasi berat?',
        questionEn:
          'Can warehouse checkers log inbound, outbound, and delivery notes straight from smartphones without heavy apps?',
        answerId:
          'Ya. Sistem dibangun sebagai aplikasi web mobile-first berkecepatan muat di bawah 2 detik yang langsung terbuka dari browser ponsel standar tanpa instalasi toko aplikasi maupun pembaruan manual. Staf checker cukup memilih nomor surat jalan, mencocokkan kuantitas barang, lalu mengunggah foto serah terima armada langsung dari kamera HP.',
        answerEn:
          'Yes. The platform runs as a lightweight mobile-first web application loading under two seconds directly inside standard smartphone browsers with zero app-store installation or manual updates. Checkers simply select the delivery order, verify unit counts, and attach fleet handover photos straight from the phone camera on the floor.',
      },
      {
        questionId:
          'Bagaimana sistem ini mencegah manipulasi data stok dan menjaga keamanan informasi logistik antar-divisi?',
        questionEn:
          'How does the system prevent stock tampering and protect logistics data across different departments?',
        answerId:
          'Setiap entri inbound, outbound, dan surat jalan langsung dikunci dengan stempel waktu server otomatis sehingga jam transaksi tidak dapat diubah manual. Pembatasan peran berbasis RBAC di sisi server memisahkan kewenangan checker lapangan, kepala gudang, admin, dan manajemen lengkap dengan jejak audit untuk setiap perubahan data penting.',
        answerEn:
          'Every inbound, outbound, and delivery-note entry is locked with automatic server-side timestamps so transaction times cannot be backdated manually. Server-enforced RBAC separates floor checker, warehouse lead, admin, and executive permissions while writing immutable audit trails capturing account identity and timestamps for every sensitive adjustment.',
      },
      {
        questionId:
          'Bagaimana perhitungan investasi dan kepemilikan sistem gudang custom di chestaadotcom?',
        questionEn:
          'How are investment scoping and system ownership structured for custom warehouse software at chestaadotcom?',
        answerId:
          'Kami menerapkan pendekatan Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Pembayaran dibagi DP 50% sebelum pengerjaan dan pelunasan 50% sebelum handover, bebas biaya langganan per pengguna, dengan 100% kepemilikan domain, server, kode sumber, dan data klien.',
        answerEn:
          'We operate under our Tailored to Business Scale policy, scoped cleanly in writing after a free 30-minute audit with Chesta Azka and Zeeshan. Billing follows 50% upfront and 50% prior to handover with zero per-user SaaS fees and 100% client ownership of domain, servers, source code, and data.',
      },
    ],
    waMessageId:
      'Halo tim chestaadotcom, saya melihat studi kasus nyata (NDA) sistem operasional gudang logistik di chestaa.com. Perusahaan kami memiliki tantangan pencatatan inbound/outbound dan stok serupa dan ingin menjadwalkan audit gratis 30 menit.',
    waMessageEn:
      'Hello chestaadotcom team, I reviewed your confidential real project for warehouse and logistics operations on chestaa.com. Our company faces similar inbound/outbound and stock visibility challenges and would like to schedule a free 30-minute audit.',
    relatedAreaSlugs: ['serpong', 'alam-sutera', 'bsd-city', 'lebak-bulus'],
    workItemsId: [
      'Pencatatan inbound dan outbound cepat (<2 detik) langsung dari browser ponsel checker gudang',
      'Validasi surat jalan (DO) dengan pencocokan kuantitas, server-side timestamp, dan foto armada',
      'Visibilitas saldo stok real-time per SKU lengkap dengan penanda batas minimum otomatis',
      'Kontrol akses peran (RBAC), jejak audit operasional, dan 100% kepemilikan aset klien',
    ],
    workItemsEn: [
      'Fast (<2s) mobile browser inbound and outbound logging for warehouse floor checkers',
      'Delivery-note (DO) validation with quantity checks, server-side timestamps, and fleet handover photos',
      'Real-time per-SKU stock ledger visibility with automatic minimum-stock alerts',
      'Role-based access control (RBAC), operational audit trails, and 100% client ownership',
    ],
    confidentialLabelId: 'Klien dirahasiakan',
    confidentialLabelEn: 'Client kept confidential',
    ctaPromptId: 'Punya kebutuhan serupa? Ceritakan ke kami.',
    ctaPromptEn: 'Have a similar need? Tell us about it.',
    seoTitleId: 'Sistem Operasional Gudang Logistik B2B | chestaadotcom',
    seoTitleEn: 'B2B Warehouse & Logistics Ops System | chestaadotcom',
    seoDescriptionId:
      'Proyek nyata (klien dirahasiakan): sistem web mobile operasional gudang, surat jalan & stok real-time di Tangerang Selatan. Jadwalkan audit gratis 30 menit.',
    seoDescriptionEn:
      'Confidential real project: mobile web warehouse system for inbound/outbound, delivery notes & live stock built in South Tangerang. Book a free 30-min audit.',
    illustrationVariant: 'automation',
    serviceSlugs: ['software-custom', 'otomasi-workflow'],
    updatedAt: '2026-12-23',
  },
];

export const FLAGSHIP_PUBLIC_CASE_STUDY: RealProjectExperience = {
  id: 'rumah-tropis',
  slugId: 'rumah-tropis',
  slugEn: 'rumah-tropis',
  slugAliases: ['rumah-tropis-proptech', 'proptech-rumah-tropis'],
  tagId: 'Studi kasus publik · PropTech Web',
  tagEn: 'Public case study · PropTech Web',
  industryLabelId: 'Properti, Arsitektur & Desain-Bangun Hunian',
  industryLabelEn: 'Property, Architecture & Residential Design-Build',
  titleId: 'Rumah Tropis — Arsitektur Katalog Web Properti & Desain-Bangun (<2 Detik Mobile)',
  titleEn: 'Rumah Tropis — Sub-2-Second PropTech & Design-Build Web Architecture',
  oneLinerId:
    'Arsitektur web mobile-first (<2 detik, CLS 0.00) untuk katalog rumah dan portofolio arsitektur dengan optimasi gambar dinamis serta alur konsultasi WhatsApp terstruktur.',
  oneLinerEn:
    'A mobile-first (<2s, CLS 0.00) residential catalog and architecture portfolio engineered with dynamic image optimization and structured WhatsApp consultation routing.',
  descriptionId:
    'Studi kasus publik chestaadotcom: arsitektur web berkecepatan tinggi (<2 detik mobile) untuk katalog hunian dan portofolio desain-bangun Rumah Tropis di koridor Bintaro dan BSD City, Tangerang Selatan.',
  descriptionEn:
    'Public chestaadotcom case study: sub-2-second mobile web architecture engineered for the Rumah Tropis residential catalog and design-build portfolio serving Bintaro and BSD City, South Tangerang.',
  valueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
  valueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
  projectValueNoteId: 'Solusi Terukur Sesuai Skala Bisnis · Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
  projectValueNoteEn: 'Tailored to Business Scale · Scoped after a free 30-minute audit',
  answerCapsuleId:
    'Dalam studi kasus publik Rumah Tropis di koridor Bintaro dan BSD City, chestaadotcom membangun arsitektur web PropTech mobile-first yang memuat katalog foto arsitektur beresolusi tinggi dalam waktu kurang dari 2 detik dengan pergeseran tata letak nol (CLS 0.00) dan alur konsultasi WhatsApp langsung—diserahkan 100% atas nama klien tanpa biaya per-user.',
  answerCapsuleEn:
    'In the public Rumah Tropis case study serving Bintaro and BSD City, chestaadotcom engineered a mobile-first PropTech web architecture loading high-resolution residential catalogs in under 2 seconds with zero layout shift (CLS 0.00) and direct WhatsApp lead routing—delivered with 100% client ownership and zero per-user SaaS fees.',
  challengeId:
    'Studio arsitektur dan pengembang properti membutuhkan etalase katalog rumah yang tetap menampilkan foto tekstur bangunan secara tajam tanpa membuat waktu muat halaman melambat di ponsel calon pembeli yang mengklik dari pencarian Google maupun iklan.',
  challengeEn:
    'Architecture studios and residential developers need a digital home catalog that preserves sharp visual detail without stalling load speed on mobile networks when prospective buyers arrive from Google Search or paid campaigns.',
  solvedProblems: [
    {
      number: '01',
      titleId: 'Kecepatan Muat Seluler <2 Detik untuk Katalog Foto',
      titleEn: 'Sub-2-Second Mobile Load Speed for Visual Catalogs',
      summaryId:
        'Kombinasi rendering sisi server, pengisian aset prioritas utama (LCP), dan pemangkasan skrip pihak ketiga memastikan halaman katalog langsung terbaca di jaringan seluler tanpa layar kosong.',
      summaryEn:
        'Server-side rendering, priority image scheduling, and minimal client scripts ensure property catalog pages become interactive rapidly over standard cellular connections.',
      keyControlId: 'Load time <2 detik · arsitektur web ringan',
      keyControlEn: 'Sub-2s mobile load · lightweight web stack',
    },
    {
      number: '02',
      titleId: 'Optimasi Gambar Dinamis & Tata Letak Stabil (CLS 0.00)',
      titleEn: 'Dynamic Image Optimization & Zero Layout Shift (CLS 0.00)',
      summaryId:
        'Dimensi gambar dikunci sebelum aset dimuat menggunakan format responsif modern sehingga foto resolusi tinggi tidak menggeser tombol maupun teks saat halaman digulir.',
      summaryEn:
        'Explicit image aspect boxes paired with modern responsive formats preserve sharp architectural photography while keeping Cumulative Layout Shift at 0.00.',
      keyControlId: 'CLS 0.00 · gambar tajam tanpa lompatan layar',
      keyControlEn: 'CLS 0.00 · crisp photography without layout jump',
    },
    {
      number: '03',
      titleId: 'Markah Terstruktur Schema.org & Kesiapan GEO/AEO',
      titleEn: 'Clean Schema.org Markup & GEO/AEO Discovery Structure',
      summaryId:
        'Judul halaman, deskripsi jasa desain-bangun, area layanan Bintaro–BSD City, serta JSON-LD disajikan utuh di HTML awal agar mesin pencari dan asisten AI merangkum entitas dengan akurat.',
      summaryEn:
        'Clean semantic headings, Bintaro–BSD City service declarations, and structured JSON-LD ship in initial HTML so search engines and AI assistants parse services accurately.',
      keyControlId: 'HTML SSR utuh · Schema.org tervalidasi',
      keyControlEn: 'Full SSR HTML · validated Schema.org graph',
    },
    {
      number: '04',
      titleId: 'Alur Konsultasi WhatsApp Terstruktur & 100% Hak Milik',
      titleEn: 'Structured WhatsApp Consultation Flow & 100% Ownership',
      summaryId:
        'Pengunjung langsung diarahkan dari kartu hunian ke konsultasi WhatsApp resmi dengan konteks tipe rumah yang dipilih, sementara seluruh domain, kode, dan server sepenuhnya milik klien.',
      summaryEn:
        'Visitors transition smoothly from residence listings into official WhatsApp consultations carrying project context, with 100% client ownership of domain, code, and infrastructure.',
      keyControlId: 'WhatsApp-first · 100% kepemilikan aset',
      keyControlEn: 'WhatsApp-first · 100% client asset ownership',
    },
  ],
  operationalImpactId: [
    'Menjaga waktu muat halaman katalog rumah di bawah 2 detik pada perangkat seluler tanpa mengorbankan ketajaman foto arsitektur.',
    'Menghilangkan lompatan tata letak (CLS 0.00) sehingga pengunjung nyaman menelusuri detail proyek dan langsung menuju konsultasi WhatsApp.',
    'Menjadi acuan publik arsitektur website sub-2 detik bagi klien B2B, klinik, properti, dan distributor di BSD City, Bintaro, dan Tangerang Selatan.',
  ],
  operationalImpactEn: [
    'Keeps visual property catalog load times under 2 seconds on mobile networks without compromising architectural photography quality.',
    'Maintains zero Cumulative Layout Shift (CLS 0.00) so visitors explore project galleries cleanly before starting a WhatsApp consultation.',
    'Serves as our public sub-2-second B2B web benchmark for property firms, clinics, and service companies across BSD City, Bintaro, and South Tangerang.',
  ],
  techStack: [
    'Server-Side Rendering (SSR)',
    'TypeScript',
    'Tailwind CSS',
    'Dynamic WebP/AVIF Image Pipeline',
    'Schema.org JSON-LD',
    'Mobile-First Web Architecture',
  ],
  faqs: [
    {
      questionId: 'Apa fokus utama arsitektur website pada studi kasus publik Rumah Tropis?',
      questionEn: 'What is the core engineering focus of the public Rumah Tropis case study?',
      answerId:
        'Fokus utamanya adalah membuktikan bahwa katalog arsitektur dan properti berisi banyak foto resolusi tinggi tetap dapat dimuat dalam waktu kurang dari 2 detik di jaringan seluler dengan CLS 0.00 serta alur konversi langsung ke WhatsApp resmi.',
      answerEn:
        'The primary focus is demonstrating that a high-resolution property and architectural catalog can load in under 2 seconds on mobile networks with 0.00 layout shift and direct routing into official WhatsApp consultations.',
    },
    {
      questionId: 'Apakah arsitektur serupa dapat diterapkan untuk website B2B atau klinik di BSD dan Bintaro?',
      questionEn: 'Can this sub-2-second architecture be applied to B2B or clinic websites in BSD and Bintaro?',
      answerId:
        'Ya. Pola SSR, optimasi gambar dinamis, Schema.org bersih, dan alur WhatsApp-first pada Rumah Tropis merupakan fondasi yang kami terapkan pada layanan pembuatan website B2B chestaadotcom dengan skema Solusi Terukur Sesuai Skala Bisnis setelah audit gratis 30 menit.',
      answerEn:
        'Yes. The SSR pipeline, dynamic image optimization, clean Schema.org markup, and WhatsApp-first routing proven in Rumah Tropis form the exact foundation of chestaadotcom B2B website builds, scoped under Tailored to Business Scale after a free 30-minute audit.',
    },
  ],
  waMessageId:
    'Halo tim chestaadotcom, saya melihat studi kasus publik Rumah Tropis (<2 detik mobile) di chestaa.com dan ingin menjadwalkan audit gratis 30 menit untuk arsitektur website bisnis kami.',
  waMessageEn:
    'Hello chestaadotcom team, I reviewed the public Rumah Tropis (<2s mobile) case study on chestaa.com and would like to book a free 30-minute audit for our business website.',
  relatedAreaSlugs: ['bintaro', 'bsd-city', 'alam-sutera', 'lebak-bulus'],
  workItemsId: [
    'Arsitektur web SSR mobile-first dengan waktu muat <2 detik dan CLS 0.00',
    'Optimasi gambar katalog arsitektur resolusi tinggi agar tetap ringan di ponsel',
    'Struktur Schema.org bersih dan Answer Capsule yang siap dirangkum Google & AI',
    'Alur konversi WhatsApp terstruktur dengan 100% kepemilikan domain dan kode klien',
  ],
  workItemsEn: [
    'Mobile-first SSR web architecture delivering <2s load speed and 0.00 CLS',
    'Dynamic optimization for high-resolution residential photography on cellular networks',
    'Clean Schema.org markup and Answer Capsule structure ready for Google Search & AI',
    'Structured WhatsApp consultation routing with 100% client domain and code ownership',
  ],
  confidentialLabelId: 'Studi kasus publik resmi',
  confidentialLabelEn: 'Official public case study',
  ctaPromptId: 'Ingin website secepat Rumah Tropis untuk bisnis Anda?',
  ctaPromptEn: 'Want a sub-2-second website like Rumah Tropis for your business?',
  seoTitleId: 'Rumah Tropis — Studi Kasus Web <2 Detik | chestaadotcom',
  seoTitleEn: 'Rumah Tropis — Sub-2s Web Case Study | chestaadotcom',
  seoDescriptionId:
    'Studi kasus publik Rumah Tropis: arsitektur web katalog properti <2 detik mobile, CLS 0.00 & konversi WhatsApp oleh chestaadotcom di Tangsel. Audit gratis 30 menit.',
  seoDescriptionEn:
    'Public Rumah Tropis case study: sub-2-second mobile property catalog architecture, 0.00 CLS & WhatsApp routing by chestaadotcom in South Tangerang.',
  illustrationVariant: 'website',
  serviceSlugs: ['pembuatan-website', 'ai-agent'],
  updatedAt: '2026-12-23',
};

export function getRealProjectBySlug(slug: string): RealProjectExperience | undefined {
  const clean = slug.trim().toLowerCase();
  if (
    clean === FLAGSHIP_PUBLIC_CASE_STUDY.slugId ||
    clean === FLAGSHIP_PUBLIC_CASE_STUDY.slugEn ||
    clean === FLAGSHIP_PUBLIC_CASE_STUDY.id ||
    (FLAGSHIP_PUBLIC_CASE_STUDY.slugAliases &&
      FLAGSHIP_PUBLIC_CASE_STUDY.slugAliases.includes(clean))
  ) {
    return FLAGSHIP_PUBLIC_CASE_STUDY;
  }
  return REAL_PROJECTS_EXPERIENCE.find(
    (item) =>
      item.slugId === clean ||
      item.slugEn === clean ||
      item.id === clean ||
      (item.slugAliases && item.slugAliases.includes(clean))
  );
}

export function getRealProjectHref(
  item: RealProjectExperience,
  locale: 'id' | 'en' = 'id'
): string {
  return locale === 'en'
    ? `/en/portfolio/${item.slugEn}`
    : `/id/portfolio/${item.slugId}`;
}

export function getRealProjectsByServiceSlug(
  serviceSlug: ServiceSlug
): RealProjectExperience[] {
  return REAL_PROJECTS_EXPERIENCE.filter((item) =>
    item.serviceSlugs.includes(serviceSlug)
  );
}

export const EXPERIENCE_FOOTER_NOTE = {
  id: 'Masih ada beberapa proyek lain. Kami ceritakan detailnya saat audit gratis, sesuai izin klien.',
  en: 'We have built several other projects. We share details during the free audit, subject to client permission.',
};

export const EXPERIENCE_DISCLOSURE_NOTE = {
  id: 'Nama klien tidak kami tampilkan tanpa izin tertulis. Studi kasus bernama kami tambahkan setelah klien mengizinkan.',
  en: 'Client names are not displayed without written permission. Named case studies are added once clients grant permission.',
};
