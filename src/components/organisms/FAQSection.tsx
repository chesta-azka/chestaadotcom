'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import FAQSchema from '../atoms/FAQSchema';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  category?: string;
}

const categoryFaqsMap: Record<string, FAQItem[]> = {
  "AI Automation": [
    {
      question: "Bagaimana AI Agent operasional menghemat beban kerja tim?",
      answer: "AI Agent operasional merespons pertanyaan pelanggan secara terarah, menyaring data masuk sesuai SOP perusahaan, dan mengurangi pekerjaan rekap manual dengan verifikasi human-in-the-loop."
    },
    {
      question: "Apakah AI ini dapat terintegrasi dengan WhatsApp Business perusahaan?",
      answer: "Ya, kami mengintegrasikan alur AI langsung ke WhatsApp Business dengan guardrails deterministik, kontrol akses berbasis peran (RBAC), dan enkripsi data perusahaan."
    },
    {
      question: "Berapa lama waktu implementasi sistem AI Automation di chestaadotcom?",
      answer: "Setelah Audit Gratis 30 Menit dan persetujuan Proposal 1 Halaman, alur otomasi tahap awal umumnya siap dalam hitungan hari hingga minggu sesuai ruang lingkup."
    }
  ],
  "Performance Web": [
    {
      question: "Mengapa website lambat menurunkan efektivitas iklan Meta & Google?",
      answer: "Penundaan muat di ponsel membuat calon klien keluar sebelum konten tampil. Arsitektur web chestaadotcom menargetkan kecepatan <2 detik di perangkat seluler untuk menjaga konversi ke WhatsApp."
    },
    {
      question: "Apa perbedaan website buatan chestaadotcom dibanding template biasa?",
      answer: "Kami tidak menumpuk plugin berat yang memperlambat sistem. Kami membangun arsitektur bersih dengan rendering cepat dan optimasi gambar dinamis."
    },
    {
      question: "Bagaimana cara kerja simulasi kebocoran konversi di website?",
      answer: "Simulasi kami memperkirakan jumlah pengunjung ponsel yang hilang akibat waktu muat halaman yang lambat di atas 2 detik."
    }
  ],
  "Enterprise System": [
    {
      question: "Apa cakupan pendampingan arsitektur sistem di chestaadotcom?",
      answer: "Tim kami bersama co-founder membedah hambatan alur kerja perusahaan, merapikan integrasi database, dan membangun aplikasi operasional custom bebas biaya per-user."
    },
    {
      question: "Bagaimana cara menangani sistem lama yang tidak terdokumentasi?",
      answer: "Kami melakukan audit kode sumber dan struktur data terlebih dahulu, lalu merancang migrasi bertahap agar operasional tetap berjalan aman."
    },
    {
      question: "Apakah data dan kode sumber sepenuhnya menjadi milik perusahaan?",
      answer: "Ya, 100% domain, server, kode sumber, dan basis data terdaftar atas nama perusahaan Anda tanpa ketergantungan vendor."
    }
  ],
  "SEO & AEO": [
    {
      question: "Apa perbedaan SEO tradisional dengan Answer Engine Optimization (AEO)?",
      answer: "SEO tradisional fokus pada peringkat kata kunci di Google, sedangkan AEO menyusun struktur fakta, Answer Capsule, dan JSON-LD agar bisnis Anda lebih mudah dikutip oleh mesin pencari dan AI."
    },
    {
      question: "Mengapa peringkat pencarian saja perlu dilengkapi AEO?",
      answer: "Pengambil keputusan B2B kini membandingkan vendor melalui mesin penjawab AI. Struktur fakta yang jelas dan studi kasus terverifikasi membantu AI mengenali kredibilitas perusahaan Anda."
    },
    {
      question: "Bagaimana cara chestaadotcom membangun otoritas pencarian B2B?",
      answer: "Melalui kombinasi halaman layanan <2 detik, HTML semantik yang rapi, llms.txt terstruktur, dan pembuktian studi kasus nyata."
    }
  ]
};

const defaultFaqs: FAQItem[] = [
  {
    question: "Mengapa website lambat menurunkan efektivitas iklan Meta?",
    answer: "Website dengan waktu muat di atas 3 detik meningkatkan rasio pengunjung keluar hingga 50%. chestaadotcom merancang arsitektur cepat di bawah 2 detik untuk menjaga efisiensi kampanye Anda."
  },
  {
    question: "Bagaimana cara memangkas beban kerja admin operasional?",
    answer: "chestaadotcom membangun otomasi workflow dan AI Agent operasional dengan guardrails human-in-the-loop sehingga staf berfokus pada tugas bernilai tinggi."
  },
  {
    question: "Apakah chestaadotcom melayani perusahaan di Tangerang Selatan & Jabodetabek?",
    answer: "Ya, kami berbasis di BSD, Tangerang Selatan dan melayani perusahaan di Tangerang Selatan, Lebak Bulus, Jakarta Selatan, dan Jabodetabek secara online maupun tatap muka terjadwal."
  }
];

export default function FAQSection({ category = 'AI Automation' }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = categoryFaqsMap[category] || defaultFaqs;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
      <FAQSchema faqs={faqs} />
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-indigo-950/30 via-[#0d0d12] to-purple-950/30 border border-indigo-500/30 backdrop-blur-2xl shadow-2xl space-y-8 w-full">
        <div className="space-y-3 text-center sm:text-left">
          <span className="text-xs font-mono font-medium tracking-[0.2em] text-slate-400 uppercase block">
            08. Tanya Jawab Eksekutif · {category}
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white">
            Pertanyaan Sering Diajukan (FAQ)
          </h2>
          <p className="text-sm text-slate-400">
            Jawaban langsung untuk para eksekutif dan pembuat keputusan korporat.
          </p>
        </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-section-panel-${index}`;
          return (
            <div
              key={index}
              className="rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-indigo-500/40"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 flex items-center justify-between text-left font-bold text-white text-base sm:text-lg cursor-pointer gap-4 focus:outline-none"
              >
                <span className="flex items-center gap-3">
                  <span className="text-indigo-400 text-sm font-mono">0{index + 1}.</span>
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 shrink-0"
                >
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-2 border-t border-white/10 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
    </div>
  );
}
