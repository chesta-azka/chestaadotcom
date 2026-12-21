import type { UnifiedAreaSeed } from './unified-areas-types';

export const UNIFIED_AREAS_TANGSEL_A: UnifiedAreaSeed[] = [
  // 1. TANGERANG SELATAN (Kota, Baseline Live)
  {
    slug: 'tangerang-selatan',
    nameId: 'Tangerang Selatan',
    nameEn: 'South Tangerang',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kota Tangerang Selatan',
    regionLabelEn: 'South Tangerang City',
    schemaType: 'City',
    wave: 0,
    publishAt: '2026-10-22',
    hasServiceAreaPages: true,
    nearbySlugs: ['bsd-city', 'serpong', 'pamulang', 'ciputat', 'pondok-aren'],
    factsSummaryId:
      'Kota di Provinsi Banten yang terdiri dari tujuh kecamatan dengan kawasan permukiman, kawasan kampus, dan koridor komersial.',
    factsSummaryEn:
      'A city in Banten Province spanning seven districts with residential neighborhoods, campus areas, and commercial corridors.',
    metaDescriptionId:
      'Jasa pembuatan website, AI agent WhatsApp, software custom, dan otomasi workflow untuk bisnis di Tangerang Selatan. Solusi B2B & UMKM, audit gratis.',
    metaDescriptionEn:
      'Website development, WhatsApp AI agents, custom software, and workflow automation for South Tangerang B2B firms. Tailored scope, free 30-minute audit.',
    quickSummaryId:
      'CHESTAADOTCOM berbasis di BSD, Tangerang Selatan dan melayani pembuatan website, AI agent WhatsApp, software custom, serta otomasi workflow untuk pelaku usaha di ketujuh kecamatan Kota Tangerang Selatan. Halaman web dihitung sesuai skala bisnis tergantung kompleksitas, sedangkan layanan sistem dan otomasi dihitung setelah audit gratis 30 menit.',
    quickSummaryEn:
      'CHESTAADOTCOM is based in BSD, South Tangerang and provides website development, WhatsApp AI agents, custom software, and workflow automation for business owners across all seven districts of South Tangerang City. Solutions fit your business scale depending on complexity, while software and automation are quoted after a free 30-minute audit.',
    cekCepatId: {
      cocokKalau:
        'Bisnismu di Tangerang Selatan ingin punya halaman web yang jelas dan cepat dibuka di HP, merapikan balasan chat pelanggan, atau menyatukan pencatatan operasional harian.',
      mulaiDari:
        'Audit gratis 30 menit untuk membedah alur kerjamu saat ini, halaman yang sudah ada, serta kebutuhan yang paling mendesak sebelum kamu membayar apa pun.',
      harga:
        'Solusi terukur sesuai skala bisnis Anda, lainnya dihitung setelah audit gratis sesuai jumlah halaman, fitur, tool yang dihubungkan, dan kompleksitas aturan.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your business in South Tangerang wants a fast mobile website with a clear offer, structured customer chat handling, or unified daily operational records.',
      mulaiDari:
        'A free 30-minute audit to review your current workflow, existing pages, and highest-priority operational bottleneck before you pay anything.',
      harga:
        'Solutions are scoped to your business scale, others calculated after the free audit based on pages, features, connected tools, and business rules.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Tangerang Selatan butuh ini',
    whyNeedHeadingEn: 'Why businesses in South Tangerang need this',
    whyNeedParagraphsId: [
      'Tangerang Selatan adalah kota yang terdiri dari tujuh kecamatan—Serpong, Serpong Utara, Setu, Pamulang, Ciputat, Ciputat Timur, dan Pondok Aren—yang memadukan kawasan permukiman, kawasan kampus, kawasan perkantoran, dan koridor komersial. Di wilayah ini, umumnya tumbuh beragam usaha mulai dari klinik, kafe dan restoran, kos-kosan, toko online, bimbel, jasa profesional, properti, hingga kontraktor.',
      'Warga maupun pelanggan lintas kecamatan biasanya mencari layanan langsung dari HP dan menghubungi lewat WhatsApp di sela aktivitas harian. Apabila halaman web sebuah usaha lambat dimuat atau tidak menjelaskan kisaran biaya serta cara pemesanan dengan terang, calon pelanggan umumnya langsung menutup halaman dan beralih ke pilihan lain.',
      'Di sisi operasional, banyak tim di Tangerang Selatan biasanya masih menyalin jadwal booking, pesanan harian, atau rekap pembayaran secara manual dari chat ke berbagai file spreadsheet. Menggabungkan halaman web yang ringan dengan AI agent, software custom, atau otomasi workflow membantu bisnismu melayani pelanggan lebih tertata tanpa menambah tumpukan pekerjaan berulang bagi staf.',
    ],
    whyNeedParagraphsEn: [
      'South Tangerang is a city spanning seven districts—Serpong, North Serpong, Setu, Pamulang, Ciputat, East Ciputat, and Pondok Aren—combining residential neighborhoods, campus areas, office districts, and commercial corridors. Across this area, businesses commonly include clinics, cafes and restaurants, boarding houses, online shops, tutoring centers, professional services, property agencies, and contractors.',
      'Residents and cross-district customers usually search for services directly on their phones and reach out via WhatsApp between daily routines. When a business website loads slowly or fails to explain pricing ranges and booking steps clearly, prospective customers typically close the page and move to another option.',
      'On the operational side, many teams in South Tangerang still copy booking schedules, daily orders, or payment summaries manually from chat threads into multiple spreadsheets. Pairing a lightweight website with an AI agent, custom software, or workflow automation helps your business serve customers cleanly without piling repetitive manual entry onto your staff.',
    ],
    typicalBusinessMixId: [
      'Klinik dan layanan kesehatan di kawasan permukiman serta koridor komersial',
      'Kafe dan restoran yang membutuhkan halaman menu, jam buka, dan reservasi',
      'Bimbel dan kursus di sekitar kawasan kampus serta permukiman keluarga',
      'Jasa profesional, properti, kontraktor, kos-kosan, dan toko online di ketujuh kecamatan',
    ],
    typicalBusinessMixEn: [
      'Clinics and healthcare practices across residential areas and commercial corridors',
      'Cafes and restaurants needing mobile menu pages, opening hours, and table reservations',
      'Tutoring centers (bimbel) and courses near campus areas and family neighborhoods',
      'Professional services, property agencies, contractors, boarding houses, and online shops across all seven districts',
    ],
    scenarios: [
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Klinik keluarga lintas kecamatan dengan halaman per layanan',
        titleEn: 'Multi-service family clinic with dedicated treatment pages',
        businessTypeId: 'Klinik di kawasan permukiman Tangerang Selatan',
        businessTypeEn: 'Clinic in a South Tangerang residential neighborhood',
        narrativeId:
          'Calon pasien umumnya mencari jadwal dokter, daftar tindakan, dan kisaran biaya lewat HP sebelum mengirim pesan. Kami merancang website statis yang ringan dengan halaman terpisah per layanan, petunjuk lokasi, serta tombol WhatsApp yang langsung mencantumkan jenis pemeriksaan yang dipilih pengunjung.',
        narrativeEn:
          'Prospective patients usually look up doctor schedules, treatment lists, and fee ranges on their phones before messaging. We build a lightweight static website with dedicated service pages, clear location details, and a WhatsApp button pre-filled with the selected consultation type.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Penyaringan pendaftaran bimbel dan pengecekan kuota kelas',
        titleEn: 'Tutoring center enrollment screening and class quota checks',
        businessTypeId: 'Bimbel di Tangerang Selatan',
        businessTypeEn: 'Tutoring center (bimbel) in South Tangerang',
        narrativeId:
          'Saat periode masuk sekolah baru, orang tua siswa biasanya menanyakan jadwal kelas dan biaya di malam hari. AI agent WhatsApp membaca pertanyaan orang tua, mengecek sisa kursi di tabel jadwal, mencatat data calon siswa, dan menyerahkan konfirmasi pembayaran akhir ke admin bimbel.',
        narrativeEn:
          'During new school terms, parents frequently ask about class schedules and tuition fees late in the evening. A WhatsApp AI agent answers program questions, checks seat availability on the schedule sheet, records student details, and hands final payment confirmation over to the admin.',
      },
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Aplikasi progres proyek dan termin tagihan untuk kontraktor',
        titleEn: 'Project milestone and billing tracker for a contractor',
        businessTypeId: 'Kontraktor renovasi di Tangerang Selatan',
        businessTypeEn: 'Renovation contractor in South Tangerang',
        narrativeId:
          'Tim lapangan dan admin kantor sering kesulitan mencocokkan catatan belanja material serta jatuh tempo termin di banyak grup chat. Kami membangun web app khusus dengan hak akses per peran agar mandor mencatat progres dari HP dan pemilik usaha memantau arus tagihan di satu layar.',
        narrativeEn:
          'Field supervisors and office admins often struggle to reconcile material purchases and billing milestones scattered across chat groups. We build a role-based web app so site leads log progress from their phones while the owner tracks payment stages on one screen.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Sinkronisasi pesanan toko online ke rekap gudang dan pengingat kurir',
        titleEn: 'Syncing online shop orders to warehouse logs and courier alerts',
        businessTypeId: 'Toko online di Tangerang Selatan',
        businessTypeEn: 'Online shop in South Tangerang',
        narrativeId:
          'Admin toko online biasanya menyalin alamat pengiriman dan status bayar satu per satu ke lembar kerja pengemasan. Dengan otomasi workflow, setiap formulir pesanan yang terverifikasi otomatis tercatat di database pengiriman, memotong stok barang, dan mengirimkan daftar paket siap kirim ke tim gudang.',
        narrativeEn:
          'Online shop admins typically copy shipping addresses and payment statuses one by one into packing sheets. With workflow automation, every verified order form automatically logs into the dispatch database, deducts inventory, and sends a ready-to-pack list to the warehouse team.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Tangerang Selatan',
    howWeWorkHeadingEn: 'How we work with clients in South Tangerang',
    howWeWorkParagraphsId: [
      'CHESTAADOTCOM berbasis di BSD, Tangerang Selatan. Koordinasi harian seperti diskusi alur kerja, pengiriman materi, dan peninjauan prototipe kami jalankan secara online lewat WhatsApp dan video call agar praktis bagi jadwalmu.',
      'Untuk klien di wilayah Tangerang Selatan, pertemuan tatap muka juga dapat dijadwalkan sesuai kesepakatan bersama apabila kamu ingin membedah alur operasional secara langsung. Seluruh proyek dikerjakan langsung oleh co-founder kami, Chesta Azka dan Zeeshan, melalui empat langkah kerja berikut.',
    ],
    howWeWorkParagraphsEn: [
      'CHESTAADOTCOM is based in BSD, South Tangerang. Day-to-day coordination—including workflow mapping, content handoff, and prototype reviews—runs online via WhatsApp and video call so it fits smoothly into your schedule.',
      'For clients in the South Tangerang area, in-person meetings can also be scheduled by agreement whenever you prefer to walk through your operational flow together. Every project is handled directly by our co-founders, Chesta Azka and Zeeshan, through four structured steps.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami mempelajari proses bisnismu di Tangerang Selatan dan memetakan solusi yang paling tepat sebelum kamu mengeluarkan biaya apa pun.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau susunan halaman, alur percakapan AI agent, atau rancangan layar aplikasi lebih dulu sebelum tahap pembangunan dimulai.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun secara bertahap dan diuji langsung pada perangkat HP serta skenario operasional harian timmu.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Setelah sistem tayang di akun milikmu sendiri, kami mendampingi pemantauan log dan penyesuaian berkala sesuai kebutuhan.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We review your business workflow in South Tangerang and map out the right approach before you spend anything.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'You review the page structure, AI agent conversation rules, or application screen wireframes before full build begins.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'We build the system in clear stages and test it directly on mobile devices and against your team’s daily scenarios.',
      },
      {
        stepNumber: '4',
        title: 'Launch and maintain',
        sentence:
          'Once live on your own accounts, we support log monitoring and periodic adjustments as your operations grow.',
      },
    ],
    servicesIntroId:
      'Empat layanan utama yang dapat kamu pilih sesuai prioritas bisnis di Tangerang Selatan, lengkap dengan halaman khusus area untuk pembuatan website dan AI agent:',
    servicesIntroEn:
      'Four core services you can choose based on your business priorities in South Tangerang, complete with area-specific pages for website development and AI agents:',
    faqsId: [
      {
        question: 'Apakah tim CHESTAADOTCOM bisa diajak bertemu tatap muka di Tangerang Selatan?',
        answer:
          'Bisa. Kami berbasis di BSD, Tangerang Selatan. Pekerjaan harian berjalan online lewat WhatsApp dan video call, dan pertemuan tatap muka di area Tangerang Selatan dapat dijadwalkan sesuai kesepakatan.',
      },
      {
        question: 'Berapa kisaran biaya pembuatan website dan sistem untuk usaha di Tangerang Selatan?',
        answer:
          'Pembuatan website dan landing page dihitung sesuai skala bisnis tergantung kompleksitas halaman serta fitur. Untuk AI agent, software custom, dan otomasi workflow, rincian biayanya kami hitung setelah audit gratis 30 menit sebelum kamu membayar apa pun.',
      },
      {
        question: 'Siapa yang memegang kepemilikan domain, kode, dan data pelanggan?',
        answer:
          'Domain, akun hosting, dan seluruh data bisnismu sepenuhnya terdaftar atas namamu sendiri. Kami hanya menggunakan akses seperlunya selama pengerjaan dan mencabut akses tersebut ketika proyek atau masa rawat berakhir.',
      },
    ],
    faqsEn: [
      {
        question: 'Can we schedule an in-person meeting with CHESTAADOTCOM in South Tangerang?',
        answer:
          'Yes. We are based in BSD, South Tangerang. Day-to-day work runs online via WhatsApp and video call, and in-person meetings in the South Tangerang area can be scheduled by agreement.',
      },
      {
        question: 'How much do websites and custom systems cost for businesses in South Tangerang?',
        answer:
          'Website and landing page development is scoped to your scale depending on page and feature complexity. For AI agents, custom software, and workflow automation, exact pricing is calculated after the free 30-minute audit before you pay anything.',
      },
      {
        question: 'Who owns the domain, source code, and customer data?',
        answer:
          'Your domain, hosting accounts, and business data are registered directly under your own name. We only use the access required during development and revoke our access when the project or maintenance term ends.',
      },
    ],
    ctaHeadingId: 'Mulai dari audit gratis 30 menit untuk bisnismu di Tangerang Selatan',
    ctaHeadingEn: 'Start with a free 30-minute audit for your business in South Tangerang',
    ctaBodyId:
      'Ceritakan kebutuhan website, AI agent, software custom, atau otomasi kerjamu lewat WhatsApp. Chesta Azka dan Zeeshan akan membedahnya bersamamu tanpa biaya awal.',
    ctaBodyEn:
      'Tell us about your website, AI agent, custom software, or workflow automation needs via WhatsApp. Chesta Azka and Zeeshan will review it with you at no upfront cost.',
  },

  // 2. BSD CITY (Kawasan di Serpong, Baseline Live)
  {
    slug: 'bsd-city',
    nameId: 'BSD City',
    nameEn: 'BSD City',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'BSD City, Tangerang Selatan',
    regionLabelEn: 'BSD City, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 0,
    publishAt: '2026-10-22',
    hasServiceAreaPages: true,
    nearbySlugs: ['serpong', 'tangerang-selatan', 'gading-serpong', 'alam-sutera', 'pamulang'],
    factsSummaryId:
      'Hub perkantoran B2B, pengembangan properti, dan basis operasional CHESTAADOTCOM di BSD, Tangerang Selatan dengan titik aktivitas AEON Mall BSD City, The Breeze, dan ICE BSD.',
    factsSummaryEn:
      'A B2B office hub, property corridor, and CHESTAADOTCOM operational base in BSD, South Tangerang anchored by AEON Mall BSD City, The Breeze, and ICE BSD.',
    metaDescriptionId:
      'Jasa website <2 detik, AI agent WhatsApp, software custom, dan Internal AI di BSD City, Tangerang Selatan. Solusi terukur sesuai skala bisnis, audit gratis.',
    metaDescriptionEn:
      'Sub-2s B2B websites, WhatsApp AI agents, custom software, and Internal AI in BSD City, South Tangerang. Tailored to business scale with a free 30m audit.',
    quickSummaryId:
      'Berbasis operasional langsung di BSD, Tangerang Selatan, CHESTAADOTCOM membangun arsitektur web berkecepatan di bawah 2 detik, AI agent WhatsApp, software custom, dan Internal AI untuk korporasi B2B serta pengembang properti di BSD City. Seluruh layanan merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit.',
    quickSummaryEn:
      'Operating directly from BSD, South Tangerang, CHESTAADOTCOM engineers sub-2-second B2B websites, WhatsApp AI agents, custom software, and Internal AI for corporate offices and property developers in BSD City. Every engagement is Tailored to Business Scale with clear deliverables scoped after a free 30-minute audit.',
    cekCepatId: {
      cocokKalau:
        'Perusahaan B2B, pengembang properti, atau kantor korporat Anda di BSD City memerlukan katalog digital sub-2 detik yang siap menerima trafik iklan serta asisten Internal AI untuk mempercepat administrasi operasional.',
      mulaiDari:
        'Sesi audit gratis 30 menit bersama Chesta Azka dan Zeeshan untuk memeriksa kecepatan halaman, alur prospek WhatsApp, dan hambatan SOP harian tim Anda.',
      harga:
        'Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit berdasarkan kompleksitas arsitektur, integrasi sistem, dan batas aturan AI.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your B2B office, property developer team, or corporate unit in BSD City needs a sub-2-second digital catalog built for paid traffic plus an Internal AI workflow to eliminate repetitive admin work.',
      mulaiDari:
        'A free 30-minute audit with Chesta Azka and Zeeshan to inspect page speed, WhatsApp lead routing, and daily SOP bottlenecks across your team.',
      harga:
        'Tailored to Business Scale, with scope and milestones scoped after a free 30-minute audit based on architecture complexity, integrations, and AI guardrails.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di BSD City butuh ini',
    whyNeedHeadingEn: 'Why businesses in BSD City need this',
    whyNeedParagraphsId: [
      'BSD City berfungsi sebagai hub perkantoran B2B, pusat pengembangan properti terpadu, sekaligus basis operasional CHESTAADOTCOM di Tangerang Selatan. Di sekitar kawasan perkantoran, The Breeze, dan pusat pameran ICE BSD, perusahaan pengembang hunian, firma konsultan korporat, serta penyedia solusi B2B bersaing ketat memperebutkan perhatian pengambil keputusan.',
      'Ketika calon pembeli properti atau direktur pengadaan membuka halaman katalog dari iklan pencarian melalui jaringan seluler, waktu muat di atas 3 detik umumnya langsung menghentikan proses evaluasi. Melalui arsitektur web di bawah 2 detik sebagaimana kami buktikan pada studi kasus Rumah Tropis, foto proyek beresolusi tinggi tetap tajam tanpa memperlambat akses menuju konsultasi WhatsApp resmi.',
      'Di sisi operasional kantor, tingginya volume prospek pameran ICE BSD, permintaan proposal, hingga pencatatan dokumen berulang sering membebani tim administrasi. Penerapan Internal AI berpagar aturan (guardrails) dengan tinjauan manusia (human-in-the-loop) membantu tim Anda di BSD City merapikan SOP harian dan rekap data lintas divisi secara presisi.',
    ],
    whyNeedParagraphsEn: [
      'BSD City serves as a premier B2B corporate hub, integrated property development district, and CHESTAADOTCOM’s operational base in South Tangerang. Across office towers, The Breeze, and the ICE BSD exhibition corridor, property developers, corporate consultancies, and B2B providers compete closely for decision-makers’ attention.',
      'When property buyers or procurement directors tap an ad link on cellular networks, load times exceeding 3 seconds routinely cut evaluation short. With sub-2-second web architecture demonstrated in our Rumah Tropis case study, high-resolution architectural visuals remain crisp while guiding qualified leads straight to official WhatsApp consultations.',
      'Inside the office, post-exhibition inquiry spikes around ICE BSD, repetitive proposal drafts, and recurring document checks frequently overload administrative staff. Deploying guardrailed Internal AI with human-in-the-loop verification enables your BSD City team to streamline daily SOPs and cross-department reporting accurately.',
    ],
    typicalBusinessMixId: [
      'Pengembang properti, agen pemasaran klaster, dan perusahaan manajemen aset di BSD City',
      'Kantor pusat B2B, firma konsultan korporat, dan perusahaan teknologi di kawasan perkantoran BSD',
      'Kontraktor komersial, studio arsitektur, dan penyedia fit-out ruang kantor sekitar The Breeze',
      'Klinik spesialis dan penyelenggara pameran bisnis di koridor ICE BSD',
    ],
    typicalBusinessMixEn: [
      'Property developers, cluster marketing agencies, and asset management firms in BSD City',
      'B2B headquarters, corporate consultancies, and technology firms in BSD office districts',
      'Commercial contractors, architecture studios, and office fit-out specialists near The Breeze',
      'Specialist clinics and corporate exhibition businesses along the ICE BSD corridor',
    ],
    scenarios: [
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Arsitektur web katalog properti sub-2 detik bergaya Rumah Tropis untuk developer BSD',
        titleEn: 'Sub-2-second property catalog architecture modeled on Rumah Tropis for BSD developers',
        businessTypeId: 'Pengembang properti di BSD City',
        businessTypeEn: 'Property developer in BSD City',
        narrativeId:
          'Calon pembeli hunian dan investor komersial membutuhkan akses instan terhadap denah unit, spesifikasi material, serta galeri resolusi tinggi di ponsel. Kami membangun arsitektur web di bawah 2 detik yang mengoptimalkan gambar secara dinamis dan menghubungkan setiap tipe unit ke pesan WhatsApp resmi yang terstruktur.',
        narrativeEn:
          'Residential buyers and commercial investors expect instant mobile access to unit floorplans, material specs, and high-resolution galleries. We engineer sub-2-second web architecture with dynamic image optimization that routes every unit inquiry into a pre-structured official WhatsApp consultation.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Asisten Internal AI dan kualifikasi prospek korporat pasca-pameran ICE BSD',
        titleEn: 'Internal AI assistant and corporate lead qualification for ICE BSD exhibitors',
        businessTypeId: 'Perusahaan B2B di kawasan perkantoran BSD City',
        businessTypeEn: 'B2B firm in BSD City office districts',
        narrativeId:
          'Lonjakan ratusan kontak baru selama pameran atau kampanye B2B sering membuat tim sales terlambat menyaring kebutuhan klien. Kami menerapkan AI agent WhatsApp sekaligus asisten SOP internal yang menjawab spesifikasi produk dari dokumen resmi, menjadwalkan presentasi, dan mengekskalasi negosiasi strategis ke manajer akun Anda.',
        narrativeEn:
          'Post-exhibition inquiry surges often delay sales teams from qualifying high-value corporate accounts. We deploy WhatsApp AI agents paired with an in-house SOP assistant that answers product specs strictly from verified documents, schedules demos, and escalates commercial negotiations to your account managers.',
      },
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Portal persetujuan RAB, progres proyek, dan dokumen serah terima properti B2B',
        titleEn: 'Centralized budget approval, project progress, and B2B handover portal',
        businessTypeId: 'Kontraktor komersial & manajemen properti di BSD City',
        businessTypeEn: 'Commercial contractor & property management in BSD City',
        narrativeId:
          'Revisi gambar kerja, persetujuan addendum biaya, dan berita acara lapangan sering tercecer apabila dikirim lewat grup pesan. Kami merancang aplikasi web operasional tempat direksi dan manajer proyek memantau status persetujuan tahapan serta riwayat perubahan anggaran secara terpusat dan teraudit.',
        narrativeEn:
          'Technical drawing revisions, cost addenda, and handover certificates easily get misplaced across chat threads. We build an operational web portal where directors and project managers track milestone approvals and audited budget change histories in one centralized workspace.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi ekstraksi dokumen penawaran dan distribusi prospek korporat B2B',
        titleEn: 'Automated quotation document extraction and B2B lead routing workflow',
        businessTypeId: 'Firma konsultan & korporasi B2B di BSD City',
        businessTypeEn: 'Consulting firm & B2B corporation in BSD City',
        narrativeId:
          'Setelah prospek mengisi formulir permintaan proposal, staf administrasi sering kehilangan waktu menyalin data ke CRM, membuat folder proyek, dan mengingatkan konsultan. Otomasi workflow memproses input secara instan, mengirim konfirmasi WhatsApp resmi, dan menyiapkan draf ringkasan tinjauan bagi tim Anda.',
        narrativeEn:
          'Once a corporate prospect requests a proposal, administrative teams often spend hours copying details into spreadsheets, creating folders, and chasing consultants. Workflow automation processes submissions instantly, sends official WhatsApp acknowledgments, and prepares review-ready summaries for your team.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di BSD City',
    howWeWorkHeadingEn: 'How we work with clients in BSD City',
    howWeWorkParagraphsId: [
      'CHESTAADOTCOM beroperasi langsung dari BSD, Tangerang Selatan. Koordinasi harian, pengiriman materi teknis, dan peninjauan prototipe bersama perusahaan B2B Anda dijalankan secara ringkas via WhatsApp dan video call.',
      'Karena basis operasional kami berada di kawasan yang sama, pertemuan tatap muka di BSD City dan Tangerang Selatan dapat dijadwalkan sesuai kesepakatan bersama. Seluruh implementasi ditangani langsung oleh Chesta Azka dan Zeeshan melalui empat tahap terukur.',
    ],
    howWeWorkParagraphsEn: [
      'CHESTAADOTCOM operates directly from BSD, South Tangerang. Day-to-day coordination, technical handoffs, and prototype reviews with your B2B team run efficiently via WhatsApp and video call.',
      'Because our operational base is right in the district, in-person scoping meetings in BSD City and South Tangerang can be scheduled by mutual agreement. Every build is led directly by Chesta Azka and Zeeshan across four structured stages.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memeriksa kecepatan website, alur prospek WhatsApp, atau hambatan SOP perusahaan Anda di BSD City sebelum ada komitmen biaya.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Tim Anda meninjau arsitektur halaman, batas aturan Internal AI, serta alur layar aplikasi sebelum pembangunan penuh dimulai.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun secara bertahap dan diuji pada jaringan seluler serta skenario operasional nyata bersama tim Anda.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan serah terima',
        sentence:
          'Sistem tayang di atas domain dan infrastruktur milik perusahaan Anda sendiri lengkap dengan dokumentasi serta opsi perawatan berkala.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We inspect your website speed, WhatsApp lead flow, or SOP bottlenecks in BSD City before any budget commitment.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'Your team reviews the page architecture, Internal AI guardrails, and application screens before full development begins.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'We engineer the system iteratively and validate it across mobile networks and real operational scenarios with your staff.',
      },
      {
        stepNumber: '4',
        title: 'Launch and handover',
        sentence:
          'The platform deploys on your company’s own domain and accounts complete with documentation and optional ongoing maintenance.',
      },
    ],
    servicesIntroId:
      'Pilih solusi digital yang paling mendesak bagi perusahaan Anda di BSD City, lengkap dengan halaman khusus pembuatan website dan AI agent di BSD City:',
    servicesIntroEn:
      'Select the digital architecture your company in BSD City needs most right now, including dedicated BSD City pages for website development and AI agents:',
    faqsId: [
      {
        question: 'Bagaimana arsitektur web CHESTAADOTCOM menjaga katalog properti B2B di BSD City tetap muat di bawah 2 detik?',
        answer:
          'Sebagai tim yang berbasis langsung di BSD City, kami memisahkan struktur HTML ringan dari aset visual beresolusi tinggi melalui kompresi adaptif dan lazy-loading terkendali. Standar arsitektur ini terbukti pada studi kasus Rumah Tropis dan panduan website katalog visual cepat kami, sehingga calon klien seluler langsung melihat portofolio tajam lalu menghubungi WhatsApp resmi Anda.',
        linkLabel: 'Lihat studi kasus Rumah Tropis',
        linkHref: '/id/portfolio/rumah-tropis',
      },
      {
        question: 'Apakah perusahaan perkantoran B2B di BSD City dapat menerapkan Internal AI dengan pengawasan tim manusia?',
        answer:
          'Ya. Implementasi Internal AI kami selalu menerapkan pagar aturan ketat, izin akses berbasis peran, serta mekanisme tinjauan manusia sebelum dokumen atau data keluar. Pendekatan ini dirinci dalam panduan Internal AI otomasi administrasi dan SOP kami, sehingga kantor B2B di BSD City dapat memangkas kerja manual berulang tanpa risiko kesalahan data ke klien.',
        linkLabel: 'Baca panduan Internal AI & otomasi SOP',
        linkHref: '/id/blog/internal-ai-untuk-otomasi-administrasi-dan-sop-bisnis',
      },
      {
        question: 'Bagaimana skema estimasi biaya dan kolaborasi tatap muka di basis operasional BSD City?',
        answer:
          'Seluruh layanan kami dirancang sebagai Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Karena kami berbasis di BSD, Tangerang Selatan, koordinasi rutin berjalan cepat lewat WhatsApp dan video call, sementara diskusi arsitektur tatap muka di BSD City dapat dijadwalkan sesuai kesepakatan.',
        linkLabel: 'Pelajari arsitektur web katalog visual <2 detik',
        linkHref: '/id/blog/website-katalog-visual-cepat-sub-2-detik-bisnis-b2b',
      },
    ],
    faqsEn: [
      {
        question: 'How does CHESTAADOTCOM keep high-resolution B2B property catalogs in BSD City loading under 2 seconds?',
        answer:
          'Operating directly from BSD City, we pair lightweight HTML delivery with adaptive image compression and strict mobile asset budgeting. Proven in our Rumah Tropis case study and sub-2-second visual catalog guide, this architecture preserves architectural photo sharpness on cellular networks so high-value prospects move straight to your official WhatsApp consultation without dropping off.',
        linkLabel: 'Explore the Rumah Tropis case study',
        linkHref: '/en/portfolio/rumah-tropis',
      },
      {
        question: 'Can B2B corporate offices in BSD City deploy Internal AI with strict human-in-the-loop oversight?',
        answer:
          'Yes. Every Internal AI workflow we engineer enforces strict data boundaries, role-based access control, and human-in-the-loop verification before external outputs or ledger updates occur. Detailed in our Internal AI admin and SOP automation guide, this setup helps BSD City office teams cut repetitive manual administration while protecting operational accuracy and confidential company records.',
        linkLabel: 'Read our Internal AI & SOP automation guide',
        linkHref: '/en/blog/internal-ai-for-admin-invoice-and-sop-automation',
      },
      {
        question: 'How are scope estimation and in-person scoping meetings handled from your BSD City base?',
        answer:
          'All engagements are Tailored to Business Scale, with exact deliverables and milestones scoped after a free 30-minute audit directly with co-founders Chesta Azka and Zeeshan. Because our operational base is located in BSD, South Tangerang, daily sprints run smoothly over WhatsApp and video calls, while in-person scoping meetings in BSD City are available by agreement.',
        linkLabel: 'Read our sub-2-second visual catalog guide',
        linkHref: '/en/blog/fast-sub-2-second-visual-catalog-websites-for-b2b',
      },
    ],
    ctaHeadingId: 'Jadwalkan audit gratis 30 menit untuk perusahaan Anda di BSD City',
    ctaHeadingEn: 'Schedule a free 30-minute audit for your company in BSD City',
    ctaBodyId:
      'Hubungi kami lewat WhatsApp untuk memetakan arsitektur web sub-2 detik, AI agent, atau sistem Internal AI yang paling tepat bagi operasional perusahaan Anda di BSD City.',
    ctaBodyEn:
      'Contact us via WhatsApp to map out sub-2-second web architecture, AI agents, or Internal AI systems tailored to your business operations in BSD City.',
    localB2BContext: {
      corridorFocusId:
        'Hub perkantoran B2B, pengembang properti, koridor pameran ICE BSD, The Breeze, dan basis operasional langsung CHESTAADOTCOM di BSD City',
      corridorFocusEn:
        'B2B corporate office hub, property developers, ICE BSD exhibition corridor, The Breeze, and CHESTAADOTCOM’s operational base in BSD City',
      industryScenarioId:
        'Perusahaan properti, kantor pusat B2B, dan firma konsultan di BSD City memerlukan arsitektur website di bawah 2 detik untuk menjaga konversi iklan seluler sekaligus implementasi Internal AI guna merapikan administrasi SOP dan prospek pasca-pameran.',
      industryScenarioEn:
        'Property developers, B2B headquarters, and corporate consultancies in BSD City require sub-2-second web architecture to protect mobile ad conversion alongside guardrailed Internal AI to streamline SOP administration and post-exhibition lead handling.',
      rumahTropisReferenceId:
        'Studi kasus Rumah Tropis (/id/portfolio/rumah-tropis) di koridor Bintaro–BSD City membuktikan bagaimana arsitektur web modern menjaga kecepatan muat katalog arsitektur di bawah 2 detik pada jaringan seluler menuju konsultasi WhatsApp resmi.',
      rumahTropisReferenceEn:
        'The Rumah Tropis case study (/en/portfolio/rumah-tropis) serving the Bintaro–BSD City corridor proves how modern web architecture keeps high-resolution architectural catalogs loading under 2 seconds on cellular networks into official WhatsApp consultations.',
      primaryCaseStudySlug: 'rumah-tropis',
      recommendedServices: ['pembuatan-website', 'ai-agent', 'otomasi-workflow'],
    },
  },

  // 3. PAMULANG (Kecamatan di Tangsel, Baseline Live)
  {
    slug: 'pamulang',
    nameId: 'Pamulang',
    nameEn: 'Pamulang',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kecamatan Pamulang, Tangerang Selatan',
    regionLabelEn: 'Pamulang District, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 0,
    publishAt: '2026-10-22',
    hasServiceAreaPages: true,
    nearbySlugs: ['ciputat', 'tangerang-selatan', 'bsd-city', 'serpong', 'lebak-bulus'],
    factsSummaryId:
      'Kecamatan padat di Tangerang Selatan sekitar koridor Universitas Pamulang yang menjadi pusat bisnis jasa lapangan, F&B multi-gerai, serta pengelola hunian sewa dan kos-kosan.',
    factsSummaryEn:
      'A high-density district in South Tangerang anchored by the Universitas Pamulang corridor, active with field service firms, multi-outlet F&B brands, and rental property operators.',
    metaDescriptionId:
      'Jasa website cepat, AI agent WhatsApp, modul laporan mobile, dan otomasi kerja di Pamulang, Tangerang Selatan. Solusi terukur sesuai skala bisnis Anda.',
    metaDescriptionEn:
      'Fast business websites, WhatsApp AI agents, mobile ops reporting, and workflow automation in Pamulang, South Tangerang. Tailored scope, free 30m audit.',
    quickSummaryId:
      'CHESTAADOTCOM membantu bisnis jasa lapangan, F&B multi-gerai, dan pengelola hunian sewa di Kecamatan Pamulang, Tangerang Selatan membangun website cepat, modul laporan operasional mobile, AI agent WhatsApp, dan otomasi pengingat tagihan. Seluruh layanan merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit.',
    quickSummaryEn:
      'CHESTAADOTCOM equips field service operators, multi-outlet F&B brands, and rental property managers in Pamulang District, South Tangerang with fast websites, mobile operational reporting modules, WhatsApp AI agents, and automated reminders. Every solution is Tailored to Business Scale and scoped after a free 30-minute audit.',
    cekCepatId: {
      cocokKalau:
        'Bisnis jasa lapangan, F&B multi-gerai, atau pengelolaan hunian sewa Anda di Pamulang membutuhkan laporan operasional langsung dari ponsel serta pengingat jadwal dan tagihan WhatsApp yang berjalan otomatis.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan laporan cabang, jadwal kunjungan teknisi, dan alur penagihan yang masih menyita waktu admin.',
      harga:
        'Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit sesuai jumlah gerai, unit sewa, dan aturan otomasi.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your field service team, multi-outlet F&B operation, or rental housing portfolio in Pamulang needs mobile daily reporting plus automated WhatsApp schedule and billing reminders.',
      mulaiDari:
        'A free 30-minute audit to map out branch reports, technician dispatch schedules, and billing reminders currently handled by hand.',
      harga:
        'Tailored to Business Scale, scoped after a free 30-minute audit based on outlet count, rental units, and required automation workflows.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Pamulang butuh ini',
    whyNeedHeadingEn: 'Why businesses in Pamulang need this',
    whyNeedParagraphsId: [
      'Kecamatan Pamulang di Tangerang Selatan menggabungkan kepadatan koridor kampus Universitas Pamulang dengan kawasan hunian besar dan koridor perdagangan harian. Ekosistem ini mendorong pertumbuhan pesat bisnis jasa lapangan (perawatan AC, renovasi, teknisi panggilan), jaringan F&B multi-gerai, serta pengelola hunian sewa dan kos-kosan multi-pintu.',
      'Tantangan utama pemilik usaha di Pamulang bukan sekadar mendatangkan pesanan, melainkan menjaga visibilitas operasional saat tim bekerja tersebar di lapangan atau di beberapa gerai sekaligus. Ketika laporan setoran harian, status perbaikan unit, dan ketersediaan kamar masih dikirim secara acak di grup percakapan, pemilik usaha baru menyadari kebocoran biaya atau jadwal terlewat pada akhir bulan.',
      'Dengan menggabungkan modul laporan operasional mobile yang ringan dibuka di ponsel staf, website layanan yang cepat, serta otomasi pengingat WhatsApp untuk perpanjangan sewa maupun kontrol servis berkala, perusahaan Anda di Pamulang dapat bertumbuh rapi tanpa menambah beban administrasi manual.',
    ],
    whyNeedParagraphsEn: [
      'Pamulang District in South Tangerang combines the high activity of the Universitas Pamulang campus corridor with expansive residential estates and daily commercial avenues. This environment fuels rapid growth among field service businesses (HVAC maintenance, renovation, on-call technicians), multi-outlet F&B operators, and multi-unit rental property managers.',
      'The core bottleneck for Pamulang business owners is rarely demand alone—it is maintaining operational visibility while technicians work on-site or staff run multiple outlets simultaneously. When daily cash recaps, repair proofs, and room vacancies sit scattered across chat groups, owners only discover revenue leaks or missed visits at month-end.',
      'By combining lightweight mobile operational reporting modules for field and outlet staff, fast service websites, and automated WhatsApp reminders for lease renewals or recurring maintenance, your Pamulang business scales smoothly without expanding manual admin overhead.',
    ],
    typicalBusinessMixId: [
      'Bisnis jasa lapangan seperti perawatan AC, kelistrikan, pembersihan, dan renovasi hunian di Pamulang',
      'Jaringan kafe, gerai minuman, katering, dan F&B multi-gerai di koridor Pamulang',
      'Pengelola kos-kosan, kontrakan, dan hunian sewa multi-pintu sekitar Universitas Pamulang',
      'Klinik harian, lembaga kursus, dan distributor perdagangan menengah di Pamulang',
    ],
    typicalBusinessMixEn: [
      'Field service businesses including HVAC care, electrical, cleaning, and home renovation in Pamulang',
      'Multi-outlet cafes, beverage chains, catering kitchens, and F&B brands along Pamulang corridors',
      'Multi-unit boarding house (kos-kosan) and rental housing operators near Universitas Pamulang',
      'Neighborhood clinics, training centers, and mid-scale trade distributors in Pamulang',
    ],
    scenarios: [
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Website katalog unit sewa dan jadwal layanan lapangan cepat di ponsel',
        titleEn: 'Fast mobile rental unit catalog and field-service booking website',
        businessTypeId: 'Pengelola hunian sewa & jasa lapangan di Pamulang',
        businessTypeEn: 'Rental operator & field service firm in Pamulang',
        narrativeId:
          'Calon penyewa hunian dan pemilik rumah di Pamulang membandingkan spesifikasi kamar atau cakupan servis langsung dari ponsel. Kami membangun website berkecepatan di bawah 2 detik yang menampilkan foto unit asli, ketentuan layanan transparan, serta tombol WhatsApp dengan format survei atau kunjungan teknisi yang rapi.',
        narrativeEn:
          'Prospective tenants and homeowners in Pamulang compare room specs or service scopes directly on their phones. We build a sub-2-second website presenting verified unit photos, clear service terms, and structured WhatsApp booking buttons for viewings or technician dispatches.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Kualifikasi pesanan servis lapangan dan cek ketersediaan unit 24/7 via WhatsApp',
        titleEn: '24/7 WhatsApp field-service intake and unit availability qualification',
        businessTypeId: 'Jasa teknisi & pengelola hunian di Pamulang',
        businessTypeEn: 'Field technician & rental manager in Pamulang',
        narrativeId:
          'Pertanyaan berulang mengenai tipe kamar kosong, jam kedatangan teknisi, atau cakupan area sering datang di malam hari. AI agent WhatsApp mengecek data ketersediaan terkini, mengumpulkan alamat dan foto keluhan awal, lalu meneruskan tiket yang sudah lengkap kepada admin operasional Anda.',
        narrativeEn:
          'Recurring questions about room vacancies, technician time slots, or coverage zones routinely arrive after hours. A WhatsApp AI agent checks live availability, collects addresses and issue photos, and passes a complete dispatch summary to your operations admin.',
      },
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Modul laporan operasional mobile untuk F&B multi-gerai dan teknisi lapangan',
        titleEn: 'Mobile operational reporting module for multi-outlet F&B and field teams',
        businessTypeId: 'F&B multi-gerai & jasa lapangan di Pamulang',
        businessTypeEn: 'Multi-outlet F&B & field services in Pamulang',
        narrativeId:
          'Pemilik usaha yang mengelola beberapa gerai F&B atau regu teknisi membutuhkan ringkasan omzet harian, bukti foto pengerjaan, pemakaian stok, dan status jatuh tempo kamar sewa dalam satu layar ponsel. Kami merancang aplikasi web mobile-first agar staf mengisi laporan dalam 2 menit dan direksi memantau kinerja real-time.',
        narrativeEn:
          'Owners managing multiple F&B outlets or field crews need daily sales recaps, completion photo logs, stock usage, and rental due dates on one mobile dashboard. We build a mobile-first web app so staff submit shift logs in two minutes while management monitors live performance.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi pengingat tagihan sewa, jadwal servis berkala, dan rekap harian WhatsApp',
        titleEn: 'Automated WhatsApp rent billing reminders, recurring service alerts, and daily recaps',
        businessTypeId: 'Hunian sewa multi-pintu & F&B di Pamulang',
        businessTypeEn: 'Multi-unit rentals & F&B operators in Pamulang',
        narrativeId:
          'Mengirim pengingat jatuh tempo sewa puluhan kamar atau pengingat servis berkala pelanggan secara manual kerap terlewat saat jam sibuk. Otomasi workflow membaca jadwal dari basis data Anda lalu mengirim pesan pengingat WhatsApp H-3 secara tertib beserta ringkasan status pembayaran untuk tim keuangan.',
        narrativeEn:
          'Sending rent due notices for dozens of units or recurring maintenance reminders manually frequently slips during peak hours. Workflow automation reads due dates from your ledger, dispatches timely WhatsApp reminders three days ahead, and compiles payment status summaries for finance staff.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Pamulang',
    howWeWorkHeadingEn: 'How we work with clients in Pamulang',
    howWeWorkParagraphsId: [
      'Dari basis operasional kami di BSD, Tangerang Selatan, kami mendampingi pemilik usaha di Kecamatan Pamulang secara online lewat WhatsApp dan video call untuk audit alur kerja, pratinjau modul mobile, hingga uji coba bersama tim lapangan.',
      'Karena Pamulang berada dalam wilayah Kota Tangerang Selatan, pertemuan tatap muka dapat dijadwalkan sesuai kesepakatan apabila diperlukan. Seluruh proyek dikerjakan langsung bersama Chesta Azka dan Zeeshan dalam empat tahapan transparan.',
    ],
    howWeWorkParagraphsEn: [
      'From our operational base in BSD, South Tangerang, we partner with Pamulang District businesses online via WhatsApp and video call for workflow audits, mobile module previews, and field-team testing.',
      'Because Pamulang sits right inside South Tangerang City, in-person sessions can be scheduled by mutual agreement when helpful. Every engagement runs directly with Chesta Azka and Zeeshan across four transparent stages.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan kebocoran laporan cabang, antrean jadwal teknisi, atau kebutuhan website bisnis Anda di Pamulang tanpa biaya awal.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Anda meninjau struktur halaman, format input laporan mobile staf, serta alur pengingat WhatsApp sebelum pembangunan teknis dimulai.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun dan diuji langsung di ponsel staf lapangan atau kasir gerai agar ringan dipakai pada jaringan seluler harian.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan serah terima',
        sentence:
          'Seluruh aset tayang di atas domain dan akun milik perusahaan Anda sendiri disertai panduan pemakaian ringkas bagi tim operasional.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We diagnose branch reporting gaps, dispatch backlogs, or website conversion bottlenecks in Pamulang at zero upfront cost.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'You review the page layout, mobile staff reporting forms, and WhatsApp reminder workflows before technical build starts.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'We build and test the platform directly on field staff and cashier smartphones to ensure speed over everyday mobile connections.',
      },
      {
        stepNumber: '4',
        title: 'Launch and handover',
        sentence:
          'All systems go live on your company’s own domain and accounts accompanied by practical training guides for your operations team.',
      },
    ],
    servicesIntroId:
      'Berikut empat layanan utama kami untuk mendukung operasional dan pertumbuhan bisnis Anda di Pamulang, beserta tautan ke halaman khusus pembuatan website dan AI agent di Pamulang:',
    servicesIntroEn:
      'Explore our four core services supporting operational visibility and growth in Pamulang, alongside dedicated Pamulang website development and AI agent pages:',
    faqsId: [
      {
        question: 'Bagaimana modul laporan operasional mobile membantu pemilik F&B multi-gerai dan jasa lapangan di Pamulang?',
        answer:
          'Modul laporan operasional mobile memungkinkan kasir gerai atau teknisi lapangan di Pamulang menginput setoran, foto pekerjaan, dan pemakaian stok langsung dari ponsel setiap pergantian shift. Sesuai panduan dashboard pantau operasional dari HP kami, pemilik usaha langsung menerima rekap bersih tanpa menunggu tumpukan foto grup WhatsApp di akhir bulan.',
        linkLabel: 'Baca panduan dashboard operasional dari HP',
        linkHref: '/id/blog/dashboard-pantau-operasional-bisnis-dari-hp',
      },
      {
        question: 'Apakah pengelola hunian sewa dan jasa rutin di Pamulang dapat mengotomasi pengingat WhatsApp?',
        answer:
          'Bisa. Kami menghubungkan daftar jatuh tempo kamar sewa atau jadwal perawatan berkala dengan otomasi pengingat WhatsApp serta AI agent penyaring chat. Pola implementasi ini diulas dalam panduan AI agent praktis untuk bisnis lokal kami, sehingga tim Anda terbebas dari tugas mengirim pesan penagihan dan konfirmasi satu per satu setiap hari.',
        linkLabel: 'Pelajari panduan AI agent bisnis lokal',
        linkHref: '/id/blog/ai-agent-untuk-bisnis-lokal-yang-benar-benar-berguna',
      },
      {
        question: 'Bagaimana penentuan biaya dan standar kecepatan website untuk bisnis properti sewa maupun jasa di Pamulang?',
        answer:
          'Seluruh pengerjaan merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit bersama tim kami. Standar kecepatan muat di bawah 2 detik yang kami terapkan pada studi kasus Rumah Tropis juga dipakai agar katalog kamar sewa atau profil jasa Anda di Pamulang cepat terbuka di ponsel.',
        linkLabel: 'Lihat studi kasus Rumah Tropis',
        linkHref: '/id/portfolio/rumah-tropis',
      },
    ],
    faqsEn: [
      {
        question: 'How does a mobile operational reporting module help multi-outlet F&B and field teams in Pamulang?',
        answer:
          'A mobile operational reporting module lets outlet cashiers and field technicians in Pamulang log daily sales, job completion photos, and stock usage straight from smartphones at shift handover. As detailed in our mobile operations dashboard guide, business owners view clean consolidated reports immediately instead of chasing scattered WhatsApp group chats at month-end.',
        linkLabel: 'Read our mobile operations reporting guide',
        linkHref: '/en/blog/track-daily-business-operations-and-reports-on-mobile',
      },
      {
        question: 'Can rental property operators and recurring service firms in Pamulang automate WhatsApp reminders?',
        answer:
          'Yes. We connect rental renewal schedules or recurring maintenance calendars directly to automated WhatsApp reminders and guardrailed inquiry assistants. Outlined in our practical AI agents guide for local businesses, this workflow removes manual follow-up repetition so lean Pamulang administrative teams keep payment collection and appointment confirmations consistently on schedule.',
        linkLabel: 'Explore our practical AI agents guide',
        linkHref: '/en/blog/practical-ai-agents-for-local-businesses-what-actually-works',
      },
      {
        question: 'How are scope estimation and mobile website speed handled for rental and service operators in Pamulang?',
        answer:
          'Every project is Tailored to Business Scale, with transparent deliverables and timelines scoped after a free 30-minute audit with our co-founders. We apply the same sub-2-second mobile web engineering demonstrated in our Rumah Tropis case study so your Pamulang rental listings or service catalogs load rapidly and convert visitors directly to WhatsApp.',
        linkLabel: 'View the Rumah Tropis case study',
        linkHref: '/en/portfolio/rumah-tropis',
      },
    ],
    ctaHeadingId: 'Diskusikan kebutuhan operasional bisnis Anda di Pamulang lewat audit gratis 30 menit',
    ctaHeadingEn: 'Discuss your Pamulang business operations in a free 30-minute audit',
    ctaBodyId:
      'Hubungi kami lewat WhatsApp untuk memetakan modul laporan mobile, otomasi pengingat WhatsApp, atau website cepat bagi usaha Anda di Pamulang.',
    ctaBodyEn:
      'Message us on WhatsApp to scope mobile reporting modules, automated WhatsApp reminders, or a fast website for your business in Pamulang.',
    localB2BContext: {
      corridorFocusId:
        'Koridor padat Kecamatan Pamulang sekitar Universitas Pamulang yang dipenuhi bisnis jasa lapangan, jaringan F&B multi-gerai, dan pengelola hunian sewa multi-unit',
      corridorFocusEn:
        'High-density Pamulang District corridors around Universitas Pamulang active with field service companies, multi-outlet F&B brands, and multi-unit rental operators',
      industryScenarioId:
        'Pemilik bisnis jasa lapangan, F&B multi-gerai, dan pengelola hunian sewa di Pamulang memerlukan modul laporan operasional mobile untuk memantau setoran, bukti kerja, dan keterisian unit dari ponsel sekaligus otomasi pengingat WhatsApp.',
      industryScenarioEn:
        'Field service operators, multi-outlet F&B owners, and rental housing managers in Pamulang need mobile operational reporting modules to monitor shift recaps, job proofs, and occupancy alongside automated WhatsApp reminders.',
      rumahTropisReferenceId:
        'Standar performa sub-2 detik dari studi kasus Rumah Tropis (/id/portfolio/rumah-tropis) kami terapkan pada halaman katalog hunian sewa dan profil jasa lapangan di Pamulang agar calon pelanggan seluler langsung terkonversi ke WhatsApp.',
      rumahTropisReferenceEn:
        'The sub-2-second mobile engineering standard from our Rumah Tropis case study (/en/portfolio/rumah-tropis) powers rental catalog and field-service websites in Pamulang so mobile visitors convert straight into WhatsApp inquiries.',
      primaryCaseStudySlug: 'rumah-tropis',
      recommendedServices: ['software-custom', 'otomasi-workflow', 'pembuatan-website'],
    },
  },

  // 4. JURANG MANGU (Kelurahan di Pondok Aren, Baseline Live)
  {
    slug: 'jurang-mangu',
    nameId: 'Jurang Mangu',
    nameEn: 'Jurang Mangu',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kelurahan Jurang Mangu, Pondok Aren, Tangerang Selatan',
    regionLabelEn: 'Jurang Mangu Subdistrict, Pondok Aren, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 0,
    publishAt: '2026-10-22',
    hasServiceAreaPages: true,
    nearbySlugs: ['pondok-aren', 'bintaro', 'ciputat', 'tangerang-selatan', 'pamulang'],
    factsSummaryId:
      'Kelurahan strategis di Kecamatan Pondok Aren, Tangerang Selatan yang berkembang dengan lembaga pendidikan, pesantren, dan UMKM jasa bertumbuh di perbatasan koridor Bintaro.',
    factsSummaryEn:
      'A strategic subdistrict in Pondok Aren, South Tangerang thriving with educational institutions, boarding schools (pesantren), and growing service SMEs bordering the Bintaro corridor.',
    metaDescriptionId:
      'Jasa website, sistem administrasi pesantren dan sekolah, AI agent WhatsApp, serta otomasi kerja di Jurang Mangu, Pondok Aren. Solusi terukur sesuai skala.',
    metaDescriptionEn:
      'Websites, boarding school administration systems, WhatsApp AI agents, and automation in Jurang Mangu, Pondok Aren. Tailored to scale with free 30m audit.',
    quickSummaryId:
      'CHESTAADOTCOM mendampingi lembaga pendidikan, pesantren, dan UMKM jasa bertumbuh di Kelurahan Jurang Mangu, Pondok Aren membangun sistem administrasi terpusat, website profil cepat, AI agent WhatsApp, serta otomasi dokumen. Didukung pengalaman nyata membangun sistem administrasi pesantren (Proyek nyata · klien dirahasiakan), seluruh layanan merupakan Solusi Terukur Sesuai Skala Bisnis.',
    quickSummaryEn:
      'CHESTAADOTCOM supports educational institutions, boarding schools (pesantren), and growing service SMEs in Jurang Mangu, Pondok Aren with administration systems, fast institutional websites, WhatsApp AI agents, and document automation. Backed by real boarding school system experience (Real project · client kept confidential), every solution is Tailored to Business Scale.',
    cekCepatId: {
      cocokKalau:
        'Lembaga pendidikan, yayasan pesantren, atau UMKM jasa bertumbuh Anda di Jurang Mangu ingin merapikan administrasi siswa/santri, pendaftaran baru, dan arsip SPP tanpa bergantung pada rekap kertas.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan alur penerimaan siswa baru, tata usaha yayasan, atau pencatatan pesanan jasa tim Anda.',
      harga:
        'Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit berdasarkan modul administrasi dan jumlah pengguna.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your school, boarding school foundation, or growing service SME in Jurang Mangu wants structured student administration, online admissions, and tuition records without fragile paper logs.',
      mulaiDari:
        'A free 30-minute audit to review admissions flows, foundation administration workflows, or daily service tracking across your staff.',
      harga:
        'Tailored to Business Scale, scoped after a free 30-minute audit based on required administration modules and staff user roles.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Jurang Mangu butuh ini',
    whyNeedHeadingEn: 'Why businesses in Jurang Mangu need this',
    whyNeedParagraphsId: [
      'Kelurahan Jurang Mangu di Kecamatan Pondok Aren, Tangerang Selatan memiliki ekosistem khas yang memadukan lembaga pendidikan, pondok pesantren, yayasan sosial, serta UMKM jasa bertumbuh yang melayani koridor Pondok Aren hingga Bintaro. Ketika jumlah santri, murid, atau klien jasa terus meningkat setiap tahun ajaran, sistem pencatatan manual di buku besar dan spreadsheet terpisah cepat mencapai batasnya.',
      'Berdasarkan pengalaman proyek nyata kami membangun sistem administrasi pesantren (Proyek nyata · klien dirahasiakan), hambatan paling kritis bagi pengurus yayasan adalah sinkronisasi data pendaftaran santri baru, kehadiran asrama atau kelas, status pembayaran SPP, serta pelaporan berkala kepada wali murid. Proses yang terpecah membuat staf tata usaha menghabiskan berjam-jam hanya untuk mencocokkan kuitansi dan menjawab pertanyaan wali lewat WhatsApp.',
      'Melalui kombinasi website profil lembaga yang cepat dan kredibel, software administrasi kustom sesuai tata kelola yayasan, serta AI agent WhatsApp untuk informasi pendaftaran, lembaga pendidikan dan UMKM jasa di Jurang Mangu dapat melayani masyarakat lebih profesional dengan tim administrasi yang tetap efisien.',
    ],
    whyNeedParagraphsEn: [
      'Jurang Mangu Subdistrict in Pondok Aren, South Tangerang features a distinct ecosystem uniting schools, Islamic boarding schools (pesantren), educational foundations, and growing service SMEs serving the Pondok Aren–Bintaro corridor. As student enrollment or service client volume grows each academic term, disconnected paper ledgers and spreadsheets quickly break down.',
      'Drawing directly from our real project experience building a boarding school administration system (Real project · client kept confidential), the biggest operational hurdle for foundation administrators is synchronizing new student admissions, class and dormitory records, tuition statuses, and parent communications. Fragmented workflows force staff to spend hours reconciling receipts and answering repetitive parent chats.',
      'By combining a fast institutional website, custom administration software tailored to foundation governance, and a WhatsApp AI agent for admissions inquiries, schools and growing service businesses in Jurang Mangu deliver more reliable service while keeping administrative workload under control.',
    ],
    typicalBusinessMixId: [
      'Pondok pesantren, sekolah swasta, madrasah, dan yayasan pendidikan di Jurang Mangu dan Pondok Aren',
      'Lembaga bimbingan belajar, kursus bahasa, dan pusat pelatihan vokasi lokal',
      'UMKM jasa bertumbuh seperti kontraktor renovasi, katering institusi, dan klinik keluarga',
      'Unit usaha yayasan, koperasi pendidikan, dan penyedia jasa komersial koridor Jurang Mangu–Bintaro',
    ],
    typicalBusinessMixEn: [
      'Boarding schools (pesantren), private schools, madrasahs, and educational foundations in Jurang Mangu',
      'Tutoring centers, language institutes, and local vocational training providers',
      'Growing service SMEs including renovation contractors, institutional catering, and family clinics',
      'Foundation business units, educational cooperatives, and commercial service firms along Jurang Mangu–Bintaro',
    ],
    scenarios: [
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Sistem administrasi pesantren, data santri, dan pencatatan SPP terpusat',
        titleEn: 'Centralized boarding school administration, student data, and tuition tracking',
        businessTypeId: 'Pesantren & lembaga pendidikan di Jurang Mangu',
        businessTypeEn: 'Boarding school & educational institution in Jurang Mangu',
        narrativeId:
          'Berangkat dari pengalaman kami membangun sistem administrasi pesantren (Proyek nyata · klien dirahasiakan), kami merancang aplikasi web terpusat untuk mengelola data santri/murid, pembagian kelas atau kamar asrama, catatan izin, serta status pembayaran SPP dengan hak akses terpisah bagi pengurus dan bendahara.',
        narrativeEn:
          'Informed by our real boarding school administration system deployment (Real project · client kept confidential), we build centralized web platforms managing student profiles, class and dormitory assignments, leave logs, and tuition statuses with role-based permissions for administrators and treasurers.',
      },
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Website profil lembaga pendidikan dan portal pendaftaran PPDB/PSB cepat di HP',
        titleEn: 'Fast mobile institutional website and online admissions portal for schools',
        businessTypeId: 'Sekolah, pesantren, & UMKM jasa di Jurang Mangu',
        businessTypeEn: 'Schools, pesantren, & service SMEs in Jurang Mangu',
        narrativeId:
          'Orang tua calon murid dan klien jasa umumnya mengecek kurikulum, foto fasilitas, legalitas yayasan, dan syarat pendaftaran langsung dari ponsel. Kami membangun website berkecepatan sub-2 detik dengan formulir pendaftaran terstruktur yang langsung terhubung ke panitia penerimaan melalui WhatsApp resmi.',
        narrativeEn:
          'Prospective parents and service buyers typically inspect curricula, facility galleries, accreditation details, and admission requirements on mobile. We build sub-2-second websites with structured admission forms routing directly to your admissions desk on official WhatsApp.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Asisten WhatsApp informasi PPDB/PSB 24/7 dan penyaringan prospek UMKM jasa',
        titleEn: '24/7 WhatsApp admissions information desk and service SME inquiry assistant',
        businessTypeId: 'Yayasan pendidikan & klinik/jasa di Jurang Mangu',
        businessTypeEn: 'Educational foundations & service SMEs in Jurang Mangu',
        narrativeId:
          'Selama musim pendaftaran tahun ajaran baru, ratusan pertanyaan mengenai syarat berkas, jadwal tes masuk, dan rincian program sering membanjiri nomor panitia. AI agent WhatsApp menjawab sesuai brosur resmi lembaga secara konsisten dan meneruskan pertanyaan khusus wali murid kepada staf tata usaha.',
        narrativeEn:
          'During peak enrollment seasons, hundreds of inquiries about document checklists, entrance test dates, and program tracks flood admissions numbers. A WhatsApp AI agent answers consistently from verified brochures and escalates specialized parent consultations to administrative staff.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi rekap formulir pendaftaran, surat keterangan, dan pengingat SPP bulanan',
        titleEn: 'Automated enrollment logging, certificate drafts, and monthly tuition reminders',
        businessTypeId: 'Lembaga pendidikan & UMKM jasa bertumbuh di Jurang Mangu',
        businessTypeEn: 'Educational institutions & growing service SMEs in Jurang Mangu',
        narrativeId:
          'Staf administrasi sering menyalin ulang data pendaftar dari formulir ke spreadsheet, membuat draf surat, lalu mengirim pengingat pembayaran satu per satu. Otomasi workflow menyatukan alur tersebut sehingga setiap pendaftaran tercatat otomatis dan pengingat WhatsApp terkirim tertib dengan persetujuan tim Anda.',
        narrativeEn:
          'Administrative staff routinely re-type registration forms into spreadsheets, format letters, and send tuition reminders individually. Workflow automation unifies these steps so new enrollments log automatically and WhatsApp notifications dispatch accurately under staff supervision.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Jurang Mangu',
    howWeWorkHeadingEn: 'How we work with clients in Jurang Mangu',
    howWeWorkParagraphsId: [
      'CHESTAADOTCOM berbasis di BSD, Tangerang Selatan dan berjarak dekat dengan wilayah Jurang Mangu, Pondok Aren. Diskusi rutin, pemetaan alur tata usaha, dan uji coba modul dilakukan secara online melalui WhatsApp dan video call agar tidak mengganggu jam layanan lembaga Anda.',
      'Apabila pengurus yayasan atau pimpinan UMKM jasa memerlukan diskusi tatap muka di Tangerang Selatan untuk membedah alur administrasi, jadwal dapat disepakati bersama. Seluruh pengerjaan ditangani langsung oleh Chesta Azka dan Zeeshan dalam empat langkah jelas.',
    ],
    howWeWorkParagraphsEn: [
      'CHESTAADOTCOM is based in BSD, South Tangerang, close to Jurang Mangu and Pondok Aren. Regular scoping discussions, workflow reviews, and module tests run online via WhatsApp and video call without disrupting daily institutional operations.',
      'Whenever foundation directors or service SME owners prefer an in-person scoping session in South Tangerang to map administrative procedures, meetings can be scheduled by agreement. Chesta Azka and Zeeshan lead every stage directly.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan alur administrasi lembaga pendidikan, pesantren, atau UMKM jasa Anda di Jurang Mangu sebelum ada biaya apa pun.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Pengurus atau pimpinan usaha meninjau struktur menu, peran pengguna, dan alur tampilan sistem sebelum penulisan kode penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun secara bertahap dan diuji langsung bersama staf tata usaha atau admin operasional pada perangkat harian mereka.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan pendampingan',
        sentence:
          'Aplikasi dan website tayang di atas domain dan infrastruktur milik lembaga Anda sendiri lengkap dengan panduan penggunaan praktis.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We map your school, boarding school, or growing service SME administrative bottlenecks in Jurang Mangu at no upfront cost.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'Administrators or business owners review module layouts, user roles, and workflow prototypes before full engineering begins.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'The platform is built iteratively and validated directly with administrative staff across their daily desktop and mobile devices.',
      },
      {
        stepNumber: '4',
        title: 'Launch and handover',
        sentence:
          'Your website and administration system deploy on your institution’s own domain and accounts with clear handover documentation.',
      },
    ],
    servicesIntroId:
      'Empat layanan inti untuk lembaga pendidikan, pesantren, dan UMKM jasa bertumbuh di Jurang Mangu, lengkap dengan halaman khusus pembuatan website dan AI agent di Jurang Mangu:',
    servicesIntroEn:
      'Four core services built for schools, boarding schools, and growing service SMEs in Jurang Mangu, including dedicated Jurang Mangu website development and AI agent pages:',
    faqsId: [
      {
        question: 'Apakah CHESTAADOTCOM berpengalaman membangun sistem administrasi pesantren dan lembaga pendidikan di Jurang Mangu?',
        answer:
          'Ya. Kami memiliki rekam jejak nyata membangun sistem administrasi pesantren (Proyek nyata · klien dirahasiakan) yang merapikan data santri, keuangan SPP, serta laporan harian pengurus. Panduan sistem internal dan website pesantren serta sekolah kami menjelaskan arsitektur bertahap agar staf tata usaha di Jurang Mangu mudah mengadopsinya tanpa kerumitan teknis.',
        linkLabel: 'Baca panduan sistem & website pesantren/sekolah',
        linkHref: '/id/blog/sistem-internal-dan-website-pesantren-sekolah',
      },
      {
        question: 'Bagaimana otomasi dokumen dan asisten AI membantu staf tata usaha atau UMKM jasa di Jurang Mangu?',
        answer:
          'Asisten AI berpagar aturan dan otomasi workflow membantu menyaring pertanyaan pendaftaran baru di WhatsApp, mengekstrak data formulir, serta menyusun draf rekap dengan tinjauan staf manusia sebelum disahkan. Pendekatan ini kami ulas lengkap pada panduan Internal AI otomasi administrasi dan SOP agar tim kecil di Jurang Mangu tetap akurat di musim sibuk.',
        linkLabel: 'Pelajari panduan Internal AI & otomasi SOP',
        linkHref: '/id/blog/internal-ai-untuk-otomasi-administrasi-dan-sop-bisnis',
      },
      {
        question: 'Bagaimana skema biaya dan kualitas kecepatan website untuk lembaga maupun UMKM jasa di Jurang Mangu?',
        answer:
          'Setiap implementasi merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Seperti yang kami buktikan pada studi kasus Rumah Tropis di koridor Bintaro–Pondok Aren, website dibangun cepat di bawah 2 detik di ponsel dengan kepemilikan penuh atas domain yayasan atau perusahaan Anda.',
        linkLabel: 'Lihat studi kasus Rumah Tropis',
        linkHref: '/id/portfolio/rumah-tropis',
      },
    ],
    faqsEn: [
      {
        question: 'Does CHESTAADOTCOM have real experience building boarding school and school administration systems in Jurang Mangu?',
        answer:
          'Yes. We bring proven delivery experience building a boarding school administration system (Real project · client kept confidential) that organizes student records, tuition tracking, and daily administrative reporting. Our school and boarding school systems guide details how Jurang Mangu foundations adopt modular web software smoothly without burdening non-technical staff.',
        linkLabel: 'Read our school & boarding school systems guide',
        linkHref: '/en/blog/internal-systems-and-websites-for-schools',
      },
      {
        question: 'How do document automation and AI assistants support foundation admins and service SMEs in Jurang Mangu?',
        answer:
          'Guardrailed AI assistants and workflow automation answer repetitive WhatsApp admissions inquiries, organize incoming registration forms, and prepare administrative recaps under human-in-the-loop review before approval. Explained in our Internal AI admin and SOP automation guide, this architecture keeps lean Jurang Mangu administrative teams fast and accurate during enrollment peaks.',
        linkLabel: 'Read our Internal AI & SOP automation guide',
        linkHref: '/en/blog/internal-ai-for-admin-invoice-and-sop-automation',
      },
      {
        question: 'How are scope estimation and mobile website performance handled for institutions and service SMEs in Jurang Mangu?',
        answer:
          'All engagements are Tailored to Business Scale, with transparent modules and timelines scoped after a free 30-minute audit directly with Chesta Azka and Zeeshan. Mirroring our Rumah Tropis case study along the adjacent Bintaro corridor, every site loads under 2 seconds on mobile while keeping full domain ownership under your organization.',
        linkLabel: 'Explore the Rumah Tropis case study',
        linkHref: '/en/portfolio/rumah-tropis',
      },
    ],
    ctaHeadingId: 'Mulai dengan audit gratis 30 menit untuk lembaga atau bisnis Anda di Jurang Mangu',
    ctaHeadingEn: 'Start with a free 30-minute audit for your institution or business in Jurang Mangu',
    ctaBodyId:
      'Hubungi kami lewat WhatsApp untuk memetakan sistem administrasi pesantren, website lembaga, atau otomasi kerja UMKM jasa Anda di Jurang Mangu.',
    ctaBodyEn:
      'Connect on WhatsApp to scope boarding school administration software, institutional websites, or workflow automation for your Jurang Mangu organization.',
    localB2BContext: {
      corridorFocusId:
        'Koridor Pondok Aren–Jurang Mangu yang dihuni lembaga pendidikan, pondok pesantren, yayasan, serta UMKM jasa bertumbuh di perbatasan Bintaro',
      corridorFocusEn:
        'Pondok Aren–Jurang Mangu corridor home to schools, Islamic boarding schools (pesantren), educational foundations, and growing service SMEs bordering Bintaro',
      industryScenarioId:
        'Pengurus pesantren, sekolah swasta, dan UMKM jasa bertumbuh di Jurang Mangu memerlukan sistem administrasi terpusat yang menggantikan rekap kertas dan spreadsheet terpecah—termasuk pengelolaan data siswa/santri, pendaftaran PPDB/PSB, dan pembayaran SPP.',
      industryScenarioEn:
        'Boarding schools, private schools, and growing service SMEs in Jurang Mangu need centralized administration systems replacing fragile paper logs and scattered spreadsheets—covering student records, admissions intake, and tuition tracking.',
      rumahTropisReferenceId:
        'Selain rekam jejak sistem administrasi pesantren (Proyek nyata · klien dirahasiakan), standar arsitektur website sub-2 detik pada studi kasus Rumah Tropis (/id/portfolio/rumah-tropis) memastikan profil lembaga dan UMKM jasa di Jurang Mangu tampil cepat dan kredibel di ponsel.',
      rumahTropisReferenceEn:
        'Alongside our real boarding school administration system track record (Real project · client kept confidential), the sub-2-second web standard from our Rumah Tropis case study (/en/portfolio/rumah-tropis) ensures Jurang Mangu schools and service SMEs load rapidly on mobile.',
      primaryCaseStudySlug: 'rumah-tropis',
      recommendedServices: ['software-custom', 'pembuatan-website', 'otomasi-workflow'],
    },
  },

  // 5. SERPONG (Kecamatan di Tangsel, Wave 1 Live)
  {
    slug: 'serpong',
    nameId: 'Serpong',
    nameEn: 'Serpong',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kecamatan Serpong, Tangerang Selatan',
    regionLabelEn: 'Serpong District, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 1,
    publishAt: '2026-10-29',
    hasServiceAreaPages: false,
    nearbySlugs: ['bsd-city', 'tangerang-selatan', 'alam-sutera', 'gading-serpong', 'pamulang'],
    factsSummaryId:
      'Kecamatan strategis di Tangerang Selatan dengan pusat pergudangan, distribusi rantai dingin, dapur produksi, dan fasilitas manufaktur skala menengah.',
    factsSummaryEn:
      'A strategic district in South Tangerang hosting warehousing hubs, cold-chain distribution centers, central production kitchens, and mid-scale manufacturing facilities.',
    metaDescriptionId:
      'Jasa software gudang, pelacakan suhu dan stok, website cepat, dan AI agent di Kecamatan Serpong, Tangerang Selatan. Solusi terukur sesuai skala bisnis.',
    metaDescriptionEn:
      'Warehouse and cold-chain tracking software, fast websites, and AI agents in Serpong District, South Tangerang. Tailored to business scale, free 30m audit.',
    quickSummaryId:
      'CHESTAADOTCOM membangun software pencatatan stok, pemantauan suhu penyimpanan, pelacakan barang rusak, website B2B cepat, dan otomasi operasional untuk pergudangan, distribusi rantai dingin, serta produksi skala menengah di Kecamatan Serpong. Berpengalaman pada proyek nyata pencatatan suhu dan stok (Proyek nyata · klien dirahasiakan), seluruh layanan merupakan Solusi Terukur Sesuai Skala Bisnis.',
    quickSummaryEn:
      'CHESTAADOTCOM builds inventory software, cold-storage temperature monitoring, defect tracking apps, fast B2B websites, and workflow automation for warehousing, cold-chain distribution, and mid-scale production in Serpong District. Proven through real stock and temperature tracking delivery (Real project · client kept confidential), every solution is Tailored to Business Scale.',
    cekCepatId: {
      cocokKalau:
        'Gudang, distribusi rantai dingin, dapur produksi, atau pabrik skala menengah Anda di Serpong sering mengalami selisih stok, pencatatan suhu manual di kertas, dan laporan barang rusak yang terlambat.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan titik serah terima gudang, log suhu cold storage, dan pencatatan reject harian tim operasional Anda.',
      harga:
        'Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit sesuai jumlah gudang, modul pencatatan, dan integrasi laporan.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your warehouse, cold-chain distributor, central kitchen, or mid-scale production unit in Serpong struggles with stock discrepancies, paper temperature clipboards, and delayed defect reports.',
      mulaiDari:
        'A free 30-minute audit to inspect warehouse handoffs, cold-storage temperature logs, and daily spoilage or reject recording workflows.',
      harga:
        'Tailored to Business Scale, scoped after a free 30-minute audit based on facility count, tracking modules, and reporting integrations.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Serpong butuh ini',
    whyNeedHeadingEn: 'Why businesses in Serpong need this',
    whyNeedParagraphsId: [
      'Kecamatan Serpong di Tangerang Selatan menjadi simpul penting bagi pergudangan komersial, distribusi bahan pangan rantai dingin (cold chain), dapur produksi terpusat, serta fasilitas produksi skala menengah yang memasok Jabodetabek. Dalam operasional berkecepatan tinggi seperti ini, akurasi pencatatan barang masuk-keluar dan kepatuhan suhu penyimpanan menentukan margin keuntungan setiap pekan.',
      'Melalui pengalaman proyek nyata kami membangun sistem pencatatan suhu penyimpanan, pembukuan stok, dan pelacakan barang gagal (Proyek nyata · klien dirahasiakan), kami melihat langsung bagaimana lembar kertas di pintu chiller dan rekap manual di akhir shift memicu kehilangan jejak lot barang rusak (spoilage/reject). Tanpa pencatatan mobile real-time, manajer gudang baru mengetahui selisih inventaris setelah barang tidak lagi layak kirim.',
      'Dengan membangun software operasional kustom yang dapat diinput langsung dari ponsel operator gudang, disertai website katalog B2B berkecepatan sub-2 detik dan otomasi peringatan stok menipis ke WhatsApp pimpinan, perusahaan distribusi dan produksi di Serpong memperoleh kendali penuh atas kualitas barang dan efisiensi biaya.',
    ],
    whyNeedParagraphsEn: [
      'Serpong District in South Tangerang serves as a vital hub for commercial warehousing, cold-chain food distribution, central production kitchens, and mid-scale manufacturing supplying Greater Jakarta. In high-throughput operations like these, inbound-outbound stock precision and storage temperature compliance directly protect weekly operating margins.',
      'Through our real project experience delivering a storage temperature, stock bookkeeping, and defective-goods tracking system (Real project · client kept confidential), we observed firsthand how clipboard sheets on chiller doors and end-of-shift manual recaps obscure spoilage causes. Without real-time mobile logging, warehouse managers discover inventory shrinkage only after batches become unsellable.',
      'By deploying custom operational web apps built for warehouse staff smartphones alongside sub-2-second B2B catalog websites and automated WhatsApp low-stock or temperature-breach alerts, distribution and production companies in Serpong gain tight control over quality and margin leakage.',
    ],
    typicalBusinessMixId: [
      'Pusat pergudangan komersial, logistik barang konsumsi, dan distributor B2B di Kecamatan Serpong',
      'Distributor makanan beku, daging, bahan baku segar, dan operasional rantai dingin (cold chain)',
      'Dapur produksi terpusat (central kitchen) dan fasilitas manufaktur atau perakitan skala menengah',
      'Pemasok bahan bangunan, bengkel fabrikasi, dan kontraktor komersial di koridor Serpong',
    ],
    typicalBusinessMixEn: [
      'Commercial warehouses, FMCG logistics depots, and B2B distributors in Serpong District',
      'Frozen food, fresh ingredient, and temperature-controlled cold-chain distributors',
      'Central production kitchens and mid-scale manufacturing or assembly facilities',
      'Building supply wholesalers, fabrication workshops, and commercial contractors along Serpong',
    ],
    scenarios: [
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Aplikasi pencatatan suhu cold storage, mutasi stok, dan barang rusak dari HP',
        titleEn: 'Mobile web app for cold-storage temperature logs, stock movement, and defect tracking',
        businessTypeId: 'Pergudangan & distribusi rantai dingin di Serpong',
        businessTypeEn: 'Warehousing & cold-chain distribution in Serpong',
        narrativeId:
          'Berbekal pengalaman proyek nyata kami (Proyek nyata · klien dirahasiakan), kami membangun web app operasional tempat operator gudang mencatat pembacaan suhu chiller/freezer, mutasi stok masuk-keluar, serta foto bukti barang rusak per batch langsung dari ponsel sehingga manajemen segera mendeteksi penyimpangan kualitas.',
        narrativeEn:
          'Built on our proven real-world delivery (Real project · client kept confidential), we engineer an operational web app where warehouse operators log chiller temperatures, inbound-outbound stock batches, and defective-item photo proofs straight from mobile devices so managers catch quality deviations immediately.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi peringatan suhu abnormal, stok minimum, dan rekap surat jalan harian',
        titleEn: 'Automated temperature alerts, reorder threshold triggers, and daily dispatch recaps',
        businessTypeId: 'Distribusi & produksi skala menengah di Serpong',
        businessTypeEn: 'Distribution & mid-scale production in Serpong',
        narrativeId:
          'Ketika suhu ruang dingin melewati ambang aman atau bahan baku produksi menyentuh batas minimum, penundaan laporan manual berisiko merusak seluruh batch. Otomasi workflow mengirim peringatan instan ke WhatsApp kepala gudang sekaligus merekap daftar surat jalan harian ke lembar keuangan tanpa input ulang.',
        narrativeEn:
          'When cold-room temperatures drift beyond safe limits or production stock hits reorder thresholds, delayed manual alerts risk spoiling entire batches. Workflow automation sends instant WhatsApp alerts to warehouse leads and compiles daily delivery-note summaries directly into finance sheets.',
      },
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Website katalog produk B2B dan permintaan kuotasi grosir sub-2 detik',
        titleEn: 'Sub-2-second B2B product catalog and wholesale quotation request website',
        businessTypeId: 'Distributor & manufaktur skala menengah di Serpong',
        businessTypeEn: 'Distributor & mid-scale manufacturer in Serpong',
        narrativeId:
          'Tim pengadaan restoran, hotel, atau proyek konstruksi perlu melihat spesifikasi kemasan, kapasitas pasokan, serta sertifikasi mutu secara instan sebelum meminta penawaran. Kami membangun website katalog B2B berkecepatan di bawah 2 detik yang mengarahkan permintaan RFQ langsung ke tim sales Anda melalui WhatsApp resmi.',
        narrativeEn:
          'Procurement teams for hotels, restaurants, and contractors need immediate access to pack specs, supply capacity, and quality certifications before requesting quotes. We build sub-2-second B2B catalog sites that route structured RFQ inquiries directly to your sales desk on official WhatsApp.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Asisten WhatsApp cek status pengiriman, MOQ, dan katalog grosir 24/7',
        titleEn: '24/7 WhatsApp assistant for delivery status, MOQ checks, and wholesale inquiries',
        businessTypeId: 'Distributor B2B & pemasok produksi di Serpong',
        businessTypeEn: 'B2B distributor & production supplier in Serpong',
        narrativeId:
          'Admin distribusi di Serpong kerap kewalahan menjawab pesan berulang pelanggan toko mengenai batas pesanan minimum (MOQ), jadwal kirim rute harian, dan ketersediaan SKU. AI agent WhatsApp membaca daftar stok terkini sesuai batas aturan resmi dan meneruskan permintaan harga kontrak khusus kepada staf penjualan Anda.',
        narrativeEn:
          'Distribution admins in Serpong routinely field repetitive buyer chats about minimum order quantities (MOQ), route schedules, and SKU stock. A WhatsApp AI agent checks approved inventory tables under strict rules and routes custom contract pricing directly to your sales representatives.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Serpong',
    howWeWorkHeadingEn: 'How we work with clients in Serpong',
    howWeWorkParagraphsId: [
      'CHESTAADOTCOM berbasis di BSD, Tangerang Selatan—berada langsung di wilayah Serpong. Koordinasi pemetaan SOP gudang, tinjauan prototipe, dan pengujian aplikasi operasional berjalan efektif via WhatsApp dan video call.',
      'Untuk peninjauan alur kerja operasional secara langsung di area Serpong dan Tangerang Selatan, pertemuan tatap muka dapat dijadwalkan sesuai kesepakatan bersama. Seluruh pengerjaan dipimpin langsung oleh Chesta Azka dan Zeeshan dalam empat tahapan terstruktur.',
    ],
    howWeWorkParagraphsEn: [
      'CHESTAADOTCOM is based in BSD, South Tangerang—right inside the Serpong corridor. Warehouse SOP mapping, prototype walkthroughs, and operational app tests run efficiently over WhatsApp and video call.',
      'For on-site operational workflow reviews in Serpong and South Tangerang, in-person sessions can be scheduled by agreement. Chesta Azka and Zeeshan lead every delivery stage across four clear milestones.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami membedah alur pencatatan stok, log suhu penyimpanan, pelacakan barang rusak, atau kebutuhan katalog B2B Anda di Serpong tanpa biaya awal.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Manajemen dan kepala gudang meninjau skema input mobile, batas hak akses, serta format laporan sebelum pembangunan sistem dimulai.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Aplikasi dibangun secara bertahap dan diuji langsung di lantai gudang atau ruang produksi bersama operator menggunakan ponsel harian.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan serah terima',
        sentence:
          'Sistem tayang penuh di atas infrastruktur dan domain milik perusahaan Anda sendiri disertai panduan operasional serta opsi perawatan berkala.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We diagnose stock logging, cold-storage temperature checks, defect tracking, or B2B catalog gaps in Serpong at no upfront cost.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'Management and warehouse leads review mobile entry screens, role permissions, and reporting outputs before engineering starts.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'The web app is built iteratively and tested directly on the warehouse or production floor with operators on everyday smartphones.',
      },
      {
        stepNumber: '4',
        title: 'Launch and handover',
        sentence:
          'The system deploys on your company’s own accounts and domain complete with operator guides and optional ongoing maintenance.',
      },
    ],
    servicesIntroId:
      'Empat layanan utama yang dirancang untuk memperkuat kendali operasional pergudangan, rantai dingin, dan produksi skala menengah di Kecamatan Serpong:',
    servicesIntroEn:
      'Four core services engineered to strengthen warehousing, cold-chain distribution, and mid-scale production control in Serpong District:',
    faqsId: [
      {
        question: 'Apakah CHESTAADOTCOM berpengalaman membangun sistem pelacakan suhu, stok, dan barang rusak untuk gudang di Serpong?',
        answer:
          'Ya. Kami memiliki rekam jejak pengiriman nyata untuk sistem web mobile-first pencatatan suhu cold-storage, pembukuan stok, dan pelacakan barang gagal (Proyek nyata · klien dirahasiakan). Anda dapat meninjau arsitektur teknis serta empat masalah operasional yang kami selesaikan pada halaman proyek nyata NDA kami untuk membantu tim gudang rantai dingin di Serpong beralih dari kertas ke ponsel secara mulus.',
        linkLabel: 'Lihat detail proyek nyata (NDA) suhu, stok & barang gagal',
        linkHref: '/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
      },
      {
        question: 'Bagaimana direksi di Serpong memantau laporan harian gudang dan produksi tanpa menunggu rekap akhir pekan?',
        answer:
          'Melalui modul laporan operasional mobile-first, setiap data mutasi stok, pembacaan chiller, dan angka reject yang diinput staf langsung tampil sebagai ringkasan eksekutif di ponsel direksi. Pola pelaporan ini dijelaskan pada panduan dashboard operasional dari HP kami, membantu perusahaan produksi di Serpong mengambil tindakan korektif pada hari yang sama.',
        linkLabel: 'Pelajari panduan dashboard operasional dari HP',
        linkHref: '/id/blog/dashboard-pantau-operasional-bisnis-dari-hp',
      },
      {
        question: 'Bagaimana skema estimasi biaya dan standar kecepatan katalog B2B untuk distributor di Serpong?',
        answer:
          'Seluruh pengerjaan merupakan Solusi Terukur Sesuai Skala Bisnis dengan estimasi ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan. Selain sistem gudang, kami menerapkan arsitektur web sub-2 detik sebagaimana studi kasus Rumah Tropis agar katalog produk distributor B2B di Serpong cepat dibuka oleh tim pengadaan lewat jaringan seluler.',
        linkLabel: 'Lihat studi kasus Rumah Tropis',
        linkHref: '/id/portfolio/rumah-tropis',
      },
    ],
    faqsEn: [
      {
        question: 'Does CHESTAADOTCOM have proven experience building temperature, stock, and defect tracking software in Serpong?',
        answer:
          'Yes. We have delivered a real mobile-first web application covering cold-storage temperature monitoring, batch stock bookkeeping, and defective-goods tracking (Real project · client kept confidential). You can inspect the NDA-safe architecture and four solved bottlenecks on our real project detail page to see how Serpong cold-chain and warehouse teams replace paper clipboards with smartphone logging.',
        linkLabel: 'View the confidential real project (NDA) overview',
        linkHref: '/en/portfolio/beverage-cold-chain-temperature-inventory-defect-tracking',
      },
      {
        question: 'How can Serpong warehouse and production directors track daily operations without waiting for weekly recaps?',
        answer:
          'Through a mobile-first operational dashboard, every stock movement, chiller reading, and reject photo logged by floor operators appears instantly as a concise executive summary on management smartphones. Explained in our mobile operations reporting guide, this real-time visibility enables Serpong production leaders to fix anomalies the very same shift.',
        linkLabel: 'Explore our mobile operations reporting guide',
        linkHref: '/en/blog/track-daily-business-operations-and-reports-on-mobile',
      },
      {
        question: 'How are custom software scope and B2B catalog web speed structured for Serpong distributors?',
        answer:
          'All builds are Tailored to Business Scale, with exact modules, milestones, and deliverables scoped after a free 30-minute audit with Chesta Azka and Zeeshan. Beyond warehouse software, we apply the sub-2-second architecture proven in our Rumah Tropis case study so Serpong B2B distributor catalogs open instantaneously for procurement buyers on mobile.',
        linkLabel: 'View the Rumah Tropis case study',
        linkHref: '/en/portfolio/rumah-tropis',
      },
    ],
    ctaHeadingId: 'Mulai dengan audit gratis 30 menit untuk gudang atau operasional Anda di Serpong',
    ctaHeadingEn: 'Start with a free 30-minute audit for your Serpong warehouse or production team',
    ctaBodyId:
      'Hubungi kami lewat WhatsApp untuk memetakan software pencatatan stok dan suhu, pelacakan barang rusak, atau katalog B2B perusahaan Anda di Serpong.',
    ctaBodyEn:
      'Message us on WhatsApp to scope inventory and temperature tracking software, defect logging, or a B2B catalog website for your Serpong operation.',
    localB2BContext: {
      corridorFocusId:
        'Pusat pergudangan komersial, distribusi rantai dingin (cold chain), dapur produksi terpusat, dan fasilitas manufaktur skala menengah di Kecamatan Serpong',
      corridorFocusEn:
        'Commercial warehousing hubs, cold-chain distribution depots, central production kitchens, and mid-scale manufacturing facilities in Serpong District',
      industryScenarioId:
        'Operator gudang, distributor bahan pangan rantai dingin, dan unit produksi di Serpong menghadapi kebocoran margin akibat pencatatan suhu chiller manual, selisih stok antar-shift, serta keterlambatan laporan barang gagal (spoilage/reject).',
      industryScenarioEn:
        'Warehouse operators, cold-chain food distributors, and mid-scale production units in Serpong face margin leakage caused by manual chiller paper logs, shift stock discrepancies, and delayed defective-goods (spoilage/reject) reports.',
      rumahTropisReferenceId:
        'Didukung pengalaman proyek nyata sistem pencatatan suhu, stok, dan barang rusak (Proyek nyata · klien dirahasiakan) serta standar kecepatan web sub-2 detik pada studi kasus Rumah Tropis (/id/portfolio/rumah-tropis) untuk katalog distributor B2B di Serpong.',
      rumahTropisReferenceEn:
        'Backed by real project experience building storage temperature, stock, and defect tracking software (Real project · client kept confidential) plus the sub-2-second catalog web standard from our Rumah Tropis case study (/en/portfolio/rumah-tropis).',
      primaryCaseStudySlug: 'rumah-tropis',
      recommendedServices: ['software-custom', 'otomasi-workflow', 'pembuatan-website'],
    },
  },

  // 6. CIPUTAT (Kecamatan di Tangsel, Wave 1 Live)
  {
    slug: 'ciputat',
    nameId: 'Ciputat',
    nameEn: 'Ciputat',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kecamatan Ciputat, Tangerang Selatan',
    regionLabelEn: 'Ciputat District, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 1,
    publishAt: '2026-10-29',
    hasServiceAreaPages: false,
    nearbySlugs: ['pamulang', 'tangerang-selatan', 'lebak-bulus', 'pondok-aren', 'bintaro'],
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan dengan kawasan permukiman dan usaha harian warga.',
    factsSummaryEn:
      'A district in South Tangerang City with residential neighborhoods and daily local businesses.',
    metaDescriptionId:
      'Jasa pembuatan website, AI agent WhatsApp, software custom, dan otomasi bisnis di Kecamatan Ciputat, Tangerang Selatan. Solusi sesuai skala bisnis.',
    metaDescriptionEn:
      'Website development, WhatsApp AI agents, custom software, and business automation in Ciputat District, South Tangerang. Websites for your business.',
    quickSummaryId:
      'CHESTAADOTCOM melayani pembuatan website, AI agent WhatsApp, software custom, dan otomasi workflow untuk pelaku usaha di Kecamatan Ciputat, Tangerang Selatan. Dirancang bagi klinik, kafe dan restoran, kos-kosan, bimbel, toko online, maupun kontraktor. Solusi sesuai skala bisnis, sedangkan layanan sistem lainnya dihitung setelah audit gratis 30 menit.',
    quickSummaryEn:
      'CHESTAADOTCOM provides website development, WhatsApp AI agents, custom software, and workflow automation for business owners in Ciputat District, South Tangerang. Built for clinics, cafes and restaurants, boarding houses, tutoring centers, online shops, and contractors. Solutions fit your business scale, with systems quoted after a free audit.',
    cekCepatId: {
      cocokKalau:
        'Usahamu di Kecamatan Ciputat ingin mempermudah pelanggan mengecek layanan lewat HP, menanggapi chat WhatsApp dengan cepat, atau merapikan pembukuan pesanan harian.',
      mulaiDari:
        'Audit gratis 30 menit untuk melihat halaman atau alur kerja yang ada saat ini sebelum kamu memutuskan langkah berikutnya.',
      harga:
        'Solusi terukur sesuai skala bisnis Anda, lainnya dihitung setelah audit gratis sesuai kebutuhan halaman, tool, dan aturan bisnis.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your business in Ciputat District wants to make it easy for customers to check services on mobile, respond quickly on WhatsApp, or organize daily order records.',
      mulaiDari:
        'A free 30-minute audit to inspect your current pages or workflow before you decide on the next step.',
      harga:
        'Solutions are scoped to your business scale, others calculated after the free audit based on pages, tools, and business rules.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Ciputat butuh ini',
    whyNeedHeadingEn: 'Why businesses in Ciputat need this',
    whyNeedParagraphsId: [
      'Ciputat adalah kecamatan di Kota Tangerang Selatan yang memiliki banyak kawasan permukiman serta jalur aktivitas harian warga. Di wilayah Kecamatan Ciputat ini, umumnya berjalan beragam usaha seperti klinik, kafe dan restoran, kos-kosan, bimbel, toko online, jasa profesional, dan kontraktor.',
      'Calon pelanggan di Ciputat biasanya mengandalkan pencarian di HP untuk memeriksa jam buka, rincian harga, serta lokasi usaha sebelum datang atau memesan. Ketika informasi tersebut tersebar di banyak unggahan lama atau belum memiliki halaman web tersendiri, sebagian besar pengunjung umumnya ragu dan menunda menghubungi.',
      'Dalam operasional sehari-hari, pemilik usaha di Ciputat biasanya merangkap banyak peran sekaligus—mulai dari melayani pelanggan hingga mengecek stok dan tagihan. Mengotomatiskan balasan awal WhatsApp dengan AI agent atau menyatukan rekap transaksi di aplikasi web custom membuat waktu tim tidak habis untuk pekerjaan salin-tempel.',
    ],
    whyNeedParagraphsEn: [
      'Ciputat is a district in South Tangerang City with extensive residential neighborhoods and daily commuter activity. Across Ciputat District, businesses commonly include clinics, cafes and restaurants, boarding houses, tutoring centers, online shops, professional services, and contractors.',
      'Prospective customers in Ciputat usually rely on mobile searches to check opening hours, pricing details, and business locations before visiting or ordering. When that information is scattered across old social posts without a dedicated webpage, many visitors hesitate to reach out.',
      'In day-to-day operations, business owners in Ciputat typically wear multiple hats—handling customer chats while checking stock and invoices. Automating initial WhatsApp replies with an AI agent or consolidating transaction logs in a custom web app frees your team from repetitive copy-pasting.',
    ],
    typicalBusinessMixId: [
      'Kafe, restoran, dan usaha kuliner harian di koridor komersial Ciputat',
      'Kos-kosan dan properti sewa di kawasan permukiman Kecamatan Ciputat',
      'Bimbel, kursus, dan klinik kesehatan keluarga yang melayani warga sekitar',
      'Toko online, jasa profesional, dan kontraktor renovasi di wilayah Ciputat',
    ],
    typicalBusinessMixEn: [
      'Cafes, restaurants, and daily food businesses along Ciputat commercial corridors',
      'Boarding houses and rental properties across Ciputat residential neighborhoods',
      'Tutoring centers, courses, and family health clinics serving local residents',
      'Online shops, professional services, and renovation contractors in Ciputat',
    ],
    scenarios: [
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Website menu paket dan pemesanan katering untuk usaha kuliner',
        titleEn: 'Package menu and catering order website for a food business',
        businessTypeId: 'Kafe dan restoran di Ciputat',
        businessTypeEn: 'Cafe and restaurant in Ciputat',
        narrativeId:
          'Pelanggan yang ingin memesan paket nasi kotak atau katering acara keluarga biasanya meminta daftar menu dan harga berulang kali lewat chat. Kami merancang halaman web yang ringan di HP berisi pilihan paket, ketentuan pemesanan, dan tombol WhatsApp yang langsung merangkum pesanan pelanggan.',
        narrativeEn:
          'Customers ordering meal boxes or family event catering usually ask for menu lists and pricing repeatedly in chat. We build a lightweight mobile webpage showing package options, ordering terms, and a WhatsApp button that summarizes their selection.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Penyaringan calon penyewa kos dan penjadwalan lihat kamar',
        titleEn: 'Prospective tenant screening and room viewing scheduler',
        businessTypeId: 'Kos-kosan di Ciputat',
        businessTypeEn: 'Boarding house in Ciputat',
        narrativeId:
          'Pemilik kos sering menerima pesan menanyakan sisa kamar di tengah kesibukan lain. AI agent WhatsApp menjawab ketersediaan tipe kamar, menjelaskan aturan dan tarif bulanan, mencatat jadwal kunjungan calon penyewa ke kalender, dan memberi tahu penjaga kos.',
        narrativeEn:
          'Boarding house owners frequently receive room availability messages while busy with other tasks. A WhatsApp AI agent answers room type availability, explains rules and monthly rates, books viewing times on the calendar, and notifies the caretaker.',
      },
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Aplikasi pencatatan jadwal pengajar dan pembayaran iuran bimbel',
        titleEn: 'Tutor schedule and tuition payment tracker for a tutoring center',
        businessTypeId: 'Bimbel di Kecamatan Ciputat',
        businessTypeEn: 'Tutoring center in Ciputat District',
        narrativeId:
          'Mencocokkan jam mengajar tutor paruh waktu dengan status pembayaran bulanan siswa sering memicu salah hitung jika memakai banyak file terpisah. Kami membangun aplikasi web terpusat agar admin bimbel mencatat kehadiran kelas dan memantau iuran siswa dengan mudah.',
        narrativeEn:
          'Matching part-time tutor hours with student monthly tuition statuses often causes errors when spread across separate files. We build a centralized web app so tutoring admins log class attendance and track tuition payments effortlessly.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi rekap penjualan harian toko online ke laporan keuangan',
        titleEn: 'Automated daily online shop sales sync to financial summaries',
        businessTypeId: 'Toko online di Ciputat',
        businessTypeEn: 'Online shop in Ciputat',
        narrativeId:
          'Setiap malam, admin toko online biasanya merekap pesanan yang sudah lunas satu per satu untuk menghitung omzet harian. Otomasi workflow mengumpulkan data pesanan terkonfirmasi secara otomatis ke tabel laporan harian dan mengirimkan ringkasannya ke WhatsApp pemilik usaha.',
        narrativeEn:
          'Every evening, online shop admins typically tally paid orders one by one to calculate daily revenue. Workflow automation gathers confirmed order data into the daily report sheet automatically and sends a summary to the owner’s WhatsApp.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Ciputat',
    howWeWorkHeadingEn: 'How we work with clients in Ciputat',
    howWeWorkParagraphsId: [
      'Berbasis di BSD, Tangerang Selatan, CHESTAADOTCOM mendampingi pelaku usaha di Kecamatan Ciputat secara online melalui WhatsApp dan video call untuk seluruh tahapan diskusi hingga rilis.',
      'Karena masih berada di dalam Kota Tangerang Selatan, pertemuan tatap muka juga dapat dijadwalkan sesuai kesepakatan apabila dibutuhkan. Empat langkah kerja kami memastikan setiap proyek berjalan terukur.',
    ],
    howWeWorkParagraphsEn: [
      'Based in BSD, South Tangerang, CHESTAADOTCOM supports business owners in Ciputat District online via WhatsApp and video call across every stage from initial discussion to launch.',
      'Because Ciputat is within South Tangerang City, in-person meetings can also be scheduled by agreement when needed. Our four-step process keeps every project predictable.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami membedah kebutuhan website atau kendala operasional harian usahamu di Ciputat sebelum kamu membayar apa pun.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau susunan halaman, aturan balasan AI agent, atau rancangan layar aplikasi sebelum dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun dan diuji langsung di layar HP serta skenario percakapan atau pencatatan nyata.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Halaman atau aplikasi tayang di akun milikmu sendiri, dengan dukungan pemantauan dan perawatan berkala.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We review your website needs or daily operational bottlenecks in Ciputat before you pay anything.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'You review the page layout, AI agent reply rules, or application screen designs before full build begins.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'The system is built and tested directly on mobile screens and practical conversation or logging scenarios.',
      },
      {
        stepNumber: '4',
        title: 'Launch and maintain',
        sentence:
          'Your website or application launches on your own accounts, backed by ongoing monitoring and maintenance.',
      },
    ],
    servicesIntroId:
      'Empat layanan yang dapat kamu gunakan untuk mengembangkan usaha di Kecamatan Ciputat:',
    servicesIntroEn:
      'Four services you can use to streamline and grow your business in Ciputat District:',
    faqsId: [
      {
        question: 'Apakah audit gratis 30 menit mengharuskan saya langsung memesan layanan?',
        answer:
          'Tidak sama sekali. Sesi audit 30 menit bertujuan melihat apakah masalah di usahamu di Ciputat memang cocok diselesaikan dengan website, AI agent, atau otomasi sebelum kamu memutuskan apa pun.',
      },
      {
        question: 'Berapa biaya pembuatan landing page untuk usaha di Ciputat?',
        answer:
          'Landing page sesuai skala bisnis Anda tergantung kompleksitas halaman dan fitur yang dibutuhkan. Untuk AI agent, software custom, dan otomasi workflow, biayanya dihitung setelah audit gratis.',
      },
      {
        question: 'Apakah komunikasi pengerjaan harus selalu tatap muka?',
        answer:
          'Tidak harus. Kerja sehari-hari berlangsung online lewat WhatsApp dan video call supaya praktis, sementara pertemuan tatap muka di area Tangerang Selatan dapat dijadwalkan sesuai kesepakatan.',
      },
    ],
    faqsEn: [
      {
        question: 'Does the free 30-minute audit obligate me to order a service right away?',
        answer:
          'Not at all. The 30-minute audit is designed to check whether your business challenge in Ciputat is genuinely worth solving with a website, AI agent, or automation before you make any decision.',
      },
      {
        question: 'How much does a landing page cost for a business in Ciputat?',
        answer:
          'A landing page is scoped to your scale depending on page and feature complexity. For AI agents, custom software, and workflow automation, pricing is calculated after the free audit.',
      },
      {
        question: 'Does project communication always require in-person meetings?',
        answer:
          'No. Day-to-day work runs online via WhatsApp and video call for convenience, while in-person meetings in the South Tangerang area can be scheduled by agreement.',
      },
    ],
    ctaHeadingId: 'Jadwalkan audit gratis 30 menit untuk usahamu di Ciputat',
    ctaHeadingEn: 'Schedule a free 30-minute audit for your business in Ciputat',
    ctaBodyId:
      'Kirim pesan WhatsApp ke tim kami untuk mendiskusikan kebutuhan website, AI agent, atau sistem kerja usahamu di Ciputat.',
    ctaBodyEn:
      'Send a WhatsApp message to our team to discuss your website, AI agent, or operational system needs in Ciputat.',
  },

  // 7. PONDOK AREN (Kecamatan di Tangsel, Wave 1 Live)
  {
    slug: 'pondok-aren',
    nameId: 'Pondok Aren',
    nameEn: 'Pondok Aren',
    regionGroup: 'tangerang-selatan',
    regionLabelId: 'Kecamatan Pondok Aren, Tangerang Selatan',
    regionLabelEn: 'Pondok Aren District, South Tangerang',
    schemaType: 'AdministrativeArea',
    wave: 1,
    publishAt: '2026-10-29',
    hasServiceAreaPages: false,
    nearbySlugs: ['bintaro', 'jurang-mangu', 'ciputat', 'tangerang-selatan', 'serpong'],
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan yang mencakup kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'A district in South Tangerang City covering residential neighborhoods and commercial corridors.',
    metaDescriptionId:
      'Jasa pembuatan website, AI agent WhatsApp, software custom, dan otomasi bisnis di Pondok Aren, Tangerang Selatan. Solusi B2B & UMKM, audit gratis.',
    metaDescriptionEn:
      'Website development, WhatsApp AI agents, custom software, and business automation in Pondok Aren, South Tangerang. Scoped to scale, free 30-min audit.',
    quickSummaryId:
      'CHESTAADOTCOM melayani pembuatan website, AI agent WhatsApp, software custom, dan otomasi workflow untuk bisnis di Kecamatan Pondok Aren, Tangerang Selatan. Cocok bagi klinik, kafe dan restoran, kontraktor, bimbel, properti, maupun jasa profesional. Solusi sesuai skala bisnis, sedangkan sistem dan otomasi dihitung setelah audit gratis 30 menit.',
    quickSummaryEn:
      'CHESTAADOTCOM provides website development, WhatsApp AI agents, custom software, and workflow automation for businesses in Pondok Aren District, South Tangerang. Built for clinics, cafes and restaurants, contractors, tutoring centers, property agencies, and professional services. Solutions fit your business scale, with systems quoted after a free audit.',
    cekCepatId: {
      cocokKalau:
        'Bisnismu di Kecamatan Pondok Aren ingin punya halaman web yang cepat dibuka di HP, menangani chat reservasi di luar jam kerja, atau merapikan pencatatan tim.',
      mulaiDari:
        'Audit gratis 30 menit untuk memeriksa halaman web atau alur operasional bisnismu sebelum kamu membayar apa pun.',
      harga:
        'Solusi terukur sesuai skala bisnis Anda, lainnya dihitung setelah audit gratis sesuai cakupan halaman, integrasi tool, dan aturan bisnis.',
    },
    cekCepatEn: {
      cocokKalau:
        'Your business in Pondok Aren District wants a fast mobile website, automated after-hours booking chat handling, or cleaner team record-keeping.',
      mulaiDari:
        'A free 30-minute audit to review your current website or operational flow before you pay anything.',
      harga:
        'Solutions are scoped to your business scale, others calculated after the free audit based on page scope, tool integrations, and business rules.',
    },
    whyNeedHeadingId: 'Kenapa bisnis di Pondok Aren butuh ini',
    whyNeedHeadingEn: 'Why businesses in Pondok Aren need this',
    whyNeedParagraphsId: [
      'Pondok Aren adalah kecamatan di Kota Tangerang Selatan yang mencakup kawasan permukiman luas serta koridor komersial yang ramai. Di wilayah Kecamatan Pondok Aren, umumnya beroperasi berbagai klinik, kafe dan restoran, kontraktor, bimbel, toko online, properti, serta jasa profesional.',
      'Warga di Pondok Aren biasanya mencari layanan keluarga maupun kebutuhan rumah tangga melalui ponsel dan membandingkan kejelasan informasi antar penyedia jasa. Jika sebuah usaha belum memiliki halaman web yang merangkum daftar layanan, kisaran harga, serta tombol kontak yang mudah diakses, calon pelanggan umumnya beralih ke penyedia lain yang informasinya lebih siap.',
      'Di sisi pengelolaan harian, banyak usaha di Pondok Aren biasanya masih mengandalkan satu admin WhatsApp untuk menjawab pertanyaan berulang sambil mencatat jadwal ke tabel manual. Menghubungkan AI agent, software custom, atau otomasi workflow membantu menjaga respons tetap sigap dan pencatatan tetap akurat.',
    ],
    whyNeedParagraphsEn: [
      'Pondok Aren is a district in South Tangerang City encompassing broad residential neighborhoods and active commercial corridors. Across Pondok Aren District, businesses commonly include clinics, cafes and restaurants, contractors, tutoring centers, online shops, property agencies, and professional services.',
      'Residents in Pondok Aren typically search for family and household services on their phones and compare how clearly each provider presents its information. When a business lacks a webpage summarizing its services, starting price ranges, and direct contact buttons, prospective customers usually move on to a clearer alternative.',
      'On the daily management side, many businesses in Pondok Aren rely on a single WhatsApp admin to answer repetitive questions while entering schedules into manual sheets. Connecting an AI agent, custom software, or workflow automation keeps responses prompt and records accurate.',
    ],
    typicalBusinessMixId: [
      'Klinik kesehatan, praktik dokter gigi, dan perawatan di kawasan permukiman Pondok Aren',
      'Kafe, restoran, dan usaha kuliner di sepanjang koridor komersial Pondok Aren',
      'Kontraktor renovasi, bengkel interior, dan agen properti lokal',
      'Bimbel, kursus, toko online, dan jasa profesional di wilayah Pondok Aren',
    ],
    typicalBusinessMixEn: [
      'Health clinics, dental practices, and care services across Pondok Aren residential areas',
      'Cafes, restaurants, and food businesses along Pondok Aren commercial corridors',
      'Renovation contractors, interior workshops, and local property agencies',
      'Tutoring centers, courses, online shops, and professional services in Pondok Aren',
    ],
    scenarios: [
      {
        serviceSlug: 'pembuatan-website',
        serviceLabelId: 'Pembuatan Website',
        serviceLabelEn: 'Website Development',
        titleId: 'Halaman jadwal kelas dan pendaftaran uji coba untuk tempat kursus',
        titleEn: 'Class schedule and trial registration page for a course center',
        businessTypeId: 'Bimbel dan kursus di Pondok Aren',
        businessTypeEn: 'Tutoring and course center in Pondok Aren',
        narrativeId:
          'Orang tua yang mencari tempat les atau kursus bagi anaknya di Pondok Aren biasanya ingin mengetahui kelompok usia, jadwal hari belajar, dan biaya pendaftaran sebelum menghubungi. Kami membuat halaman web yang ringan di HP dengan tombol pengajuan kelas uji coba langsung ke WhatsApp.',
        narrativeEn:
          'Parents looking for tutoring or courses for their children in Pondok Aren usually want to check age groups, class days, and registration fees before messaging. We build a lightweight mobile webpage with a direct WhatsApp trial-class booking button.',
      },
      {
        serviceSlug: 'ai-agent',
        serviceLabelId: 'AI Agent',
        serviceLabelEn: 'AI Agent',
        titleId: 'Penanganan tanya jawab layanan dan jadwal survei untuk kontraktor',
        titleEn: 'Service Q&A and site survey scheduling for a contractor',
        businessTypeId: 'Kontraktor di Kecamatan Pondok Aren',
        businessTypeEn: 'Contractor in Pondok Aren District',
        narrativeId:
          'Calon pelanggan yang ingin merenovasi atap, dapur, atau ruangan sering mengirim pesan di malam hari. AI agent WhatsApp mengumpulkan lokasi kelurahan di Pondok Aren, jenis pekerjaan yang dibutuhkan, serta foto kondisi awal, lalu menjadwalkan waktu survei ke kalender tim.',
        narrativeEn:
          'Homeowners planning roof, kitchen, or room renovations often message late in the evening. A WhatsApp AI agent collects the subdistrict location in Pondok Aren, work type, and initial condition photos, then books a survey slot on the team calendar.',
      },
      {
        serviceSlug: 'software-custom',
        serviceLabelId: 'Software Custom',
        serviceLabelEn: 'Custom Software',
        titleId: 'Dashboard riwayat servis dan pengingat perawatan berkala pelanggan',
        titleEn: 'Service history and periodic maintenance reminder dashboard',
        businessTypeId: 'Jasa perawatan dan servis di Pondok Aren',
        businessTypeEn: 'Maintenance and repair service in Pondok Aren',
        narrativeId:
          'Usaha jasa perawatan rumah tangga sering kehilangan pesanan berulang karena riwayat servis pelanggan hanya tersimpan di nota kertas. Kami membangun aplikasi web untuk mencatat tanggal pengerjaan tiap rumah, teknisi yang bertugas, dan daftar pelanggan yang sudah waktunya dihubungi kembali.',
        narrativeEn:
          'Home maintenance businesses often miss repeat orders because customer service histories sit only on paper receipts. We build a web app to log service dates per household, assigned technicians, and a list of customers due for periodic maintenance.',
      },
      {
        serviceSlug: 'otomasi-workflow',
        serviceLabelId: 'Otomasi Workflow',
        serviceLabelEn: 'Workflow Automation',
        titleId: 'Otomasi konfirmasi booking klinik dan rekap pembayaran harian',
        titleEn: 'Automated clinic booking confirmation and daily payment summary',
        businessTypeId: 'Klinik di Pondok Aren',
        businessTypeEn: 'Clinic in Pondok Aren',
        narrativeId:
          'Setiap kali resepsionis menginput jadwal pasien baru, otomasi workflow langsung mengirimkan pesan konfirmasi beserta petunjuk lokasi via WhatsApp, menandai slot kalender dokter, dan menyusun rekap kunjungan harian secara otomatis di sore hari.',
        narrativeEn:
          'Whenever the front desk enters a new patient appointment, workflow automation sends a WhatsApp confirmation with location directions, marks the doctor’s calendar slot, and compiles a daily visit summary automatically each evening.',
      },
    ],
    howWeWorkHeadingId: 'Cara kami bekerja dengan klien di Pondok Aren',
    howWeWorkHeadingEn: 'How we work with clients in Pondok Aren',
    howWeWorkParagraphsId: [
      'CHESTAADOTCOM berbasis di BSD, Tangerang Selatan. Seluruh proses koordinasi harian bersama pelaku usaha di Kecamatan Pondok Aren dilakukan secara online lewat WhatsApp dan video call agar ringkas dan hemat waktu.',
      'Pertemuan tatap muka di area Pondok Aren maupun Tangerang Selatan juga bisa dijadwalkan sesuai kesepakatan bersama. Kami menjalankan setiap proyek melalui empat langkah kerja berikut.',
    ],
    howWeWorkParagraphsEn: [
      'CHESTAADOTCOM is based in BSD, South Tangerang. All daily coordination with business owners in Pondok Aren District takes place online via WhatsApp and video call to keep things fast and convenient.',
      'In-person meetings in Pondok Aren or across South Tangerang can also be scheduled by agreement. We run every project through four structured steps.',
    ],
    processStepsId: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memeriksa kebutuhan halaman web atau alur operasional bisnismu di Pondok Aren sebelum kamu membayar apa pun.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau rancangan struktur halaman, aturan tindakan AI agent, atau layar aplikasi sebelum dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Sistem dibangun dan diuji langsung pada perangkat HP serta skenario kerja harian timmu.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Halaman atau aplikasi tayang di atas domain serta akun milikmu sendiri, disertai opsi pemantauan berkala.',
      },
    ],
    processStepsEn: [
      {
        stepNumber: '1',
        title: 'Free audit (30 minutes)',
        sentence:
          'We review your website or operational workflow needs in Pondok Aren before you pay anything.',
      },
      {
        stepNumber: '2',
        title: 'Design and prototype',
        sentence:
          'You review the page structure, AI agent action rules, or app screens before full development starts.',
      },
      {
        stepNumber: '3',
        title: 'Build and test',
        sentence:
          'The system is built and tested directly on mobile devices and your team’s daily scenarios.',
      },
      {
        stepNumber: '4',
        title: 'Launch and maintain',
        sentence:
          'Your website or app launches on your own domain and accounts, with optional ongoing monitoring.',
      },
    ],
    servicesIntroId:
      'Empat layanan yang dapat dipilih sesuai kebutuhan bisnismu di Kecamatan Pondok Aren:',
    servicesIntroEn:
      'Four services you can choose based on your business needs in Pondok Aren District:',
    faqsId: [
      {
        question: 'Apakah tim CHESTAADOTCOM melayani kelurahan-kelurahan di dalam Kecamatan Pondok Aren?',
        answer:
          'Ya, kami melayani seluruh wilayah Kecamatan Pondok Aren—termasuk Jurang Mangu dan kawasan sekitarnya—baik secara online lewat WhatsApp dan video call maupun tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      },
      {
        question: 'Berapa biaya awal untuk membuat website usaha di Pondok Aren?',
        answer:
          'Pembuatan website dihitung sesuai skala bisnis tergantung kompleksitas halaman dan fitur. Layanan AI agent, software custom, dan otomasi workflow dihitung setelah audit gratis 30 menit.',
      },
      {
        question: 'Apakah data pelanggan yang masuk lewat website atau AI agent aman?',
        answer:
          'Data pelanggan sepenuhnya menjadi milik bisnismu dan disimpan di akun atau database atas namamu sendiri. Akses kami hanya digunakan selama pembangunan dan perawatan, lalu dicabut saat kontrak berakhir.',
      },
    ],
    faqsEn: [
      {
        question: 'Does CHESTAADOTCOM serve subdistricts across Pondok Aren District?',
        answer:
          'Yes, we serve all of Pondok Aren District—including Jurang Mangu and surrounding neighborhoods—both online via WhatsApp and video call and in person in the South Tangerang area by agreement.',
      },
      {
        question: 'What is the starting cost for a business website in Pondok Aren?',
        answer:
          'Website development is scoped to your scale depending on page and feature complexity. AI agents, custom software, and workflow automation are quoted after the free 30-minute audit.',
      },
      {
        question: 'Is customer data collected through the website or AI agent kept secure?',
        answer:
          'Customer data belongs entirely to your business and is stored in accounts or databases under your own name. Our access is used strictly during build and maintenance, and revoked when the contract ends.',
      },
    ],
    ctaHeadingId: 'Mulai dengan audit gratis 30 menit untuk bisnismu di Pondok Aren',
    ctaHeadingEn: 'Start with a free 30-minute audit for your business in Pondok Aren',
    ctaBodyId:
      'Hubungi kami lewat WhatsApp untuk memetakan kebutuhan website, AI agent, atau sistem kerja usahamu di Pondok Aren.',
    ctaBodyEn:
      'Message us on WhatsApp to map out your website, AI agent, or operational system needs in Pondok Aren.',
  },
];
