"use client";

import React from "react";
import { 
  CalendarDays, 
  Umbrella, 
  Wallet, 
  ClipboardList, 
  Bell,
  Megaphone,
  ArrowUpRight
} from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      {/* Welcome Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, user!</h1>
        <p className="mt-1 text-gray-400 font-medium">Here's your overview for this month.</p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
        <OverviewCard 
          label="Kehadiran Bulan Ini" 
          value="22/24" 
          badge="On Track" 
          icon={<CalendarDays className="text-gray-400" />} 
        />
        <OverviewCard 
          label="Sisa Cuti" 
          value="8 Hari" 
          badge="Stable" 
          icon={<Umbrella className="text-gray-400" />} 
        />
        <OverviewCard 
          label="Gaji Terakhir" 
          value="Rp 5.5M" 
          badge="Paid" 
          icon={<Wallet className="text-gray-400" />} 
        />
        <OverviewCard 
          label="Tugas Pending" 
          value="3" 
          badge="Action Required" 
          icon={<ClipboardList className="text-gray-400" />} 
          isWarning
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Recent History Section */}
        <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <h3 className="font-bold text-lg text-zinc-200">Your Recent History</h3>
          </div>
          
          <div className="space-y-6">
            <HistoryItem 
              title="Gaji Bulan Januari Telah Dibayar" 
              time="2 hours ago" 
            />
            <HistoryItem 
              title="Gaji Bulan Januari Telah Dibayar" 
              time="4 hours ago" 
            />
          </div>
        </div>

        {/* Office Announcement Section */}
        <div className="rounded-3xl border-2 border-dashed border-zinc-800 bg-zinc-900/20 p-8 flex flex-col items-center justify-center text-center">
          <div className="mb-4 p-4 rounded-full bg-zinc-800/50 text-rose-500">
            <Megaphone size={32} />
          </div>
          <h3 className="font-bold text-lg text-zinc-200 mb-2">Pengumuman Kantor</h3>
          <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
            Libur nasional jatuh pada tanggal 25 Maret.
          </p>
        </div>
      </div>
    </div>
  );
}

// Sub-komponen Kartu Overview
function OverviewCard({ label, value, badge, icon, isWarning = false }: any) {
  return (
    <div className="rounded-3xl bg-zinc-900/40 p-6 border border-zinc-800 shadow-xl relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 rounded-2xl bg-zinc-800 text-gray-400 group-hover:bg-zinc-700 transition-colors">
          {icon}
        </div>
        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
          isWarning ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-zinc-800 text-gray-500'
        }`}>
          {badge}
        </span>
      </div>
      <div>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
        <h2 className="text-2xl font-black text-zinc-100">{value}</h2>
      </div>
    </div>
  );
}

// Sub-komponen Riwayat
function HistoryItem({ title, time }: any) {
  return (
    <div className="flex items-center justify-between group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-zinc-800/30 transition-all">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/10">
          <Wallet size={18} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-zinc-300">{title}</h4>
          <p className="text-xs text-gray-500">{time}</p>
        </div>
      </div>
      <ArrowUpRight size={16} className="text-gray-600 group-hover:text-blue-500 transition-colors" />
    </div>
  );
}