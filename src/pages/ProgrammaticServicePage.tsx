import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles,
  Globe,
  MessageSquare
} from 'lucide-react';
import { useParams, Link, useLocation, Navigate } from 'react-router-dom';
import SEOMetadata from '../components/atoms/SEOMetadata';
import AeoSchema from '../components/atoms/AeoSchema';
import FAQSchema from '../components/atoms/FAQSchema';
import RoiCalculator from '../components/organisms/RoiCalculator';
import { generateDynamicCopy } from '../utils/pseoUtils';
import { IndustrySolutionTemplate } from '../components/templates/industrySolutionTemplate';
import {
  getIndustryPath,
  getIndustryVerticalBySlug,
} from '../data/industryVerticalsData';
import { parseLocalizedPath } from '../lib/i18n';

export default function ProgrammaticServicePage() {
  const { industry = 'klinik-estetika', city } = useParams<{ industry: string; city?: string }>();
  const location = useLocation();
  const { locale } = parseLocalizedPath(location.pathname);

  if (!city) {
    const curatedVertical = getIndustryVerticalBySlug(industry, locale);
    if (curatedVertical) {
      const canonicalPath = getIndustryPath(curatedVertical.slug, locale);
      if (location.pathname !== canonicalPath) {
        return <Navigate to={canonicalPath} replace />;
      }
      return <IndustrySolutionTemplate vertical={curatedVertical} />;
    }
  }

  const resolvedCity = city || 'bsd-city';
  const aiSectionRef = useRef<HTMLDivElement>(null);

  const pseo = generateDynamicCopy(industry, resolvedCity);

  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMousePos({ x: x * 0.2, y: y * 0.2 });
  };
  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full flex flex-col bg-white text-slate-900 overflow-x-hidden selection:bg-purple-100 selection:text-purple-900 font-sans">
      <SEOMetadata
        title={pseo.title}
        description={pseo.description}
        currentRoute={`/services/${industry}/${city}`}
        noindex
      />
      <AeoSchema
        serviceName={`Agensi AI & Website B2B untuk ${pseo.industry} di ${pseo.city}`}
        description={pseo.description}
        serviceType="Enterprise Software & AI Architecture"
        city={pseo.city}
        industry={pseo.industry}
        url={`https://www.chestaa.com/services/${industry}/${city}`}
      />

      {/* SECTION 1: DYNAMIC PROGRAMMATIC HERO */}
      <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-6 sm:px-12 py-24 overflow-hidden border-b border-slate-100 bg-white">
        <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.15, 0.3, 0.15]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-100 rounded-full blur-[150px]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(#9333ea_1px,transparent_1px)] [background-size:40px_40px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-mono uppercase tracking-wider shadow-xs"
          >
            <Globe size={13} className="text-purple-600 animate-pulse" />
            <span>PSEO NASIONAL • {pseo.industry.toUpperCase()} DI {pseo.city.toUpperCase()}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-[1.08]"
          >
            {pseo.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed"
          >
            {pseo.hook}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl pt-6"
          >
            {[
              { label: 'Target Industri', val: pseo.industry },
              { label: 'Wilayah Layanan', val: pseo.city },
              { label: 'Standar Kecepatan', val: '< 0.8 Detik' },
              { label: 'Otomatisasi AI', val: 'Aktif 24/7' }
            ].map((metric, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center shadow-xs">
                <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{metric.val}</span>
                <span className="text-xs text-slate-500 mt-1 font-mono">{metric.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-4"
          >
            <motion.button
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{ x: mousePos.x, y: mousePos.y }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              onClick={() => {
                const el = document.getElementById('founder-vip-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-purple-600/25 transition-all flex items-center gap-3 cursor-pointer group"
            >
              <span>Konsultasi Arsitektur {pseo.industry} Sekarang</span>
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: DYNAMIC BODY & VALUE PROPOSITION */}
      <section className="py-28 px-6 sm:px-12 border-b border-slate-100 bg-slate-50/60">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-purple-700 text-xs font-mono uppercase tracking-wider font-bold">Transformasi Digital {pseo.industry}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug">
              Solusi Otonom untuk Pasar {pseo.city}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {pseo.body}
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-purple-50 border border-purple-200 flex flex-col items-center justify-center space-y-4 shadow-sm">
            <span className="text-4xl sm:text-6xl font-extrabold text-purple-700 font-mono">
              {pseo.metric}
            </span>
            <span className="text-sm text-slate-700 text-center font-medium">
              {pseo.metricLabel}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2.5: ROI CALCULATOR */}
      <section className="px-6 sm:px-12 py-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <RoiCalculator />
        </div>
      </section>

      {/* SECTION 3: FOUNDER VIP & AI TAKEOVER */}
      <section id="founder-vip-section" ref={aiSectionRef} className="py-32 px-6 sm:px-12 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col space-y-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 font-bold text-xl">
                CA
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Chesta Azka</h3>
                <p className="text-xs text-purple-700 font-mono font-bold">Founder & Principal System Architect</p>
              </div>
            </div>
            <p className="text-base text-slate-700 leading-relaxed italic">
              "Kami merancang arsitektur khusus untuk industri {pseo.industry} di {pseo.city} agar bisnis Anda memperkuat keterlihatan organik secara nyata."
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500 font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping" />
              <span>Direct Founder Line • Aktif 24/7</span>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-purple-50 border border-purple-200 flex flex-col space-y-6 shadow-sm">
            <div className="inline-flex items-center gap-2 text-purple-700 text-xs font-mono font-bold">
              <Sparkles size={14} className="text-purple-600 animate-spin" />
              <span>AI Takeover & PSEO Consultation</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Simulasi Ekspansi {pseo.industry} di {pseo.city}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Memperkuat jangkauan pasar {pseo.city} untuk sektor {pseo.industry} membutuhkan arsitektur terukur. Mau saya bantu simulasikan strategi digitalnya sekarang?
            </p>
            <Link
              to="/"
              onClick={() => {
                const chatLauncher = document.querySelector('[aria-label="Konsultasi Arsitektur"]') as HTMLButtonElement;
                if (chatLauncher) chatLauncher.click();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm transition-all shadow-md shadow-purple-600/20 cursor-pointer"
            >
              <span>Mulai Simulasi Chat</span>
              <MessageSquare size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQ SCHEMA & LOCAL INDUSTRY FAQ */}
      <section className="py-20 px-6 sm:px-12 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-md">
              FAQ Sektor &amp; Wilayah
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 tracking-tight">
              Pertanyaan seputar Solusi Digital {pseo.industry} di {pseo.city}
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: `Bagaimana implementasi AI dan website ini disesuaikan khusus untuk ${pseo.industry} di ${pseo.city}?`,
                a: `Kami memetakan jalur konversi unik untuk sektor ${pseo.industry}, mengintegrasikan kata kunci lokal ${pseo.city}, serta memasang chatbot AI cerdas yang menguasai SOP dan katalog penawaran bisnis Anda.`
              },
              {
                q: `Berapa lama waktu peluncuran sistem digital untuk bisnis ${pseo.industry}?`,
                a: `Versi Proof of Concept (PoC) siap dalam 7-14 hari kerja, lengkap dengan integrasi WhatsApp Cloud API, sistem booking/leads, dan optimasi Google Maps lokal ${pseo.city}.`
              },
              {
                q: `Apakah solusi ini membantu meningkatkan omzet dan closing klien di wilayah ${pseo.city}?`,
                a: `Ya. Dalam contoh skenario operasional, perpaduan website sub-detik dan respon AI 24/7 membantu mempercepat kualifikasi prospek yang masuk di luar jam kerja.`
              },
              {
                q: 'Apakah source code dan aset sistem menjadi hak milik penuh perusahaan kami?',
                a: '100% kepemilikan kode sumber dan data diserahkan seutuhnya kepada Anda tanpa biaya sewa lisensi bulanan tersembunyi.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                <div className="font-semibold text-sm sm:text-base text-slate-900">{faq.q}</div>
                <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</div>
              </div>
            ))}
          </div>

          <FAQSchema
            faqs={[
              {
                q: `Bagaimana implementasi AI dan website ini disesuaikan khusus untuk ${pseo.industry} di ${pseo.city}?`,
                a: `Kami memetakan jalur konversi unik untuk sektor ${pseo.industry}, mengintegrasikan kata kunci lokal ${pseo.city}, serta memasang chatbot AI cerdas yang menguasai SOP dan katalog penawaran bisnis Anda.`
              },
              {
                q: `Berapa lama waktu peluncuran sistem digital untuk bisnis ${pseo.industry}?`,
                a: `Versi Proof of Concept (PoC) siap dalam 7-14 hari kerja, lengkap dengan integrasi WhatsApp Cloud API, sistem booking/leads, dan optimasi Google Maps lokal ${pseo.city}.`
              },
              {
                q: `Apakah solusi ini membantu meningkatkan omzet dan closing klien di wilayah ${pseo.city}?`,
                a: `Ya. Dalam contoh skenario operasional, perpaduan website sub-detik dan respon AI 24/7 membantu mempercepat kualifikasi prospek yang masuk di luar jam kerja.`
              },
              {
                q: 'Apakah source code dan aset sistem menjadi hak milik penuh perusahaan kami?',
                a: '100% kepemilikan kode sumber dan data diserahkan seutuhnya kepada Anda tanpa biaya sewa lisensi bulanan tersembunyi.'
              }
            ]}
          />
        </div>
      </section>
    </div>
  );
}
