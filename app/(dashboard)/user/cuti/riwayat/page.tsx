"use client";

import React from "react";
import { Calendar, Clock, History, CheckCircle2, Timer } from "lucide-react";

export default function RiwayatCutiPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Data & Saldo Cuti</h1>
        <p className="mt-1 text-gray-400">Informasi kuota dan riwayat pengajuan cuti Anda.</p>
      </div>

      {/* Stats Cards - Saldo Cuti */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-10">
        <StatCard 
          label="TOTAL CUTI" 
          value="12" 
          sub="Hari / Tahun" 
          icon={<Calendar className="text-indigo-400" />} 
          color="bg-indigo-500/10"
        />
        <StatCard 
          label="CUTI DIAMBIL" 
          value="4" 
          sub="Hari" 
          icon={<History className="text-rose-400" />} 
          color="bg-rose-500/10"
        />
        <StatCard 
          label="SISA CUTI" 
          value="8" 
          sub="Hari Tersisa" 
          icon={<Timer className="text-emerald-400" />} 
          color="bg-emerald-500/10"
        />
      </div>

      {/* Riwayat Table Section */}
      <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-lg text-zinc-200">Riwayat Pengajuan</h3>
          
          {/* Filter Buttons */}
          <div className="flex bg-zinc-800/50 p-1 rounded-xl border border-zinc-800">
            {["Semua", "Pending", "Approved", "Rejected"].map((filter) => (
              <button 
                key={filter}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
                  filter === "Semua" ? "bg-zinc-700 text-white shadow-sm" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-[10px] font-black uppercase tracking-widest text-gray-500">
                <th className="pb-4">Jenis Cuti</th>
                <th className="pb-4">Tanggal</th>
                <th className="pb-4">Durasi</th>
                <th className="pb-4">Alasan</th>
                <th className="pb-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              <HistoryRow 
                type="Tahunan" 
                date="15 Feb - 17 Feb 2024" 
                duration="3 Hari" 
                reason="Acara Keluarga" 
                status="APPROVED" 
              />
              <HistoryRow 
                type="Sakit" 
                date="10 Jan - 11 Jan 2024" 
                duration="1 Hari" 
                reason="Flu & Demam" 
                status="APPROVED" 
              />
              <HistoryRow 
                type="Tahunan" 
                date="10 Mar - 12 Mar 2024" 
                duration="3 Hari" 
                reason="Liburan Akhir Pekan" 
                status="PENDING" 
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Sub-component untuk Card Statistik
function StatCard({ label, value, sub, icon, color }: any) {
  return (
    <div className="rounded-3xl bg-zinc-900/40 p-6 border border-zinc-800 shadow-xl flex items-center justify-between">
      <div>
        <p className="text-[10px] font-black tracking-[0.2em] text-gray-500 uppercase mb-2">{label}</p>
        <div className="flex items-baseline gap-2">
          <h2 className="text-4xl font-black tracking-tight">{value}</h2>
          <span className="text-xs text-gray-500 font-medium">{sub}</span>
        </div>
      </div>
      <div className={`p-4 rounded-2xl ${color}`}>
        {React.cloneElement(icon, { size: 28 })}
      </div>
    </div>
  );
}

// Sub-component untuk Baris Tabel
function HistoryRow({ type, date, duration, reason, status }: any) {
  return (
    <tr className="group hover:bg-zinc-800/20 transition-colors">
      <td className="py-6">
        <span className="bg-zinc-800 text-zinc-400 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-zinc-700">
          {type}
        </span>
      </td>
      <td className="py-6 font-bold text-zinc-300">{date}</td>
      <td className="py-6 text-zinc-400 font-bold">{duration}</td>
      <td className="py-6 text-xs text-gray-500 italic">"{reason}"</td>
      <td className="py-6 text-right">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black tracking-widest border ${
          status === "APPROVED" 
            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
        }`}>
          <div className={`w-1 h-1 rounded-full ${status === "APPROVED" ? "bg-emerald-400" : "bg-amber-400"}`} />
          {status}
        </span>
      </td>
    </tr>
  );
}