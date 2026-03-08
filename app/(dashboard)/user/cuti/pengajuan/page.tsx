"use client";

import React, { useState } from "react";
import { 
  Calendar, 
  Heart, 
  AlertCircle, 
  Users, 
  Upload, 
  Send, 
  Info,
  CalendarDays
} from "lucide-react";

export default function PengajuanCutiPage() {
  const [selectedType, setSelectedType] = useState("tahunan");

  const cutiTypes = [
    { id: "tahunan", label: "Cuti Tahunan", icon: <Calendar className="w-5 h-5 text-emerald-500" /> },
    { id: "sakit", label: "Cuti Sakit", icon: <Heart className="w-5 h-5 text-rose-500" /> },
    { id: "penting", label: "Alasan Penting", icon: <AlertCircle className="w-5 h-5 text-amber-500" /> },
    { id: "bersama", label: "Cuti Bersama", icon: <Users className="w-5 h-5 text-blue-500" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Form Pengajuan Cuti</h1>
        <p className="mt-1 text-gray-400">Silahkan lengkapi data di bawah ini untuk mengajukan cuti.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Kolom Kiri: Form Utama */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-2xl">
            
            {/* 1. Pilih Jenis Cuti */}
            <div className="mb-8">
              <label className="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                Pilih Jenis Cuti
              </label>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {cutiTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`flex flex-col items-center justify-center gap-3 rounded-2xl p-5 transition-all border ${
                      selectedType === type.id
                        ? "bg-zinc-800 border-zinc-600 shadow-lg"
                        : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 text-gray-500"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${selectedType === type.id ? 'bg-zinc-700' : 'bg-zinc-800'}`}>
                      {type.icon}
                    </div>
                    <span className="text-[10px] font-bold text-center leading-tight">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Tanggal Mulai & Berakhir */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-3 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Tanggal Mulai
                </label>
                <div className="relative">
                  <input 
                    type="date" 
                    className="w-full rounded-2xl bg-zinc-800/50 p-4 pl-12 text-sm text-white border border-zinc-800 focus:border-blue-500 outline-none" 
                  />
                  <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                </div>
              </div>
              <div>
                <label className="mb-3 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Tanggal Berakhir
                </label>
                <div className="relative">
                  <input 
                    type="date" 
                    className="w-full rounded-2xl bg-zinc-800/50 p-4 pl-12 text-sm text-white border border-zinc-800 focus:border-blue-500 outline-none" 
                  />
                  <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                </div>
              </div>
            </div>

            {/* 3. Alasan Cuti */}
            <div className="mb-8">
              <label className="mb-3 block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                Alasan Cuti
              </label>
              <textarea
                placeholder="Berikan alasan yang jelas untuk pengajuan cuti Anda..."
                className="w-full rounded-2xl bg-zinc-800/50 p-4 text-sm text-white border border-zinc-800 focus:border-blue-500 outline-none resize-none"
                rows={6}
              />
            </div>

            {/* 4. Upload Dokumen */}
            <div className="mb-8">
              <div className="rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/30 p-8 transition-all hover:bg-zinc-800/20">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-3 rounded-full bg-zinc-800 p-3 text-gray-400">
                    <Upload size={24} />
                  </div>
                  <p className="text-sm font-medium text-gray-300">Upload Dokumen Pendukung (Opsional)</p>
                  <p className="mt-1 text-xs text-gray-500 italic">PDF, JPG, atau PNG (Maks 2MB)</p>
                </div>
              </div>
            </div>

            <button className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
              <Send size={18} /> Kirim Pengajuan
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Ketentuan */}
        <div className="lg:col-span-4">
          <div className="rounded-3xl bg-zinc-900/40 p-8 border border-zinc-800 shadow-xl">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/20 p-2 text-blue-500">
                <Info size={20} />
              </div>
              <h3 className="font-bold text-lg text-zinc-200">Ketentuan Cuti</h3>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-gray-400">1</div>
                <p className="text-xs leading-relaxed text-gray-400">
                  Pengajuan cuti dilakukan minimal <span className="text-white font-medium">3 hari</span> sebelum tanggal mulai.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-gray-400">2</div>
                <p className="text-xs leading-relaxed text-gray-400">
                  Cuti sakit wajib melampirkan surat keterangan dokter.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-gray-400">3</div>
                <p className="text-xs leading-relaxed text-gray-400">
                  Persetujuan cuti bergantung pada kebijakan manajer divisi.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-zinc-800/40 p-5 border border-zinc-800">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Butuh Bantuan?</p>
              <p className="text-xs text-gray-400">Hubungi HRD melalui email <span className="text-blue-400 block mt-1">hrd@company.com</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}