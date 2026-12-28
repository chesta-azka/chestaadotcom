'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { Activity, Users, TrendingUp, ShieldCheck } from 'lucide-react';

interface RoiLead {
  id: string;
  email?: string;
  createdAt?: { seconds: number };
  speedScore?: number;
  estimatedHoursSaved?: number;
  status?: string;
  meetingBooked?: boolean;
}

interface PipelineItem {
  id: string;
  clientName?: string;
  status?: string;
}

export default function LivePipelineDashboard() {
  const [leads, setLeads] = useState<RoiLead[]>([]);
  const [pipeline, setPipeline] = useState<PipelineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [glowPulse, setGlowPulse] = useState(false);

  useEffect(() => {
    setLoading(true);

    const leadsQuery = query(collection(db, 'roi_leads'), orderBy('createdAt', 'desc'), limit(50));
    const pipelineQuery = query(collection(db, 'client_pipeline'));

    const unsubscribeLeads = onSnapshot(
      leadsQuery,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as RoiLead[];

        setLeads(docs);
        setLastUpdate(new Date());
        setGlowPulse(true);
        setTimeout(() => setGlowPulse(false), 1500);
        setLoading(false);
      },
      (error) => {
        console.error('Firestore leads error:', error);
        setLoading(false);
      }
    );

    const unsubscribePipeline = onSnapshot(
      pipelineQuery,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as PipelineItem[];
        setPipeline(docs);
      },
      (error) => {
        console.error('Firestore pipeline error:', error);
      }
    );

    return () => {
      unsubscribeLeads();
      unsubscribePipeline();
    };
  }, []);

  const totalLeads = leads.length;
  const activePipelineCount = pipeline.length;

  const meetingBookedCount = leads.filter(
    (l) => l.meetingBooked || l.status === 'meeting_booked'
  ).length;
  const conversionRate =
    totalLeads > 0 ? ((meetingBookedCount / totalLeads) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-10">
      {/* HEADER STATUS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <h2 className="text-xl font-bold text-white">Live Operational Pipeline Telemetry</h2>
            <span className="text-xs font-mono text-slate-400">
              Sinkronisasi Real-Time Aktif &bull; Terakhir Diperbarui: {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 px-4 py-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30">
          <Activity size={14} className="animate-pulse" />
          <span>Target Muat Mobile &lt;2 Detik &bull; RBAC Aktif</span>
        </div>
      </div>

      {/* THREE PRIMARY LIVE METRIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          animate={
            glowPulse
              ? { borderColor: ['rgba(99,102,241,0.4)', 'rgba(16,185,129,0.9)', 'rgba(99,102,241,0.4)'] }
              : {}
          }
          transition={{ duration: 1 }}
          className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase tracking-wider">
              Total Permintaan Audit Masuk
            </span>
            <Users size={20} className="text-indigo-400" />
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-extrabold text-white font-mono tracking-tight">
              {loading ? '...' : totalLeads}
            </div>
            <span className="text-xs text-emerald-400 font-mono">
              Tersinkronisasi langsung dengan Firestore
            </span>
          </div>
        </motion.div>

        <motion.div
          animate={
            glowPulse
              ? { borderColor: ['rgba(99,102,241,0.4)', 'rgba(16,185,129,0.9)', 'rgba(99,102,241,0.4)'] }
              : {}
          }
          transition={{ duration: 1 }}
          className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase tracking-wider">
              Proyek Aktif di Pipeline
            </span>
            <ShieldCheck size={20} className="text-emerald-400" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-extrabold text-emerald-400 font-mono tracking-tight truncate">
              {loading ? '...' : `${activePipelineCount} Proyek`}
            </div>
            <span className="text-xs text-emerald-400 font-mono">
              Guardrails RBAC &amp; Audit Trail Aktif
            </span>
          </div>
        </motion.div>

        <motion.div
          animate={
            glowPulse
              ? { borderColor: ['rgba(99,102,241,0.4)', 'rgba(16,185,129,0.9)', 'rgba(99,102,241,0.4)'] }
              : {}
          }
          transition={{ duration: 1 }}
          className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase tracking-wider">
              Rasio Penjadwalan Audit 30 Menit
            </span>
            <TrendingUp size={20} className="text-purple-400" />
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-extrabold text-white font-mono tracking-tight">
              {loading ? '...' : `${conversionRate}%`}
            </div>
            <span className="text-xs text-purple-400 font-mono">
              Sesi audit terjadwal / Total permintaan
            </span>
          </div>
        </motion.div>
      </div>

      {/* LEAD STATUS DATA GRID */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
              [ Tabel Permintaan Audit Terkini ]
            </span>
            <h3 className="text-xl font-bold text-white">10 Permintaan Audit Terbaru</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{leads.length} Total Data Tersimpan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans">
            <caption className="sr-only">
              Daftar 10 permintaan audit terbaru beserta skor kecepatan web dan status audit
            </caption>
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-slate-400 uppercase tracking-wider">
                <th scope="col" className="py-4 px-4">Tanggal Masuk</th>
                <th scope="col" className="py-4 px-4">Email Perusahaan</th>
                <th scope="col" className="py-4 px-4">Skor Kecepatan Web</th>
                <th scope="col" className="py-4 px-4">Target Efisiensi</th>
                <th scope="col" className="py-4 px-4">Status Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500 font-mono">
                    Belum ada permintaan audit masuk pada sesi ini.
                  </td>
                </tr>
              ) : (
                leads.slice(0, 10).map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                    <th scope="row" className="py-4 px-4 font-mono text-slate-400 text-xs font-normal text-left">
                      {lead.createdAt?.seconds
                        ? new Date(lead.createdAt.seconds * 1000).toLocaleString('id-ID')
                        : 'Baru saja'}
                    </th>
                    <td className="py-4 px-4 font-bold text-white">
                      {lead.email || 'tim@perusahaan.com'}
                    </td>
                    <td className="py-4 px-4 font-mono text-amber-400">
                      {lead.speedScore ? `${lead.speedScore}/100` : 'Evaluasi Awal'}
                    </td>
                    <td className="py-4 px-4 font-mono text-emerald-400">
                      {lead.estimatedHoursSaved
                        ? `${lead.estimatedHoursSaved} jam/bln`
                        : 'Muat <2 Detik & HITL'}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider ${
                          lead.status === 'closed'
                            ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-400'
                            : lead.status === 'meeting_booked'
                              ? 'bg-purple-950/80 border border-purple-500/40 text-purple-400'
                              : 'bg-indigo-950/80 border border-indigo-500/40 text-indigo-400'
                        }`}
                      >
                        {lead.status || 'Menunggu Audit'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
