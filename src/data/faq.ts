export interface FAQThread {
  id: string; // Slug anchor id (e.g. 'boleh-nego-harga')
  category: 'pricing' | 'process' | 'website' | 'ai' | 'security' | 'partnership';
  questionId: string;
  questionEn: string;
  author: 'chesta' | 'zeeshan';
  answerId: string;
  answerEn: string;
  crossLinks?: {
    labelId: string;
    labelEn: string;
    href: string;
  }[];
}

export interface AuditFAQItem {
  id: string;
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

/**
 * 4 Bilingual Audit FAQ AEO Answer Capsules (strictly 40–60 words each, zero nominal Rupiah).
 */
export const AUDIT_FAQ_CAPSULES: AuditFAQItem[] = [
  {
    id: 'audit-gratis-30-menit-tanpa-ikatan',
    questionId: 'Apakah sesi audit gratis 30 menit ini benar-benar tanpa ikatan kontrak?',
    questionEn: 'Is this 30-minute audit session truly free with no contract obligation?',
    answerId:
      'Ya, sesi audit alur kerja berdurasi 30 menit di chestaadotcom sepenuhnya gratis tanpa kewajiban melanjutkan proyek. Dalam sesi ini, Anda bersama co-founder kami menelusuri hambatan operasional, mengevaluasi kelayakan arsitektur website atau otomasi AI, serta memperoleh peta prioritas solusi yang objektif sebelum mengambil keputusan bisnis.',
    answerEn:
      'Yes, our 30-minute business workflow audit at chestaadotcom is completely free with zero obligation to proceed. During this focused session, you and our co-founders map operational bottlenecks, evaluate website speed or operational AI feasibility, and receive an objective implementation roadmap tailored to your company before making any commitment.',
  },
  {
    id: 'pembicara-langsung-saat-sesi-audit',
    questionId: 'Siapa yang akan berdiskusi langsung bersama perusahaan Anda saat sesi audit?',
    questionEn: 'Who will speak directly with our company during the audit session?',
    answerId:
      'Perusahaan Anda berdiskusi langsung dengan kedua co-founder chestaadotcom, yaitu Chesta Azka (Arsitektur, Produk, Teknologi; menulis kode sejak 2021) dan Zeeshan (Operasional dan Client Success). Pendekatan langsung tanpa perantara tenaga penjualan memastikan diagnosa teknis website cepat, guardrails AI, hingga estimasi ruang lingkup akurat sejak menit pertama.',
    answerEn:
      'Your company speaks directly with chestaadotcom co-founders Chesta Azka (Architecture, Product, Technology; coding since 2021) and Zeeshan (Operations and Client Success). Working directly without intermediary sales representatives guarantees accurate technical diagnostics across high-speed web architecture, deterministic AI guardrails, and realistic project scoping from the very first conversation.',
  },
  {
    id: 'persiapan-dan-metode-pertemuan-audit',
    questionId:
      'Apa yang perlu disiapkan dan bisakah bertemu tatap muka di BSD atau Tangerang Selatan?',
    questionEn:
      'What should we prepare and can we meet in person in BSD or South Tangerang?',
    answerId:
      'Anda tidak perlu menyiapkan dokumen teknis maupun melakukan login apa pun. Cukup sampaikan alur operasional yang paling menyita waktu staf atau aplikasi berjalan saat ini. Pertemuan berlangsung fleksibel secara online via Google Meet, maupun tatap muka terjadwal di area BSD City, Alam Sutera, Bintaro, dan Tangerang Selatan.',
    answerEn:
      'You do not need technical specifications or account logins beforehand. Simply outline the daily operational bottlenecks draining staff time alongside the spreadsheets or applications currently in use. Sessions run flexibly via Google Meet or scheduled face-to-face meetings around BSD City, Alam Sutera, Bintaro, and South Tangerang.',
  },
  {
    id: 'skema-biaya-termin-dan-kepemilikan-aset',
    questionId:
      'Bagaimana penentuan investasi proyek, termin pembayaran, dan kepemilikan aset sistem?',
    questionEn: 'How are project investment, payment milestones, and asset ownership structured?',
    answerId:
      'chestaadotcom menerapkan pendekatan Solusi Terukur Sesuai Skala Bisnis yang dihitung sesuai ruang lingkup setelah audit gratis 30 menit, tanpa biaya langganan per pengguna. Pembayaran berjalan transparan melalui DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima, dengan kepemilikan penuh domain, hosting, kode sumber, serta data klien.',
    answerEn:
      'chestaadotcom applies a Tailored to Business Scale model scoped after a free 30-minute audit, free from recurring per-user seat fees. Payments follow transparent terms: 50% upfront deposit before development and 50% settlement prior to handover, while your company retains 100% ownership of domains, hosting, source code, and data.',
  },
];

export const FAQ_CATEGORIES = [
  { id: 'pricing', nameId: 'Harga dan pembayaran', nameEn: 'Pricing and payment' },
  { id: 'process', nameId: 'Proses dan waktu', nameEn: 'Process and timeframe' },
  { id: 'website', nameId: 'Website', nameEn: 'Website' },
  { id: 'ai', nameId: 'AI agent dan otomasi', nameEn: 'AI agents and automation' },
  { id: 'security', nameId: 'Data dan keamanan', nameEn: 'Data and security' },
  { id: 'partnership', nameId: 'Kerja sama', nameEn: 'Partnership & trust' },
] as const;

export const FAQ_THREADS: FAQThread[] = [
  // HARGA DAN PEMBAYARAN
  {
    id: 'harga-mulai-dari-berapa',
    category: 'pricing',
    questionId: 'Bagaimana skema estimasi biaya proyek di chestaadotcom?',
    questionEn: 'How is project investment estimated at chestaadotcom?',
    author: 'zeeshan',
    answerId:
      'Setiap solusi dirancang dengan pendekatan Solusi Terukur Sesuai Skala Bisnis dan dihitung sesuai ruang lingkup setelah audit gratis 30 menit, bergantung pada struktur halaman serta kompleksitas integrasi sistem perusahaan Anda. Rincian ruang lingkup tersedia di halaman Harga dan dituliskan secara transparan dalam proposal resmi.',
    answerEn:
      'Every solution follows our Tailored to Business Scale model and is scoped after a free 30-minute audit based on your page architecture and workflow integration complexity. Scope parameters are outlined on the Pricing page and written transparently inside your official proposal.',
    crossLinks: [
      {
        labelId: 'Lihat rincian ruang lingkup di halaman Harga',
        labelEn: 'See full scope breakdown on Pricing page',
        href: '/id/harga',
      },
    ],
  },
  {
    id: 'bayarnya-gimana-ada-dp',
    category: 'pricing',
    questionId: 'Bagaimana skema termin pembayaran proyek di chestaadotcom?',
    questionEn: 'How do payment terms and milestone deposits work?',
    author: 'zeeshan',
    answerId:
      'Pembayaran dilaksanakan melalui skema DP 50% sebelum pengerjaan dimulai dan pelunasan 50% sebelum serah terima (handover). Seluruh rincian ruang lingkup tertulis lengkap pada proposal resmi sejak awal sehingga perusahaan Anda terhindar dari biaya tambahan yang tidak disepakati.',
    answerEn:
      'Payments follow a clear two-stage schedule: a 50% upfront deposit before development begins and a 50% final settlement prior to system handover. All deliverables and scope items are documented in the official proposal upfront so no unexpected fees arise.',
    crossLinks: [
      {
        labelId: 'Lihat alur pembayaran di halaman Cara Kerja',
        labelEn: 'See payment flow on How We Work page',
        href: '/id/cara-kerja',
      },
    ],
  },
  {
    id: 'boleh-nego-harga',
    category: 'pricing',
    questionId: 'Apakah anggaran proyek dapat disesuaikan dengan skala prioritas perusahaan?',
    questionEn: 'Can project scope be adjusted to align with company budget priorities?',
    author: 'zeeshan',
    answerId:
      'Kami tidak memberlakukan diskon di muka. Apabila anggaran perusahaan Anda lebih ringkas pada tahap awal, penyesuaian dilakukan melalui pengaturan ruang lingkup fitur prioritas sehingga setiap modul yang dibangun tetap memenuhi standar rekayasa dan keamanan yang optimal.',
    answerEn:
      'We do not offer upfront discounting. When your initial budget allocation is leaner, we adjust the priority feature scope for phase one so every delivered module preserves full engineering rigor, mobile speed, and security compliance.',
    crossLinks: [
      {
        labelId: 'Lihat penjelasan prinsip penentuan ruang lingkup kami',
        labelEn: 'Read our scope and pricing principles',
        href: '/id/harga#tanpa-diskon',
      },
    ],
  },
  {
    id: 'ada-biaya-lain-di-luar-paket',
    category: 'pricing',
    questionId: 'Apakah terdapat biaya pihak ketiga di luar ruang lingkup pengerjaan?',
    questionEn: 'Are there third-party external costs outside the development scope?',
    author: 'zeeshan',
    answerId:
      'Terdapat beberapa komponen infrastruktur yang kami sampaikan terbuka sejak awal: perpanjangan domain dan hosting tahunan atas nama perusahaan Anda, permintaan fitur di luar ruang lingkup yang disepakati, anggaran iklan berbayar, serta kuota layanan resmi seperti WhatsApp Business Platform atau pemakaian API model AI.',
    answerEn:
      'Several external infrastructure items are disclosed transparently upfront: annual domain and cloud hosting registered in your company name, out-of-scope feature additions, paid media ad spend, and official third-party usage such as WhatsApp Business Platform or AI model APIs.',
    crossLinks: [
      {
        labelId: 'Daftar komponen infrastruktur di halaman Harga',
        labelEn: 'List of external infrastructure costs on Pricing page',
        href: '/id/harga#biaya-luar',
      },
    ],
  },
  {
    id: 'kalau-cuma-butuh-sebagian-boleh',
    category: 'pricing',
    questionId: 'Dapatkah perusahaan Anda memulai pengerjaan secara bertahap dari satu alur kerja?',
    questionEn: 'Can our company start incrementally with a single priority workflow?',
    author: 'zeeshan',
    answerId:
      'Tentu dapat dilakukan secara bertahap sesuai prioritas perusahaan Anda. Banyak klien B2B kami memulai dari satu arsitektur halaman akuisisi cepat atau satu alur otomasi penting terlebih dahulu, kemudian menambahkan modul serta integrasi tambahan secara modular mengikuti pertumbuhan tim dan evaluasi hasil operasional di lapangan.',
    answerEn:
      'Yes, you can start incrementally from your highest-priority bottleneck. Many B2B clients launch with one sub-2-second acquisition page or one critical workflow automation first, then add connected dashboards, role permissions, or AI modules in phased iterations as operational complexity grows and delivers measurable field impact.',
    crossLinks: [
      {
        labelId: 'Pelajari modul tambahan di halaman Harga',
        labelEn: 'Explore modular add-ons on Pricing page',
        href: '/id/harga#harga-satuan',
      },
    ],
  },

  // PROSES DAN WAKTU (TERMASUK 4 KAPSUL AEO AUDIT GRATIS 30 MENIT)
  {
    id: AUDIT_FAQ_CAPSULES[0].id,
    category: 'process',
    questionId: AUDIT_FAQ_CAPSULES[0].questionId,
    questionEn: AUDIT_FAQ_CAPSULES[0].questionEn,
    author: 'zeeshan',
    answerId: AUDIT_FAQ_CAPSULES[0].answerId,
    answerEn: AUDIT_FAQ_CAPSULES[0].answerEn,
    crossLinks: [
      {
        labelId: 'Jadwalkan audit gratis 30 menit',
        labelEn: 'Schedule a free 30-minute audit',
        href: '/id/audit-gratis',
      },
    ],
  },
  {
    id: AUDIT_FAQ_CAPSULES[1].id,
    category: 'process',
    questionId: AUDIT_FAQ_CAPSULES[1].questionId,
    questionEn: AUDIT_FAQ_CAPSULES[1].questionEn,
    author: 'chesta',
    answerId: AUDIT_FAQ_CAPSULES[1].answerId,
    answerEn: AUDIT_FAQ_CAPSULES[1].answerEn,
    crossLinks: [
      {
        labelId: 'Lihat profil Co-Founder chestaadotcom',
        labelEn: 'View chestaadotcom Co-Founder profiles',
        href: '/id/tentang',
      },
    ],
  },
  {
    id: AUDIT_FAQ_CAPSULES[2].id,
    category: 'process',
    questionId: AUDIT_FAQ_CAPSULES[2].questionId,
    questionEn: AUDIT_FAQ_CAPSULES[2].questionEn,
    author: 'zeeshan',
    answerId: AUDIT_FAQ_CAPSULES[2].answerId,
    answerEn: AUDIT_FAQ_CAPSULES[2].answerEn,
    crossLinks: [
      {
        labelId: 'Susun jadwal audit di halaman Audit Gratis',
        labelEn: 'Configure your session on the Free Audit page',
        href: '/id/audit-gratis',
      },
    ],
  },
  {
    id: AUDIT_FAQ_CAPSULES[3].id,
    category: 'pricing',
    questionId: AUDIT_FAQ_CAPSULES[3].questionId,
    questionEn: AUDIT_FAQ_CAPSULES[3].questionEn,
    author: 'zeeshan',
    answerId: AUDIT_FAQ_CAPSULES[3].answerId,
    answerEn: AUDIT_FAQ_CAPSULES[3].answerEn,
    crossLinks: [
      {
        labelId: 'Buka kalkulator & ketentuan ruang lingkup',
        labelEn: 'View scope terms on Pricing page',
        href: '/id/harga',
      },
    ],
  },
  {
    id: 'berapa-lama-pengerjaannya',
    category: 'process',
    questionId: 'Berapa lama estimasi waktu pengerjaan website, otomasi, atau software?',
    questionEn: 'How long does development take for websites, automation, or custom software?',
    author: 'chesta',
    answerId:
      'Durasi pengerjaan menyesuaikan kompleksitas ruang lingkup proyek. Landing page B2B berkecepatan tinggi umumnya siap dalam beberapa hari kerja, website korporasi serta otomasi workflow berlangsung beberapa hari hingga minggu, sedangkan sistem AI agent maupun software operasional custom dikerjakan dalam hitungan minggu setelah lingkup dikunci pada sesi audit.',
    answerEn:
      'Delivery timelines depend on technical complexity and integration count. High-speed B2B landing pages typically ship within days, corporate websites and workflow automations take days to weeks, while operational AI agents and custom software require a few weeks once full requirements are locked during your free audit.',
    crossLinks: [
      {
        labelId: 'Tabel estimasi waktu per ruang lingkup',
        labelEn: 'Timeline breakdown per scope',
        href: '/id/cara-kerja#tabel-waktu',
      },
    ],
  },
  {
    id: 'aku-nggak-ngerti-teknis-nggak-apa-apa',
    category: 'process',
    questionId: 'Apakah tim perusahaan harus memahami istilah teknis sebelum berkonsultasi?',
    questionEn: 'Does our team need technical expertise prior to the consultation?',
    author: 'chesta',
    answerId:
      'Tidak perlu sama sekali. Seluruh diskusi berlangsung menggunakan bahasa operasional bisnis yang lugas tanpa jargon teknis yang membingungkan. Yang perusahaan Anda perlukan hanyalah gambaran target bisnis, alur kerja harian yang ingin diperbaiki, dan contoh referensi jika tersedia.',
    answerEn:
      'Not at all. Every consultation is conducted in straightforward business terms without confusing technical jargon. All your company needs is your business objective, a clear overview of the daily workflow bottleneck, and any visual references you prefer.',
  },
  {
    id: 'kalau-hasilnya-nggak-sesuai-ekspektasi',
    category: 'process',
    questionId: 'Bagaimana mekanisme verifikasi agar hasil pembangunan sesuai ekspektasi?',
    questionEn: 'How do you ensure the delivered system aligns with company expectations?',
    author: 'chesta',
    answerId:
      'Sebelum tahap pemrograman penuh dimulai, perusahaan Anda meninjau dan menyetujui rancangan prototipe layar serta dokumen ruang lingkup tertulis terlebih dahulu. Revisi terstruktur diselesaikan sesuai putaran yang disepakati pada proposal agar setiap fitur benar-benar selaras dengan kebutuhan tim sebelum diuji dan diserahterimakan.',
    answerEn:
      'Before full engineering begins, your team reviews and approves both the interactive screen prototype and the written scope specification. Structured revision rounds included in your agreement refine every workflow detail prior to user acceptance testing, handover training, and production deployment without unexpected scope drift.',
    crossLinks: [
      {
        labelId: 'Aturan revisi terstruktur',
        labelEn: 'Structured revision protocol',
        href: '/id/cara-kerja#revisi',
      },
    ],
  },
  {
    id: 'apa-yang-harus-disiapkan-sebelum-audit',
    category: 'process',
    questionId: 'Apa yang harus disiapkan perusahaan Anda sebelum audit gratis 30 menit?',
    questionEn: 'What should your company prepare before the free 30-minute audit?',
    author: 'zeeshan',
    answerId: AUDIT_FAQ_CAPSULES[2].answerId,
    answerEn: AUDIT_FAQ_CAPSULES[2].answerEn,
    crossLinks: [
      {
        labelId: 'Jadwalkan audit gratis 30 menit',
        labelEn: 'Schedule a free 30-minute audit',
        href: '/id/audit-gratis',
      },
    ],
  },
  {
    id: 'setelah-rilis-masih-dibantu-nggak',
    category: 'process',
    questionId: 'Apakah perusahaan tetap mendapatkan pendampingan teknis setelah sistem rilis?',
    questionEn: 'Is ongoing technical support provided after system launch?',
    author: 'zeeshan',
    answerId:
      'Ya, setiap sistem yang dibangun dilengkapi masa dukungan perbaikan teknis pasca-rilis sesuai ruang lingkup yang disepakati pada proposal. Setelah jendela dukungan awal selesai, perusahaan Anda bebas memilih layanan pemeliharaan berkala opsional dari tim kami atau mengelola infrastruktur sepenuhnya secara mandiri bersama tim internal.',
    answerEn:
      'Yes, every project includes a dedicated post-launch technical support window documented in your official proposal. Once that initial period concludes, your organization can freely choose an optional recurring maintenance plan with us or transition full operations and codebase stewardship to your internal team.',
    crossLinks: [
      {
        labelId: 'Lihat paket pemeliharaan berkala',
        labelEn: 'View monthly care packages',
        href: '/id/harga#paket-rawat',
      },
    ],
  },

  // WEBSITE
  {
    id: 'bedanya-landing-page-dan-company-profile-apa',
    category: 'website',
    questionId: 'Apa perbedaan antara landing page fokus konversi dan website company profile?',
    questionEn: 'What is the difference between a conversion landing page and a company profile website?',
    author: 'chesta',
    answerId:
      'Landing page dirancang dengan satu fokus konversi spesifik, seperti pemesanan jadwal atau konsultasi WhatsApp, dalam satu halaman ringkas. Company profile menampilkan profil korporasi, katalog layanan, studi kasus, dan struktur multi-halaman untuk kebutuhan kredibilitas B2B.',
    answerEn:
      'A landing page focuses on a single conversion action—such as booking a consultation or opening WhatsApp—within one dedicated page. A company profile presents corporate credentials, service lines, portfolios, and contact paths across multiple structured pages.',
  },
  {
    id: 'website-bisa-muncul-di-google',
    category: 'website',
    questionId: 'Apakah arsitektur website disiapkan untuk Google Search, AEO, dan GEO?',
    questionEn: 'Is website architecture prepared for Google Search, AEO, and GEO visibility?',
    author: 'chesta',
    answerId:
      'Ya. Kami membangun pondasi SEO dan AEO teknis meliputi kecepatan muat seluler di bawah dua detik, metadata unik, struktur heading semantik, sitemap XML, serta Schema.org JSON-LD. Posisi peringkat bergantung pada persaingan industri sehingga kami menjaga kualitas standar teknis tanpa menjanjikan peringkat instan.',
    answerEn:
      'Yes. We engineer technical SEO and AEO foundations covering sub-2-second mobile load speed, semantic headings, XML sitemaps, and Schema.org JSON-LD. Search rankings depend on market competition and authority, so we guarantee clean technical standards without promising guaranteed rankings.',
  },
  {
    id: 'domain-dan-hosting-atas-nama-siapa',
    category: 'website',
    questionId: 'Atas nama siapa domain, hosting, dan aset digital didaftarkan?',
    questionEn: 'Under whose name are domain, cloud hosting, and digital assets registered?',
    author: 'zeeshan',
    answerId:
      'Seluruh nama domain, akun cloud hosting, repositori kode sumber, serta basis data didaftarkan secara resmi atas nama perusahaan Anda sebagai pemilik sah. Dengan kepemilikan penuh ini, perusahaan Anda memegang kendali infrastruktur secara utuh tanpa ketergantungan vendor maupun biaya langganan berulang.',
    answerEn:
      'All domain names, cloud hosting accounts, source code repositories, and operational databases are registered directly under your company’s legal name. This full ownership ensures your organization retains complete infrastructure control, portability, and operational autonomy from day one with zero vendor lock-in or per-user fees.',
  },

  // AI AGENT DAN OTOMASI
  {
    id: 'ai-agent-itu-beda-dari-chatbot-biasa',
    category: 'ai',
    questionId: 'Apa perbedaan Internal AI agent chestaadotcom dibandingkan chatbot standar?',
    questionEn: 'How does an operational AI agent differ from a basic rule-based chatbot?',
    author: 'chesta',
    answerId:
      'Chatbot standar hanya membalas dari skrip statis. Internal AI agent kami memahami maksud pesan, membaca basis pengetahuan SOP perusahaan Anda secara terisolasi, memverifikasi data melalui aturan deterministik, serta meneruskan persetujuan sensitif kepada staf berwenang melalui alur human-in-the-loop.',
    answerEn:
      'Standard chatbots reply from static scripts. Our operational AI agents parse user intent, retrieve strictly from your isolated company SOP knowledge base, validate numbers against deterministic rules, and route sensitive approvals to authorized staff via human-in-the-loop review.',
  },
  {
    id: 'kalau-ai-nya-salah-jawab-gimana',
    category: 'ai',
    questionId: 'Bagaimana pengendalian risiko apabila sistem AI menemukan data meragukan?',
    questionEn: 'How are risks controlled if the AI encounters ambiguous inputs or discrepancies?',
    author: 'chesta',
    answerId:
      'Setiap agent dilengkapi guardrails deterministik serta mekanisme human-in-the-loop (HITL). Apabila terdapat selisih nominal faktur atau pertanyaan di luar cakupan SOP resmi, sistem menghentikan eksekusi otomatis dan meneruskan ringkasan verifikasi kepada staf manusia.',
    answerEn:
      'Every agent operates with deterministic guardrails and human-in-the-loop (HITL) escalation. When invoice variances or out-of-scope questions arise, automated execution pauses and routes a structured verification summary to your staff for approval.',
  },
  {
    id: 'bisnis-kecil-kayak-aku-cocok-pakai-ai-agent',
    category: 'ai',
    questionId: 'Kapan perusahaan atau UMKM menengah layak mengadopsi AI agent operasional?',
    questionEn: 'When should a mid-sized SME or corporate team adopt an operational AI agent?',
    author: 'chesta',
    answerId:
      'Kami memberikan rekomendasi secara objektif saat sesi audit 30 menit. Jika volume pertanyaan berulang atau rekap dokumen harian masih rendah dan efektif ditangani manual, kami menyarankan penyederhanaan proses terlebih dahulu sebelum membangun otomasi AI.',
    answerEn:
      'We assess suitability candidly during the 30-minute audit. If daily inquiry volume or repetitive document entry remains low enough for manual handling, we recommend simpler process improvements before investing in custom AI automation.',
  },
  {
    id: 'aku-masih-pakai-whatsapp-biasa-bisa',
    category: 'ai',
    questionId: 'Bagaimana integrasi AI agent apabila operasional masih menggunakan WhatsApp reguler?',
    questionEn: 'How does AI agent onboarding work if our team currently uses standard WhatsApp?',
    author: 'chesta',
    answerId:
      'Automasi WhatsApp resmi perusahaan beroperasi melalui WhatsApp Business Platform dari Meta yang menetapkan aturan verifikasi bisnis dan nomor telepon tersendiri. Pada sesi audit gratis 30 menit, tim kami menjelaskan persyaratan teknis, membantu memilih nomor yang tepat, dan merancang alur integrasi yang aman.',
    answerEn:
      'Official business WhatsApp automation runs on Meta’s WhatsApp Business Platform, which enforces specific business verification and dedicated phone number policies. During your free 30-minute audit, our co-founders explain compliant registration paths, help verify number readiness, and map safe escalation workflows for your operations team.',
  },

  // DATA DAN KEAMANAN
  {
    id: 'data-pelanggan-aku-aman',
    category: 'security',
    questionId: 'Bagaimana jaminan pelindungan data pelanggan dan dokumen operasional perusahaan Anda?',
    questionEn: 'How are customer data and internal corporate documents protected?',
    author: 'chesta',
    answerId:
      'Seluruh data operasional tetap menjadi hak milik penuh perusahaan Anda. Tim kami hanya menggunakan akses minimal yang diperlukan selama masa pembangunan dan pemeliharaan, serta mencabut hak akses sesuai kebijakan privasi pelindungan data klien setelah serah terima.',
    answerEn:
      'All operational data remains 100% owned by your company. Our engineers request only least-privilege access during active development or care plans, and revoke credentials upon project completion under our client data privacy policy.',
    crossLinks: [
      {
        labelId: 'Kebijakan privasi data klien',
        labelEn: 'Client data privacy policy',
        href: '/id/privasi',
      },
    ],
  },
  {
    id: 'siapa-pemilik-kode-dan-sistemnya',
    category: 'security',
    questionId: 'Siapa pemilik sah atas kode sumber dan infrastruktur sistem yang dibangun?',
    questionEn: 'Who holds legal ownership of the custom source code and infrastructure?',
    author: 'chesta',
    answerId:
      'Kepemilikan penuh atas kode sumber software custom, repositori, domain, hosting, dan seluruh basis data tercatat resmi atas nama perusahaan Anda sesuai perjanjian tertulis sejak awal proyek. Anda tidak dikenakan biaya sewa lisensi per pengguna meski jumlah staf operasional terus bertambah seiring pertumbuhan bisnis.',
    answerEn:
      'Full legal ownership of custom source code, repositories, domains, cloud hosting, and operational databases belongs directly to your company under written contract terms from day one. Your organization can scale staff accounts freely without recurring per-seat SaaS licensing fees or vendor lock-in.',
  },

  // KERJA SAMA
  {
    id: 'kalian-sudah-pernah-ngerjain-proyek-apa',
    category: 'partnership',
    questionId: 'Apa saja rekam jejak proyek dan studi kasus yang pernah dibangun chestaadotcom?',
    questionEn: 'What real systems and flagship case studies has chestaadotcom delivered?',
    author: 'chesta',
    answerId:
      'Chesta Azka menulis kode sejak 2021 dengan rekam jejak mencakup studi kasus arsitektur web sub-2 detik Rumah Tropis (/id/portfolio/rumah-tropis) serta tiga implementasi nyata berlabel Proyek nyata · klien dirahasiakan: sistem pencatatan suhu, inventaris, dan pelacakan cacat produksi brand minuman berskala korporasi, sistem operasional pondok pesantren, serta sistem operasional gudang logistik.',
    answerEn:
      'Chesta Azka has coded since 2021 with experience spanning the flagship sub-2-second web architecture case study Rumah Tropis (/en/portfolio/rumah-tropis) and three confidential systems labeled Real project · client kept confidential: enterprise beverage temperature/inventory/defect tracking, Islamic boarding school administration, and logistics warehouse operations.',
    crossLinks: [
      {
        labelId: 'Profil tim di halaman Tentang',
        labelEn: 'Team profile on About page',
        href: '/id/tentang',
      },
      {
        labelId: 'Studi kasus Rumah Tropis & portofolio',
        labelEn: 'Rumah Tropis case study & portfolio',
        href: '/id/portfolio/rumah-tropis',
      },
      {
        labelId: 'Studi kasus pengerjaan',
        labelEn: 'Detailed case studies',
        href: '/id/studi-kasus',
      },
    ],
  },
  {
    id: 'kalian-di-mana-bisa-ketemu-langsung',
    category: 'partnership',
    questionId: 'Di mana basis studio chestaadotcom dan wilayah mana saja yang dilayani?',
    questionEn: 'Where is chestaadotcom based and which business areas do you serve?',
    author: 'zeeshan',
    answerId:
      'chestaadotcom berbasis di BSD, Tangerang Selatan, dan melayani perusahaan di BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu, Lebak Bulus, Jakarta Selatan, dan Jabodetabek. Diskusi harian dilakukan via WhatsApp atau Google Meet, dengan opsi pertemuan tatap muka terjadwal di Tangerang Selatan.',
    answerEn:
      'chestaadotcom is based in BSD, South Tangerang, serving organizations across BSD City, Alam Sutera, Bintaro, Serpong, Pamulang, Jurang Mangu, Lebak Bulus, South Jakarta, and Greater Jakarta. Daily collaboration runs online via WhatsApp and video call, alongside scheduled in-person meetings in South Tangerang.',
    crossLinks: [
      {
        labelId: 'Lokasi & area layanan BSD Tangerang Selatan',
        labelEn: 'BSD & South Tangerang service area',
        href: '/id/tentang#lokasi',
      },
    ],
  },
];
