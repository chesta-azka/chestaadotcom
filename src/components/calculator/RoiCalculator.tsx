'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, AlertTriangle, ShieldCheck, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { buildWhatsAppLink, buildWhatsAppMessage } from '../../lib/whatsapp';

export default function RoiCalculator() {
  const [employees, setEmployees] = useState<number>(10);
  const [manualHoursPerDay, setManualHoursPerDay] = useState<number>(2);
  const [location, setLocation] = useState<string>('BSD City');
  const [saasCount, setSaasCount] = useState<number>(5);
  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Operational efficiency calculations (strictly hours & SaaS seat consolidation, zero Rupiah)
  const workingDaysPerMonth = 22;
  const manualHoursMonthly = employees * manualHoursPerDay * workingDaysPerMonth;
  const manualHoursAnnual = manualHoursMonthly * 12;
  const projectedSavedHoursMonthly = Math.round(manualHoursMonthly * 0.65);
  const projectedSavedHoursAnnual = projectedSavedHoursMonthly * 12;

  const prefilledWaContext = useMemo(
    () => ({
      type: 'estimation-form' as const,
      locale: 'id' as const,
      estimationForm: {
        primaryNeed: 'Otomasi Workflow & Konsolidasi Sistem Operasional (Bebas Biaya Per-User)',
        businessLocation: location,
        addonsSummary: `${employees} staf admin (${manualHoursPerDay} jam kerja repetitif/hari), ${saasCount} aplikasi terpisah`,
        estimatedPrice: `Solusi Terukur Sesuai Skala Bisnis (proyeksi hemat ${projectedSavedHoursMonthly} jam/bln)`,
      },
    }),
    [employees, manualHoursPerDay, location, saasCount, projectedSavedHoursMonthly]
  );

  const prefilledWaMessage = useMemo(
    () => buildWhatsAppMessage(prefilledWaContext, 'id'),
    [prefilledWaContext]
  );

  const prefilledWaUrl = useMemo(
    () => buildWhatsAppLink(prefilledWaContext, 'id'),
    [prefilledWaContext]
  );

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Masukkan alamat email bisnis yang valid.');
      return;
    }
    setSubmitted(true);
    toast.success('Ringkasan estimasi efisiensi berhasil disiapkan untuk email Anda.');
  };

  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'chestaadotcom B2B Operational Efficiency Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      name: 'Audit Gratis 30 Menit — Solusi Terukur Sesuai Skala Bisnis',
      url: 'https://www.chestaa.com/id/audit-gratis',
    },
    description:
      'Kalkulator interaktif untuk memperkirakan beban jam kerja administratif repetitif dan konsolidasi aplikasi operasional tanpa biaya langganan per pengguna.',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'B2B Workflow Automation & Custom Operational Software',
    provider: {
      '@type': 'Organization',
      name: 'chestaadotcom',
    },
    areaServed: [location, 'Tangerang Selatan', 'Jabodetabek'],
    description:
      'Konsultasi arsitektur sistem operasional, Internal AI dengan human-in-the-loop, dan otomasi workflow B2B di Tangerang Selatan dan Jabodetabek.',
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-purple-950/5 font-sans my-12 text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <div className="space-y-3 mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-mono uppercase tracking-wider">
          <Calculator size={14} className="text-purple-600" />
          <span>KALKULATOR EFISIENSI OPERASIONAL &bull; chestaadotcom</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
          Hitung Penghematan Jam Kerja &amp; Konsolidasi Sistem Anda
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Perkirakan total jam kerja administratif repetitif yang dapat dipangkas serta manfaat mengganti banyak aplikasi berbayar per-user menjadi satu sistem milik perusahaan Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* INPUT FORM (7 Cols) */}
        <div className="lg:col-span-7 space-y-6 bg-slate-50/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80">
          {/* A. Jumlah Karyawan */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-900">
              <span>A. Jumlah Staf Administratif / Operasional</span>
              <span className="font-mono text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-md font-bold">
                {employees} Orang
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>1 Orang</span>
              <span>50 Orang</span>
              <span>100 Orang</span>
            </div>
          </div>

          {/* B. Rata-rata Jam Kerja Manual per Hari */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-900">
              <span>B. Jam Kerja Repetitif per Staf / Hari</span>
              <span className="font-mono text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-md font-bold">
                {manualHoursPerDay} Jam/hari
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={manualHoursPerDay}
              onChange={(e) => setManualHoursPerDay(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>1 Jam</span>
              <span>3.5 Jam</span>
              <span>6 Jam</span>
            </div>
          </div>

          {/* C. Lokasi Operasional */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-900">
              C. Lokasi Operasional Perusahaan
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 cursor-pointer"
            >
              <option value="BSD City">BSD City (Tangerang Selatan)</option>
              <option value="Bintaro">Bintaro &amp; Jurang Mangu</option>
              <option value="Alam Sutera">Alam Sutera &amp; Serpong</option>
              <option value="Pamulang">Pamulang &amp; Ciputat</option>
              <option value="Jakarta Selatan">Lebak Bulus &amp; Jakarta Selatan</option>
            </select>
          </div>

          {/* D. Jumlah SaaS */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-900">
              <span>D. Jumlah Aplikasi SaaS / Spreadsheet Terpisah</span>
              <span className="font-mono text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-md font-bold">
                {saasCount} Aplikasi
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={saasCount}
              onChange={(e) => setSaasCount(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>1 App</span>
              <span>10 Apps</span>
              <span>20 Apps</span>
            </div>
          </div>

          {/* Pre-filled WhatsApp Message Preview */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Template Pesan WhatsApp Otomatis:
            </div>
            <pre className="text-xs text-slate-800 font-mono whitespace-pre-wrap break-words leading-relaxed">
              {prefilledWaMessage}
            </pre>
            <a
              href={prefilledWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle size={15} />
              <span>Kirim Rincian ke WhatsApp (+62 821-2544-7232)</span>
            </a>
          </div>
        </div>

        {/* RESULTS & LEAD CAPTURE (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-red-950/10 border border-red-500/30 space-y-2 shadow-sm text-left">
            <div className="flex items-center gap-2 text-red-600 text-xs font-mono uppercase tracking-wider font-bold">
              <AlertTriangle size={15} />
              <span>Beban Kerja Repetitif Tahunan</span>
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-red-700 tracking-tight">
              {manualHoursAnnual.toLocaleString('id-ID')} Jam/Thn
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              Akumulasi waktu rekap manual antar {saasCount} aplikasi/spreadsheet terpisah oleh {employees} staf.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-emerald-950/10 border border-emerald-500/30 space-y-2 shadow-sm text-left">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-mono uppercase tracking-wider font-bold">
              <TrendingUp size={15} />
              <span>Proyeksi Waktu Dihemat Bersama chestaadotcom</span>
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-700 tracking-tight">
              {projectedSavedHoursAnnual.toLocaleString('id-ID')} Jam/Thn
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              Konsolidasi alur kerja ke sistem operasional custom bebas biaya per-user dengan 100% kepemilikan aset dan guardrails human-in-the-loop.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-900 leading-relaxed font-medium">
            Solusi Terukur Sesuai Skala Bisnis untuk tim di {location}: dihitung sesuai ruang lingkup setelah Audit Gratis 30 Menit (DP 50% + pelunasan 50% sebelum serah terima).
          </div>

          <div className="relative p-6 rounded-2xl bg-slate-900 text-white space-y-4 overflow-hidden shadow-xl">
            {!submitted && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-10 p-6 flex flex-col justify-center items-center text-center space-y-3">
                <ShieldCheck size={28} className="text-purple-400" />
                <div className="font-bold text-sm text-white">Simpan Ringkasan Audit Efisiensi</div>
                <form onSubmit={handleLeadSubmit} className="w-full space-y-2">
                  <input
                    type="email"
                    placeholder="Masukkan email bisnis Anda..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    <span>Kirim Ringkasan Audit</span>
                    <ArrowRight size={13} />
                  </button>
                </form>
              </div>
            )}

            <div className="space-y-2 opacity-40 select-none">
              <div className="text-xs font-mono text-purple-300">Rincian Efisiensi Operasional:</div>
              <div className="text-xs flex justify-between">
                <span>Jam Repetitif Bulanan:</span>
                <span>{manualHoursMonthly.toLocaleString('id-ID')} Jam/Bulan</span>
              </div>
              <div className="text-xs flex justify-between">
                <span>Aplikasi Terkonsolidasi:</span>
                <span>{saasCount} Sistem ke 1 Pusat</span>
              </div>
              <div className="text-xs flex justify-between">
                <span>Biaya Lisensi Per-User:</span>
                <span>Bebas Biaya Per-User</span>
              </div>
            </div>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-900/40 border border-emerald-500/50 text-emerald-300 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 size={16} />
                <span>Ringkasan efisiensi disiapkan untuk {email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-200 space-y-4">
        <h3 className="text-lg font-bold text-slate-950 font-display">
          Apa itu Konsolidasi Workflow &amp; Software Bebas Biaya Per-User?
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-200">
          Konsolidasi workflow menggabungkan rekap chat, spreadsheet terpisah, dan persetujuan dokumen ke dalam satu aplikasi web operasional khusus milik perusahaan Anda di {location}. Sistem dibangun dengan hak akses berbasis peran (RBAC), guardrails human-in-the-loop, serta kepemilikan penuh kode sumber dan data tanpa biaya langganan per pengguna.
        </p>
      </div>
    </div>
  );
}
