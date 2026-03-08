"use client";
import { useState } from "react";
import { 
  Search, FileText, Download, Calendar, 
  FileDown, Printer, Filter 
} from "lucide-react";

export default function ReportPresensiPage() {
  // Mock Data Presensi sesuai standar sistem payroll
  const [reportData] = useState([
    { id: 1, nama: "Ahmad Fauzi", tanggal: "2024-03-01", jamMasuk: "08:00", jamPulang: "17:00", status: "Hadir" },
    { id: 2, nama: "Siti Aminah", tanggal: "2024-03-01", jamMasuk: "08:15", jamPulang: "17:05", status: "Terlambat" },
    { id: 3, nama: "John Doe", tanggal: "2024-03-01", jamMasuk: "-", jamPulang: "-", status: "Izin" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER SECTION: JUDUL & TOMBOL ACTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Report Presensi</h2>
          <p className="text-gray-500 text-sm mt-1">Monitor and export employee attendance logs.</p>
        </div>

        {/* Grup Tombol Action di Kanan Atas */}
        <div className="flex flex-wrap gap-3">
          {/* Tombol Cetak Laporan */}
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all border border-zinc-700 shadow-lg"
          >
            <Printer size={16} /> Cetak Laporan
          </button>

          {/* Tombol Export PDF */}
          <button className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-rose-600/20">
            <FileDown size={16} /> Export PDF
          </button>
        </div>
      </div>

      {/* FILTER SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Cari nama karyawan..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="relative">
          <Calendar className="absolute left-3 top-3 text-gray-500" size={18} />
          <input 
            type="date" 
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <button className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl text-sm transition-all border border-zinc-700 py-2">
          <Filter size={16} /> Filter Data
        </button>
      </div>

      {/* TABLE REPORT SECTION */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <FileText className="text-blue-500" size={20} />
            </div>
            <h3 className="font-bold text-white">Log Kehadiran Karyawan</h3>
          </div>
          <span className="text-[10px] bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full font-bold border border-blue-500/20">
            MARET 2026
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Nama Karyawan</th>
                <th className="px-6 py-4 font-bold">Tanggal</th>
                <th className="px-6 py-4 font-bold text-center">Jam Masuk</th>
                <th className="px-6 py-4 font-bold text-center">Jam Pulang</th>
                <th className="px-6 py-4 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {reportData.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-bold text-white uppercase tracking-tight">{item.nama}</td>
                  <td className="px-6 py-5 text-sm text-gray-400">{item.tanggal}</td>
                  <td className="px-6 py-5 text-sm text-center font-mono text-emerald-400">{item.jamMasuk}</td>
                  <td className="px-6 py-5 text-sm text-center font-mono text-rose-400">{item.jamPulang}</td>
                  <td className="px-6 py-5 text-right">
                    <span className={`text-[9px] px-3 py-1 rounded-full font-bold uppercase tracking-tighter ${
                      item.status === 'Hadir' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                      item.status === 'Terlambat' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                      'bg-zinc-800 text-gray-500 border border-zinc-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}