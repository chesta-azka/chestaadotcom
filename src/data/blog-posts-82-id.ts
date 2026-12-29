import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const AUDIT_WA_URL_82_ID = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Halo Chesta & Zeeshan, saya membaca panduan AI Agent properti untuk prospek Meta Ads di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengoptimalkan landing page dan kualifikasi prospek WhatsApp proyek kami.',
  },
  'id'
);

export const BLOG_POSTS_82_ID_RAW: RawBlogPostInput[] = [
  {
    slug: 'ai-agent-developer-agen-properti-meta-ads',
    alternateSlug: 'ai-agent-property-developers-meta-ads-leads',
    locale: 'id',
    clusterId: 'agentic-ai',
    blogFilterGroup: 'solusi-industri',
    title:
      'Cara Developer dan Agen Properti Menyaring Prospek Iklan Meta Ads Otomatis dengan AI Agent',
    seoTitle: 'AI Agent Properti untuk Prospek Meta Ads | chestaadotcom',
    primaryKeyword: 'ai agent properti meta ads',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Alur akuisisi prospek properti dari iklan Meta Ads ke landing page di bawah 2 detik lalu ke AI Agent WhatsApp untuk kualifikasi lokasi, budget, KPR, dan penjadwalan survei lokasi.',
    directAnswer:
      'Developer dan agen properti menutup kebocoran iklan Meta Ads dengan memadukan landing page katalog cepat di bawah 2 detik dan AI Agent WhatsApp 24 jam. Begitu prospek mengirim pesan, AI Agent otomatis menyaring preferensi kawasan, tipe unit, kisaran anggaran, dan rencana pembayaran (tunai atau KPR), mengirim brosur unit yang relevan, lalu menjadwalkan survei lokasi langsung untuk tim sales.',
    keyPoints: [
      'Kebocoran anggaran iklan Meta Ads properti umumnya terjadi di dua titik: landing page galeri foto yang lambat dibuka di jaringan seluler serta chat prospek malam hari yang baru dibalas sales keesokan paginya.',
      'AI Agent WhatsApp terkunci SOP membantu menyaring prospek dingin dari pembeli serius secara sopan melalui pertanyaan terstruktur (lokasi incaran, tipe hunian, rentang anggaran, rencana KPR, dan waktu survei).',
      'Tim sales properti menerima ringkasan prospek yang sudah terkualifikasi dan terhubung ke jadwal survei lokasi, sehingga waktu tenaga penjualan terfokus pada negosiasi dan pendampingan kunjungan.',
    ],
    sources: [
      {
        title: 'Core Web Vitals & Mobile Loading Guidance — web.dev',
        url: 'https://web.dev/articles/vitals',
        note: 'Dokumentasi teknis Google mengenai pengaruh waktu muat halaman (LCP) terhadap tingkat pentalan pengunjung iklan di perangkat seluler.',
      },
      {
        title: 'WhatsApp Business Platform — Meta for Developers',
        url: 'https://developers.facebook.com/docs/whatsapp/',
        note: 'Dokumentasi resmi Meta untuk integrasi Click-to-WhatsApp Ads dan pengelolaan pesan pelanggan di atas WhatsApp Cloud API.',
      },
    ],
    links: {
      service: '/id/jasa/ai-agent',
      area: '/id/area/bsd-city',
      caseStudy: '/id/portfolio/rumah-tropis',
      posts: [
        '/id/blog/aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
        '/id/blog/ai-agent-whatsapp-vs-chatbot-faq-bisnis',
        '/id/blog/kenapa-landing-page-lambat-bikin-iklan-boncos',
      ],
    },
    excerpt:
      'Tutup kebocoran iklan Meta Ads properti dengan perpaduan landing page cepat di bawah 2 detik dan AI Agent WhatsApp 24 jam yang menyaring kriteria unit, KPR, dan jadwal survei.',
    metaDescription:
      'Cara developer dan agen properti menutup kebocoran iklan Meta Ads memakai web di bawah 2 detik dan AI Agent WhatsApp untuk kualifikasi prospek dan survei.',
    category: 'Solusi Industri',
    categorySlug: 'agentic-ai',
    tags: [
      'ai agent properti',
      'kualifikasi prospek meta ads',
      'otomasi whatsapp developer properti',
      'landing page properti cepat',
      'jadwal survei lokasi otomatis',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-82-ai-agent-properti-meta-ads',
    cover: SITE_IMAGES.clusterAgenticAi.src,
    coverAlt:
      'Diagram alur konversi iklan Meta Ads properti dari landing page cepat sub-2 detik menuju kualifikasi prospek AI Agent WhatsApp dan jadwal survei',
    founderNote: {
      author: 'zeeshan',
      title: 'Catatan Operasional · Zeeshan (Co-Founder, Operasional & Client Success)',
      text: 'Pada kampanye properti di koridor BSD, Serpong, Bintaro, hingga Jakarta Selatan, masalah utamanya jarang pada jumlah klik iklan, melainkan ketimpangan antara kecepatan respons dan kedalaman penyaringan. Tanpa sistem penyaringan otomatis, tenaga sales kelelahan mengirim PDF brosur satu per satu ke prospek yang belum jelas lokasinya, sementara pembeli siap survei menunggu terlalu lama.',
    },
    content: [
      {
        type: 'ul',
        title: 'Poin Utama',
        items: [
          'Kinerja iklan properti bergantung pada dua mata rantai berurutan: kecepatan muat katalog di ponsel (<2 detik) dan kecepatan penyaringan prospek di WhatsApp (<1 menit, 24 jam).',
          'AI Agent properti menyaring lokasi pilihan, tipe unit, kisaran anggaran, serta kesiapan skema pembayaran sebelum menjadwalkan kunjungan show unit.',
          'Tenaga sales manusia tetap memegang tahap negosiasi, simulasi KPR lanjutan, dan pendampingan survei lapangan dengan konteks prospek yang sudah rapi.',
        ],
      },
      {
        type: 'h2',
        id: 'masalah-lapangan-dua-kebocoran-utama-iklan-meta-ads-properti',
        text: 'Masalah Lapangan: Dua Titik Kebocoran Iklan Meta Ads Developer dan Agen Properti',
      },
      {
        type: 'paragraph',
        text: 'Developer perumahan, pengelola klaster hunian, dan kantor agen properti di koridor Tangerang Selatan maupun Jabodetabek mengandalkan Meta Ads dan Google Ads untuk menjaring calon pembeli baru setiap hari. Sayangnya, tingginya biaya per klik sering tidak berbanding lurus dengan jumlah kunjungan survei lokasi (*site visit*).',
      },
      {
        type: 'paragraph',
        text: 'Jika dibedah dari sisi teknis dan alur sales, kebocoran tersebut hampir selalu terkonsentrasi di dua titik:',
      },
      {
        type: 'ol',
        items: [
          '**Kebocoran pertama di landing page katalog:** Banyak situs proyek properti menumpuk foto render 3D resolusi mentah dan skrip berat sehingga membutuhkan 5 hingga 9 detik untuk terbuka di browser internal Instagram atau Facebook. Sebagian besar calon pembeli menutup halaman bahkan sebelum melihat denah unit.',
          '**Kebocoran kedua di inbox WhatsApp sales:** Calon pembeli properti umumnya berselancar melihat iklan saat jam istirahat atau malam hari (pukul 20.00–23.00). Ketika pesan "Minta info pricelist & brosur" baru dibalas 12 jam kemudian, antusiasme sudah turun atau prospek telah menghubungi proyek kompetitor. Di sisi lain, jika sales membalas manual ratusan chat umum setiap minggu, banyak waktu terbuang hanya untuk mengirim brosur berulang kali tanpa mengetahui apakah prospek serius ingin survei.',
        ],
      },
      {
        type: 'h2',
        id: 'bedah-arsitektur-web-cepat-dan-ai-agent-kualifikasi-properti',
        text: 'Bedah Arsitektur: Sinergi Web Katalog <2 Detik + AI Agent WhatsApp 24 Jam',
      },
      {
        type: 'paragraph',
        text: 'Untuk menutup kedua kebocoran tersebut sekaligus, pendekatan [Solusi AI Agent Properti & Developer](/id/industri/properti-developer) menggabungkan optimasi kecepatan halaman depan dengan alur penyaringan percakapan terkunci SOP:',
      },
      {
        type: 'ol',
        items: [
          '**Tahap 1 — Landing page katalog visual cepat (<2 detik di seluler):** Melalui standar rekayasa [Jasa Pembuatan Website](/id/jasa/pembuatan-website), foto arsitektur dan denah unit dikompresi ke format modern, dimuat adaptif, dan disajikan statis tanpa bloat plugin. Pada studi kasus [Rumah Tropis](/id/portfolio/rumah-tropis), pendekatan ini menjaga katalog visual beresolusi tajam tetap terbuka di bawah 2 detik pada jaringan seluler.',
          '**Tahap 2 — Transisi Click-to-WhatsApp dengan konteks proyek:** Tombol WhatsApp dari halaman proyek maupun iklan Meta membawa kode sumber atau nama klaster yang dilihat prospek, sehingga AI Agent langsung mengetahui tipe properti yang diminati sejak pesan pertama.',
          '**Tahap 3 — Kualifikasi terstruktur 24 jam via AI Agent:** Dibangun melalui [Jasa AI Agent WhatsApp](/id/jasa/ai-agent), asisten menyapa cepat dan menggali empat indikator utama secara natural: lokasi atau klaster incaran, jumlah kamar atau tipe bangunan, kisaran anggaran/rencana pembayaran (tunai bertahap atau KPR), serta rencana waktu pindah atau survei.',
          '**Tahap 4 — Pengiriman brosur relevan & penjadwalan survei otomatis:** Alih-alih membanjiri chat dengan semua file, AI Agent mengirim ringkasan spesifikasi dan brosur khusus unit yang cocok dengan kriteria prospek, lalu menawarkan slot jadwal survei show unit yang sinkron dengan jadwal tim sales lapangan.',
          '**Tahap 5 — Rekap prospek panas & serah terima ke sales manusia:** Begitu prospek mengonfirmasi jadwal survei atau mengajukan pertanyaan negosiasi khusus (promo developer, cara bayar khusus, atau konsultasi akad KPR), sistem mencatat data terstruktur ke CRM/spreadsheet sales dan mengeskalasi percakapan langsung ke tenaga pemasaran.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Penguncian Informasi Proyek Resmi',
        text: 'AI Agent properti dikunci secara ketat pada lembar fakta resmi developer (spesifikasi bangunan, status legalitas yang diizinkan dipublikasikan, lokasi klaster, dan jadwal show unit). Sistem tidak pernah menjanjikan diskon sepihak, persetujuan KPR bank, atau perubahan spesifikasi tanpa keterlibatan sales manusia.',
      },
      {
        type: 'h2',
        id: 'tabel-alur-kerja-ai-agent-vs-tim-sales-properti',
        text: 'Tabel Alur Kerja: Tugas AI Agent vs Tim Sales Properti Manusia',
      },
      {
        type: 'paragraph',
        text: 'Agar tenaga pemasaran terbantu dan tidak merasa digantikan secara keliru, pembagian tahap dari klik iklan hingga penutupan transaksi diatur tegas seperti berikut:',
      },
      {
        type: 'table',
        caption:
          'Pembagian peran antara website cepat, AI Agent WhatsApp, dan tim sales properti manusia',
        headers: [
          'Tahap Perjalanan Prospek',
          'Eksekutor Utama',
          'Keluaran yang Dihasilkan',
        ],
        rows: [
          [
            'Klik iklan Meta/Google Ads & tinjau galeri klaster',
            'Website Katalog Cepat (<2 Detik)',
            'Pengunjung melihat denah, lokasi, dan klik WhatsApp tanpa menunggu lama.',
          ],
          [
            'Respons pertama 24 jam & penyaringan kriteria awal',
            'AI Agent WhatsApp Terkunci SOP',
            'Data terstruktur: nama, klaster minat, kisaran budget, rencana KPR/tunai.',
          ],
          [
            'Pengiriman brosur unit yang sesuai kriteria',
            'AI Agent WhatsApp',
            'Calon pembeli menerima spesifikasi relevan tanpa menunggu jam kantor.',
          ],
          [
            'Penjadwalan kunjungan show unit + pengingat H-1',
            'AI Agent + Otomasi Kalender',
            'Slot kunjungan tercatat rapi dan prospek menerima lokasi peta plus pengingat.',
          ],
          [
            'Negosiasi cara bayar, simulasi KPR bank, & pendampingan survei',
            'Tim Sales Properti Manusia',
            'Sales menerima ringkasan prospek terkualifikasi dan fokus menutup transaksi.',
          ],
        ],
      },
      {
        type: 'h2',
        id: 'checklist-praktis-implementasi-ai-agent-properti',
        text: 'Checklist Praktis Sebelum Mengaktifkan AI Agent untuk Proyek Properti',
      },
      {
        type: 'paragraph',
        text: 'Pastikan lima hal berikut siap agar sistem penyaringan prospek berjalan efektif sejak minggu pertama iklan berjalan:',
      },
      {
        type: 'ol',
        items: [
          '**Audit kecepatan landing page di HP:** Uji halaman proyek Anda di jaringan 4G seluler; pastikan foto utama dan tombol WhatsApp tampil cepat di bawah 2 detik.',
          '**Tetapkan 4–5 pertanyaan kualifikasi inti:** Hindari menanyakan terlalu banyak data pribadi di awal. Fokus pada lokasi incaran, tipe unit, kisaran anggaran, rencana pembiayaan (KPR/tunai), dan kesiapan waktu survei.',
          '**Siapkan dokumen fakta proyek resmi:** Kumpulkan spesifikasi tiap tipe unit, fasilitas kawasan, akses transportasi, dan jadwal buka marketing gallery sebagai basis SOP AI Agent.',
          '**Atur skema distribusi lead ke sales:** Tentukan aturan pembagian prospek terkualifikasi ke tim sales (misalnya bergiliran *round-robin* atau berdasarkan proyek) beserta batas waktu tindak lanjut.',
          '**Gunakan jalur API resmi dan database milik sendiri:** Pastikan seluruh data prospek hasil belanja iklan Meta Ads tersimpan 100% di database milik developer/agensi Anda, bukan tersebar di ponsel pribadi staf.',
        ],
      },
      {
        type: 'h2',
        id: 'evaluasi-funnel-properti-lewat-audit-30-menit',
        text: 'Tutup Kebocoran Iklan Properti Lewat Audit Gratis 30 Menit',
      },
      {
        type: 'paragraph',
        text: 'Di chestaadotcom, Chesta Azka (arsitektur dan teknologi) bersama Zeeshan (operasional dan client success) membantu tim marketing developer dan agensi properti mengevaluasi kecepatan landing page sekaligus alur penyaringan WhatsApp dalam sesi Audit Gratis 30 Menit (tersedia online maupun tatap muka untuk koridor BSD City, Tangerang Selatan, Bintaro, Alam Sutera, dan Jakarta Selatan).',
      },
      {
        type: 'paragraph',
        text: 'Ruang lingkup pengerjaan dan estimasi investasi disusun secara transparan setelah sesi audit sesuai kebutuhan proyek Anda, dengan skema DP 50% dan pelunasan 50%, tanpa biaya lisensi per-sales, serta 100% kepemilikan domain, website, kode, dan database prospek di tangan perusahaan Anda.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Audit Funnel Meta Ads & WhatsApp Proyek Anda',
        text: `Ingin melihat di titik mana prospek iklan properti Anda paling banyak terhenti dan merancang alur AI Agent kualifikasi otomatis? [Jadwalkan Audit Gratis 30 Menit via WhatsApp (+62 821-2544-7232)](${AUDIT_WA_URL_82_ID}) bersama Chesta Azka dan Zeeshan.`,
      },
    ],
    conclusion: [
      'Menjalankan iklan Meta Ads properti tanpa halaman katalog cepat dan sistem kualifikasi WhatsApp 24 jam membuat sebagian besar anggaran iklan bocor sebelum sempat disentuh tenaga pemasaran. Memadukan website di bawah 2 detik dengan AI Agent WhatsApp terkunci SOP membantu menyaring prospek secara otomatis, merapikan jadwal survei lokasi, dan menjaga 100% database pembeli tetap menjadi aset perusahaan Anda.',
    ],
    serviceLink: {
      slug: 'ai-agent',
      title: 'Solusi AI Agent & Website Cepat untuk Developer dan Agen Properti',
      description:
        'Gabungkan katalog properti di bawah 2 detik dan AI Agent WhatsApp 24 jam untuk menyaring prospek Meta Ads, mengirim brosur relevan, dan menjadwalkan survei lokasi.',
      href: '/id/industri/properti-developer',
      label: 'Lihat Solusi Properti',
    },
    faq: [
      {
        question:
          'Apakah AI Agent properti bisa menyaring prospek yang sekadar tanya brosur dari calon pembeli siap survei?',
        answer:
          'Ya. AI Agent mengajukan pertanyaan kualifikasi terstruktur secara sopan—seperti lokasi pilihan, tipe unit, kisaran anggaran, rencana KPR atau tunai, serta jadwal kunjungan—lalu menandai prospek siap survei untuk segera ditindaklanjuti tenaga sales manusia.',
      },
      {
        question:
          'Apakah AI Agent akan mengarang promo developer atau menjanjikan persetujuan KPR bank?',
        answer:
          'Tidak. Seluruh informasi proyek dikunci ketat pada dokumen resmi developer. Pertanyaan negosiasi cara bayar khusus, potongan harga, atau simulasi persetujuan KPR langsung dialihkan ke tim pemasaran manusia.',
      },
      {
        question:
          'Mengapa kecepatan website di bawah 2 detik penting sebelum prospek masuk ke AI Agent WhatsApp?',
        answer:
          'Sebagian besar klik iklan Meta Ads dibuka lewat browser seluler di dalam aplikasi Instagram atau Facebook. Jika halaman katalog lambat dimuat, calon pembeli keluar sebelum menekan tombol WhatsApp sehingga biaya iklan terbuang di tahap awal.',
      },
      {
        question:
          'Apakah database prospek hasil iklan tersimpan aman jika ada pergantian tenaga sales?',
        answer:
          'Ya. Karena sistem berjalan di atas WhatsApp Business Platform resmi dan database milik perusahaan Anda, seluruh riwayat chat dan data prospek tetap tersimpan terpusat sebagai aset perusahaan meskipun terjadi rotasi tim sales.',
      },
      {
        question:
          'Bagaimana cara menentukan ruang lingkup dan biaya sistem ini untuk satu atau beberapa proyek properti?',
        answer:
          'Ruang lingkup dan estimasi dihitung transparan sesuai jumlah proyek, katalog unit, dan integrasi CRM setelah sesi Audit Gratis 30 Menit, dengan skema DP 50% dan pelunasan 50% tanpa biaya lisensi per-sales.',
      },
    ],
    relatedSlugs: [
      'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
      'ai-agent-whatsapp-vs-chatbot-faq-bisnis',
      'kenapa-landing-page-lambat-bikin-iklan-boncos',
    ],
  },
];
