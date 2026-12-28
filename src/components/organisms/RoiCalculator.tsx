'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export default function RoiCalculator() {
  const [monthlyClicks, setMonthlyClicks] = useState<number>(2000); // monthly ad visitors (500 to 10000)
  const [loadSpeed, setLoadSpeed] = useState<number>(4.0); // in seconds (1 to 10)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Reactive Logic: Every second above 1.5s raises mobile visitor bounce drop
  const excessSeconds = Math.max(0, loadSpeed - 1.5);
  const dropPercentage = Math.min(0.75, excessSeconds * 0.12);
  const lostVisitorsMonthly = Math.round(monthlyClicks * dropPercentage);
  const rescuedVisitorsMonthly = Math.round(lostVisitorsMonthly * 0.85);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email && !whatsapp) return;
    setSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitted(false);
      setEmail('');
      setWhatsapp('');
    }, 2500);
  };

  return (
    <div className="w-full my-16 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-[#0d0d12] to-purple-950/40 border border-indigo-500/30 backdrop-blur-2xl shadow-[0_0_50px_rgba(99,102,241,0.15)] relative overflow-hidden">
      {/* Background glow animation */}
      <motion.div
        animate={{
          opacity: [0.1, 0.25, 0.1],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 text-xs font-mono uppercase tracking-wider">
            <ShieldAlert size={13} className="animate-pulse" />
            <span>Simulasi Kebocoran Konversi Mobile B2B</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Berapa Banyak Prospek Terbuang Karena Website Lambat?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Geser parameter di bawah ini untuk memperkirakan potensi penurunan prospek akibat kecepatan muat halaman seluler di atas 2 detik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Sliders Input Column */}
          <div className="space-y-8 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
            {/* Input 1: Monthly Visitors */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-200">
                  Jumlah Klik / Kunjungan Bulanan Anda
                </label>
                <span className="text-base font-bold text-indigo-400 font-mono">
                  {monthlyClicks.toLocaleString('id-ID')} kunjungan / bln
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={10000}
                step={250}
                value={monthlyClicks}
                onChange={(e) => setMonthlyClicks(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span>500 klik</span>
                <span>5.000 klik</span>
                <span>10.000 klik</span>
              </div>
            </div>

            {/* Input 2: Load Speed */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-200">
                  Kecepatan Loading Web Anda Sekarang
                </label>
                <span className="text-base font-bold text-red-400 font-mono">
                  {loadSpeed.toFixed(1)} Detik
                </span>
              </div>
              <input
                type="range"
                min={1.0}
                max={10.0}
                step={0.5}
                value={loadSpeed}
                onChange={(e) => setLoadSpeed(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span>1.0s (&lt;2 Detik)</span>
                <span>5.0s (Standar)</span>
                <span>10.0s (Sangat Lambat)</span>
              </div>
            </div>
          </div>

          {/* Reactive Outputs Column */}
          <motion.div
            animate={lostVisitorsMonthly > 2500 ? { x: [0, -2, 2, -2, 2, 0] } : { x: 0 }}
            transition={{
              duration: 0.4,
              repeat: lostVisitorsMonthly > 2500 ? Infinity : 0,
              repeatDelay: 2,
            }}
            className="p-6 sm:p-8 rounded-2xl bg-red-950/20 border border-red-500/30 backdrop-blur-xl flex flex-col justify-between space-y-6 shadow-2xl"
          >
            {/* Output Display 1: Lost Visits */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest">
                [ Estimasi Kebocoran Kunjungan ]
              </span>
              <div className="text-3xl sm:text-5xl font-extrabold text-red-400 tracking-tight font-mono drop-shadow-[0_0_20px_rgba(248,113,113,0.4)]">
                {lostVisitorsMonthly.toLocaleString('id-ID')}{' '}
                <span className="text-xs text-slate-400 font-sans font-normal">
                  prospek / bulan pergi sebelum konten tampil
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Pengunjung mobile meninggalkan halaman sebelum informasi produk atau tombol WhatsApp terbuka.
              </p>
            </div>

            {/* Technical Note */}
            <div className="p-4 rounded-xl bg-black/40 border border-red-500/20 text-xs text-slate-300">
              Optimasi kecepatan muat &lt;2 detik menjaga efisiensi kampanye iklan dan kredibilitas B2B perusahaan Anda.
            </div>

            {/* Output Display 2: Projected Rescue */}
            <div className="space-y-1 pt-4 border-t border-white/10">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                [ Proyeksi Arsitektur chestaadotcom &lt;2 Detik ]
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight font-mono">
                +{rescuedVisitorsMonthly.toLocaleString('id-ID')}{' '}
                <span className="text-xs text-slate-400 font-sans font-normal">
                  kunjungan tertahan untuk konversi WhatsApp
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full py-4 rounded-full bg-gradient-to-r from-red-600 to-indigo-600 hover:from-red-700 hover:to-indigo-700 text-white font-bold text-sm transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)] cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Jadwalkan Audit Gratis 30 Menit</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* LEAD CAPTURE MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg p-8 rounded-3xl bg-[#0f0f17] border border-indigo-500/40 shadow-2xl space-y-6"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
                  [ Audit Kecepatan &amp; Arsitektur ]
                </span>
                <h3 className="text-2xl font-bold text-white">Audit Gratis 30 Menit</h3>
                <p className="text-sm text-slate-300">
                  Masukkan email perusahaan dan nomor WhatsApp Anda. Tim co-founder chestaadotcom akan membedah potensi perbaikan kecepatan website Anda secara transparan.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 size={40} className="mx-auto text-emerald-400 animate-bounce" />
                  <h4 className="text-lg font-bold text-white">Permintaan Audit Diterima!</h4>
                  <p className="text-xs text-slate-300">
                    Tim kami akan menghubungi Anda melalui saluran resmi dalam waktu singkat.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300">Email Perusahaan</label>
                    <input
                      type="email"
                      required
                      placeholder="nama@perusahaan.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300">Nomor WhatsApp Aktif</label>
                    <input
                      type="tel"
                      required
                      placeholder="08xxxxxxxxxx"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-all shadow-lg cursor-pointer"
                  >
                    Kirim Permintaan Audit
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
