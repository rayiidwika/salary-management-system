"use client";
import { useState, useEffect } from "react"; // Tambahkan useEffect
import Link from "next/link";
import { 
  LayoutDashboard, Database, CalendarCheck, 
  CalendarClock, Wallet, LogOut, ChevronDown, ChevronUp 
} from "lucide-react";

export default function Sidebar() {
  // State untuk menyimpan role user
  const [role, setRole] = useState<string | null>(null);
  const [roleLoaded, setRoleLoaded] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Mengambil data role saat komponen pertama kali dimuat
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        // Normalisasi role agar perbandingan konsisten (ADMIN/USER)
        const normalized = (user?.role || "").toString().toUpperCase();
        setRole(normalized);
      } catch (e) {
        setRole(null);
      }
    } else {
      setRole(null);
    }
    setRoleLoaded(true);
  }, []);

  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({
    dataMaster: true,
    presensi: false,
    cuti: false,
    gaji: false,
    // User-specific menu toggles
    presensiUser: false,
    cutiUser: false,
    gajiUser: false,
  });

  const toggleMenu = (menuName: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName],
    }));
  };

  const handleLogout = () => {
    // Tampilkan dialog konfirmasi terlebih dahulu
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    localStorage.clear();
    document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    setShowLogoutConfirm(false);
    window.location.href = "/sign-in";
  };

  const cancelLogout = () => setShowLogoutConfirm(false);

  return (
    <aside className="w-64 h-screen bg-[#0a0a0a] border-r border-zinc-800 flex flex-col text-white fixed left-0 top-0">
      {/* Logo Section tetap sama */}
      <div className="p-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
            <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-1 h-3 bg-white rotate-45"></div>
            </div>
          </div>
          <div>
            <h2 className="font-black text-xl tracking-tighter uppercase">Nusa<span className="text-blue-500">pay</span></h2>
            <p className="text-[9px] tracking-[0.2em] text-gray-500 font-bold leading-none">PAYROLL SYSTEM</p>
          </div>
        </div>
      </div>


      <div className="px-4 overflow-y-auto flex-1 custom-scrollbar">
        <p className="text-[10px] font-bold text-gray-500 mb-4 px-3 tracking-widest uppercase">Main Menu</p>
        
        <nav className="space-y-2">
          {/* Dashboard - URL dinamis berdasarkan role */}
          <Link
            href={role === "ADMIN" ? "/admin/dashboard" : role === "USER" ? "/user/dashboard" : "/sign-in"}
            className="flex items-center gap-3 p-3 text-gray-400 hover:bg-zinc-900 rounded-xl transition-all"
          >
            <LayoutDashboard size={20} /> <span className="text-sm">Dashboard</span>
          </Link>

          {/* MENU KHUSUS ADMIN */}
          {role === "ADMIN" && (
            <>
              {/* 1. Data Master Dropdown */}
              <div className="space-y-1">
                <div 
                  onClick={() => toggleMenu('dataMaster')}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.dataMaster ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
                >
                  <div className="flex items-center gap-3">
                    <Database size={20} className={openMenus.dataMaster ? "text-blue-500" : ""} />
                    <span className="text-sm font-medium">Data Master</span>
                  </div>
                  {openMenus.dataMaster ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
                {openMenus.dataMaster && (
                  <div className="ml-11 space-y-3 py-2 text-xs text-gray-400 animate-in slide-in-from-top-1 duration-200">
                    <Link href="/admin/divisi" className="block hover:text-blue-400 transition-colors">Divisi</Link>
                    <Link href="/admin/jabatan" className="block hover:text-blue-400 transition-colors">Jabatan</Link>
                    <Link href="/admin/karyawan" className="block hover:text-blue-400 transition-colors">Karyawan</Link>
                    <Link href="/admin/user" className="block hover:text-blue-400 transition-colors">User</Link>
                    <Link href="/admin/konfigurasi" className="block hover:text-blue-400 transition-colors">Konfigurasi</Link>
                  </div>
                )}
              </div>

              {/* Menu Admin lainnya (Report Gaji, dll) bisa diletakkan di sini */}
            </>
          )}

          {/* MENU KHUSUS USER / KARYAWAN */}
          {role === "USER" && (
            <div className="space-y-4">
              {/* 1. Presensi User */}
              <div className="space-y-1">
                <div
                  onClick={() => toggleMenu('presensiUser')}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.presensiUser ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
                >
                  <div className="flex items-center gap-3">
                    <CalendarCheck size={20} className={openMenus.presensiUser ? "text-blue-500" : ""} />
                    <span className="text-sm font-medium">Presensi</span>
                  </div>
                  {openMenus.presensiUser ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
                {openMenus.presensiUser && (
                  <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
                    <Link href="/user/presensi" className="block hover:text-blue-400 transition-colors">Kehadiran</Link>
                  </div>
                )}
              </div>

              {/* 2. Cuti User */}
              <div className="space-y-1">
                <div
                  onClick={() => toggleMenu('cutiUser')}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.cutiUser ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
                >
                  <div className="flex items-center gap-3">
                    <CalendarClock size={20} className={openMenus.cutiUser ? "text-blue-500" : ""} />
                    <span className="text-sm font-medium">Cuti</span>
                  </div>
                  {openMenus.cutiUser ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
                {openMenus.cutiUser && (
                  <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
                    <Link href="/user/cuti/pengajuan" className="block hover:text-blue-400 transition-colors">Form Pengajuan</Link>
                    <Link href="/user/cuti/riwayat" className="block hover:text-blue-400 transition-colors">Riwayat & Saldo Cuti</Link>
                  </div>
                )}
              </div>

              {/* 3. Gaji User */}
              <div className="space-y-1">
                <div
                  onClick={() => toggleMenu('gajiUser')}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.gajiUser ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
                >
                  <div className="flex items-center gap-3">
                    <Wallet size={20} className={openMenus.gajiUser ? "text-blue-500" : ""} />
                    <span className="text-sm font-medium">Gaji</span>
                  </div>
                  {openMenus.gajiUser ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
                {openMenus.gajiUser && (
                  <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
                    <Link href="/user/gaji" className="block hover:text-blue-400 transition-colors">Slip Gaji</Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Menu yang muncul untuk keduanya tapi dengan isi berbeda (Contoh: Gaji/Presensi Report) */}
          {role === "ADMIN" && (
            <>
              <div className="space-y-1">
                <div onClick={() => toggleMenu('presensi')} className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.presensi ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}>
                  <div className="flex items-center gap-3">
                    <CalendarCheck size={20} className={openMenus.presensi ? "text-blue-500" : ""} />
                    <span className="text-sm font-medium">Presensi</span>
                  </div>
                  {openMenus.presensi ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
                {openMenus.presensi && (
                  <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
                    <Link href="/admin/presensi/report" className="block hover:text-blue-400">Report Presensi</Link>
                  </div>
                )}
              </div>
              {/* Tambahkan pembungkus {role === "ADMIN" && ...} untuk Cuti dan Gaji juga */}
            </>
          )}

          {/* 3. Cuti Dropdown - Muncul hanya untuk ADMIN */}
      {role === "ADMIN" && (
        <div className="space-y-1">
          <div 
            onClick={() => toggleMenu('cuti')}
            className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.cuti ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
          >
            <div className="flex items-center gap-3">
              <CalendarClock size={20} className={openMenus.cuti ? "text-blue-500" : ""} />
              <span className="text-sm font-medium">Cuti</span>
            </div>
            {openMenus.cuti ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
          {openMenus.cuti && (
            <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
              <Link href="/admin/cuti/report" className="block hover:text-blue-400">Report Cuti</Link>
            </div>
          )}
        </div>
      )}

      {/* 4. Gaji Dropdown - Muncul hanya untuk ADMIN */}
      {role === "ADMIN" && (
        <div className="space-y-1">
          <div 
            onClick={() => toggleMenu('gaji')}
            className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${openMenus.gaji ? 'bg-zinc-900 text-white' : 'text-gray-400 hover:bg-zinc-900'}`}
          >
            <div className="flex items-center gap-3">
              <Wallet size={20} className={openMenus.gaji ? "text-blue-500" : ""} />
              <span className="text-sm font-medium">Gaji</span>
            </div>
            {openMenus.gaji ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
          {openMenus.gaji && (
            <div className="ml-11 space-y-3 py-2 text-xs text-gray-400">
              <Link href="/admin/gaji/proses" className="block hover:text-blue-400">Proses Gaji</Link>
              <Link href="/admin/gaji/report" className="block hover:text-blue-400">Report Gaji</Link>
            </div>
          )}
        </div>
      )}

        </nav>
      </div>

      <div className="p-4 border-t border-zinc-900 mt-auto">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 text-rose-500 hover:bg-rose-500/10 w-full rounded-xl transition-all font-bold"
        >
          <LogOut size={20} />
          <span className="text-sm">Keluar Aplikasi</span>
        </button>
      </div>

      {/* Logout confirmation modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#0b0b0b] border border-zinc-800 rounded-xl p-6 w-80 text-white">
            <h3 className="text-lg font-bold mb-2">Konfirmasi Logout</h3>
            <p className="text-sm text-gray-400 mb-4">Apakah Anda yakin ingin keluar dari aplikasi?</p>
            <div className="flex justify-end gap-3">
              <button onClick={cancelLogout} className="px-3 py-2 rounded-lg bg-zinc-800 text-gray-300 hover:bg-zinc-700">Batal</button>
              <button onClick={confirmLogout} className="px-3 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-500">Keluar</button>
            </div>
          </div>
        </div>
      )}

    </aside>

    
  );

  
}

