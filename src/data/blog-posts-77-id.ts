import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const META_WA_AUDIT_CTA_URL_ID = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Halo Chesta & Zeeshan, saya baru membaca panduan aturan AI WhatsApp Business API 2026 di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengecek alur AI Agent WhatsApp bisnis kami agar aman dan sesuai aturan Meta.',
  },
  'id'
);

export const BLOG_POSTS_77_ID_RAW: RawBlogPostInput[] = [
  {
    slug: 'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
    alternateSlug: 'meta-whatsapp-business-api-ai-provider-policy-2026-safe-sop',
    locale: 'id',
    clusterId: 'agentic-ai',
    title: 'Aturan AI WhatsApp Business API 2026: Mana yang Boleh & Aman?',
    seoTitle: 'Aturan AI WhatsApp Business API 2026: Aman? | chestaadotcom',
    primaryKeyword: 'aturan meta ai whatsapp business api 2026',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Diagram gerbang kepatuhan aturan AI Providers Meta WhatsApp Business API 2026 dengan AI Agent terkunci SOP dan human-in-the-loop chestaadotcom.',
    keyPoints: [
      'Bagian AI Providers pada ketentuan resmi WhatsApp Business Platform (efektif 15 Januari 2026 dan ditegakkan lebih ketat pada Desember 2026) melarang asisten AI umum (general-purpose) sebagai produk utama, bukan bisnis yang memakai AI untuk melayani pelanggannya sendiri.',
      'Di Indonesia tidak ada pengecualian regulasi seperti investigasi otoritas persaingan usaha di sebagian wilayah Eropa dan Inggris, sehingga akun bisnis lokal wajib mematuhi ketentuan standar Meta termasuk larangan melatih model AI pihak ketiga dari data percakapan WhatsApp.',
      'Arsitektur AI Agent WhatsApp yang aman membutuhkan tujuh fondasi: terkunci SOP (SOP-Locked), jalur eskalasi human-in-the-loop, WhatsApp Business Platform resmi, larangan tertulis pelatihan model umum, validasi skema aksi alat, log audit transparan, dan kepemilikan aset 100% di tangan perusahaan.',
    ],
    sources: [
      {
        title: 'WhatsApp Business Platform — Meta for Developers',
        url: 'https://developers.facebook.com/docs/whatsapp/',
        note: 'Dokumentasi resmi Meta mengenai WhatsApp Cloud API, jendela layanan pelanggan 24 jam, dan kebijakan kepatuhan pengiriman pesan bisnis.',
      },
      {
        title: 'New Pricing Policy for AI Providers on WhatsApp Business Platform — Meta for Developers',
        url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers',
        note: 'Dokumentasi resmi Meta mengenai definisi AI Providers pada pembaruan ketentuan 15 Januari 2026 dan batasan asisten AI umum.',
      },
      {
        title: 'OWASP Top 10 for Large Language Model Applications',
        url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/',
        note: 'Standar keamanan internasional untuk mitigasi prompt injection, validasi output, dan isolasi data pada sistem AI produksi.',
      },
      {
        title: 'OWASP Top 10 Web Application Security Risks',
        url: 'https://owasp.org/www-project-top-ten/',
        note: 'Panduan resmi OWASP mengenai validasi input, otorisasi sisi server, dan pembatasan hak akses sistem.',
      },
    ],
    links: {
      service: '/id/jasa/ai-agent',
      area: '/id/area/bsd-city',
      caseStudy: '/id/portfolio/rumah-tropis',
      posts: [
        '/id/blog/agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b',
        '/id/blog/whatsapp-business-app-vs-api-untuk-bisnis',
        '/id/blog/human-handoff-ai-agent-kapan-serahkan-ke-manusia',
      ],
    },
    excerpt:
      'Aturan bagian AI Providers Meta di WhatsApp Business API tidak melarang bisnis memakai AI untuk melayani pelanggannya sendiri. Simak batasan fungsi dan 7 checklist arsitektur aman.',
    metaDescription:
      'Aturan Meta soal general-purpose AI di WhatsApp Business API berlaku sejak Januari 2026 dan kini ditegakkan. Cek batasannya & syarat arsitektur AI aman.',
    category: 'Agentic AI & WhatsApp',
    categorySlug: 'agentic-ai',
    tags: [
      'aturan meta ai whatsapp 2026',
      'whatsapp business api',
      'ai providers meta',
      'ai agent whatsapp aman sop',
      'human in the loop',
      'tangerang selatan',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-77-meta-wa-ai-policy-2026',
    cover: SITE_IMAGES.clusterAgenticAi.src,
    coverAlt:
      'Diagram gerbang kepatuhan aturan AI Providers Meta WhatsApp Business API 2026 dengan AI Agent terkunci SOP dan human handover',
    beforeIntroSnapshot:
      '**Ringkasan Eksekutif (AEO Direct Answer):** Aturan bagian AI Providers pada ketentuan resmi WhatsApp Business Platform tidak melarang bisnis memakai AI untuk melayani pelanggannya sendiri. Kebijakan yang mulai berlaku sejak 15 Januari 2026 dan diperketat penegakannya pada Desember 2026 ini menyasar asisten AI umum (*general-purpose*, "tanya apa saja") yang menjadi produk utama. Untuk bisnis di Indonesia, AI Agent WhatsApp tetap aman selama berfungsi sebagai pendukung layanan bisnis sendiri, terkunci SOP, dan dilengkapi *human-in-the-loop*.',
    founderNote: {
      author: 'zeeshan',
      title: 'Catatan Tinjauan Operasional · Zeeshan (Co-Founder, Operasional & Client Success)',
      text: 'Dari sudut pandang operasional dan keberlangsungan nomor WhatsApp bisnis utama, risiko terbesar justru datang dari skrip tidak resmi dan vendor bot serba bisa tanpa batasan SOP. Sebelum membangun otomasi apa pun, pastikan alur eskalasi ke staf manusia dan klausul kepemilikan data dikunci secara tertulis sejak hari pertama.',
    },
    content: [
      {
        type: 'ul',
        title: 'Poin Utama',
        items: [
          'Ketentuan AI Providers Meta mulai berlaku 15 Januari 2026 dan diperketat penegakannya pada Desember 2026 khusus terhadap asisten AI umum ("tanya apa saja") sebagai produk utama, bukan AI layanan pelanggan milik bisnis sendiri.',
          'Selain batasan fungsi utama vs pendukung, Meta juga melarang data percakapan WhatsApp Business Platform dipakai untuk melatih atau menyempurnakan model AI umum pihak ketiga.',
          'Bisnis di Indonesia tunduk penuh pada ketentuan standar Meta; keamanan akun bergantung pada penggunaan WhatsApp Business Platform resmi, arsitektur terkunci SOP (*SOP-Locked*), *human-in-the-loop*, dan kepemilikan aset 100% di tangan perusahaan.',
        ],
      },
      {
        type: 'h2',
        id: 'kronologi-aturan-ai-providers-whatsapp-business-api',
        text: 'Kronologi Aturan AI Providers di WhatsApp Business API',
      },
      {
        type: 'paragraph',
        text: 'Sepanjang akhir 2026, banyak pemilik bisnis dan tim operasional di Indonesia resah mendengar kabar bahwa Meta memblokir chatbot AI di WhatsApp. Kebingungan ini muncul karena banyak pembahasan di media sosial menyamaratakan seluruh jenis bot tanpa membedakan fungsi utamanya.',
      },
      {
        type: 'paragraph',
        text: 'Berdasarkan dokumentasi resmi [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers) dan ketentuan WhatsApp Business Solution, penerapannya berjalan bertahap:',
      },
      {
        type: 'ol',
        items: [
          '**Oktober 2025:** Meta menambahkan bagian khusus "AI Providers" ke ketentuan WhatsApp Business Solution, yang langsung berlaku bagi akun baru.',
          '**15 Januari 2026:** Ketentuan tersebut resmi berlaku penuh untuk seluruh akun WhatsApp Business API yang sudah ada, dengan pengecualian hanya di wilayah yang mewajibkan Meta secara hukum untuk mengizinkan penyedia AI rival.',
          '**Desember 2026:** Gelombang penegakan aturan berjalan lebih ketat terhadap asisten AI umum dan personal pihak ketiga, sekaligus memicu penyelidikan regulator persaingan usaha di beberapa negara seperti Inggris (CMA).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Artinya, dinamika Desember 2026 bukanlah aturan dadakan yang melarang teknologi AI di layanan pelanggan, melainkan penegakan batas tegas terhadap asisten AI serba bisa yang menumpang di infrastruktur WhatsApp.',
      },
      {
        type: 'h2',
        id: 'batas-aturan-fungsi-utama-vs-fungsi-pendukung',
        text: 'Membedah Batas Aturan: Fungsi Utama (Dilarang) vs Fungsi Pendukung (Diizinkan)',
      },
      {
        type: 'paragraph',
        text: 'Inti aturan bagian AI Providers terletak pada tujuan utama layanan yang diberikan ke pengguna akhir. Meta melarang penyedia atau pengembang LLM maupun asisten AI generatif mengakses WhatsApp Business Platform apabila teknologi AI umum tersebut ditawarkan sebagai produk utama (*primary functionality*), bukan fungsi pendukung (*incidental* atau *ancillary*).',
      },
      {
        type: 'paragraph',
        text: 'Selain itu, Meta juga menerapkan aturan data yang ketat: data percakapan dari WhatsApp Business Platform tidak boleh dipakai untuk melatih atau menyempurnakan model AI umum pihak ketiga.',
      },
      {
        type: 'paragraph',
        text: 'Berikut perbandingan konkret untuk operasional bisnis di Indonesia:',
      },
      {
        type: 'table',
        caption: 'Klasifikasi fungsi AI di WhatsApp Business Platform untuk operasional bisnis di Indonesia',
        headers: [
          'Skenario Penggunaan di WhatsApp',
          'Klasifikasi Fungsi',
          'Status di Indonesia',
          'Contoh Konkret di Lapangan',
        ],
        rows: [
          [
            'Asisten AI Serba Bisa ("Tanya Apa Saja")',
            'Produk Utama (Primary)',
            'Dilarang',
            'Bot WA yang menjual akses chat AI umum tanpa konteks produk atau layanan bisnis tertentu.',
          ],
          [
            'AI Agent Klinik (Booking & Info Layanan)',
            'Pendukung (Incidental)',
            'Diizinkan',
            'Asisten WA klinik gigi/estetika yang menjawab syarat perawatan sesuai SOP, mengatur jadwal, dan meneruskan pertanyaan medis ke staf klinik.',
          ],
          [
            'AI Agent Properti & Kualifikasi Prospek',
            'Pendukung (Incidental)',
            'Diizinkan',
            'Asisten WA developer/agen properti yang menyaring kebutuhan prospek iklan Meta Ads, mengirim katalog unit resmi, dan menjadwalkan survei.',
          ],
          [
            'AI Agent CS Order, F&B & Logistik',
            'Pendukung (Incidental)',
            'Diizinkan',
            'Asisten WA yang mengecek status pesanan, mencatat reservasi atau pesanan katering, dan merangkum komplain untuk ditindaklanjuti admin.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Kesalahpahaman paling umum adalah anggapan bahwa semua sistem yang menggunakan LLM di belakang layar otomatis melanggar aturan. Faktanya, fokus Meta ada pada jenis layanan yang ditawarkan kepada pengguna akhir serta kepatuhan pengelolaan data percakapan. Perbedaan pola kerja ini juga kami bahas mendalam pada panduan [Agentic AI vs Chatbot FAQ untuk WhatsApp Operasional B2B](/id/blog/agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b).',
      },
      {
        type: 'h2',
        id: 'posisi-bisnis-indonesia-dan-risiko-bot-generik',
        text: 'Posisi Bisnis di Indonesia dan Risiko Memakai Bot Generik',
      },
      {
        type: 'paragraph',
        text: 'Di beberapa yurisdiksi seperti Inggris dan wilayah Eropa tertentu, otoritas persaingan usaha sempat mengintervensi agar Meta memberi pengecualian bagi agen AI rival. Untuk Indonesia, tidak ada pengecualian regulasi semacam itu sehingga bisnis lokal tunduk penuh pada ketentuan standar Meta.',
      },
      {
        type: 'paragraph',
        text: 'Bagi UMKM menengah dan perusahaan B2B di Indonesia, risiko terbesar muncul jika operasional masih bergantung pada vendor bot generik atau gateway tidak resmi:',
      },
      {
        type: 'ol',
        items: [
          '**Penangguhan akun WhatsApp Business:** Nomor bisnis utama yang sudah dikenal pelanggan berisiko diblokir jika sistem melanggar ketentuan platform atau berjalan lewat jalur tidak resmi.',
          '**Terputusnya riwayat opt-in dan layanan pelanggan:** Suspensi akun membuat admin kehilangan konteks percakapan prospek aktif dan harus mengulang proses verifikasi.',
          '**Pelanggaran kerahasiaan data pelanggan:** Vendor chatbot murah sering kali tidak memberikan jaminan tertulis bahwa data chat pelanggan tidak dipakai melatih model AI pihak ketiga.',
          '**Ketergantungan penuh pada vendor (vendor lock-in):** Jika layanan pihak ketiga terhenti akibat penegakan kebijakan platform, perusahaan kehilangan alur kerja apabila infrastruktur tidak dimiliki sendiri.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Catatan Kepatuhan Data & Jalur Resmi',
        text: 'Pastikan kontrak teknis vendor maupun integrasi internal Anda secara eksplisit melarang penggunaan data percakapan WhatsApp pelanggan untuk melatih model AI pihak ketiga, dan selalu jalankan otomasi melalui WhatsApp Business Platform resmi (Cloud API), bukan skrip WhatsApp Web tidak resmi.',
      },
      {
        type: 'h2',
        id: 'tujuh-checklist-arsitektur-aman-ai-agent-whatsapp',
        text: '7 Checklist Arsitektur Aman agar AI Agent WhatsApp Patuh Aturan Meta',
      },
      {
        type: 'paragraph',
        text: 'Jika bisnis Anda sedang merancang atau mengevaluasi [Jasa AI Agent WhatsApp](/id/jasa/ai-agent) di Indonesia, pastikan arsitektur sistem dan kontrak teknisnya memenuhi tujuh syarat berikut:',
      },
      {
        type: 'ol',
        items: [
          '**Terkunci ketat pada SOP bisnis (SOP-Locked):** Prompt sistem, basis pengetahuan, dan daftar alat hanya mencakup layanan, katalog, dan prosedur resmi bisnis Anda, serta secara tegas menolak permintaan umum di luar domain bisnis.',
          '**Jalur eskalasi jelas ke staf manusia (Human-in-the-Loop):** Tersedia titik henti otomatis dan serah terima cepat ke admin manusia untuk keluhan, negosiasi khusus, atau kasus di luar SOP.',
          '**Berjalan di atas WhatsApp Business Platform resmi:** Mematuhi aturan opt-in pelanggan dan jendela layanan 24 jam (*24-hour customer service window*).',
          '**Jaminan tertulis data tidak dipakai melatih model umum:** Data percakapan hanya digunakan untuk layanan internal bisnis Anda.',
          '**Validasi input dan pembatasan akses alat:** Pencatatan ke kalender, spreadsheet, database, atau dokumen berjalan melalui validasi skema ketat untuk mencegah kesalahan data.',
          '**Log audit percakapan yang transparan:** Manajemen dapat meninjau riwayat interaksi, sumber rujukan SOP, dan titik eskalasi kapan saja.',
          '**Kepemilikan aset penuh di tangan perusahaan:** Nomor WhatsApp Business, domain, server, kode, dan database pelanggan terdaftar atas nama bisnis Anda.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Untuk membedah perbedaan struktur biaya dan batasan teknis antara pola bot menu SaaS dan arsitektur custom, baca juga halaman [Perbandingan AI Agent Custom vs Chatbot WA](/id/perbandingan/ai-agent-vs-chatbot-wa). Untuk melihat bagaimana sistem percakapan ini tersambung ke pencatatan dan alur kerja belakang layar, Anda juga dapat meninjau layanan [Jasa Otomasi Workflow](/id/jasa/otomasi-workflow).',
      },
      {
        type: 'h2',
        id: 'pendekatan-chestaadotcom-audit-30-menit',
        text: 'Pendekatan chestaadotcom: Bangun Sistem Aman Lewat Audit 30 Menit',
      },
      {
        type: 'paragraph',
        text: 'Di chestaadotcom, kami merancang AI Agent WhatsApp sebagai pekerja pendukung operasional yang dikunci pada SOP resmi bisnis Anda dan dilengkapi kendali *human-in-the-loop*. Seluruh domain, infrastruktur, dan database pelanggan menjadi milik bisnis Anda sepenuhnya tanpa biaya lisensi per-user.',
      },
      {
        type: 'paragraph',
        text: 'Sebelum menulis satu baris kode pun, dua pendiri kami, **Chesta Azka** (arsitektur dan teknologi) bersama **Zeeshan** (operasional dan client success), membantu membedah alur WhatsApp bisnis Anda melalui sesi Audit Gratis 30 Menit (online maupun tatap muka di area [BSD City](/id/area/bsd-city) dan Tangerang Selatan). Ruang lingkup dan estimasi pengerjaan disusun transparan setelah sesi audit selesai, dengan skema DP 50% dan pelunasan 50% sebelum serah terima.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Jadwalkan Audit Gratis 30 Menit via WhatsApp',
        text: `Ingin memastikan alur AI Agent WhatsApp bisnis Anda aman dari penangguhan akun dan patuh ketentuan Meta 2026? [Jadwalkan Audit Gratis 30 Menit via WhatsApp (+62 821-2544-7232)](${META_WA_AUDIT_CTA_URL_ID}) langsung bersama Chesta Azka dan Zeeshan.`,
      },
    ],
    conclusion: [
      'Penegakan bagian AI Providers pada ketentuan resmi WhatsApp Business Platform sepanjang 2026 menjadi pengingat penting bagi bisnis di Indonesia: bangun AI Agent WhatsApp sebagai alat pendukung layanan bisnis sendiri yang terkunci SOP, berjalan di jalur API resmi Meta, memiliki jalur *human-in-the-loop*, dan menjaga kepemilikan penuh atas data serta infrastruktur perusahaan Anda.',
    ],
    serviceLink: {
      slug: 'ai-agent',
      title: 'Jasa AI Agent WhatsApp Terkunci SOP & Human-in-the-Loop',
      description:
        'Solusi Terukur Sesuai Skala Bisnis: AI Agent WhatsApp resmi di Meta Cloud API yang terkunci SOP bisnis Anda, dilengkapi human handover, dan 100% kepemilikan aset tanpa biaya per-user.',
      href: '/id/jasa/ai-agent',
      label: 'Lihat Layanan AI Agent',
    },
    faq: [
      {
        question:
          'Apakah chatbot AI WhatsApp untuk CS bisnis saya masih boleh setelah aturan Meta 2026?',
        answer:
          'Masih diperbolehkan. Aturan AI Providers Meta menyasar asisten AI umum (general-purpose) yang menjadi produk utama. Bisnis yang memakai AI sebagai fungsi pendukung untuk melayani pelanggannya sendiri, seperti CS, booking, dan informasi pesanan, tetap diizinkan.',
      },
      {
        question:
          'Apa bedanya general-purpose AI assistant yang dilarang dengan AI agent untuk booking atau order bisnis sendiri?',
        answer:
          'General-purpose AI assistant memungkinkan pengguna menanyakan topik bebas apa saja layaknya aplikasi chat AI umum. Sebaliknya, AI agent untuk booking atau order dikunci khusus pada konteks bisnis Anda (jadwal layanan, katalog, status pesanan, dan SOP resmi).',
      },
      {
        question:
          'Apakah nomor WhatsApp Business saya bisa diblokir kalau pakai bot dari vendor generik?',
        answer:
          'Risikonya tinggi jika vendor menawarkan pola bot "tanya apa saja", menggunakan gateway tidak resmi, melanggar aturan opt-in atau jendela 24 jam, atau memanfaatkan data percakapan untuk melatih model AI pihak ketiga.',
      },
      {
        question:
          'Bagaimana cara membangun AI Agent WhatsApp yang patuh aturan Meta dan memiliki human handover?',
        answer:
          'Gunakan WhatsApp Business Platform resmi, kunci basis pengetahuan dan prompt ketat pada SOP bisnis Anda, terapkan validasi untuk setiap aksi ke database atau kalender, serta sediakan jalur eskalasi otomatis ke staf admin manusia untuk kasus sensitif.',
      },
      {
        question:
          'Apa yang harus dicek di kontrak vendor chatbot WhatsApp supaya akun tidak terkena penangguhan?',
        answer:
          'Periksa empat hal utama: penggunaan WhatsApp Business Platform resmi, larangan tertulis penggunaan data percakapan untuk melatih model AI umum, ruang lingkup fungsi bot yang jelas bersifat pendukung layanan bisnis Anda, serta kepemilikan penuh atas nomor dan database di tangan perusahaan Anda.',
      },
    ],
    relatedSlugs: [
      'agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b',
      'whatsapp-business-app-vs-api-untuk-bisnis',
      'human-handoff-ai-agent-kapan-serahkan-ke-manusia',
    ],
  },
];
