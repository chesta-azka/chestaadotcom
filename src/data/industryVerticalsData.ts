import type { LocaleCode } from '../lib/i18n';

export type IndustrySlugId =
  | 'klinik-gigi-estetika'
  | 'properti-developer'
  | 'fnb-multi-cabang'
  | 'logistik-gudang'
  | 'arsitektur-kontraktor'
  | 'sekolah-pesantren';

export type IndustrySlugEn =
  | 'dental-aesthetic-clinics'
  | 'property-developers'
  | 'multi-branch-fnb'
  | 'logistics-warehousing'
  | 'architecture-contractors'
  | 'schools-boarding-institutions';

export type IndustryVerticalSlug = IndustrySlugId | IndustrySlugEn;

export interface IndustryWorkflowStep {
  stepNumber: string;
  actor: 'AI Agent' | 'Validasi Sistem' | 'Staf Manusia' | 'System Validation' | 'Human Staff';
  title: string;
  detail: string;
}

export interface IndustryResponsibilityRow {
  scenario: string;
  handledBy: string;
  guardrailRule: string;
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustryVerticalData {
  key: 'klinik' | 'properti' | 'fnb' | 'logistik' | 'arsitektur' | 'sekolah';
  slug: IndustryVerticalSlug;
  alternateSlug: IndustryVerticalSlug;
  locale: LocaleCode;
  shortLabel: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  subheadline: string;
  directAnswerText: string;
  fieldBottlenecksHeading: string;
  fieldBottlenecks: string[];
  workflowHeading: string;
  workflowSteps: IndustryWorkflowStep[];
  aiVsHumanHeading: string;
  aiVsHumanRows: IndustryResponsibilityRow[];
  proofBadge: string;
  proofTitle: string;
  proofDescription: string;
  proofHref: string;
  primaryServiceHref: string;
  primaryServiceLabel: string;
  faqs: IndustryFaqItem[];
  whatsappPrefillMessage: string;
  updatedAt: string;
}

export const INDUSTRY_ID_TO_EN_SLUG: Record<IndustrySlugId, IndustrySlugEn> = {
  'klinik-gigi-estetika': 'dental-aesthetic-clinics',
  'properti-developer': 'property-developers',
  'fnb-multi-cabang': 'multi-branch-fnb',
  'logistik-gudang': 'logistics-warehousing',
  'arsitektur-kontraktor': 'architecture-contractors',
  'sekolah-pesantren': 'schools-boarding-institutions',
};

export const INDUSTRY_EN_TO_ID_SLUG: Record<IndustrySlugEn, IndustrySlugId> = {
  'dental-aesthetic-clinics': 'klinik-gigi-estetika',
  'property-developers': 'properti-developer',
  'multi-branch-fnb': 'fnb-multi-cabang',
  'logistics-warehousing': 'logistik-gudang',
  'architecture-contractors': 'arsitektur-kontraktor',
  'schools-boarding-institutions': 'sekolah-pesantren',
};

const INDUSTRY_VERTICALS_ID: readonly IndustryVerticalData[] = [
  {
    key: 'klinik',
    slug: 'klinik-gigi-estetika',
    alternateSlug: 'dental-aesthetic-clinics',
    locale: 'id',
    shortLabel: 'Klinik Gigi & Estetika',
    eyebrow: 'Solusi Industri · Klinik Gigi & Estetika',
    metaTitle: 'AI Agent WhatsApp Klinik Gigi & Estetika | chestaadotcom',
    metaDescription:
      'AI Agent WhatsApp klinik gigi dan estetika: booking jadwal 24 jam, reminder kontrol pasien, dan eskalasi wajib pertanyaan medis ke staf manusia. Audit gratis.',
    keywords: [
      'ai agent whatsapp klinik gigi',
      'otomasi booking klinik estetika',
      'chatbot sop klinik human in the loop',
      'jasa ai agent klinik indonesia',
    ],
    h1: 'AI Agent WhatsApp untuk Klinik Gigi & Estetika: Booking 24 Jam & Eskalasi Medis Aman',
    subheadline:
      'Tangani pertanyaan persiapan tindakan, cek slot dokter/terapis di kalender, kirim pengingat kontrol H-1 secara otomatis, dan kunci seluruh pertanyaan medis atau keluhan pascatindakan agar langsung ditangani staf klinik.',
    directAnswerText:
      'AI Agent WhatsApp untuk klinik gigi dan estetika yang dibangun chestaadotcom menangani booking jadwal 24 jam langsung ke kalender dokter atau terapis, menjawab prosedur non-medis sesuai SOP klinik, mengirim pengingat kontrol pasien otomatis, serta menerapkan guardrails ketat agar setiap pertanyaan diagnosis atau keluhan medis langsung dialihkan ke perawat atau admin manusia tanpa biaya per-user.',
    fieldBottlenecksHeading: 'Hambatan Operasional Harian di Front Office Klinik',
    fieldBottlenecks: [
      'Pasien menanyakan ketersediaan slot dokter gigi atau terapis di luar jam praktik dan akhirnya berpindah ke klinik lain karena baru dibalas keesokan paginya.',
      'Front office sibuk melayani pasien di meja resepsionis sehingga jadwal booking dari WhatsApp kerap bentrok atau lupa dicatat ke spreadsheet.',
      'Tingkat pasien batal hadir (no-show) tinggi karena admin tidak sempat mengirim pengingat kontrol H-1 secara konsisten.',
      'Risiko besar jika bot generik sembarangan memberikan saran medis, dosis obat, atau klaim hasil perawatan di luar kewenangan dokter.',
    ],
    workflowHeading: 'Alur Kerja AI Agent Klinik Langkah demi Langkah',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Membaca Kebutuhan Perawatan & Cabang',
        detail:
          'Pasien mengirim pesan bahasa sehari-hari seperti "Besok sore ada slot scaling atau facial?". AI mengenali jenis layanan, cabang, dan preferensi waktu tanpa memaksa menu angka.',
      },
      {
        stepNumber: '02',
        actor: 'Validasi Sistem',
        title: 'Cek Slot Kalender Dokter & Kunci Batas Medis',
        detail:
          'Sistem memeriksa jadwal aktual dokter/terapis, memverifikasi syarat persiapan dari SOP resmi klinik, dan memblokir segala bentuk saran diagnosis atau resep.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Konfirmasi Booking & Jadwalkan Pengingat Kontrol',
        detail:
          'Slot langsung tercatat ke kalender dan daftar kunjungan klinik, lalu pengingat otomatis H-1 serta panduan persiapan sebelum datang dijadwalkan untuk pasien.',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Eskalasi Medis & Keluhan Pascatindakan',
        detail:
          'Jika pasien mengeluhkan nyeri, alergi, efek samping, atau menanyakan kondisi medis spesifik, balasan otomatis berhenti seketika dan staf klinik menerima ringkasan konteks.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: AI Agent vs Staf Klinik',
    aiVsHumanRows: [
      {
        scenario: 'Cek jam praktik, lokasi cabang, dan syarat persiapan perawatan dari SOP',
        handledBy: 'AI Agent (Otomatis 24/7)',
        guardrailRule: 'Hanya merujuk dokumen SOP resmi klinik yang telah disetujui manajemen.',
      },
      {
        scenario: 'Booking, ubah jadwal (reschedule), dan pengingat kontrol H-1',
        handledBy: 'AI Agent + Validasi Kalender',
        guardrailRule: 'Validasi ketersediaan slot aktual agar tidak terjadi jadwal ganda.',
      },
      {
        scenario: 'Pertanyaan diagnosis, kontraindikasi, kehamilan, atau keluhan nyeri pascatindakan',
        handledBy: 'Staf Manusia Wajib (HITL)',
        guardrailRule: 'Diblokir penuh pada lapisan aturan sistem; eskalasi prioritas ke perawat/dokter.',
      },
      {
        scenario: 'Permintaan paket khusus, komplain layanan, atau penyesuaian pembayaran',
        handledBy: 'Admin Front Office',
        guardrailRule: 'AI meneruskan ringkasan identitas pasien dan riwayat pesan agar staf langsung menindaklanjuti.',
      },
    ],
    proofBadge: 'Contoh Alur & Rekam Jejak Rekayasa',
    proofTitle: 'Arsitektur Web Cepat (<2 Detik) + AI Agent WhatsApp Terkunci SOP',
    proofDescription:
      'Kami menggabungkan disiplin halaman seluler cepat seperti pada studi kasus Rumah Tropis (<2 detik) dengan sistem pencatatan tervalidasi seperti pada proyek nyata konfidensial kami (klien dirahasiakan) agar data pasien dan jadwal klinik tetap akurat di bawah kepemilikan penuh klinik Anda.',
    proofHref: '/id/jasa/ai-agent',
    primaryServiceHref: '/id/jasa/ai-agent',
    primaryServiceLabel: 'Pelajari Pilar Jasa AI Agent WhatsApp',
    faqs: [
      {
        question: 'Apakah AI Agent aman digunakan untuk klinik gigi dan estetika tanpa melanggar etika medis?',
        answer:
          'Ya, karena AI Agent dirancang khusus untuk administrasi non-medis (jadwal, lokasi, syarat persiapan dari SOP resmi) dan dikunci secara deterministik agar tidak pernah memberi diagnosis, resep, atau saran medis.',
      },
      {
        question: 'Bagaimana jika pasien ingin mengubah jadwal atau membatalkan kunjungan mendadak?',
        answer:
          'AI Agent memverifikasi nomor atau nama pasien, mengecek slot pengganti di kalender klinik sesuai batas waktu pembatalan pada SOP, lalu memperbarui jadwal dan memberi tahu front office.',
      },
      {
        question: 'Apakah data riwayat chat pasien klinik dibagikan atau dipakai melatih AI pihak ketiga?',
        answer:
          'Tidak. Seluruh basis data, log percakapan, dan infrastruktur berada di bawah kepemilikan 100% klinik Anda sesuai ketentuan perlindungan data pribadi dan kebijakan WhatsApp Business Platform resmi.',
      },
      {
        question: 'Bagaimana cara memulai pemasangan sistem AI Agent untuk klinik kami?',
        answer:
          'Dimulai dari Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan untuk memetakan daftar layanan, SOP front office, dan alur kalender klinik Anda. Ruang lingkup dan estimasi disusun tertulis setelah audit.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami mengelola klinik gigi/estetika dan ingin menjadwalkan Audit Gratis 30 Menit untuk membangun AI Agent WhatsApp booking 24 jam dengan eskalasi medis aman.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'properti',
    slug: 'properti-developer',
    alternateSlug: 'property-developers',
    locale: 'id',
    shortLabel: 'Properti & Developer',
    eyebrow: 'Solusi Industri · Developer & Agen Properti',
    metaTitle: 'AI Agent WhatsApp Properti & Developer | chestaadotcom',
    metaDescription:
      'AI Agent WhatsApp developer & agen properti: kualifikasi prospek iklan Meta/Google Ads 24 jam, kirim katalog unit sesuai kriteria, dan jadwal survei lokasi.',
    keywords: [
      'ai agent whatsapp properti',
      'kualifikasi prospek iklan properti otomatis',
      'otomasi whatsapp developer perumahan',
      'jadwal survei lokasi ai agent',
    ],
    h1: 'AI Agent WhatsApp untuk Developer & Agen Properti: Kualifikasi Prospek Iklan & Jadwal Survei 24 Jam',
    subheadline:
      'Tangkap setiap klik iklan Meta dan Google Ads dalam hitungan detik, saring kebutuhan lokasi, kisaran budget, serta metode bayar secara sopan, kirim brosur unit yang relevan, dan kunci jadwal survei ke kalender marketing.',
    directAnswerText:
      'AI Agent WhatsApp untuk developer dan agen properti dari chestaadotcom menyaring prospek masuk dari iklan Meta dan Google Ads selama 24 jam, mencocokkan preferensi lokasi serta tipe unit dengan katalog resmi proyek, menjadwalkan survei lokasi langsung ke kalender tim pemasaran, dan menyerahkan ringkasan prospek hangat ke agen manusia dengan kepemilikan database 100% di tangan perusahaan.',
    fieldBottlenecksHeading: 'Kebocoran Prospek di Tim Pemasaran Properti',
    fieldBottlenecks: [
      'Klik iklan Meta Ads dan Google Ads banyak masuk pukul 20.00–23.00 WIB saat marketing tidak aktif; keesokan paginya minat prospek sudah dingin.',
      'Tim marketing menghabiskan jam kerja menanyakan pertanyaan berulang (lokasi dicari, tipe unit, kisaran anggaran, rencana KPR/cash) kepada prospek yang belum tersaring.',
      'Brosur unit sering salah kirim atau tidak tercatat siapa yang sudah menerima informasi proyek tertentu.',
      'Prospek yang tidak langsung survei pada minggu pertama jarang ter-follow-up secara tertib karena data tersebar di ponsel pribadi masing-masing agen.',
    ],
    workflowHeading: 'Alur Kerja AI Agent Kualifikasi Properti',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Sambut Prospek Iklan dalam Hitungan Detik',
        detail:
          'Begitu calon pembeli mengetuk tombol WhatsApp dari iklan atau landing page, AI langsung menyapa sesuai nama proyek dan menanyakan kebutuhan utama secara alami.',
      },
      {
        stepNumber: '02',
        actor: 'AI Agent',
        title: 'Saring Kriteria & Kirim Katalog Unit Resmi',
        detail:
          'AI menanyakan area incaran, tipe hunian atau komersial, rencana pembiayaan, serta timeline pembelian, lalu mengirim tautan brosur dan spesifikasi unit yang cocok dari dokumen resmi proyek.',
      },
      {
        stepNumber: '03',
        actor: 'Validasi Sistem',
        title: 'Catat ke Database Prospek & Kunci Jadwal Survei',
        detail:
          'Profil calon pembeli tercatat rapi ke spreadsheet atau CRM terpusat perusahaan lengkap dengan asal kampanye dan slot survei lokasi terkonfirmasi.',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Serah Terima Prospek Hangat ke Agen Pemasaran',
        detail:
          'Saat prospek siap negosiasi unit, simulasi cicilan khusus, atau jadwal survei terkonfirmasi, agen menerima ringkasan singkat untuk langsung menutup pertemuan.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: AI Agent vs Agen Properti',
    aiVsHumanRows: [
      {
        scenario: 'Respons awal iklan 24 jam, lokasi cluster, fasilitas, dan pengiriman brosur resmi',
        handledBy: 'AI Agent (Otomatis 24/7)',
        guardrailRule: 'Hanya menggunakan spesifikasi unit dan dokumen brosur resmi dari developer.',
      },
      {
        scenario: 'Kualifikasi kriteria (tipe unit, kisaran budget, rencana survei) & input CRM',
        handledBy: 'AI Agent + Tool-Calling CRM',
        guardrailRule: 'Skema data tervalidasi agar tidak ada kolom kontak atau proyek yang hilang.',
      },
      {
        scenario: 'Negosiasi diskon khusus, skema pembayaran custom, dan pendampingan akad/KPR',
        handledBy: 'Agen / Marketing Manusia (HITL)',
        guardrailRule: 'AI dilarang menjanjikan potongan atau syarat kredit di luar ketentuan tertulis.',
      },
      {
        scenario: 'Pengingat jadwal survei H-1 & konfirmasi kehadiran ke lokasi show unit',
        handledBy: 'Otomasi Workflow Terjadwal',
        guardrailRule: 'Mengikuti jendela komunikasi dan aturan template resmi WhatsApp Business Platform.',
      },
    ],
    proofBadge: 'Sinergi Web Cepat & AI Agent Properti',
    proofTitle: 'Landing Page Cepat (<2 Detik) + Corong WhatsApp Properti Tanpa Biaya Per-Agen',
    proofDescription:
      'Terbukti pada arsitektur katalog visual cepat Rumah Tropis (<2 detik di seluler), halaman proyek yang terbuka seketika mencegah klik iklan terbuang sebelum masuk ke AI Agent WhatsApp—dan database prospek tetap menjadi milik 100% perusahaan Anda.',
    proofHref: '/id/portfolio/rumah-tropis',
    primaryServiceHref: '/id/jasa/ai-agent',
    primaryServiceLabel: 'Pelajari Pilar Jasa AI Agent WhatsApp',
    faqs: [
      {
        question: 'Apakah AI Agent bisa membedakan prospek dari beberapa proyek atau cluster sekaligus?',
        answer:
          'Bisa. Berdasarkan pesan awal atau parameter halaman iklan asal, AI langsung memuat spesifikasi proyek terkait dan mencatat sumber kampanyenya ke database pemasaran Anda.',
      },
      {
        question: 'Apakah AI akan menjanjikan diskon atau persetujuan KPR secara sembarangan?',
        answer:
          'Tidak. Aturan deterministik mengunci AI agar hanya menyampaikan informasi fasilitas, spesifikasi, dan prosedur resmi; seluruh negosiasi komersial dan simulasi khusus langsung diarahkan ke marketing manusia.',
      },
      {
        question: 'Bagaimana pembagian prospek ke beberapa agen atau sales in-house?',
        answer:
          'Sistem dapat menyalurkan ringkasan prospek terkualifikasi secara bergiliran (round-robin) atau berdasarkan cluster/area ke tim sales Anda tanpa tambahan biaya lisensi per kursi agen.',
      },
      {
        question: 'Apakah landing page proyek kami juga bisa dioptimalkan agar iklan lebih efisien?',
        answer:
          'Ya. Dalam sesi Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan, kami memeriksa kecepatan landing page iklan sekaligus alur penerimaan WhatsApp agar tidak ada kebocoran dari klik hingga jadwal survei.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami dari tim developer/agensi properti dan ingin menjadwalkan Audit Gratis 30 Menit untuk AI Agent WhatsApp kualifikasi prospek iklan dan jadwal survei.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'fnb',
    slug: 'fnb-multi-cabang',
    alternateSlug: 'multi-branch-fnb',
    locale: 'id',
    shortLabel: 'F&B & Multi-Cabang',
    eyebrow: 'Solusi Industri · Restoran, Kafe & Brand F&B',
    metaTitle: 'AI Agent & Sistem F&B Multi-Cabang | chestaadotcom',
    metaDescription:
      'Solusi F&B multi-cabang: pencatatan suhu, stok, dan barang gagal harian plus AI Agent WhatsApp reservasi meja & katering tanpa biaya per-user di Indonesia.',
    keywords: [
      'ai agent whatsapp restoran kafe',
      'sistem pencatatan suhu stok fnb',
      'otomasi reservasi katering whatsapp',
      'software operasional fnb multi cabang',
    ],
    h1: 'AI Agent WhatsApp & Sistem Operasional untuk Restoran, Kafe & Brand F&B Multi-Cabang',
    subheadline:
      'Gabungkan pencatatan harian suhu chiller, stok bahan baku, dan barang gagal (waste/defect) lewat browser HP staf outlet dengan AI Agent WhatsApp yang menangani reservasi rombongan dan pesanan katering 24 jam.',
    directAnswerText:
      'chestaadotcom membangun solusi operasional F&B multi-cabang yang memadukan sistem pencatatan suhu, stok, dan barang gagal harian dari HP staf outlet bersama AI Agent WhatsApp untuk reservasi meja dan pesanan katering. Berangkat dari pengalaman proyek nyata (klien dirahasiakan) pada brand minuman, seluruh data outlet tersentralisasi real-time di bawah kepemilikan penuh perusahaan tanpa biaya per-cabang atau per-user.',
    fieldBottlenecksHeading: 'Titik Bocor Operasional pada Brand F&B & Multi-Cabang',
    fieldBottlenecks: [
      'Laporan suhu penyimpanan dingin, sisa stok harian, dan catatan barang gagal (waste) dari tiap outlet masih dikirim lewat foto grup chat sehingga sulit diaudit manajemen.',
      'Saat jam makan siang dan akhir pekan, staf kasir tidak sempat membalas chat WhatsApp yang menanyakan ketersediaan meja rombongan atau menu katering.',
      'Perhitungan bahan baku atau selisih stok antar cabang terlambat diketahui karena rekap spreadsheet baru dikerjakan di akhir pekan.',
      'Biaya langganan software operasional membengkak setiap kali outlet baru dibuka atau jumlah staf shift bertambah.',
    ],
    workflowHeading: 'Alur Kerja Terpadu: Outlet Lapangan + WhatsApp Pelanggan',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'Staf Manusia',
        title: 'Input Suhu, Stok & Barang Gagal dari Browser HP',
        detail:
          'Staf outlet membuka aplikasi web ringan di HP untuk mencatat suhu chiller, pemakaian stok, dan barang gagal dengan stempel waktu server serta bukti foto bila diperlukan.',
      },
      {
        stepNumber: '02',
        actor: 'Validasi Sistem',
        title: 'Peringatan Otomatis Anomali Suhu & Stok Minimum',
        detail:
          'Sistem menandai suhu di luar ambang batas atau stok bahan kritis lalu mengirim notifikasi terstruktur ke manajer operasional tanpa menunggu rekap manual.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Tangani Reservasi Meja & Pertanyaan Katering 24 Jam',
        detail:
          'Di sisi pelanggan, AI Agent WhatsApp menjawab jam operasional, cabang terdekat, katalog menu resmi, serta mencatat detail reservasi rombongan atau kebutuhan katering.',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Eskalasi Pesanan Besar & Komplain Tamu',
        detail:
          'Pesanan katering korporat, permintaan khusus alergi, atau keluhan tamu langsung diteruskan ke PIC cabang beserta ringkasan percakapan lengkap.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: Sistem & AI vs Tim Outlet',
    aiVsHumanRows: [
      {
        scenario: 'Pertanyaan menu resmi, jam buka cabang, lokasi, dan reservasi standar',
        handledBy: 'AI Agent WhatsApp (24/7)',
        guardrailRule: 'Mengacu kapasitas meja dan daftar menu resmi per cabang.',
      },
      {
        scenario: 'Pencatatan suhu, stok harian, barang gagal & rekap lintas outlet',
        handledBy: 'Web App Operasional + Validasi Server',
        guardrailRule: 'Stempel waktu server otomatis dan hak akses per outlet (RBAC).',
      },
      {
        scenario: 'Pesanan katering jumlah besar, permintaan menu custom, atau komplain rasa/layanan',
        handledBy: 'PIC Cabang / Manajer (HITL)',
        guardrailRule: 'Eskalasi cepat dengan rangkuman tanggal, jumlah porsi, dan cabang tujuan.',
      },
      {
        scenario: 'Tindakan perbaikan saat suhu penyimpanan menyimpang dari standar mutu',
        handledBy: 'Tim Operasional & QA',
        guardrailRule: 'Sistem mengirim notifikasi anomali dan menyimpan jejak audit tindak lanjut.',
      },
    ],
    proofBadge: 'Proyek Nyata · Klien Dirahasiakan',
    proofTitle: 'Pengalaman Sistem Pencatatan Suhu, Stok & Barang Gagal Brand Minuman',
    proofDescription:
      'Kami telah membangun sistem pencatatan suhu, stok, dan barang gagal bagi sebuah brand minuman (Proyek nyata · klien dirahasiakan) yang memangkas rekap manual lintas shift dengan kepemilikan penuh kode dan data di tangan klien.',
    proofHref: '/id/portfolio/sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
    primaryServiceHref: '/id/jasa/software-custom',
    primaryServiceLabel: 'Pelajari Pilar Software Operasional Custom',
    faqs: [
      {
        question: 'Apakah staf outlet perlu menginstal aplikasi berat di ponsel pribadi mereka?',
        answer:
          'Tidak. Sistem dibangun berbasis web mobile-first yang ringan dibuka langsung dari browser HP standar dan diamankan dengan akun peran (RBAC) per cabang.',
      },
      {
        question: 'Apakah kami bisa mulai dari AI Agent reservasi dulu, lalu menambah modul pencatatan stok nanti?',
        answer:
          'Bisa. Kami merancang arsitektur secara modular agar perusahaan dapat memulai dari hambatan operasional yang paling mendesak dan menambahkan modul berikutnya tanpa membangun ulang dari awal.',
      },
      {
        question: 'Jika kami membuka cabang baru, apakah ada tambahan biaya lisensi per cabang atau per staf?',
        answer:
          'Tidak ada biaya lisensi per-user maupun per-cabang kepada chestaadotcom. Anda memiliki 100% kode sumber, domain, server, dan database operasional.',
      },
      {
        question: 'Bagaimana proses pemetaan alur F&B sebelum mulai pengerjaan?',
        answer:
          'Kami memulai dari Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan untuk meninjau alur laporan outlet dan chat WhatsApp harian Anda, lalu menyusun ruang lingkup tertulis.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami mengelola bisnis F&B/multi-cabang dan ingin menjadwalkan Audit Gratis 30 Menit untuk sistem pencatatan stok/suhu/barang gagal serta AI Agent WhatsApp.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'logistik',
    slug: 'logistik-gudang',
    alternateSlug: 'logistics-warehousing',
    locale: 'id',
    shortLabel: 'Logistik & Gudang',
    eyebrow: 'Solusi Industri · Gudang Logistik & Distributor',
    metaTitle: 'AI Agent & Sistem Gudang Logistik B2B | chestaadotcom',
    metaDescription:
      'Sistem operasional gudang logistik & AI Agent WhatsApp B2B: pantau inbound/outbound, rekap surat jalan, dan cek status pengiriman tanpa input ganda.',
    keywords: [
      'sistem operasional gudang logistik',
      'ai agent whatsapp cek resi surat jalan',
      'otomasi rekap stok gudang distributor',
      'software gudang tanpa biaya per user',
    ],
    h1: 'AI Agent WhatsApp & Sistem Operasional Gudang Logistik: Alur Barang & Surat Jalan Tanpa Input Ganda',
    subheadline:
      'Hilangkan selisih antara catatan fisik checker gudang, surat jalan armada, dan laporan admin dengan aplikasi web mobile-first yang tersambung ke AI Agent WhatsApp untuk cek status pengiriman pelanggan B2B.',
    directAnswerText:
      'Solusi logistik dan gudang chestaadotcom menggabungkan sistem operasional inbound, outbound, dan validasi surat jalan (DO) langsung dari browser HP checker dengan AI Agent WhatsApp yang melayani cek status pengiriman serta rekap stok harian tanpa input ganda. Berbasis pengalaman proyek nyata sistem operasional gudang logistik (klien dirahasiakan), seluruh aset dimiliki penuh 100% tanpa biaya lisensi per-user.',
    fieldBottlenecksHeading: 'Hambatan Harian di Gudang Logistik & Distribusi B2B',
    fieldBottlenecks: [
      'Checker gudang mencatat barang masuk dan keluar di kertas atau grup WhatsApp, lalu admin kantor mengetik ulang ke spreadsheet sehingga rawan salah angka dan selisih SKU.',
      'Pelanggan B2B atau tim sales terus menghubungi admin gudang via WhatsApp hanya untuk menanyakan status surat jalan, posisi armada, atau ketersediaan stok.',
      'Bukti foto serah terima barang tersebar di riwayat chat pribadi supir dan sulit dicari kembali saat terjadi komplain selisih kirim.',
      'Software ERP/WMS generik membebankan biaya lisensi tinggi per akun staf gudang meski tim hanya membutuhkan alur inbound, outbound, dan surat jalan yang ringkas.',
    ],
    workflowHeading: 'Alur Kerja Tervalidasi Gudang & Layanan WhatsApp B2B',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'Staf Manusia',
        title: 'Catat Inbound, Outbound & Surat Jalan dari HP Checker',
        detail:
          'Checker memindai atau memilih SKU, memasukkan kuantitas, melampirkan bukti foto muat/serah terima, dan sistem mengunci stempel waktu server secara otomatis.',
      },
      {
        stepNumber: '02',
        actor: 'Validasi Sistem',
        title: 'Pembaruan Saldo Stok Real-Time & Penanda Batas Minimum',
        detail:
          'Setiap dokumen masuk/keluar langsung memperbarui saldo per SKU dan menghasilkan rekap surat jalan harian siap audit tanpa pengetikan ulang.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Layanan Cek Status Surat Jalan & Stok via WhatsApp',
        detail:
          'Klien B2B terverifikasi atau tim sales dapat menanyakan status surat jalan dan ketersediaan barang lewat WhatsApp; AI membaca data aktual sesuai hak akses.',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Eskalasi Klaim Selisih Kirim & Penjadwalan Khusus',
        detail:
          'Jika terjadi laporan barang rusak, selisih muatan, atau permintaan kirim di luar rute standar, sistem langsung meneruskan tiket berlampir log surat jalan ke kepala gudang.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: Sistem & AI vs Tim Gudang',
    aiVsHumanRows: [
      {
        scenario: 'Input inbound/outbound, validasi surat jalan, dan lampiran bukti foto armada',
        handledBy: 'Checker via Web App Mobile-First',
        guardrailRule: 'Validasi jumlah SKU dan stempel waktu server mencegah duplikasi catatan.',
      },
      {
        scenario: 'Pertanyaan status resi, nomor surat jalan, dan jadwal kirim rutin via WhatsApp',
        handledBy: 'AI Agent WhatsApp (Read-Only Terverifikasi)',
        guardrailRule: 'Hanya menampilkan data milik pelanggan atau staf yang terautentikasi.',
      },
      {
        scenario: 'Laporan selisih barang, barang rusak di perjalanan, atau retur',
        handledBy: 'Kepala Gudang / CS Operasional (HITL)',
        guardrailRule: 'Eskalasi langsung dengan referensi nomor surat jalan dan foto serah terima.',
      },
      {
        scenario: 'Penyesuaian stok opname manual (stock adjustment) dan koreksi dokumen',
        handledBy: 'Manajer Berwenang (RBAC)',
        guardrailRule: 'Wajib persetujuan peran admin/manajer dengan jejak audit tidak dapat dihapus.',
      },
    ],
    proofBadge: 'Proyek Nyata · Klien Dirahasiakan',
    proofTitle: 'Pengalaman Sistem Manajemen Operasional Gudang Logistik',
    proofDescription:
      'Kami telah membangun sistem operasional gudang logistik (Proyek nyata · klien dirahasiakan) yang menangani input inbound/outbound dari HP checker, validasi surat jalan anti-selisih, saldo stok per SKU, dan kontrol akses RBAC tanpa biaya per-user.',
    proofHref: '/id/portfolio/sistem-operasional-gudang-logistik',
    primaryServiceHref: '/id/jasa/software-custom',
    primaryServiceLabel: 'Pelajari Pilar Software Operasional Custom',
    faqs: [
      {
        question: 'Apakah sistem dapat mencegah pelanggan melihat data pengiriman atau stok milik klien lain?',
        answer:
          'Ya. Isolasi akses berbasis peran (RBAC) dan verifikasi identitas nomor di sisi server memastikan AI Agent hanya dapat mengambil data pesanan yang terkait dengan akun pelanggan atau staf terkait.',
      },
      {
        question: 'Apakah checker gudang mudah memakai sistem ini saat jaringan di area gudang tidak stabil?',
        answer:
          'Antarmuka dirancang sangat ringan (mobile-first) dengan langkah input minimal sehingga cepat dibuka dari browser HP standar tanpa perlu perangkat mahal.',
      },
      {
        question: 'Apakah bisa mengekspor rekap surat jalan dan mutasi stok harian untuk tim finance?',
        answer:
          'Bisa. Rekap mutasi stok dan daftar surat jalan dapat diekspor rapi atau dihubungkan langsung ke alur penagihan dan invoice otomatis.',
      },
      {
        question: 'Bagaimana penentuan ruang lingkup pembangunan untuk gudang kami?',
        answer:
          'Dimulai dari Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan untuk meninjau alur surat jalan dan pencatatan stok berjalan, dilanjutkan proposal ruang lingkup tertulis tanpa biaya per-user.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami mengelola gudang logistik/distribusi dan ingin menjadwalkan Audit Gratis 30 Menit untuk sistem operasional gudang, surat jalan, dan AI Agent WhatsApp.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'arsitektur',
    slug: 'arsitektur-kontraktor',
    alternateSlug: 'architecture-contractors',
    locale: 'id',
    shortLabel: 'Arsitektur & Kontraktor',
    eyebrow: 'Solusi Industri · Studio Arsitektur & Kontraktor',
    metaTitle: 'Web Cepat <2 Detik & AI Agent Arsitektur | chestaadotcom',
    metaDescription:
      'Website katalog cepat <2 detik ala Rumah Tropis plus AI Agent WhatsApp filter kebutuhan proyek & jadwal konsultasi bagi studio arsitektur dan kontraktor.',
    keywords: [
      'website studio arsitektur cepat',
      'ai agent whatsapp kontraktor bangunan',
      'kualifikasi proyek desain bangun otomatis',
      'studi kasus rumah tropis chestaadotcom',
    ],
    h1: 'Website Katalog Cepat (<2 Detik) & AI Agent WhatsApp untuk Studio Arsitektur & Kontraktor',
    subheadline:
      'Tampilkan portofolio foto proyek resolusi tinggi yang terbuka di bawah 2 detik di ponsel calon klien seperti pada studi kasus Rumah Tropis, dipadukan AI Agent WhatsApp yang menyaring lokasi lahan, luas bangunan, dan jadwal konsultasi awal.',
    directAnswerText:
      'Untuk studio arsitektur dan kontraktor desain-bangun, chestaadotcom memadukan website katalog portofolio berkecepatan muat di bawah 2 detik di seluler (terbukti pada studi kasus Rumah Tropis) dengan AI Agent WhatsApp yang menyaring kebutuhan awal proyek—lokasi, jenis bangunan, perkiraan luas, dan timeline—sebelum menjadwalkan konsultasi langsung bersama arsitek atau pimpinan proyek Anda.',
    fieldBottlenecksHeading: 'Tantangan Digital Studio Arsitektur & Kontraktor',
    fieldBottlenecks: [
      'Website portofolio penuh foto besar sering terbuka 5–8 detik di ponsel sehingga calon klien dari iklan atau pencarian organik menutup halaman sebelum melihat karya studio.',
      'Pesan WhatsApp masuk kerap sangat umum ("Pak mau tanya bangun rumah") dan arsitek senior habis waktu menggali informasi dasar satu per satu.',
      'Calon klien yang menghubungi pada malam hari atau akhir pekan tidak mendapat gambaran alur kerja studio sehingga berpindah ke kontraktor lain.',
      'Tidak ada batas tegas pada bot generik sehingga rawan menebak angka biaya bangun per meter persegi sebelum survei dan gambar kerja.',
    ],
    workflowHeading: 'Alur Konversi dari Portofolio Cepat hingga Konsultasi Terjadwal',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'Validasi Sistem',
        title: 'Pengunjung Membuka Katalog Proyek di Bawah 2 Detik',
        detail:
          'Optimasi gambar modern, markup semantik, dan arsitektur ringan menjaga foto arsitektur tetap tajam namun terbuka seketika di jaringan seluler.',
      },
      {
        stepNumber: '02',
        actor: 'AI Agent',
        title: 'Filter Awal Kebutuhan Proyek di WhatsApp',
        detail:
          'Saat calon klien mengetuk WhatsApp, AI menanyakan secara profesional: lokasi lahan/bangunan, jenis proyek (hunian, ruko, kantor, renovasi), estimasi luas, dan target waktu mulai.',
      },
      {
        stepNumber: '03',
        actor: 'Validasi Sistem',
        title: 'Kunci Larangan Menebak RAB & Simpan Brief Proyek',
        detail:
          'Aturan sistem melarang AI mengarang estimasi RAB tanpa gambar/survei; ringkasan brief proyek langsung tersimpan ke tabel pipeline studio Anda.',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Jadwalkan Konsultasi atau Survei Bersama Arsitek',
        detail:
          'Setelah brief lengkap, AI menawarkan slot panggilan konsultasi dan menyerahkan ringkasan siap baca kepada arsitek atau project manager Anda.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: Web & AI vs Tim Arsitek',
    aiVsHumanRows: [
      {
        scenario: 'Menampilkan portofolio proyek cepat di HP & menjawab tahapan kerja studio',
        handledBy: 'Website <2 Detik + AI Agent',
        guardrailRule: 'Semua informasi proses desain-bangun diambil dari SOP resmi studio.',
      },
      {
        scenario: 'Mengumpulkan brief awal (lokasi, luas, fungsi ruang, referensi gaya) & jadwal diskusi',
        handledBy: 'AI Agent WhatsApp (24/7)',
        guardrailRule: 'Brief terstruktur tercatat otomatis ke spreadsheet atau CRM studio.',
      },
      {
        scenario: 'Estimasi RAB, spesifikasi material struktur, dan diskusi desain teknis',
        handledBy: 'Arsitek / Estimator Manusia (HITL)',
        guardrailRule: 'AI dikunci ketat agar tidak pernah mengeluarkan angka RAB sepihak.',
      },
      {
        scenario: 'Negosiasi kontrak kerja, jadwal survei lokasi, dan revisi desain klien aktif',
        handledBy: 'Pimpinan Studio / Project Manager',
        guardrailRule: 'Eskalasi langsung beserta catatan lengkap proyek.',
      },
    ],
    proofBadge: 'Studi Kasus Utama Publik',
    proofTitle: 'Rumah Tropis — Waktu Muat <2 Detik di Seluler untuk Katalog Arsitektur',
    proofDescription:
      'Studi kasus utama kami, Rumah Tropis, membuktikan bahwa galeri arsitektur resolusi tinggi dapat tetap tampil bersih dan terbuka di bawah 2 detik pada perangkat seluler sekaligus mengarahkan calon klien langsung ke jalur konsultasi WhatsApp.',
    proofHref: '/id/portfolio/rumah-tropis',
    primaryServiceHref: '/id/jasa/pembuatan-website',
    primaryServiceLabel: 'Pelajari Pilar Jasa Website Cepat (<2 Detik)',
    faqs: [
      {
        question: 'Apakah foto proyek arsitektur resolusi tinggi tidak akan buram bila dioptimalkan agar di bawah 2 detik?',
        answer:
          'Tidak. Kami memakai format gambar modern, ukuran responsif per layar perangkat, serta pemuatan prioritas sehingga visual tetap tajam saat tampil cepat di seluler.',
      },
      {
        question: 'Apakah AI Agent bisa menolak menebak harga bangun per meter persegi?',
        answer:
          'Ya. Guardrail deterministik mengunci AI agar menjelaskan tahapan desain dan survei terlebih dahulu, mengumpulkan spesifikasi proyek, lalu mengarahkan ke sesi konsultasi dengan estimator Anda.',
      },
      {
        question: 'Bisakah kami hanya memasang AI Agent WhatsApp jika sudah memiliki website sendiri?',
        answer:
          'Bisa. Saat Audit Gratis 30 Menit kami mengevaluasi kecepatan website Anda saat ini sekaligus alur WhatsApp, lalu merekomendasikan apakah cukup optimasi atau langsung integrasi AI Agent.',
      },
      {
        question: 'Apakah studio kami memegang kendali penuh atas domain, hosting, dan aset portofolio?',
        answer:
          'Ya, 100% kepemilikan domain, hosting, kode sumber, dan data prospek terdaftar atas nama studio atau perusahaan Anda.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami dari studio arsitektur/kontraktor dan ingin menjadwalkan Audit Gratis 30 Menit untuk website katalog cepat (<2 detik) dan AI Agent WhatsApp filter proyek.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'sekolah',
    slug: 'sekolah-pesantren',
    alternateSlug: 'schools-boarding-institutions',
    locale: 'id',
    shortLabel: 'Sekolah & Pesantren',
    eyebrow: 'Solusi Industri · Sekolah Swasta & Pondok Pesantren',
    metaTitle: 'AI Agent PPDB & Sistem Sekolah Pesantren | chestaadotcom',
    metaDescription:
      'AI Agent WhatsApp informasi PPDB 24 jam sesuai SOP yayasan dan sistem administrasi operasional sekolah/pondok pesantren terpusat tanpa biaya per-siswa.',
    keywords: [
      'ai agent whatsapp ppdb sekolah',
      'sistem internal pondok pesantren',
      'software administrasi yayasan tanpa biaya per siswa',
      'otomasi informasi pendaftaran pesantren',
    ],
    h1: 'AI Agent PPDB 24 Jam & Sistem Operasional Terpusat untuk Sekolah Swasta & Pondok Pesantren',
    subheadline:
      'Layani pertanyaan calon wali santri dan orang tua selama musim PPDB 24 jam sesuai panduan resmi yayasan, sekaligus rapikan data siswa/santri, pembayaran, dan komunikasi internal dalam satu sistem milik penuh lembaga.',
    directAnswerText:
      'chestaadotcom membangun AI Agent WhatsApp informasi PPDB 24 jam yang dikunci pada pedoman resmi yayasan serta sistem administrasi operasional sekolah dan pondok pesantren terpusat. Berdasarkan pengalaman proyek nyata sistem internal pondok pesantren (klien dirahasiakan), seluruh pengelolaan data santri, pencatatan pembayaran, dan informasi wali berjalan tertib dengan kepemilikan 100% lembaga tanpa biaya bulanan per-siswa.',
    fieldBottlenecksHeading: 'Tantangan Administrasi & Komunikasi Yayasan Pendidikan',
    fieldBottlenecks: [
      'Saat masa PPDB, panitia menerima ratusan pesan WhatsApp berulang tentang syarat berkas, jadwal tes masuk, program pendidikan, dan aturan asrama hingga malam hari.',
      'Data santri atau siswa, catatan pembayaran bulanan, dan laporan administrasi masih tersebar di buku manual, spreadsheet terpisah, dan banyak grup chat.',
      'Orang tua atau wali santri kesulitan mendapatkan satu sumber informasi status administrasi yang resmi dan mutakhir.',
      'Aplikasi pendidikan berbasis SaaS sering membebankan biaya berlangganan per siswa setiap bulan yang terus membebani anggaran operasional yayasan.',
    ],
    workflowHeading: 'Alur Kerja Terpadu: Layanan PPDB 24 Jam & Sistem Internal Yayasan',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Menjawab Pertanyaan PPDB Sesuai Panduan Resmi Yayasan',
        detail:
          'Calon wali santri menanyakan jadwal pendaftaran, syarat dokumen, kurikulum, atau prosedur kunjungan melalui WhatsApp; AI menjawab ramah dan persis mengikuti buku panduan resmi lembaga.',
      },
      {
        stepNumber: '02',
        actor: 'Validasi Sistem',
        title: 'Mencatat Data Calon Pendaftar & Jadwal Kunjungan',
        detail:
          'Data calon siswa/santri, jenjang pendidikan, dan jadwal observasi atau kunjungan orang tua tersimpan rapi ke daftar panitia PPDB tanpa input manual ulang.',
      },
      {
        stepNumber: '03',
        actor: 'Staf Manusia',
        title: 'Administrasi Data Santri, Pembayaran & Keuangan Terpusat',
        detail:
          'Tim tata usaha dan bendahara mengelola data aktif, rekap pembayaran, serta status administrasi melalui portal internal dengan hak akses berbasis peran (RBAC).',
      },
      {
        stepNumber: '04',
        actor: 'Staf Manusia',
        title: 'Eskalasi Konsultasi Pendidikan & Kasus Khusus',
        detail:
          'Pertanyaan terkait pengajuan keringanan, mutasi siswa, atau kondisi khusus santri langsung diteruskan kepada pengurus atau panitia berwenang.',
      },
    ],
    aiVsHumanHeading: 'Pembagian Tugas Tegas: AI Agent vs Pengurus Yayasan',
    aiVsHumanRows: [
      {
        scenario: 'Syarat berkas PPDB, alur daftar, jadwal tes, dan informasi program pendidikan',
        handledBy: 'AI Agent WhatsApp (24/7)',
        guardrailRule: 'Terkunci 100% pada dokumen SOP dan brosur resmi yayasan.',
      },
      {
        scenario: 'Pencatatan data calon pendaftar & pengingat jadwal observasi/daftar ulang',
        handledBy: 'AI Agent + Sistem Internal',
        guardrailRule: 'Tervalidasi masuk ke daftar panitia tanpa perlu salin-tempel dari chat.',
      },
      {
        scenario: 'Pengajuan beasiswa, dispensasi pembayaran, atau konsultasi pengasuhan santri',
        handledBy: 'Pengurus / Panitia Manusia (HITL)',
        guardrailRule: 'AI langsung menyerahkan percakapan beserta ringkasan kepada staf terkait.',
      },
      {
        scenario: 'Pengelolaan data santri, pencatatan pembayaran, dan laporan keuangan lembaga',
        handledBy: 'Portal Internal RBAC Milik Yayasan',
        guardrailRule: 'Akses terpisah antara bendahara, tata usaha, pengasuh, dan pimpinan yayasan.',
      },
    ],
    proofBadge: 'Proyek Nyata · Klien Dirahasiakan',
    proofTitle: 'Pengalaman Sistem Internal Administrasi & Keuangan Pondok Pesantren',
    proofDescription:
      'Kami telah merancang dan membangun sistem internal pondok pesantren (Proyek nyata · klien dirahasiakan) yang menyatukan data santri, pencatatan pembayaran tertib, dan satu sumber status resmi bagi wali dengan 100% kepemilikan lembaga tanpa biaya per-siswa.',
    proofHref: '/id/portfolio/sistem-pondok-pesantren',
    primaryServiceHref: '/id/jasa/software-custom',
    primaryServiceLabel: 'Pelajari Pilar Software Operasional Custom',
    faqs: [
      {
        question: 'Apakah ada biaya langganan bulanan per siswa atau per santri?',
        answer:
          'Tidak ada biaya per-siswa maupun per-user kepada chestaadotcom. Sistem dibangun sesuai ruang lingkup setelah Audit Gratis 30 Menit dan menjadi aset milik penuh 100% lembaga pendidikan Anda.',
      },
      {
        question: 'Apakah AI Agent PPDB bisa menjawab dengan bahasa yang sopan sesuai adab dan gaya komunikasi yayasan?',
        answer:
          'Ya. Nada komunikasi, sapaan resmi, serta batas jawaban disusun dan diuji bersama pengurus yayasan sebelum sistem diaktifkan.',
      },
      {
        question: 'Bagaimana keamanan data pribadi siswa, santri, dan laporan keuangan lembaga?',
        answer:
          'Database dan server terdaftar atas nama yayasan dengan kontrol akses berbasis peran (RBAC) sehingga hanya petugas berwenang yang dapat melihat atau memperbarui catatan keuangan dan data pribadi.',
      },
      {
        question: 'Bisakah lembaga kami memulai dari AI Agent PPDB terlebih dahulu sebelum membangun portal internal penuh?',
        answer:
          'Bisa. Dalam sesi Audit Gratis 30 Menit bersama Chesta Azka dan Zeeshan, kami membantu menyusun prioritas fase pertama sesuai kalender akademik dan kesiapan tim administrasi Anda.',
      },
    ],
    whatsappPrefillMessage:
      'Halo Chesta & Zeeshan, kami dari pengurus sekolah/pondok pesantren dan ingin menjadwalkan Audit Gratis 30 Menit untuk AI Agent WhatsApp PPDB dan sistem operasional lembaga.',
    updatedAt: '2026-12-30',
  },
];

const INDUSTRY_VERTICALS_EN: readonly IndustryVerticalData[] = [
  {
    key: 'klinik',
    slug: 'dental-aesthetic-clinics',
    alternateSlug: 'klinik-gigi-estetika',
    locale: 'en',
    shortLabel: 'Dental & Aesthetic Clinics',
    eyebrow: 'Industry Solution · Dental & Aesthetic Clinics',
    metaTitle: 'WhatsApp AI Agent for Dental Clinics | chestaadotcom',
    metaDescription:
      'WhatsApp AI Agent for dental & aesthetic clinics: 24/7 appointment booking, control reminders, and strict medical escalation to human staff. Free audit.',
    keywords: [
      'whatsapp ai agent dental clinic',
      'aesthetic clinic booking automation',
      'clinic human in the loop ai agent',
      'healthcare sop locked whatsapp bot',
    ],
    h1: 'WhatsApp AI Agent for Dental & Aesthetic Clinics: 24/7 Booking & Safe Medical Escalation',
    subheadline:
      'Handle preparation questions, verify live doctor or therapist calendar slots, send automated H-1 reminders, and lock all medical or post-treatment inquiries to immediate human clinician handover.',
    directAnswerText:
      'chestaadotcom engineers WhatsApp AI Agents for dental and aesthetic clinics that manage 24/7 appointment booking directly against live doctor calendars, answer non-medical SOP preparation questions, send automated control reminders, and enforce strict deterministic guardrails routing every medical or diagnostic inquiry directly to human clinic staff with zero per-user fees.',
    fieldBottlenecksHeading: 'Daily Front-Office Bottlenecks in Growing Clinics',
    fieldBottlenecks: [
      'Patients message after clinic hours to check scaling, orthodontic, or facial slots and book elsewhere before morning replies arrive.',
      'Front-office receptionists juggle walk-in patients while typing WhatsApp bookings into spreadsheets, risking double-booked rooms.',
      'No-show rates climb when staff cannot consistently send H-1 visit reminders.',
      'Generic AI bots create unacceptable clinical liability if they improvise medical advice or treatment claims.',
    ],
    workflowHeading: 'Step-by-Step Clinic AI Agent Workflow',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Identify Treatment & Preferred Branch',
        detail:
          'Patients write naturally on WhatsApp ("Any dental scaling slot tomorrow afternoon?"). The agent parses treatment type, branch, and timing without rigid numbered menus.',
      },
      {
        stepNumber: '02',
        actor: 'System Validation',
        title: 'Verify Live Calendar & Enforce Medical Boundaries',
        detail:
          'Deterministic checks inspect real doctor/therapist availability, pull preparation steps from official clinic SOPs, and block any diagnostic or prescription claims.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Confirm Slot & Schedule Automated Reminders',
        detail:
          'Confirmed bookings write directly to the clinic schedule and trigger timely H-1 visit reminders plus arrival preparation guidance.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Immediate Clinical & Post-Care Escalation',
        detail:
          'Any mention of pain, allergies, pregnancy contraindications, or post-procedure concerns pauses automation immediately and alerts human clinic staff with a structured summary.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: AI Agent vs Clinic Staff',
    aiVsHumanRows: [
      {
        scenario: 'Clinic hours, branch directions, and SOP-backed pre-visit preparation',
        handledBy: 'AI Agent (24/7 Automated)',
        guardrailRule: 'Sourced strictly from management-approved clinic SOP documents.',
      },
      {
        scenario: 'Appointment booking, rescheduling, and H-1 patient control reminders',
        handledBy: 'AI Agent + Calendar Validation',
        guardrailRule: 'Checks live slot availability to prevent double bookings.',
      },
      {
        scenario: 'Diagnostic questions, contraindications, or post-treatment pain/symptoms',
        handledBy: 'Human Clinical Staff (Mandatory HITL)',
        guardrailRule: 'Hard-blocked at code level with priority handover to nurses or doctors.',
      },
      {
        scenario: 'Custom treatment plans, billing adjustments, or service complaints',
        handledBy: 'Front-Office Admin',
        guardrailRule: 'Hands over patient profile and conversation summary immediately.',
      },
    ],
    proofBadge: 'Engineering Architecture & Track Record',
    proofTitle: 'Sub-2-Second Web Architecture + SOP-Locked WhatsApp AI Agent',
    proofDescription:
      'Combining sub-2-second mobile web standards proven in Rumah Tropis with strict input-validated operational systems built across our confidential real projects (client kept confidential), your clinic retains 100% ownership of patient records and schedules.',
    proofHref: '/en/services/ai-agents',
    primaryServiceHref: '/en/services/ai-agents',
    primaryServiceLabel: 'Explore WhatsApp AI Agent Pillar',
    faqs: [
      {
        question: 'Is a WhatsApp AI Agent safe for dental and aesthetic clinics without crossing medical boundaries?',
        answer:
          'Yes. The agent handles strictly non-medical administration (schedules, directions, approved preparation SOPs) and uses deterministic code-level blocks so it never gives diagnoses or prescriptions.',
      },
      {
        question: 'How does the system handle rescheduling or last-minute cancellations?',
        answer:
          'It verifies patient identity, checks replacement slots according to your cancellation policy, updates the calendar, and notifies front-office staff automatically.',
      },
      {
        question: 'Are patient chat logs ever used to train third-party AI models?',
        answer:
          'No. Conversation data and databases remain 100% under your clinic ownership, aligned with official WhatsApp Business Platform terms and data privacy standards.',
      },
      {
        question: 'How do we start implementing a clinic AI Agent with chestaadotcom?',
        answer:
          'Start with a Free 30-Minute Audit directly with Chesta Azka and Zeeshan to map your service catalog, SOP boundaries, and calendar workflow before receiving a written scope.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we run a dental/aesthetic clinic and would like to schedule a Free 30-Minute Audit for a 24/7 booking WhatsApp AI Agent with strict medical escalation.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'properti',
    slug: 'property-developers',
    alternateSlug: 'properti-developer',
    locale: 'en',
    shortLabel: 'Property & Developers',
    eyebrow: 'Industry Solution · Property Developers & Agencies',
    metaTitle: 'WhatsApp AI Agent for Property Leads | chestaadotcom',
    metaDescription:
      'WhatsApp AI Agent for property developers & agencies: 24/7 Meta/Google Ads lead qualification, matched unit catalogs, and automated site-visit scheduling.',
    keywords: [
      'whatsapp ai agent property developer',
      'real estate meta ads lead qualification',
      'automated site visit scheduling whatsapp',
      'b2b property ai automation indonesia',
    ],
    h1: 'WhatsApp AI Agent for Property Developers & Agencies: 24/7 Ad Lead Qualification & Site Visits',
    subheadline:
      'Respond to Meta and Google Ads clicks in seconds, qualify preferred location, unit type, and budget politely, deliver matched official brochures, and book site visits straight onto your sales calendar.',
    directAnswerText:
      'chestaadotcom builds WhatsApp AI Agents for property developers and agencies that qualify Meta and Google Ads inquiries 24/7, share official unit catalogs matching buyer criteria, schedule site visits directly into sales calendars, and hand warm buyer summaries to human agents while keeping 100% lead database ownership under your company.',
    fieldBottlenecksHeading: 'Where Property Marketing Teams Lose Warm Ad Leads',
    fieldBottlenecks: [
      'High-intent Meta and Google Ads inquiries arrive between 8 PM and 11 PM when sales teams are offline, cooling off by morning.',
      'Agents repeat the same qualification questions (location, unit size, budget range, financing plan) across unqualified chats.',
      'Brochure follow-ups stay trapped on individual agent phones instead of a centralized company pipeline.',
      'Prospects who do not book a visit in week one rarely receive structured, policy-compliant follow-ups.',
    ],
    workflowHeading: 'Step-by-Step Property Qualification Workflow',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Greet Ad Leads Within Seconds',
        detail:
          'When a buyer taps WhatsApp from an ad or landing page, the agent greets them in context of the specific cluster or project and opens natural discovery.',
      },
      {
        stepNumber: '02',
        actor: 'AI Agent',
        title: 'Qualify Criteria & Send Matched Official Brochures',
        detail:
          'The agent collects target location, residential/commercial unit type, financing plan, and timeline, then sends only matching official project specifications.',
      },
      {
        stepNumber: '03',
        actor: 'System Validation',
        title: 'Log Structured Lead Profile & Lock Site-Visit Slot',
        detail:
          'Buyer profiles, campaign source tags, and confirmed show-unit appointments write cleanly into your centralized spreadsheet or CRM.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Hand Warm Buyers Directly to Marketing Agents',
        detail:
          'As soon as a buyer requests custom payment terms, financing simulations, or confirms a visit, the assigned sales agent receives a concise briefing.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: AI Agent vs Property Agents',
    aiVsHumanRows: [
      {
        scenario: '24/7 ad response, cluster facilities, location info, and official brochure delivery',
        handledBy: 'AI Agent (24/7 Automated)',
        guardrailRule: 'Uses exclusively developer-approved project specifications and brochures.',
      },
      {
        scenario: 'Buyer qualification (unit type, budget range, visit date) & CRM logging',
        handledBy: 'AI Agent + CRM Tool-Calling',
        guardrailRule: 'Schema-validated entries prevent missing contact or project fields.',
      },
      {
        scenario: 'Special discounts, custom installment terms, and mortgage/closing guidance',
        handledBy: 'Human Sales Agent (HITL)',
        guardrailRule: 'Agent is blocked from promising unapproved pricing or mortgage approval.',
      },
      {
        scenario: 'H-1 site-visit reminders & attendance confirmation',
        handledBy: 'Scheduled Workflow Automation',
        guardrailRule: 'Complies with official WhatsApp Business Platform template rules.',
      },
    ],
    proofBadge: 'Fast Landing Page + AI Agent Synergy',
    proofTitle: 'Sub-2-Second Project Pages + Lead Funnel Without Per-Agent Seat Fees',
    proofDescription:
      'Proven in our Rumah Tropis sub-2-second mobile catalog architecture, fast project pages prevent paid ad bounce before prospects enter your WhatsApp AI Agent—with 100% database ownership.',
    proofHref: '/en/portfolio/rumah-tropis',
    primaryServiceHref: '/en/services/ai-agents',
    primaryServiceLabel: 'Explore WhatsApp AI Agent Pillar',
    faqs: [
      {
        question: 'Can one AI Agent route inquiries across multiple residential clusters or projects?',
        answer:
          'Yes. Using initial message context or ad entry parameters, the agent loads the right project catalog and tags each lead source cleanly in your database.',
      },
      {
        question: 'Will the AI Agent promise unauthorized discounts or mortgage approvals?',
        answer:
          'No. Deterministic guardrails restrict replies to official project specifications and standard procedures, escalating all commercial negotiations to your human sales team.',
      },
      {
        question: 'How are qualified leads distributed across multiple in-house sales agents?',
        answer:
          'Leads can be assigned via round-robin or project/area routing without adding per-seat licensing fees to chestaadotcom.',
      },
      {
        question: 'Can you also optimize our property ad landing pages alongside the WhatsApp AI Agent?',
        answer:
          'Yes. During our Free 30-Minute Audit, Chesta Azka and Zeeshan review both landing page speed and your WhatsApp intake flow end-to-end.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we are a property developer/agency and would like to schedule a Free 30-Minute Audit for a WhatsApp AI Agent handling ad lead qualification and site visits.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'fnb',
    slug: 'multi-branch-fnb',
    alternateSlug: 'fnb-multi-cabang',
    locale: 'en',
    shortLabel: 'Multi-Branch F&B',
    eyebrow: 'Industry Solution · Restaurants, Cafes & F&B Brands',
    metaTitle: 'AI Agent & Ops System for Multi-Branch F&B | chestaadotcom',
    metaDescription:
      'Multi-branch F&B solution: daily temperature, stock & defect tracking plus WhatsApp AI Agent for table reservations and catering without per-user fees.',
    keywords: [
      'multi branch fnb operational software',
      'beverage temperature stock defect tracking',
      'restaurant whatsapp ai agent reservations',
      'custom fnb software indonesia',
    ],
    h1: 'WhatsApp AI Agent & Operational System for Restaurants, Cafes & Multi-Branch F&B',
    subheadline:
      'Pair daily mobile-browser temperature, inventory, and defect (waste) tracking across outlets with a 24/7 WhatsApp AI Agent handling group table reservations and catering inquiries.',
    directAnswerText:
      'chestaadotcom engineers multi-branch F&B solutions combining mobile-first daily temperature, stock, and defect logging with a WhatsApp AI Agent for reservations and catering requests. Backed by real confidential project experience (client kept confidential) for a beverage brand, all branch records consolidate cleanly under 100% client ownership with zero per-branch or per-user fees.',
    fieldBottlenecksHeading: 'Operational Bottlenecks Across Multi-Branch F&B Outlets',
    fieldBottlenecks: [
      'Daily chiller temperatures, stock balances, and failed/defective goods are sent as scattered photos in chat groups, delaying audits.',
      'During lunch and weekend rushes, outlet cashiers miss WhatsApp group reservation and catering inquiries.',
      'Ingredient variances across branches surface days late because spreadsheet reconciliation happens manually.',
      'Off-the-shelf operational SaaS bills climb every time a new outlet opens or shift staff join.',
    ],
    workflowHeading: 'Unified Outlet Operations + Customer WhatsApp Workflow',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'Human Staff',
        title: 'Log Temperature, Stock & Defects on Mobile Browser',
        detail:
          'Outlet staff record chiller temperatures, daily stock usage, and failed goods via a fast mobile web form stamped automatically by server time.',
      },
      {
        stepNumber: '02',
        actor: 'System Validation',
        title: 'Automated Alerts on Temperature Drift & Low Stock',
        detail:
          'Out-of-range temperatures or low ingredient thresholds trigger immediate structured alerts for operations managers.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Handle Table Reservations & Catering Inquiries 24/7',
        detail:
          'On WhatsApp, the AI Agent answers official menu items, branch hours, and seating rules while recording group reservations and catering briefs.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Escalate Large Catering Orders & Guest Complaints',
        detail:
          'Corporate catering requests, allergy nuances, or guest complaints route immediately to branch supervisors with complete context.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: System & AI vs Outlet Team',
    aiVsHumanRows: [
      {
        scenario: 'Official menu answers, outlet hours, directions, and standard reservations',
        handledBy: 'WhatsApp AI Agent (24/7)',
        guardrailRule: 'Constrained to approved branch menus and seating rules.',
      },
      {
        scenario: 'Daily temperature, stock & defect tracking across branches',
        handledBy: 'Mobile-First Web App + Server Validation',
        guardrailRule: 'Server timestamps and per-branch role-based access (RBAC).',
      },
      {
        scenario: 'Bulk catering quotes, custom dietary requests, or guest complaints',
        handledBy: 'Branch Manager / PIC (HITL)',
        guardrailRule: 'Instant handover with date, headcount, and outlet summary.',
      },
      {
        scenario: 'Corrective action when cold-chain temperature drifts out of range',
        handledBy: 'Operations & QA Team',
        guardrailRule: 'Automated anomaly alert with preserved audit trail.',
      },
    ],
    proofBadge: 'Real Project · Client Kept Confidential',
    proofTitle: 'Beverage Brand Temperature, Stock & Defect Tracking Experience',
    proofDescription:
      'We engineered a production temperature, stock, and defect tracking web system for a beverage brand (Real project · client kept confidential), replacing manual shift recaps under 100% client ownership.',
    proofHref: '/en/portfolio/beverage-brand-temperature-stock-defect-system',
    primaryServiceHref: '/en/services/custom-software',
    primaryServiceLabel: 'Explore Custom Operational Software Pillar',
    faqs: [
      {
        question: 'Do outlet staff need to install heavy native apps on personal phones?',
        answer:
          'No. The operational web app loads rapidly in any standard mobile browser with role-based logins per branch.',
      },
      {
        question: 'Can we start with the WhatsApp reservation AI Agent and add stock/temperature modules later?',
        answer:
          'Yes. Our modular architecture lets you deploy the highest-priority workflow first and add back-office modules smoothly later.',
      },
      {
        question: 'Are there additional per-outlet or per-staff fees as we open new branches?',
        answer:
          'Zero per-user or per-branch licensing fees to chestaadotcom. Your company owns 100% of the source code, servers, and data.',
      },
      {
        question: 'How do we map our F&B SOPs before development starts?',
        answer:
          'We start with a Free 30-Minute Audit with Chesta Azka and Zeeshan to review your outlet reports and daily WhatsApp volume before issuing a written scope.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we operate an F&B / multi-branch brand and would like to schedule a Free 30-Minute Audit for temperature/stock/defect tracking and a WhatsApp AI Agent.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'logistik',
    slug: 'logistics-warehousing',
    alternateSlug: 'logistik-gudang',
    locale: 'en',
    shortLabel: 'Logistics & Warehousing',
    eyebrow: 'Industry Solution · Logistics Warehouses & Distributors',
    metaTitle: 'AI Agent & Logistics Warehouse System | chestaadotcom',
    metaDescription:
      'B2B logistics warehouse system & WhatsApp AI Agent: track inbound/outbound stock, delivery notes, and shipment status lookups without double data entry.',
    keywords: [
      'logistics warehouse operations system',
      'whatsapp ai agent shipment status lookup',
      'delivery note tracking web app',
      'custom warehouse software without per user fees',
    ],
    h1: 'WhatsApp AI Agent & Logistics Warehouse System: Stock Flow & Delivery Notes Without Double Entry',
    subheadline:
      'Eliminate discrepancies between physical checker logs, fleet delivery notes, and office spreadsheets with a mobile-first warehouse web app connected to a verified WhatsApp status lookup AI Agent.',
    directAnswerText:
      'chestaadotcom builds logistics warehouse systems uniting mobile-browser inbound, outbound, and delivery-note verification with a WhatsApp AI Agent for shipment status checks and daily stock recaps without double entry. Informed by our real logistics warehouse operations project (client kept confidential), your company retains 100% asset ownership with zero per-user licensing fees.',
    fieldBottlenecksHeading: 'Daily Bottlenecks in Logistics Warehouses & Distributors',
    fieldBottlenecks: [
      'Checkers record inbound/outbound goods on paper or chat groups while office admins re-type figures into spreadsheets, causing SKU discrepancies.',
      'B2B buyers and sales reps repeatedly message warehouse admins just to check delivery-note status or stock availability.',
      'Handover proof photos remain scattered on driver phones instead of attached to verifiable delivery-note records.',
      'Generic WMS/ERP platforms charge steep per-seat fees even when field teams only need streamlined inbound, outbound, and delivery-note control.',
    ],
    workflowHeading: 'Validated Warehouse Flow + B2B WhatsApp Status Workflow',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'Human Staff',
        title: 'Log Inbound, Outbound & Delivery Notes on Checker Phones',
        detail:
          'Checkers select SKUs, record quantities, attach fleet handover photos, and submit with tamper-resistant server timestamps.',
      },
      {
        stepNumber: '02',
        actor: 'System Validation',
        title: 'Real-Time SKU Balances & Low-Stock Thresholds',
        detail:
          'Every validated movement updates live SKU balances and compiles audit-ready daily delivery-note recaps with zero re-typing.',
      },
      {
        stepNumber: '03',
        actor: 'AI Agent',
        title: 'Authenticated Delivery-Note & Stock Lookups on WhatsApp',
        detail:
          'Verified B2B clients or internal sales reps check delivery status or stock levels on WhatsApp while server-side permissions isolate account data.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Escalate Shortage Claims & Special Dispatch Requests',
        detail:
          'Damaged-goods claims, quantity variances, or off-route dispatch requests route directly to the warehouse supervisor with the linked delivery-note log.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: System & AI vs Warehouse Team',
    aiVsHumanRows: [
      {
        scenario: 'Inbound/outbound logging, delivery-note checks, and fleet handover photos',
        handledBy: 'Checkers via Mobile-First Web App',
        guardrailRule: 'SKU validation and server timestamps prevent duplicate or backdated logs.',
      },
      {
        scenario: 'Shipment status, delivery-note lookup, and routine stock inquiries on WhatsApp',
        handledBy: 'WhatsApp AI Agent (Verified Read-Only)',
        guardrailRule: 'Strict server-side account matching restricts access to authorized records only.',
      },
      {
        scenario: 'Shortage claims, transit damage reports, or return authorizations',
        handledBy: 'Warehouse Supervisor / Ops CS (HITL)',
        guardrailRule: 'Immediate handover referencing delivery-note ID and handover photos.',
      },
      {
        scenario: 'Manual stock opname adjustments and document corrections',
        handledBy: 'Authorized Manager (RBAC)',
        guardrailRule: 'Requires manager-role approval with immutable audit trails.',
      },
    ],
    proofBadge: 'Real Project · Client Kept Confidential',
    proofTitle: 'Logistics Warehouse Operations System Track Record',
    proofDescription:
      'We built a production logistics warehouse operations web system (Real project · client kept confidential) covering mobile checker inbound/outbound entry, discrepancy-resistant delivery notes, live SKU balances, and RBAC with zero per-user fees.',
    proofHref: '/en/portfolio/sistem-operasional-gudang-logistik',
    primaryServiceHref: '/en/services/custom-software',
    primaryServiceLabel: 'Explore Custom Operational Software Pillar',
    faqs: [
      {
        question: 'How does the system prevent one B2B client from seeing another client shipment data?',
        answer:
          'Role-based access controls (RBAC) and server-side phone/account verification restrict the AI Agent strictly to records belonging to the authenticated requester.',
      },
      {
        question: 'Does the mobile checker interface work reliably on modest warehouse connections?',
        answer:
          'Yes. The web app is engineered mobile-first with minimal payload and streamlined inputs so checkers operate rapidly from standard browser phones.',
      },
      {
        question: 'Can finance teams export daily delivery notes and stock movements cleanly?',
        answer:
          'Yes. Daily movement logs and delivery-note summaries export cleanly or connect directly into automated invoicing workflows.',
      },
      {
        question: 'How is project scope estimated for our warehouse workflow?',
        answer:
          'Every project starts with a Free 30-Minute Audit with Chesta Azka and Zeeshan to map your current delivery-note and stock flow before presenting a written scope.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we run a logistics warehouse/distribution business and would like to schedule a Free 30-Minute Audit for warehouse operations, delivery notes, and a WhatsApp AI Agent.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'arsitektur',
    slug: 'architecture-contractors',
    alternateSlug: 'arsitektur-kontraktor',
    locale: 'en',
    shortLabel: 'Architecture & Contractors',
    eyebrow: 'Industry Solution · Architecture Studios & Contractors',
    metaTitle: 'Fast <2s Web & AI Agent for Architects | chestaadotcom',
    metaDescription:
      'Sub-2-second portfolio websites like Rumah Tropis paired with a WhatsApp AI Agent filtering project scope and booking consultations for design-build teams.',
    keywords: [
      'fast architecture portfolio website',
      'whatsapp ai agent design build contractor',
      'project inquiry qualification automation',
      'rumah tropis case study chestaadotcom',
    ],
    h1: 'Sub-2-Second Catalog Website & WhatsApp AI Agent for Architecture Studios & Contractors',
    subheadline:
      'Present high-resolution architectural portfolios loading in under 2 seconds on mobile—proven in Rumah Tropis—paired with a WhatsApp AI Agent that collects site location, building scope, and consultation slots before your architects step in.',
    directAnswerText:
      'For architecture studios and design-build contractors, chestaadotcom pairs sub-2-second mobile portfolio websites (proven in our Rumah Tropis case study) with a WhatsApp AI Agent that qualifies project location, building type, estimated area, and timeline before booking consultations with your architects—never guessing construction budgets without a survey.',
    fieldBottlenecksHeading: 'Digital Bottlenecks for Architecture & Design-Build Teams',
    fieldBottlenecks: [
      'Image-heavy portfolio websites take 5–8 seconds on mobile, causing prospective clients from ads or search to leave before viewing projects.',
      'Inbound WhatsApp inquiries start vague ("How much to build a house?"), pulling senior architects into repetitive intake chats.',
      'Evening and weekend inquiries wait until business hours without clarity on the studio workflow.',
      'Unconstrained bots risk fabricating per-square-meter construction estimates before site surveys or drawings exist.',
    ],
    workflowHeading: 'End-to-End Flow: Sub-2-Second Portfolio to Qualified Consultation',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'System Validation',
        title: 'Prospects Browse Crisp Portfolios Under 2 Seconds',
        detail:
          'Modern image optimization, semantic HTML, and lightweight front-end engineering keep high-resolution architectural photos sharp and instant on mobile.',
      },
      {
        stepNumber: '02',
        actor: 'AI Agent',
        title: 'Collect Structured Project Intake on WhatsApp',
        detail:
          'When prospects tap WhatsApp, the agent politely gathers site location, project category (residential, commercial, renovation), estimated area, and target timeline.',
      },
      {
        stepNumber: '03',
        actor: 'System Validation',
        title: 'Block Unauthorized Cost Guesses & Log Project Brief',
        detail:
          'Deterministic guardrails prevent unverified budget estimates while saving clean project briefs directly to your studio pipeline.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Book Consultation or Site Survey with Architects',
        detail:
          'Once initial criteria are complete, the agent proposes available consultation slots and hands a ready-to-read brief to your principal architect or estimator.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: Web & AI vs Studio Architects',
    aiVsHumanRows: [
      {
        scenario: 'Sub-2-second mobile portfolio showcase & explaining design-build stages',
        handledBy: 'Fast Website + AI Agent',
        guardrailRule: 'All process explanations come exclusively from official studio SOPs.',
      },
      {
        scenario: 'Collecting initial project brief (location, area, building type, style notes)',
        handledBy: 'WhatsApp AI Agent (24/7)',
        guardrailRule: 'Structured fields write cleanly into your studio sheet or CRM.',
      },
      {
        scenario: 'Construction cost estimates (BOQ/RAB), structural specs, and design concepts',
        handledBy: 'Architect / Estimator (HITL)',
        guardrailRule: 'Hard-locked so the AI never invents cost figures before survey.',
      },
      {
        scenario: 'Contract negotiation, site surveys, and active client design revisions',
        handledBy: 'Studio Principal / Project Manager',
        guardrailRule: 'Immediate handover with complete intake summary.',
      },
    ],
    proofBadge: 'Featured Public Case Study',
    proofTitle: 'Rumah Tropis — Sub-2-Second Mobile Load Speed for Architectural Catalogs',
    proofDescription:
      'Our flagship public case study, Rumah Tropis, demonstrates how high-resolution architectural galleries load in under 2 seconds on mobile networks while routing qualified inquiries directly to WhatsApp.',
    proofHref: '/en/portfolio/rumah-tropis',
    primaryServiceHref: '/en/services/website-development',
    primaryServiceLabel: 'Explore Sub-2-Second Website Pillar',
    faqs: [
      {
        question: 'Will optimizing our architecture portfolio for under 2 seconds degrade photo clarity?',
        answer:
          'No. Modern responsive image sizing, compression pipelines, and priority loading preserve visual sharpness while dramatically cutting mobile load time.',
      },
      {
        question: 'Can the WhatsApp AI Agent avoid quoting per-square-meter construction rates prematurely?',
        answer:
          'Yes. Deterministic guardrails ensure the agent explains your design-and-survey stages, gathers project parameters, and schedules a consultation with your estimator.',
      },
      {
        question: 'Can we deploy only the WhatsApp AI Agent if we already have an existing website?',
        answer:
          'Yes. During our Free 30-Minute Audit, we benchmark your current website speed alongside your WhatsApp intake and recommend only what delivers clear operational value.',
      },
      {
        question: 'Does our studio retain full ownership of domains, hosting, and portfolio assets?',
        answer:
          'Yes—100% ownership of domains, hosting, source code, and lead databases stays registered under your company.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we run an architecture studio/contractor business and would like to schedule a Free 30-Minute Audit for a sub-2-second portfolio website and project-intake WhatsApp AI Agent.',
    updatedAt: '2026-12-30',
  },
  {
    key: 'sekolah',
    slug: 'schools-boarding-institutions',
    alternateSlug: 'sekolah-pesantren',
    locale: 'en',
    shortLabel: 'Schools & Boarding Institutions',
    eyebrow: 'Industry Solution · Private Schools & Boarding Institutions',
    metaTitle: 'AI Agent Admissions & School Ops System | chestaadotcom',
    metaDescription:
      '24/7 SOP-locked admissions WhatsApp AI Agent and centralized private school or boarding institution operational software with zero per-student SaaS fees.',
    keywords: [
      'school admissions whatsapp ai agent',
      'boarding school internal operational system',
      'education software without per student fees',
      'custom school admin portal indonesia',
    ],
    h1: '24/7 Admissions AI Agent & Centralized Operational System for Private Schools & Boarding Institutions',
    subheadline:
      'Answer prospective parents around the clock strictly from official foundation handbooks while centralizing student records, payment tracking, and guardian updates under 100% institutional ownership.',
    directAnswerText:
      'chestaadotcom builds 24/7 admissions WhatsApp AI Agents locked to official school foundation SOPs alongside centralized operational portals for private schools and Islamic boarding institutions. Backed by real confidential project experience (client kept confidential) for a boarding institution, student administration, billing recaps, and guardian updates run cleanly with 100% ownership and zero per-student SaaS fees.',
    fieldBottlenecksHeading: 'Administrative & Admissions Bottlenecks in Educational Institutions',
    fieldBottlenecks: [
      'During admissions season, committee admins answer hundreds of repetitive evening WhatsApp messages about requirements, exam dates, curriculum, and dormitory rules.',
      'Student records, monthly payment ledgers, and operational updates remain split across paper books, spreadsheets, and chat groups.',
      'Parents lack a single authoritative status view for administrative updates.',
      'Per-student educational SaaS fees create growing recurring overhead as enrollment expands.',
    ],
    workflowHeading: 'Unified Admissions AI Agent + Institutional Portal Workflow',
    workflowSteps: [
      {
        stepNumber: '01',
        actor: 'AI Agent',
        title: 'Answer Admissions Inquiries Strictly from Foundation Handbooks',
        detail:
          'Prospective parents ask about registration schedules, required documents, curriculum, or campus tours on WhatsApp; the agent replies courteously from approved SOP documents.',
      },
      {
        stepNumber: '02',
        actor: 'System Validation',
        title: 'Log Prospective Applicants & Campus Visit Slots',
        detail:
          'Applicant details, target grade levels, and tour schedules write cleanly into the admissions committee tracker without manual re-entry.',
      },
      {
        stepNumber: '03',
        actor: 'Human Staff',
        title: 'Centralize Student Records, Billing & Finance',
        detail:
          'Administrators and treasurers manage active student profiles, payment tracking, and structured summaries inside a role-based (RBAC) internal portal.',
      },
      {
        stepNumber: '04',
        actor: 'Human Staff',
        title: 'Escalate Scholarships & Sensitive Pastoral Matters',
        detail:
          'Financial-aid requests, transfers, or sensitive student welfare questions hand over immediately to authorized school officers.',
      },
    ],
    aiVsHumanHeading: 'Clear Boundary: AI Agent vs Foundation Officers',
    aiVsHumanRows: [
      {
        scenario: 'Admissions checklists, timelines, exam dates, and official program details',
        handledBy: 'WhatsApp AI Agent (24/7)',
        guardrailRule: '100% locked to approved school handbook and admissions SOP.',
      },
      {
        scenario: 'Prospective applicant logging & tour/re-registration reminders',
        handledBy: 'AI Agent + Internal Tracker',
        guardrailRule: 'Validated structured entries eliminate manual chat copy-paste.',
      },
      {
        scenario: 'Scholarships, fee dispensations, or individual student counseling',
        handledBy: 'Foundation Committee / Staff (HITL)',
        guardrailRule: 'Immediate escalation with concise parent inquiry summary.',
      },
      {
        scenario: 'Student database, payment records, and institutional finance reporting',
        handledBy: 'Institution-Owned RBAC Portal',
        guardrailRule: 'Separated role permissions for treasury, admin, dormitory staff, and leadership.',
      },
    ],
    proofBadge: 'Real Project · Client Kept Confidential',
    proofTitle: 'Islamic Boarding School Internal Operations & Finance System',
    proofDescription:
      'We engineered an internal operational system for an Islamic boarding institution (Real project · client kept confidential) unifying student records, structured payment recaps, and authoritative guardian updates under 100% institutional ownership with zero per-student fees.',
    proofHref: '/en/portfolio/islamic-boarding-school-system',
    primaryServiceHref: '/en/services/custom-software',
    primaryServiceLabel: 'Explore Custom Operational Software Pillar',
    faqs: [
      {
        question: 'Are there recurring monthly per-student or per-user SaaS fees?',
        answer:
          'Zero per-student or per-user fees to chestaadotcom. Your institution owns 100% of the domain, servers, source code, and database.',
      },
      {
        question: 'Can the admissions AI Agent follow our institution tone and etiquette?',
        answer:
          'Yes. Formal greetings, communication tone, and strict topic boundaries are configured and tested together with your committee prior to launch.',
      },
      {
        question: 'How are student records and institutional financial data protected?',
        answer:
          'Servers and databases remain registered under your foundation with role-based access control (RBAC) isolating sensitive financial and personal records.',
      },
      {
        question: 'Can we start with the admissions WhatsApp AI Agent before expanding to a full internal portal?',
        answer:
          'Yes. During our Free 30-Minute Audit with Chesta Azka and Zeeshan, we prioritize Phase 1 around your academic calendar and administrative readiness.',
      },
    ],
    whatsappPrefillMessage:
      'Hello Chesta & Zeeshan, we represent a private school/boarding institution and would like to schedule a Free 30-Minute Audit for an admissions WhatsApp AI Agent and internal operations portal.',
    updatedAt: '2026-12-30',
  },
];

export function getAllIndustryVerticals(locale: LocaleCode = 'id'): readonly IndustryVerticalData[] {
  return locale === 'en' ? INDUSTRY_VERTICALS_EN : INDUSTRY_VERTICALS_ID;
}

export function getIndustryVerticalBySlug(
  slug: string,
  locale: LocaleCode = 'id'
): IndustryVerticalData | undefined {
  const normalized = (slug || '').trim().toLowerCase();
  if (!normalized) return undefined;
  const list = getAllIndustryVerticals(locale);
  const direct = list.find((item) => item.slug === normalized);
  if (direct) return direct;
  return list.find((item) => item.alternateSlug === normalized);
}

export function resolveIndustryAlternateSlug(
  slug: string,
  targetLocale: LocaleCode
): IndustryVerticalSlug | null {
  const normalized = (slug || '').trim().toLowerCase();
  if (targetLocale === 'en') {
    if (normalized in INDUSTRY_ID_TO_EN_SLUG) {
      return INDUSTRY_ID_TO_EN_SLUG[normalized as IndustrySlugId];
    }
    if (normalized in INDUSTRY_EN_TO_ID_SLUG) {
      return normalized as IndustrySlugEn;
    }
    return null;
  }
  if (normalized in INDUSTRY_EN_TO_ID_SLUG) {
    return INDUSTRY_EN_TO_ID_SLUG[normalized as IndustrySlugEn];
  }
  if (normalized in INDUSTRY_ID_TO_EN_SLUG) {
    return normalized as IndustrySlugId;
  }
  return null;
}

export function getIndustryPath(slug: IndustryVerticalSlug, locale: LocaleCode): string {
  const resolved = resolveIndustryAlternateSlug(slug, locale) || slug;
  return locale === 'en' ? `/en/industries/${resolved}` : `/id/industri/${resolved}`;
}
