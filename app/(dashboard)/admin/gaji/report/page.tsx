"use client";
import { useState } from "react";
import { Search, Download, FileSpreadsheet, Wallet, Percent, Banknote, Users } from "lucide-react";

export default function ReportGajiPage() {
  // Mock Data sesuai gambar referensi
  const [reportGaji] = useState([
    { id: 1, nama: "Ahmad Fauzi", nik: "EMP001", jabatan: "Manager IT", gapok: 15000000, uangCuti: 500000, potongan: 200000, status: "PAID" },
    { id: 2, nama: "Siti Aminah", nik: "EMP002", jabatan: "HR Specialist", gapok: 8000000, uangCuti: 0, potongan: 100000, status: "PAID" },
    { id: 3, nama: "Budi Santoso", nik: "EMP003", jabatan: "Frontend Developer", gapok: 10000000, uangCuti: 200000, potongan: 0, status: "PAID" },
    { id: 4, nama: "Rina Wijaya", nik: "EMP004", jabatan: "Marketing", gapok: 7500000, uangCuti: 100000, potongan: 50000, status: "PAID" },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Laporan Gaji Karyawan</h2>
          <p className="text-gray-500 text-sm mt-1">Laporan rekapitulasi penggajian seluruh divisi.</p>
        </div>
        
        <div className="flex gap-3">
          <input 
            type="month" 
            defaultValue="2024-03"
            className="bg-zinc-900 border border-zinc-800 text-white text-xs rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-blue-500" 
          />
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20">
            <FileSpreadsheet size={16} /> Export Excel
          </button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl shadow-xl">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Total Payroll</p>
          <h3 className="text-xl font-black text-blue-400">Rp 40.950.000</h3>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl shadow-xl">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Total Potongan</p>
          <h3 className="text-xl font-black text-rose-500">Rp 350.000</h3>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl shadow-xl">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Uang Cuti Dibayar</p>
          <h3 className="text-xl font-black text-emerald-500">Rp 800.000</h3>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl shadow-xl">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Jumlah Karyawan</p>
          <h3 className="text-xl font-black text-white">120</h3>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <h3 className="font-bold text-white text-lg">Rincian Laporan Gaji</h3>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Cari karyawan..." 
              className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-xs text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-8 py-5 font-bold">Karyawan</th>
                <th className="px-6 py-5 font-bold text-center">Gaji Pokok</th>
                <th className="px-6 py-5 font-bold text-center">Uang Cuti</th>
                <th className="px-6 py-5 font-bold text-center">Potongan</th>
                <th className="px-6 py-5 font-bold text-center">Total Netto</th>
                <th className="px-8 py-5 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {reportGaji.map((item) => {
                const totalNetto = item.gapok + item.uangCuti - item.potongan;
                return (
                  <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-white uppercase">{item.nama}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{item.nik} • {item.jabatan}</p>
                    </td>
                    <td className="px-6 py-6 text-center text-sm font-medium text-gray-400">
                      Rp {item.gapok.toLocaleString('id-ID')}
                    </td>
                    <td className="px-6 py-6 text-center text-sm font-bold text-emerald-500">
                      +{item.uangCuti > 0 ? `Rp ${item.uangCuti.toLocaleString('id-ID')}` : 'Rp 0'}
                    </td>
                    <td className="px-6 py-6 text-center text-sm font-bold text-rose-500">
                      -{item.potongan > 0 ? `Rp ${item.potongan.toLocaleString('id-ID')}` : 'Rp 0'}
                    </td>
                    <td className="px-6 py-6 text-center text-sm font-black text-white">
                      Rp {totalNetto.toLocaleString('id-ID')}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full font-black border border-emerald-500/20">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            {/* GRAND TOTAL ROW */}
            <tfoot className="bg-zinc-900/80">
              <tr>
                <td colSpan={4} className="px-8 py-6 text-right text-sm font-black italic text-gray-400">
                  GRAND TOTAL
                </td>
                <td className="px-6 py-6 text-center text-lg font-black text-blue-400">
                  Rp 40.950.000
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}