"use client";

import React, { useState, useEffect } from "react";
import { Clock, CheckCircle2, Info, Calendar } from "lucide-react";

export default function PresensiPage() {
  const [time, setTime] = useState(new Date());
  const [status, setStatus] = useState("Hadir");

  // Efek untuk menjalankan jam secara real-time
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format Jam dan Tanggal
  const formatTime = time.toLocaleTimeString("id-ID", { hour12: false });
  const formatDate = time.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      {/* Header & Real-time Clock */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Presensi Kehadiran</h1>
          <p className="mt-1 text-gray-400">Silahkan melakukan presensi harian Anda.</p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-zinc-900/50 p-5 border border-zinc-800 shadow-xl">
          <div className="rounded-full bg-blue-500/10 p-3 text-blue-500">
            <Clock size={28} />
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-black tabular-nums">{formatTime}</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">{formatDate}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Kolom Kiri: Form Presensi */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-lg bg-teal-500/20 p-2 text-teal-500">
                <Calendar size={20} />
              </div>
              <h3 className="font-bold text-lg text-zinc-200">Form Presensi</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="mb-3 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Status Kehadiran
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["Hadir", "Izin", "Sakit"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setStatus(item)}
                      className={`rounded-xl py-3 text-sm font-bold transition-all ${
                        status === item
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                          : "bg-zinc-800 text-gray-400 hover:bg-zinc-700"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Keterangan (Opsional)
                </label>
                <textarea
                  placeholder="Contoh: Sakit flu, Izin urusan keluarga..."
                  className="w-full rounded-2xl bg-zinc-800/50 p-4 text-sm text-white border border-zinc-700 focus:border-blue-500 focus:outline-none transition-all"
                  rows={4}
                />
              </div>

              <button className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
                <CheckCircle2 size={20} /> Submit Kehadiran
              </button>
            </div>
          </div>

          {/* Info Penting */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-700/80 to-indigo-900/80 p-6 shadow-xl border border-blue-500/20">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-white/20 p-2 text-white">
                <Info size={18} />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-2">Info Penting</h4>
                <p className="text-xs leading-relaxed text-blue-100">
                  Batas waktu presensi masuk adalah pukul 08:30 WIB. Keterlambatan akan dicatat secara otomatis oleh sistem.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Riwayat Kehadiran */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-bold text-lg text-zinc-200">Riwayat Kehadiran</h3>
              <button className="text-xs font-bold text-blue-500 hover:underline">Lihat Semua</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-[10px] font-black uppercase tracking-widest text-gray-500">
                    <th className="pb-4">Tanggal</th>
                    <th className="pb-4">Masuk</th>
                    <th className="pb-4">Pulang</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Ket</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  <TableRow date="1 Mar 2026" in="08:00" out="17:00" status="HADIR" />
                  <TableRow date="28 Feb 2026" in="08:15" out="17:05" status="HADIR" />
                  <TableRow date="27 Feb 2026" in="-" out="-" status="IZIN" note="Urusan Keluarga" />
                  <TableRow date="26 Feb 2026" in="07:55" out="17:00" status="HADIR" />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow({ date, in: timeIn, out, status, note = "-" }: any) {
  return (
    <tr className="group hover:bg-zinc-800/30 transition-colors">
      <td className="py-5 font-bold text-zinc-300">{date}</td>
      <td className="py-5 text-gray-400 font-medium">{timeIn}</td>
      <td className="py-5 text-gray-400 font-medium">{out}</td>
      <td className="py-5">
        <span className={`rounded-lg px-3 py-1 text-[10px] font-black tracking-widest ${
          status === "HADIR" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
        }`}>
          {status}
        </span>
      </td>
      <td className="py-5 text-xs text-gray-500 italic">{note}</td>
    </tr>
  );
}