"use client";

import React from "react";
import { Eye, Download, Wallet, ArrowRight } from "lucide-react";

export default function RiwayatGajiPage() {
  const dataGaji = [
    { periode: "Maret 2026", total: "15.300.000", tanggal: "2026-03-25", status: "PAID" },
    { periode: "Februari 2026", total: "14.800.000", tanggal: "2026-02-25", status: "PAID" },
    { periode: "Januari 2026", total: "15.150.000", tanggal: "2026-01-25", status: "PAID" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Riwayat Slip Gaji</h1>
        <p className="mt-1 text-gray-400">Unduh slip gaji bulanan Anda dengan mudah.</p>
      </div>

      {/* Main Table Container */}
      <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                <th className="pb-6 px-4">Periode</th>
                <th className="pb-6 px-4">Total Gaji Netto</th>
                <th className="pb-6 px-4">Tanggal Pembayaran</th>
                <th className="pb-6 px-4">Status</th>
                <th className="pb-6 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {dataGaji.map((item, index) => (
                <tr key={index} className="group hover:bg-zinc-800/30 transition-all">
                  <td className="py-7 px-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-zinc-800 text-zinc-400">
                        <Wallet size={16} />
                      </div>
                      <span className="font-bold text-zinc-200">{item.periode}</span>
                    </div>
                  </td>
                  <td className="py-7 px-4">
                    <span className="font-black text-blue-500 text-base tabular-nums">
                      Rp {item.total}
                    </span>
                  </td>
                  <td className="py-7 px-4 text-gray-400 font-medium tracking-wide">
                    {item.tanggal}
                  </td>
                  <td className="py-7 px-4">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[9px] font-black tracking-widest">
                      <div className="w-1 h-1 rounded-full bg-emerald-400" />
                      {item.status}
                    </span>
                  </td>
                  <td className="py-7 px-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2.5 rounded-xl bg-zinc-800 text-gray-400 hover:text-white hover:bg-zinc-700 transition-all border border-zinc-700">
                        <Eye size={18} />
                      </button>
                      <button className="p-2.5 rounded-xl bg-zinc-800 text-gray-400 hover:text-white hover:bg-zinc-700 transition-all border border-zinc-700">
                        <Download size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 flex items-center gap-3 px-4 py-3 rounded-2xl bg-blue-500/5 border border-blue-500/10 w-fit">
        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
          Butuh slip gaji fisik?
        </p>
        <ArrowRight size={12} className="text-blue-400" />
        <p className="text-[10px] text-gray-500">
          Silahkan hubungi tim Finance di lantai 2.
        </p>
      </div>
    </div>
  );
}