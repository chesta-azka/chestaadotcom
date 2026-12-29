import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const AUDIT_WA_URL_86_ID = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Halo Chesta & Zeeshan, saya membaca studi kasus Rumah Tropis (<2 detik) di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengecek kecepatan website katalog bisnis kami di ponsel.',
  },
  'id'
);

export const BLOG_POSTS_86_ID_RAW: RawBlogPostInput[] = [
  {
    slug: 'studi-kasus-rumah-tropis-katalog-arsitektur-dibawah-2-detik',
    alternateSlug: 'rumah-tropis-case-study-sub-2-second-architecture-catalog',
    locale: 'id',
    clusterId: 'website-dan-performa',
    blogFilterGroup: 'kecepatan-web',
    title:
      'Studi Kasus Rumah Tropis: Bagaimana Katalog Arsitektur Resolusi Tinggi Dibuka di Bawah 2 Detik',
    seoTitle: 'Studi Kasus Rumah Tropis: Web <2 Detik | chestaadotcom',
    primaryKeyword: 'studi kasus rumah tropis website dibawah 2 detik',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Bedah arsitektur studi kasus Rumah Tropis menampilkan optimasi gambar modern, bundle JavaScript ringkas, dan waktu muat seluler di bawah 2 detik untuk katalog arsitektur.',
    directAnswer:
      'Pada studi kasus Rumah Tropis, katalog arsitektur dengan foto resolusi tinggi dapat dibuka di bawah 2 detik pada jaringan seluler tanpa mengorbankan ketajaman visual melalui empat prinsip rekayasa: konversi aset gambar ke format modern berukuran adaptif, prioritas muat elemen utama (LCP), pemangkasan skrip dan plugin berat, serta penyajian markup HTML statis yang langsung terbaca browser.',
    keyPoints: [
      'Website studio arsitektur, properti, dan kontraktor sering lambat dibuka di ponsel karena mengunggah foto mentah berukuran megabyte ke atas template page-builder yang sarat skrip.',
      'Pada proyek Rumah Tropis, setiap halaman katalog dirancang agar foto utama tampil cepat di bawah 2 detik pada seluler sambil tetap menjaga detail pencahayaan, tekstur material, dan tata letak proyek.',
      'Pendekatan arsitektur cepat yang sama membantu bisnis visual menjaga pengalaman calon klien dari klik iklan maupun pencarian Google agar langsung terhubung ke konsultasi WhatsApp.',
    ],
    sources: [
      {
        title: 'Optimize Largest Contentful Paint (LCP) — web.dev',
        url: 'https://web.dev/articles/optimize-lcp',
        note: 'Panduan resmi Google mengenai optimasi pemuatan aset utama, prioritas fetch gambar hero, dan pengurangan waktu render awal.',
      },
      {
        title: 'Core Web Vitals Thresholds — Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
        note: 'Standar ambang batas performa halaman seluler (LCP, INP, CLS) yang digunakan dalam evaluasi pengalaman halaman Google.',
      },
    ],
    links: {
      service: '/id/jasa/pembuatan-website',
      area: '/id/area/bsd-city',
      caseStudy: '/id/portfolio/rumah-tropis',
      posts: [
        '/id/blog/iklan-meta-google-ads-sepi-closing-loading-web-respon-wa',
        '/id/blog/arsitektur-website-b2b-cepat-sub-2-detik-vs-template',
        '/id/blog/core-web-vitals-pemilik-bisnis-lcp-inp-cls',
      ],
    },
    excerpt:
      'Bedah teknis studi kasus Rumah Tropis: bagaimana website katalog arsitektur beresolusi tinggi dibuka di bawah 2 detik pada jaringan seluler tanpa mengorbankan kualitas foto.',
    metaDescription:
      'Bedah arsitektur studi kasus Rumah Tropis: cara membuka katalog arsitektur beresolusi tinggi di bawah 2 detik pada jaringan seluler tanpa mengorbankan foto.',
    category: 'Kecepatan Web & ROAS',
    categorySlug: 'website-dan-performa',
    tags: [
      'studi kasus rumah tropis',
      'website dibawah 2 detik',
      'katalog arsitektur cepat',
      'core web vitals lcp',
      'optimasi gambar seluler',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-86-studi-kasus-rumah-tropis',
    cover: SITE_IMAGES.clusterWebsitePerforma.src,
    coverAlt:
      'Bedah arsitektur studi kasus Rumah Tropis menampilkan optimasi gambar adaptif, bundle ringan, dan waktu muat seluler di bawah 2 detik',
    founderNote: {
      author: 'zeeshan',
      title: 'Catatan Operasional · Zeeshan (Co-Founder, Operasional & Client Success)',
      text: 'Banyak pemilik studio arsitektur dan properti mengira satu-satunya cara membuat website cepat adalah mengompresi foto sampai buram atau menghapus galeri. Studi kasus Rumah Tropis membuktikan bahwa ketajaman foto dan kecepatan seluler di bawah 2 detik bisa dicapai bersamaan bila arsitektur halaman dibangun bersih sejak awal.',
    },
    content: [
      {
        type: 'ul',
        title: 'Poin Utama',
        items: [
          'Katalog visual berat tetap dapat dimuat di bawah 2 detik di jaringan seluler tanpa menurunkan ketajaman foto arsitektur.',
          'Empat pengungkit utama meliputi format gambar modern & dimensi adaptif, prioritas muat gambar pertama (*LCP*), penghapusan bloat plugin/skrip, serta pre-render HTML statis.',
          'Kecepatan muat seluler yang sehat mencegah calon klien menutup halaman sebelum sempat menilai kualitas portofolio dan menekan tombol konsultasi WhatsApp.',
        ],
      },
      {
        type: 'h2',
        id: 'masalah-lapangan-dilema-foto-tajam-vs-loading-lambat-di-seluler',
        text: 'Masalah Lapangan: Dilema Foto Arsitektur Tajam vs Loading Berat di Ponsel',
      },
      {
        type: 'paragraph',
        text: 'Bagi studio arsitektur, desainer interior, kontraktor hunian, maupun developer properti, foto adalah pembuktian kualitas kerja pertama sebelum calon klien bersedia berdiskusi. Masalahnya, foto hasil pemotretan kamera profesional atau render arsitektur umumnya berukuran 3 MB hingga 12 MB per berkas.',
      },
      {
        type: 'paragraph',
        text: 'Ketika foto-foto tersebut langsung dimasukkan ke template website berbasis page-builder penuh plugin animasi dan font berlebih, beban halaman satu portofolio mudah membengkak melebihi 15 MB. Saat dibuka lewat jaringan 4G seluler atau browser internal Instagram/WhatsApp, pengunjung harus menatap layar putih selama 5 hingga 8 detik sebelum satu pun gambar proyek tampil.',
      },
      {
        type: 'paragraph',
        text: 'Akibatnya, kualitas karya arsitektur yang seharusnya membangun kepercayaan justru tidak pernah sempat dilihat oleh sebagian besar pengunjung seluler. Inilah tantangan inti yang kami selesaikan pada proyek [Rumah Tropis](/id/portfolio/rumah-tropis).',
      },
      {
        type: 'h2',
        id: 'bedah-arsitektur-empat-prinsip-waktu-muat-dibawah-2-detik',
        text: 'Bedah Teknis: 4 Prinsip Rekayasa di Balik Waktu Muat <2 Detik Rumah Tropis',
      },
      {
        type: 'paragraph',
        text: 'Dalam pengerjaan [Jasa Pembuatan Website](/id/jasa/pembuatan-website) untuk katalog visual dan kebutuhan [Solusi Website & AI Agent Arsitektur Kontraktor](/id/industri/arsitektur-kontraktor), kecepatan di bawah 2 detik tidak dicapai dengan trik sementara, melainkan disiplin pada empat lapisan teknis:',
      },
      {
        type: 'ol',
        items: [
          '**Konversi gambar modern dan ukuran responsif:** Setiap foto proyek diproses ke format modern berdensitas tinggi dengan ukuran yang disesuaikan lebar layar perangkat (ponsel tidak perlu mengunduh foto selebar layar desktop 4K). Ketajaman detail material tetap terjaga dengan bobot berkas jauh lebih ringkas.',
          '**Prioritas muat LCP dan lazy-loading terkendali:** Hanya foto utama di bagian atas layar (*above-the-fold*) yang diberi prioritas unduh langsung (`fetchPriority="high"`), sementara galeri di bawah lipatan layar dimuat bertahap (*lazy loading*) dengan dimensi lebar-tinggi terkunci agar tata letak tidak meloncat (*Cumulative Layout Shift* mendekati nol).',
          '**Pemangkasan JavaScript dan penghapusan plugin bloat:** Alih-alih memuat puluhan skrip slider berat dan library pihak ketiga yang memblokir render, komponen antarmuka ditulis ringkas sehingga browser ponsel segera menampilkan teks dan foto utama tanpa tersendat.',
          '**Struktur halaman bersih dan ramah mesin pencari:** Setiap halaman membawa heading terstruktur, metadata kanonik jelas, dan jalur tombol WhatsApp yang langsung terlihat tanpa menghalangi pengalaman melihat katalog proyek.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Mengapa Kami Tidak Mencantumkan Klaim Angka Omzet Palsu',
        text: 'Pada studi kasus Rumah Tropis, capaian teknis terukur yang dapat diverifikasi langsung adalah performa waktu muat seluler di bawah 2 detik dengan ketajaman visual tetap utuh. Dampak penjualan pada setiap bisnis tetap dipengaruhi kualitas penawaran, materi iklan, dan kecepatan tindak lanjut tim sales.',
      },
      {
        type: 'h2',
        id: 'tabel-perbandingan-template-berat-vs-arsitektur-rumah-tropis',
        text: 'Tabel Perbandingan: Website Katalog Template Berat vs Arsitektur Cepat <2 Detik',
      },
      {
        type: 'table',
        caption:
          'Perbandingan teknis antara website katalog visual berbasis template berat dan arsitektur cepat di bawah 2 detik',
        headers: [
          'Komponen Teknis Halaman',
          'Website Template / Page-Builder Berat',
          'Arsitektur Katalog Cepat (<2 Detik ala Rumah Tropis)',
        ],
        rows: [
          [
            'Ukuran & Format Foto Galeri',
            'JPEG/PNG resolusi mentah diunduh penuh di layar ponsel.',
            'Format modern terkompresi cerdas + ukuran adaptif sesuai lebar layar.',
          ],
          [
            'Urutan Pemuatan Gambar Utama',
            'Semua gambar berebut bandwidth atau tertunda oleh skrip slider.',
            'Foto hero diprioritaskan tampil pertama; galeri bawah memakai lazy-load.',
          ],
          [
            'Stabilitas Tata Letak (CLS)',
            'Teks dan tombol bergeser saat gambar selesai dimuat satu per satu.',
            'Rasio lebar dan tinggi terkunci sejak awal sehingga halaman stabil saat digulir.',
          ],
          [
            'Beban Skrip & Plugin',
            'Puluhan plugin pihak ketiga memperlambat respons sentuhan (INP).',
            'Kode bersih tanpa plugin bloat; interaksi navigasi terasa instan di ponsel.',
          ],
          [
            'Kepemilikan Aset & Pemeliharaan',
            'Rentan konflik pembaruan plugin dan ketergantungan tema berbayar.',
            '100% kode, domain, dan hosting milik klien dengan perawatan ringan.',
          ],
        ],
      },
      {
        type: 'h2',
        id: 'checklist-praktis-audit-kecepatan-katalog-visual-bisnis-anda',
        text: 'Checklist Praktis Menguji Kecepatan Website Katalog Visual Anda Hari Ini',
      },
      {
        type: 'ol',
        items: [
          '**Buka website Anda dari jaringan data seluler 4G (bukan Wi-Fi kantor):** Rasakan langsung berapa detik sampai foto utama dan judul tampil utuh.',
          '**Periksa ukuran berkas gambar terbesar di halaman utama:** Jika satu foto beranda melebihi 500 KB tanpa versi adaptif ponsel, itulah penyebab utama loading berat.',
          '**Cek pergeseran tombol saat halaman dimuat:** Pastikan tombol WhatsApp atau menu navigasi tidak melompat-lompat ketika foto muncul.',
          '**Evaluasi jumlah skrip pelacak dan animasi berlebihan:** Hapus widget chat berat, pop-up bertumpuk, dan skrip iklan lama yang sudah tidak dipakai.',
          '**Pastikan alur konsultasi pasca-katalog jelas:** Arahkan pengunjung yang sudah tertarik melihat proyek ke sesi konsultasi WhatsApp dengan pesan pre-filled menyebut tipe proyek yang dilihat.',
        ],
      },
      {
        type: 'h2',
        id: 'audit-kecepatan-website-bisnis-anda-bersama-chestaadotcom',
        text: 'Uji Kecepatan Website Katalog Anda Lewat Audit Gratis 30 Menit',
      },
      {
        type: 'paragraph',
        text: 'Di chestaadotcom, Chesta Azka (arsitektur dan teknologi) bersama Zeeshan (operasional dan client success) membantu studio arsitektur, kontraktor, developer properti, dan bisnis B2B di [BSD City](/id/area/bsd-city), Tangerang Selatan, hingga Jabodetabek membedah penyebab website lambat melalui Audit Gratis 30 Menit.',
      },
      {
        type: 'paragraph',
        text: 'Ruang lingkup pengerjaan dan estimasi biaya pembangunan maupun optimasi website dihitung transparan setelah sesi audit selesai, menggunakan skema DP 50% dan pelunasan 50%, tanpa biaya langganan platform per-user, serta 100% kepemilikan domain, hosting, dan kode sumber di tangan Anda.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Ingin Katalog Visual Bisnis Anda Terbuka di Bawah 2 Detik?',
        text: `Kirim tautan website Anda saat ini untuk kami bedah hambatan muat selulernya secara langsung. [Jadwalkan Audit Gratis 30 Menit via WhatsApp (+62 821-2544-7232)](${AUDIT_WA_URL_86_ID}) bersama Chesta Azka dan Zeeshan.`,
      },
    ],
    conclusion: [
      'Studi kasus Rumah Tropis menunjukkan bahwa bisnis visual tidak perlu memilih antara foto beresolusi tajam atau waktu muat cepat di ponsel. Dengan optimasi format gambar adaptif, prioritas render elemen utama, dan pemangkasan skrip berat, website katalog arsitektur maupun properti dapat terbuka di bawah 2 detik untuk menjaga perhatian calon klien sejak detik pertama.',
    ],
    serviceLink: {
      slug: 'pembuatan-website',
      title: 'Jasa Pembuatan Website Cepat di Bawah 2 Detik',
      description:
        'Bangun website katalog visual dan company profile B2B yang terbuka di bawah 2 detik di ponsel, ramah SEO/AEO, dengan 100% kepemilikan domain dan kode.',
      href: '/id/jasa/pembuatan-website',
      label: 'Lihat Layanan Website Cepat',
    },
    faq: [
      {
        question:
          'Apakah mempercepat website di bawah 2 detik membuat foto arsitektur atau produk menjadi buram?',
        answer:
          'Tidak. Dengan format gambar modern, kompresi cerdas, dan penyajian ukuran adaptif sesuai layar perangkat, detail arsitektur tetap tampil tajam di ponsel maupun layar desktop tanpa membebani bandwidth.',
      },
      {
        question:
          'Berapa lama umumnya pengerjaan ulang website katalog visual agar terbuka di bawah 2 detik?',
        answer:
          'Durasi pengerjaan dan estimasi biaya dihitung transparan sesuai jumlah halaman, volume aset galeri, dan integrasi formulir setelah sesi Audit Gratis 30 Menit, dengan skema DP 50% dan pelunasan 50%.',
      },
      {
        question:
          'Apakah website cepat ini bisa langsung dihubungkan dengan AI Agent WhatsApp untuk menyaring calon klien proyek?',
        answer:
          'Ya. Halaman katalog cepat di bawah 2 detik sering dipadukan dengan tombol WhatsApp berkonteks proyek dan AI Agent terkunci SOP untuk mengumpulkan kriteria lokasi, luas lahan, serta jadwal konsultasi secara otomatis.',
      },
      {
        question:
          'Siapa yang memegang kepemilikan domain, hosting, dan kode sumber setelah website selesai?',
        answer:
          'Seluruh aset—mulai dari domain, akun hosting, hingga repositori kode sumber—100% menjadi milik perusahaan klien setelah serah terima.',
      },
    ],
    relatedSlugs: [
      'iklan-meta-google-ads-sepi-closing-loading-web-respon-wa',
      'arsitektur-website-b2b-cepat-sub-2-detik-vs-template',
      'core-web-vitals-pemilik-bisnis-lcp-inp-cls',
    ],
  },
];
