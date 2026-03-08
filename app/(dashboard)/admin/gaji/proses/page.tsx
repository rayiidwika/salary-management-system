"use client";
import { useState } from "react";
import { Play, Edit3, Calendar, Users, Wallet, CheckCircle2 } from "lucide-react";

export default function ProsesGajiPage() {
  // Data Mock sesuai referensi gambar
  const [payrollData] = useState([
    { id: 1, nama: "Ahmad Fauzi", nik: "EMP001", jabatan: "Manager IT", gapok: 15000000, uangCuti: 500000, potongan: 200000 },
    { id: 2, nama: "Siti Aminah", nik: "EMP002", jabatan: "HR Specialist", gapok: 8000000, uangCuti: 0, potongan: 100000 },
    { id: 3, nama: "Budi Santoso", nik: "EMP003", jabatan: "Frontend Developer", gapok: 10000000, uangCuti: 200000, potongan: 0 },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Proses Gaji Bulanan</h2>
          <p className="text-gray-500 text-sm mt-1">Generate dan hitung gaji seluruh karyawan dalam satu klik.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-gray-500" size={16} />
            <input 
              type="month" 
              defaultValue="2024-03"
              className="bg-zinc-900 border border-zinc-800 text-white text-xs rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20">
            <Play size={16} fill="currentColor" /> Proses Gaji
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[2rem] shadow-xl">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Total Pengeluaran Gaji</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">Rp 33.400.000</h3>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[2rem] shadow-xl">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Total Karyawan</p>
          <h3 className="text-2xl font-black text-white">120 Orang</h3>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[2rem] shadow-xl relative overflow-hidden">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Status Periode</p>
          <span className="bg-orange-500/10 text-orange-400 text-[10px] font-black px-4 py-1.5 rounded-full border border-orange-500/20 tracking-widest uppercase">
            Draft
          </span>
        </div>
      </div>

      {/* PAYROLL TABLE */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80 border-b border-zinc-800">
              <tr>
                <th className="px-8 py-6 font-bold uppercase">Karyawan</th>
                <th className="px-6 py-6 font-bold uppercase text-center">Gaji Pokok</th>
                <th className="px-6 py-6 font-bold uppercase text-center">Uang Cuti</th>
                <th className="px-6 py-6 font-bold uppercase text-center">Potongan</th>
                <th className="px-6 py-6 font-bold uppercase text-center">Total Diterima</th>
                <th className="px-8 py-6 font-bold uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {payrollData.map((item) => {
                const totalDiterima = item.gapok + item.uangCuti - item.potongan;
                return (
                  <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div>
                        <p className="text-sm font-bold text-white uppercase">{item.nama}</p>
                        <p className="text-[10px] text-gray-500 font-medium mt-0.5">{item.nik} • {item.jabatan}</p>
                      </div>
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
                      Rp {totalDiterima.toLocaleString('id-ID')}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2.5 bg-zinc-800/50 hover:bg-zinc-700 rounded-xl text-gray-400 hover:text-white transition-all border border-zinc-700">
                        <Edit3 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}