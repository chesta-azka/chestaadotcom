import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const AUDIT_WA_URL_87_ID = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Halo Chesta & Zeeshan, saya membaca panduan penyebab iklan Meta & Google Ads sepi closing di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk mengecek kecepatan landing page serta alur respons WhatsApp kami.',
  },
  'id'
);

export const BLOG_POSTS_87_ID_RAW: RawBlogPostInput[] = [
  {
    slug: 'iklan-meta-google-ads-sepi-closing-loading-web-respon-wa',
    alternateSlug: 'meta-google-ads-low-closing-slow-website-whatsapp-response',
    locale: 'id',
    clusterId: 'website-dan-performa',
    blogFilterGroup: 'kecepatan-web',
    title:
      'Iklan Meta dan Google Ads Jalan Terus Tapi Sepi Closing? Cek Kebocoran Loading Web dan Respon WA',
    seoTitle: 'Iklan Ads Sepi Closing: Cek Web & WA | chestaadotcom',
    primaryKeyword: 'iklan meta google ads sepi closing loading web respon wa',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Diagram diagnosis dua kebocoran pasca-klik iklan Meta dan Google Ads: landing page lambat di ponsel dan chat WhatsApp malam hari yang lambat dibalas, ditutup dengan duet web <2 detik + AI Agent WA.',
    directAnswer:
      'Ketika iklan Meta Ads dan Google Ads mendatangkan banyak klik tetapi sepi closing, penyebab utamanya sering bukan pada materi iklan, melainkan dua kebocoran pasca-klik: halaman landing yang membutuhkan lebih dari 4 detik untuk terbuka di ponsel serta pesan WhatsApp calon pembeli di luar jam kantor yang baru dibalas keesokan harinya. Memadukan website <2 detik dengan AI Agent WhatsApp terkunci SOP menutup kedua celah tersebut sekaligus.',
    keyPoints: [
      'Menambah anggaran iklan di atas halaman landing lambat dan inbox WhatsApp yang terlambat dibalas hanya memperbesar kebocoran biaya akuisisi prospek.',
      'Kebocoran pertama terjadi sebelum chat (pengunjung menutup browser ponsel karena loading berat), sedangkan kebocoran kedua terjadi setelah chat masuk (prospek dingin menunggu balasan manual admin).',
      'Kombinasi website di bawah 2 detik (seperti studi kasus Rumah Tropis) dengan AI Agent WhatsApp 24 jam terkunci SOP memastikan setiap klik berbayar langsung ditangani secara terstruktur.',
    ],
    sources: [
      {
        title: 'Core Web Vitals & Mobile Page Speed — web.dev',
        url: 'https://web.dev/articles/vitals',
        note: 'Dokumentasi teknis Google mengenai hubungan kecepatan render seluler (LCP) dengan tingkat keluar pengunjung sebelum berinteraksi.',
      },
      {
        title: 'WhatsApp Business Platform — Meta for Developers',
        url: 'https://developers.facebook.com/docs/whatsapp/',
        note: 'Dokumentasi resmi Meta untuk integrasi kampanye Click-to-WhatsApp dan alur pesan otomatis yang patuh kebijakan platform.',
      },
    ],
    links: {
      service: '/id/jasa/pembuatan-website',
      area: '/id/area/bsd-city',
      caseStudy: '/id/portfolio/rumah-tropis',
      posts: [
        '/id/blog/studi-kasus-rumah-tropis-katalog-arsitektur-dibawah-2-detik',
        '/id/blog/ai-agent-developer-agen-properti-meta-ads',
        '/id/blog/kenapa-landing-page-lambat-bikin-iklan-boncos',
      ],
    },
    excerpt:
      'Iklan Meta dan Google Ads terus berjalan tapi sepi closing? Bedah dua kebocoran terbesar setelah klik iklan—loading website seluler dan respons WA—serta cara menutupnya.',
    metaDescription:
      'Iklan Meta dan Google Ads terus berjalan tapi sepi closing? Bedah kebocoran di halaman landing lambat seluler dan respons chat WhatsApp yang terlambat.',
    category: 'Kecepatan Web & ROAS',
    categorySlug: 'website-dan-performa',
    tags: [
      'iklan meta ads sepi closing',
      'google ads boncos',
      'kecepatan landing page seluler',
      'respon whatsapp lambat',
      'ai agent whatsapp prospek iklan',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-87-iklan-ads-web-respon-wa',
    cover: SITE_IMAGES.clusterWebsitePerforma.src,
    coverAlt:
      'Diagram diagnosis kebocoran iklan Meta dan Google Ads akibat landing page lambat dan respon WhatsApp terlambat beserta solusi web sub-2 detik',
    founderNote: {
      author: 'zeeshan',
      title: 'Catatan Operasional · Zeeshan (Co-Founder, Operasional & Client Success)',
      text: 'Saat iklan tidak menghasilkan transaksi, reaksi paling cepat tim pemasaran biasanya mengganti gambar iklan atau mengubah target audiens. Padahal jika dilihat menyeluruh dari klik hingga chat WhatsApp, banyak prospek yang sebenarnya sudah berminat namun gugur karena halaman macet di HP atau pesan malamnya baru dibalas 14 jam kemudian.',
    },
    content: [
      {
        type: 'ul',
        title: 'Poin Utama',
        items: [
          'Klik iklan yang tinggi tidak menjamin transaksi apabila perjalanan pasca-klik (*post-click journey*) bocor di kecepatan halaman dan kecepatan respons WhatsApp.',
          'Uji langsung dari sudut pandang pembeli: klik iklan Anda dari ponsel 4G pada pukul 21.00 malam dan catat berapa lama sampai informasi tampil serta pesan WhatsApp dibalas.',
          'Menyatukan arsitektur web <2 detik dengan AI Agent WhatsApp 24 jam terkunci SOP melindungi anggaran iklan tanpa menambah staf shift malam.',
        ],
      },
      {
        type: 'h2',
        id: 'masalah-lapangan-dua-kebocoran-besar-setelah-klik-iklan',
        text: 'Masalah Lapangan: Dua Kebocoran Terbesar Setelah Pengunjung Mengklik Iklan',
      },
      {
        type: 'paragraph',
        text: 'Pemilik klinik, developer properti, perusahaan jasa B2B, hingga kontraktor di Indonesia sering menemui pola dashboard iklan yang membingungkan: biaya per klik terlihat sehat, tayangan tinggi, tetapi jumlah jadwal konsultasi atau penutupan transaksi berjalan lambat.',
      },
      {
        type: 'paragraph',
        text: 'Sebelum kembali merombak materi kreatif iklan, periksa dua lubang paling umum yang berada tepat setelah klik terjadi:',
      },
      {
        type: 'ol',
        items: [
          '**Kebocoran #1 — Halaman landing lambat di browser dalam aplikasi (In-App Browser):** Mayoritas klik Meta Ads dibuka lewat browser bawaan Instagram atau Facebook pada jaringan seluler. Halaman yang sarat gambar mentah dan plugin berat memakan waktu 5 hingga 8 detik untuk tampil. Pengunjung menekan tombol kembali sebelum headline dan tombol WhatsApp sempat terlihat—padahal biaya klik sudah terpotong.',
          '**Kebocoran #2 — Keterlambatan respons WhatsApp di jam sibuk dan malam hari:** Banyak calon pembeli membuka iklan pada jam istirahat siang atau malam hari setelah jam kerja. Bila chat masuk pukul 20.30 baru dibalas admin pukul 09.30 keesokan paginya, urgensi sudah dingin atau prospek telah mengonfirmasi jadwal dengan penyedia lain yang merespons lebih sigap.',
        ],
      },
      {
        type: 'h2',
        id: 'bedah-arsitektur-duet-web-cepat-dan-ai-agent-whatsapp-sop',
        text: 'Bedah Arsitektur: Menutup Celah dengan Duet Web <2 Detik + AI Agent WhatsApp',
      },
      {
        type: 'paragraph',
        text: 'Memperbaiki salah satu sisi saja belum cukup: website super cepat tetap bocor jika chat masuk dibiarkan mengendap semalaman, dan AI Agent cepat tidak akan menerima prospek jika pengunjung keluar sebelum menekan tombol WhatsApp. Karena itu, arsitektur akuisisi modern menggabungkan dua pilar saling melengkapi:',
      },
      {
        type: 'ol',
        items: [
          '**Pilar 1 — Landing page <2 detik melalui [Jasa Pembuatan Website](/id/jasa/pembuatan-website):** Gambar dikompresi modern, ukuran adaptif untuk layar HP, bundle skrip ringkas tanpa plugin bloat, dan tombol CTA WhatsApp terlihat jelas sejak layar pertama. Pendekatan yang sama kami buktikan pada studi kasus [Rumah Tropis](/id/portfolio/rumah-tropis) sehingga katalog visual tajam tetap terbuka di bawah 2 detik di seluler.',
          '**Pilar 2 — Penangkapan & kualifikasi prospek 24 jam lewat [Jasa AI Agent WhatsApp](/id/jasa/ai-agent):** Begitu calon pembeli menekan tombol WhatsApp (baik dari landing page maupun Click-to-WhatsApp Ads), AI Agent terkunci SOP langsung membalas dalam hitungan detik, menjawab syarat layanan resmi, mengumpulkan parameter inti prospek (lokasi, kebutuhan, jadwal), lalu mencatatnya rapi ke kalender atau database tim sales.',
          '**Pilar 3 — Serah terima hangat ke tim manusia (Human-in-the-Loop):** Pada pagi hari atau jam kerja, staf sales tidak lagi menyaring ratusan chat mentah satu per satu, melainkan langsung menindaklanjuti daftar prospek terkualifikasi yang siap negosiasi atau survei—pola yang juga krusial pada [Solusi Properti & Developer](/id/industri/properti-developer).',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Uji Sendiri Funnel Iklan Anda Malam Ini',
        text: 'Lakukan simulasi sederhana: buka tautan iklan Meta atau Google Ads bisnis Anda memakai jaringan 4G tanpa Wi-Fi pada malam hari, ukur waktu tampil penuh dengan stopwatch, lalu kirim pesan pertanyaan umum ke nomor WhatsApp bisnis Anda. Selisih antara klik dan balasan berkualitas adalah ruang perbaikan terbesar Anda.',
      },
      {
        type: 'h2',
        id: 'tabel-diagnosis-gejala-iklan-sepi-closing-dan-perbaikannya',
        text: 'Tabel Diagnosis: Gejala Iklan Sepi Closing, Akar Masalah, dan Solusi Teknis',
      },
      {
        type: 'table',
        caption:
          'Diagnosis kebocoran pasca-klik pada kampanye Meta Ads dan Google Ads beserta perbaikan teknisnya',
        headers: [
          'Gejala pada Laporan Iklan',
          'Akar Kebocoran Pasca-Klik',
          'Perbaikan Arsitektur (chestaadotcom)',
        ],
        rows: [
          [
            'Banyak klik iklan (Link Clicks), tetapi sangat sedikit Landing Page Views',
            'Halaman terlalu berat dibuka di HP sehingga pengunjung batal menunggu loading.',
            'Bangun ulang landing page dengan standar <2 detik, format gambar modern, dan skrip ringkas.',
          ],
          [
            'Banyak pengunjung membuka web, tetapi sedikit yang menekan tombol WA',
            'Pesan halaman tidak selaras dengan iklan atau tombol CTA tersembunyi/lambat muncul.',
            'Tata ulang struktur hero, kejelasan penawaran, dan tombol WA berkonteks layanan.',
          ],
          [
            'Chat WhatsApp masuk banyak di malam hari, tetapi pagi hari prospek tidak membalas lagi',
            'Jeda balasan terlalu panjang sehingga minat prospek turun atau pindah ke kompetitor.',
            'Aktifkan AI Agent WhatsApp 24 jam terkunci SOP untuk respon instan dan penjadwalan.',
          ],
          [
            'Admin kewalahan membalas chat berulang sehingga prospek serius tertimbun',
            'Tidak ada penyaringan awal otomatis dan pencatatan prospek masih manual.',
            'Gunakan kualifikasi otomatis + pencatatan terstruktur + human handover untuk prospek panas.',
          ],
        ],
      },
      {
        type: 'h2',
        id: 'checklist-praktis-tutup-kebocoran-iklan-dalam-5-langkah',
        text: 'Checklist Praktis 5 Langkah Menutup Kebocoran Iklan Meta & Google Ads',
      },
      {
        type: 'ol',
        items: [
          '**Bandingkan metrik Link Clicks vs Landing Page Views:** Selisih lebar di Meta Ads Manager adalah indikator langsung bahwa loading halaman seluler terlalu lambat.',
          '**Kunci waktu muat halaman iklan di bawah 2 detik:** Pastikan gambar utama, judul, dan tombol WhatsApp tampil bersih tanpa terhalang pop-up atau animasi berat.',
          '**Catat rata-rata waktu respons pertama WhatsApp:** Pisahkan waktu respons saat jam kerja vs di luar jam kerja (malam dan akhir pekan).',
          '**Tetapkan 4 pertanyaan kualifikasi SOP untuk AI Agent:** Pastikan setiap prospek baru langsung ditanya kebutuhan spesifik dan jadwal tindak lanjut tanpa terkesan kaku.',
          '**Simpan seluruh data prospek iklan di database milik perusahaan:** Jangan biarkan daftar prospek hasil belanja iklan hanya tersimpan di aplikasi chat ponsel pribadi staf.',
        ],
      },
      {
        type: 'h2',
        id: 'bedah-funnel-iklan-dan-wa-anda-lewat-audit-30-menit',
        text: 'Bedah Titik Bocor Iklan dan WhatsApp Anda Lewat Audit Gratis 30 Menit',
      },
      {
        type: 'paragraph',
        text: 'Di chestaadotcom, Chesta Azka (arsitektur dan teknologi) bersama Zeeshan (operasional dan client success) membantu pemilik bisnis menelusuri rantai penuh dari klik iklan hingga pencatatan prospek WhatsApp dalam sesi Audit Gratis 30 Menit (online maupun tatap muka di koridor BSD City, Tangerang Selatan, dan Jakarta Selatan).',
      },
      {
        type: 'paragraph',
        text: 'Ruang lingkup pengerjaan—baik optimasi landing page <2 detik, pemasangan AI Agent WhatsApp terkunci SOP, maupun keduanya—dihitung transparan sesuai kebutuhan hasil audit, dengan skema DP 50% dan pelunasan 50%, tanpa biaya lisensi per-user, serta 100% kepemilikan aset digital di tangan perusahaan Anda.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Cek Kebocoran Landing Page & Respons WhatsApp Iklan Anda',
        text: `Bawa tautan landing page iklan Anda ke sesi bedah langsung bersama kami. [Jadwalkan Audit Gratis 30 Menit via WhatsApp (+62 821-2544-7232)](${AUDIT_WA_URL_87_ID}) bersama Chesta Azka dan Zeeshan.`,
      },
    ],
    conclusion: [
      'Iklan Meta dan Google Ads yang sepi closing sering kali bukan hanya masalah materi kreatif, melainkan kebocoran teknis di tahap pasca-klik. Dengan menutup dua celah utama—mengubah landing page menjadi cepat di bawah 2 detik dan memasang AI Agent WhatsApp 24 jam terkunci SOP—setiap klik berbayar memiliki peluang jauh lebih bersih untuk menjadi percakapan dan jadwal penjualan nyata.',
    ],
    serviceLink: {
      slug: 'pembuatan-website',
      title: 'Website Cepat <2 Detik + AI Agent WhatsApp untuk Iklan Ads',
      description:
        'Tutup kebocoran pasca-klik kampanye Meta & Google Ads dengan kombinasi landing page sub-2 detik dan AI Agent WhatsApp 24 jam terkunci SOP.',
      href: '/id/jasa/pembuatan-website',
      label: 'Lihat Layanan Web Cepat',
    },
    faq: [
      {
        question:
          'Apakah saya harus memperbaiki website dan memasang AI Agent WhatsApp sekaligus?',
        answer:
          'Tidak selalu sekaligus. Melalui Audit Gratis 30 Menit, kami mengecek data kebocoran Anda terlebih dahulu—jika iklan Anda memakai Click-to-WhatsApp Ads tanpa website, fokus dimulai dari AI Agent WA; jika memakai landing page lambat, percepatan halaman diprioritaskan bersamaan atau lebih dulu.',
      },
      {
        question:
          'Bagaimana cara mengetahui apakah landing page iklan saya terlalu lambat di HP?',
        answer:
          'Periksa rasio Landing Page Views dibanding Link Clicks di dashboard Meta Ads serta uji langsung halaman memakai jaringan data 4G ponsel. Jika halaman butuh lebih dari 3–4 detik sampai tombol utama muncul, kebocoran kecepatan sedang terjadi.',
      },
      {
        question:
          'Apakah AI Agent WhatsApp untuk prospek iklan aman terhadap kebijakan Meta 2026?',
        answer:
          'Ya, selama berjalan di atas WhatsApp Business Platform resmi dan dikunci khusus untuk melayani pertanyaan layanan bisnis Anda sendiri dengan jalur eskalasi ke staf manusia.',
      },
      {
        question:
          'Bagaimana skema pengerjaan dan kepemilikan aset jika membangun landing page cepat plus AI Agent di chestaadotcom?',
        answer:
          'Estimasi dihitung transparan sesuai ruang lingkup setelah Audit Gratis 30 Menit dengan skema DP 50% dan pelunasan 50%, tanpa biaya lisensi per-user, serta 100% kepemilikan domain, kode, hosting, dan database prospek di tangan klien.',
      },
    ],
    relatedSlugs: [
      'studi-kasus-rumah-tropis-katalog-arsitektur-dibawah-2-detik',
      'ai-agent-developer-agen-properti-meta-ads',
      'kenapa-landing-page-lambat-bikin-iklan-boncos',
    ],
  },
];
