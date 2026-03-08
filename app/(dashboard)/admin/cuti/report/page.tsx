"use client";
import { useState } from "react";
import { Search, Download, Info, FileText } from "lucide-react";

export default function ReportCutiPage() {
  // Mock Data sesuai gambar referensi
  const [cutiData] = useState([
    { id: 1, nama: "Ahmad Fauzi", nik: "EMP001", divisi: "IT", total: 12, terpakai: 4, sisa: 8 },
    { id: 2, nama: "Siti Aminah", nik: "EMP002", divisi: "HR", total: 12, terpakai: 2, sisa: 10 },
    { id: 3, nama: "Budi Santoso", nik: "EMP003", divisi: "Finance", total: 12, terpakai: 12, sisa: 0 },
    { id: 4, nama: "Rina Wijaya", nik: "EMP004", divisi: "Marketing", total: 15, terpakai: 5, sisa: 10 },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Report Saldo Cuti</h2>
          <p className="text-gray-500 text-sm mt-1">Monitor saldo dan penggunaan cuti seluruh karyawan.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20">
          <Download size={16} /> Download Report
        </button>
      </div>

      {/* FILTER & STATS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 relative">
          <Search className="absolute left-4 top-3.5 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Cari nama karyawan..." 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        {/* Total Saldo Card */}
        <div className="lg:col-span-3 bg-zinc-900/30 border border-emerald-500/10 p-3 rounded-2xl flex justify-between items-center px-6">
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Total Saldo</span>
          <span className="text-lg font-black text-emerald-400">450 Hari</span>
        </div>

        {/* Terpakai Card */}
        <div className="lg:col-span-3 bg-zinc-900/30 border border-rose-500/10 p-3 rounded-2xl flex justify-between items-center px-6">
          <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Terpakai</span>
          <span className="text-lg font-black text-rose-400">124 Hari</span>
        </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] overflow-hidden">
        <table className="w-full text-left">
          <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80 border-b border-zinc-800">
            <tr>
              <th className="px-8 py-5 font-bold">Karyawan</th>
              <th className="px-6 py-5 font-bold text-center">Divisi</th>
              <th className="px-6 py-5 font-bold text-center">Total</th>
              <th className="px-6 py-5 font-bold text-center">Terpakai</th>
              <th className="px-6 py-5 font-bold text-center">Sisa Saldo</th>
              <th className="px-8 py-5 font-bold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {cutiData.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-8 py-6">
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{item.nama}</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">{item.nik}</p>
                  </div>
                </td>
                <td className="px-6 py-6 text-center">
                  <span className="text-[10px] bg-zinc-800 text-gray-400 px-3 py-1 rounded-lg border border-zinc-700 font-black">
                    {item.divisi}
                  </span>
                </td>
                <td className="px-6 py-6 text-center text-sm font-bold text-gray-400">{item.total}</td>
                <td className="px-6 py-6 text-center text-sm font-black text-rose-400">{item.terpakai}</td>
                <td className="px-6 py-6 text-center">
                  <span className={`text-sm font-black ${item.sisa > 0 ? 'text-emerald-400' : 'text-rose-600'}`}>
                    {item.sisa}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 hover:bg-zinc-800 rounded-xl text-gray-500 hover:text-white transition-all">
                    <Info size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}   