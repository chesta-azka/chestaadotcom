import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const AUDIT_WA_URL_80_ID = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Halo Chesta & Zeeshan, saya membaca panduan biaya tersembunyi software SaaS per-user vs sistem custom di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengevaluasi sistem operasional bisnis kami.',
  },
  'id'
);

export const BLOG_POSTS_80_ID_RAW: RawBlogPostInput[] = [
  {
    slug: 'biaya-tersembunyi-saas-per-user-vs-software-custom',
    alternateSlug: 'hidden-cost-per-user-saas-vs-custom-software',
    locale: 'id',
    clusterId: 'biaya-dan-memilih-vendor',
    blogFilterGroup: 'perbandingan-tools',
    title:
      'Biaya Tersembunyi Software SaaS Per-User: Kapan Bisnis Menengah Lebih Efisien Bangun Sistem Custom?',
    seoTitle: 'Biaya Tersembunyi SaaS vs Sistem Custom | chestaadotcom',
    primaryKeyword: 'biaya tersembunyi saas per user vs software custom',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Diagram perbandingan eskalasi biaya lisensi SaaS per-user dan SaaS bloat melawan sistem operasional custom sekali bangun dengan 100% kepemilikan aset.',
    directAnswer:
      'Software SaaS berlangganan terlihat ringan saat tim masih berisi dua hingga tiga staf, tetapi memicu biaya tersembunyi saat cabang dan jumlah admin bertambah akibat lisensi per-user, forced AI bundling, dan add-on fitur. Untuk bisnis menengah dengan alur kerja operasional spesifik, membangun sistem custom sekali jalan tanpa biaya per-user sering kali lebih efisien secara jangka panjang sekaligus memberi 100% kepemilikan data.',
    keyPoints: [
      'Fenomena SaaS fatigue muncul saat perusahaan membayar beberapa aplikasi terpisah (CRM, stok, absensi, inbox chat) yang sebagian besar fiturnya tidak pernah dipakai tim lapangan.',
      'Kenaikan paket wajib dan forced AI bundling membuat biaya langganan tahunan naik otomatis tiap kali bisnis menambah admin cabang, staf gudang, atau divisi baru.',
      'Software operasional custom yang dirancang ringkas hanya memuat layar dan alur kerja sesuai SOP perusahaan, bebas biaya lisensi per-user, serta menempatkan domain, server, kode sumber, dan database 100% di tangan klien.',
    ],
    sources: [
      {
        title: 'OWASP Application Security Verification Standard (ASVS)',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        note: 'Standar rekayasa keamanan aplikasi web untuk otentikasi peran, isolasi data bisnis, dan pemeliharaan sistem internal jangka panjang.',
      },
      {
        title: 'Undang-Undang Pelindungan Data Pribadi (UU No. 27 Tahun 2022)',
        url: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
        note: 'Kerangka hukum Indonesia mengenai kewajiban kendali, keamanan, dan kepemilikan data pelanggan maupun karyawan perusahaan.',
      },
    ],
    links: {
      service: '/id/jasa/software-custom',
      area: '/id/area/bsd-city',
      caseStudy: '/id/portfolio/rumah-tropis',
      posts: [
        '/id/blog/n8n-vs-custom-ai-agent-bisnis-indonesia',
        '/id/blog/software-custom-untuk-operasional-bisnis',
        '/id/blog/biaya-rawat-website-dan-sistem-setelah-rilis',
      ],
    },
    excerpt:
      'Bedah fenomena SaaS bloat, kenaikan lisensi per-user, dan forced AI bundling saat tim berkembang, serta kapan bisnis menengah lebih efisien membangun sistem operasional custom.',
    metaDescription:
      'Bedah biaya tersembunyi software SaaS per-user dan forced AI bundling saat tim bertambah, serta kapan bisnis menengah lebih efisien membangun sistem custom.',
    category: 'Perbandingan & Tools',
    categorySlug: 'biaya-dan-memilih-vendor',
    tags: [
      'biaya tersembunyi saas',
      'saas bloat',
      'software operasional custom',
      'tanpa biaya per user',
      'kepemilikan data bisnis',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-80-saas-per-user-vs-custom',
    cover: SITE_IMAGES.clusterCostVendor.src,
    coverAlt:
      'Ilustrasi analisis biaya langganan SaaS per-user yang membengkak melawan efisiensi software operasional custom tanpa lisensi kursi',
    founderNote: {
      author: 'zeeshan',
      title: 'Catatan Operasional · Zeeshan (Co-Founder, Operasional & Client Success)',
      text: 'Salah satu keluhan paling sering dari pemilik usaha multi-cabang adalah keharusan berbagi satu akun login demi menghemat biaya lisensi per-user. Akibatnya jejak siapa yang mengubah stok atau menghapus catatan menjadi hilang. Sistem custom yang ringan menghilangkan insentif buruk tersebut sejak hari pertama.',
    },
    content: [
      {
        type: 'ul',
        title: 'Poin Utama',
        items: [
          'Biaya sesungguhnya dari SaaS bukan hanya tagihan bulanan awal, melainkan eskalasi kursi pengguna (per-seat), add-on API, dan jam kerja manual untuk menyambungkan aplikasi yang terpisah.',
          'Banyak bisnis membayar fitur kompleks yang 80% tidak pernah dipakai, sementara satu alur krusial perusahaan justru tetap dikerjakan di spreadsheet terpisah.',
          'Sistem custom operasional dibangun tepat mengikuti SOP lapangan, bebas pajak per-user saat menambah cabang, dan menjaga kepemilikan aset 100% di tangan perusahaan.',
        ],
      },
      {
        type: 'h2',
        id: 'masalah-lapangan-saas-fatigue-dan-forced-ai-bundling',
        text: 'Masalah Lapangan: SaaS Fatigue, Pajak Per-User, dan Forced AI Bundling',
      },
      {
        type: 'paragraph',
        text: 'Pada fase awal pertumbuhan bisnis, berlangganan aplikasi SaaS siap pakai merupakan keputusan yang sangat masuk akal. Anda bisa langsung memakai CRM, aplikasi pencatatan stok, atau platform inbox pelanggan dalam hitungan menit tanpa menunggu proses pengembangan.',
      },
      {
        type: 'paragraph',
        text: 'Namun, begitu bisnis memasuki fase menengah—misalnya mulai mengelola beberapa outlet, gudang distribusi, puluhan staf lapangan, atau ratusan transaksi harian—struktur biaya SaaS berubah drastis. Ada empat biaya tersembunyi yang jarang terlihat pada brosur awal:',
      },
      {
        type: 'ol',
        items: [
          '**Pajak pertumbuhan tim (Per-User Pricing):** Setiap kali Anda merekrut admin baru, kepala gudang, atau staf cabang, tagihan bulanan naik permanen. Akhirnya banyak perusahaan terpaksa memakai satu akun bersama sehingga audit log tanggung jawab staf hilang.',
          '**Forced AI Bundling dan kenaikan tier wajib:** Banyak vendor SaaS global menyisipkan fitur AI generik ke paket dasar lalu menaikkan tarif langganan secara sepihak, atau mengunci fitur penting seperti akses API dan hak peran (*role-based access*) di paket Enterprise yang mahal.',
          '**SaaS Bloat (80% fitur menganggur):** Staf lapangan bingung menghadapi puluhan menu yang tidak relevan dengan SOP lokal Indonesia, sementara kebutuhan spesifik seperti pencatatan suhu penyimpanan, alasan barang gagal, atau surat jalan khusus tetap harus direkap ulang secara manual di spreadsheet.',
          '**Biaya perantara integrasi (Glue Tax):** Karena data pelanggan ada di aplikasi A, stok di aplikasi B, dan penagihan di aplikasi C, perusahaan harus membayar langganan tambahan lagi untuk konektor antar-aplikasi.',
        ],
      },
      {
        type: 'h2',
        id: 'bedah-arsitektur-sistem-operasional-custom-anti-saas-bloat',
        text: 'Bedah Arsitektur: Sistem Operasional Custom yang Ringan dan Terfokus',
      },
      {
        type: 'paragraph',
        text: 'Membangun [Software Custom Operasional](/id/jasa/software-custom) tidak berarti membuat ERP raksasa yang memakan waktu bertahun-tahun. Pendekatan yang sehat bagi bisnis menengah justru sebaliknya: bangun aplikasi web internal yang ringan, cepat dibuka dari ponsel staf lapangan, dan hanya memuat alur kerja yang benar-benar dibutuhkan setiap hari.',
      },
      {
        type: 'paragraph',
        text: 'Dalam rekam jejak proyek yang kami kerjakan (dengan identitas klien dirahasiakan sesuai kesepakatan kerahasiaan), pola kebutuhan operasional yang paling sering beralih dari SaaS atau spreadsheet ke sistem custom meliputi:',
      },
      {
        type: 'ul',
        items: [
          '**Sistem pencatatan suhu, stok, dan barang gagal pada brand minuman (klien dirahasiakan):** Memungkinkan staf outlet mencatat kondisi penyimpanan dan produk rusak langsung dari browser ponsel dengan struktur data seragam tanpa biaya per-gerai.',
          '**Sistem internal pondok pesantren (klien dirahasiakan):** Menyatukan administrasi internal, data akademik/operasional, dan pelaporan pengelola dalam satu sistem yang dimiliki penuh oleh yayasan tanpa biaya lisensi per-santri.',
          '**Sistem operasional gudang logistik (klien dirahasiakan):** Merapikan alur barang masuk-keluar, verifikasi stok, dan catatan distribusi dalam satu sumber data tunggal sehingga admin tidak perlu input ganda.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Keunggulan arsitektur custom semakin kuat ketika digabungkan dengan [Jasa Otomasi Workflow](/id/jasa/otomasi-workflow) dan [Jasa AI Agent WhatsApp](/id/jasa/ai-agent): data yang masuk dari chat pelanggan atau laporan staf langsung tersimpan rapi ke database milik perusahaan sendiri tanpa perantara langganan berlapis.',
      },
      {
        type: 'h2',
        id: 'tabel-perbandingan-saas-langganan-vs-software-custom',
        text: 'Tabel Perbandingan: SaaS Langganan Per-User vs Sistem Operasional Custom',
      },
      {
        type: 'paragraph',
        text: 'Berikut perbandingan objektif struktur operasional dan finansial jangka panjang antara mempertahankan kumpulan langganan SaaS dan membangun sistem custom. Untuk pembahasan mendalam mengenai kalkulasi aset jangka panjang, baca juga halaman [Perbandingan Sistem Custom vs SaaS Langganan](/id/perbandingan/custom-system-vs-saas-langganan).',
      },
      {
        type: 'table',
        caption:
          'Perbandingan objektif software SaaS berlangganan per-user melawan sistem operasional custom sekali bangun',
        headers: [
          'Aspek Operasional & Biaya',
          'Software SaaS Langganan Per-User',
          'Sistem Operasional Custom (chestaadotcom)',
        ],
        rows: [
          [
            'Dampak Penambahan Staf / Cabang',
            'Biaya langganan bertambah setiap kali menambah akun pengguna atau lokasi cabang.',
            'Nol biaya lisensi per-user; tambah 5 atau 50 akun staf pada infrastruktur yang sama.',
          ],
          [
            'Kesesuaian dengan SOP Lapangan',
            'Tim harus menyesuaikan cara kerja dengan alur kaku bawaan vendor; banyak fitur tak terpakai.',
            'Antarmuka dan validasi dibangun tepat mengikuti SOP harian perusahaan sehingga adopsi staf lebih cepat.',
          ],
          [
            'Risiko Kenaikan Tarif & Forced Bundling',
            'Tunduk pada perubahan paket, kurs mata uang asing, dan paket fitur AI wajib dari vendor.',
            'Bebas kenaikan tarif lisensi sepihak; hanya biaya hosting/server sesuai skala pemakaian riil.',
          ],
          [
            'Audit Log & Akuntabilitas Staf',
            'Sering terganggu karena tim berbagi satu login demi menekan biaya kursi langganan.',
            'Setiap staf memiliki akun peran masing-masing lengkap dengan jejak aktivitas perubahan data.',
          ],
          [
            'Kepemilikan Aset & Portabilitas Data',
            'Data tersimpan di server vendor; berhenti langganan berarti akses sistem terhenti.',
            '100% kepemilikan domain, hosting, kode sumber, dan database berada di tangan klien.',
          ],
        ],
      },
      {
        type: 'h2',
        id: 'checklist-kapan-saatnya-bisnis-beralih-ke-sistem-custom',
        text: 'Checklist Praktis: 5 Sinyal Bisnis Anda Siap Membangun Sistem Custom',
      },
      {
        type: 'paragraph',
        text: 'Tidak semua aplikasi harus diganti menjadi custom—email kantor atau software akuntansi pajak standar misalnya, tetap jauh lebih praktis memakai layanan mapan. Namun, pertimbangkan membangun sistem operasional custom apabila bisnis Anda mengalami minimal tiga dari lima sinyal berikut:',
      },
      {
        type: 'ol',
        items: [
          '**Jumlah pengguna aktif mulai tumbuh:** Tim operasional, admin cabang, atau staf lapangan sudah melampaui 10 orang dan biaya kursi SaaS mulai terasa membebani margin bulanan.',
          '**Ada proses kerja "tambal sulam" di luar SaaS:** Staf harus mengunduh CSV dari satu aplikasi lalu mengolah ulang di spreadsheet setiap sore agar laporan sesuai kebutuhan manajemen.',
          '**Karyawan berbagi satu akun login:** Tanda paling jelas bahwa harga per-user SaaS menghambat penerapan keamanan dan akuntabilitas peran.',
          '**Data operasional krusial tersebar di banyak tempat:** Stok, status pesanan, catatan barang gagal, dan tindak lanjut pelanggan tidak pernah sinkron secara waktu nyata.',
          '**Manajemen menginginkan kontrol penuh atas aset digital:** Perusahaan ingin memiliki kode, database, dan jalur integrasi sendiri agar tidak terkunci oleh kebijakan satu vendor.',
        ],
      },
      {
        type: 'h2',
        id: 'hitung-ruang-lingkup-jujur-lewat-audit-30-menit',
        text: 'Ukur Efisiensi Secara Objektif Lewat Audit Gratis 30 Menit',
      },
      {
        type: 'paragraph',
        text: 'Di chestaadotcom, kami menerapkan prinsip jujur sebelum membangun: melalui sesi Audit Gratis 30 Menit bersama Chesta Azka (arsitektur dan teknologi) dan Zeeshan (operasional dan client success), kami membantu memetakan aplikasi mana yang sebaiknya tetap memakai SaaS dan alur inti mana yang lebih efisien dipindahkan ke software custom.',
      },
      {
        type: 'paragraph',
        text: 'Ruang lingkup pengerjaan dan estimasi investasi dihitung transparan sesuai modul yang benar-benar diperlukan setelah sesi audit selesai, dengan skema DP 50% dan pelunasan 50% sebelum serah terima, tanpa biaya lisensi per-user, serta 100% kepemilikan domain, hosting, kode, dan data diserahkan kepada perusahaan Anda.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Audit Kebocoran Biaya SaaS Bisnis Anda',
        text: `Ingin menghitung apakah tumpukan langganan SaaS Anda masih efisien atau sudah saatnya membangun sistem operasional custom? [Jadwalkan Audit Gratis 30 Menit via WhatsApp (+62 821-2544-7232)](${AUDIT_WA_URL_80_ID}) langsung bersama Chesta Azka dan Zeeshan.`,
      },
    ],
    conclusion: [
      'SaaS siap pakai tetap bernilai untuk fungsi pendukung yang seragam, tetapi ketergantungan pada lisensi per-user dan paket fitur membengkak sering menghambat efisiensi bisnis menengah di Indonesia. Dengan membangun sistem operasional custom yang ringkas untuk alur inti perusahaan, Anda menghentikan pajak pertumbuhan per-staf sekaligus mengamankan 100% kepemilikan aset dan data jangka panjang.',
    ],
    serviceLink: {
      slug: 'software-custom',
      title: 'Jasa Software Operasional Custom Tanpa Biaya Per-User',
      description:
        'Bangun aplikasi operasional internal yang ringkas mengikuti SOP bisnis Anda, cepat diakses dari HP maupun desktop, dengan 100% kepemilikan domain, kode, dan database.',
      href: '/id/jasa/software-custom',
      label: 'Lihat Layanan Software Custom',
    },
    faq: [
      {
        question:
          'Apakah sistem custom berarti bisnis kami harus membuang semua aplikasi SaaS yang sudah dipakai?',
        answer:
          'Tidak. Pendekatan paling efisien adalah mempertahankan SaaS komoditas yang stabil (seperti email atau pembukuan pajak standar) dan membangun software custom khusus untuk alur operasional inti yang unik, melibatkan banyak staf, atau sering terhambat biaya per-user.',
      },
      {
        question:
          'Apakah setelah membangun software custom masih ada biaya bulanan?',
        answer:
          'Tidak ada biaya lisensi per-user atau per-cabang kepada vendor software. Bisnis hanya menanggung biaya infrastruktur server/hosting dan domain atas nama perusahaan sendiri sesuai kapasitas pemakaian riil, ditambah pemeliharaan opsional bila diperlukan.',
      },
      {
        question:
          'Siapa yang memegang kepemilikan kode sumber dan database jika sistem dibangun oleh chestaadotcom?',
        answer:
          'Seluruh aset—meliputi domain, akun hosting/server, repositori kode sumber, dan database operasional—100% menjadi milik perusahaan klien setelah pelunasan selesai.',
      },
      {
        question:
          'Bagaimana cara mengetahui estimasi waktu dan biaya pembuatan software operasional custom?',
        answer:
          'Ruang lingkup modul, jadwal pengerjaan, dan estimasi investasi disusun secara transparan setelah sesi Audit Gratis 30 Menit memetakan SOP lapangan Anda, menggunakan skema pembayaran DP 50% di awal dan pelunasan 50% sebelum serah terima.',
      },
      {
        question:
          'Apakah staf lapangan yang tidak terbiasa dengan software rumit bisa memakai sistem custom?',
        answer:
          'Justru itulah kelebihan utama sistem custom: antarmuka dirancang sesederhana mungkin sesuai langkah kerja nyata staf di lapangan dan dioptimalkan untuk browser ponsel, sehingga waktu pelatihan jauh lebih singkat dibanding software ERP generik.',
      },
    ],
    relatedSlugs: [
      'n8n-vs-custom-ai-agent-bisnis-indonesia',
      'software-custom-untuk-operasional-bisnis',
      'biaya-rawat-website-dan-sistem-setelah-rilis',
    ],
  },
];
