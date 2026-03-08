"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

type StoredUser = { name?: string; email?: string; role?: string } | null;

export default function Navbar() {
  const pathname = usePathname();

  const [user, setUser] = useState<StoredUser>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        const normalized = (parsed?.role || "").toString().toUpperCase();
        setRole(normalized || null);
      } catch (e) {
        setUser(null);
        setRole(null);
      }
    } else {
      setUser(null);
      setRole(null);
    }
  }, []);

  // Judul dinamis berdasarkan pathname. Gunakan startsWith untuk route dinamis.
  const getTitle = () => {
    if (!pathname) return "Payroll System";

    // Admin routes
    if (pathname === "/admin/dashboard") return "Dashboard";
    if (pathname.startsWith("/admin/divisi")) return "Divisi";
    if (pathname.startsWith("/admin/jabatan")) return "Jabatan";
    if (pathname.startsWith("/admin/karyawan")) return "Karyawan";
    if (pathname.startsWith("/admin/user")) return "User";
    if (pathname.startsWith("/admin/konfigurasi")) return "Konfigurasi";
    if (pathname.startsWith("/admin/presensi")) return "Presensi";
    if (pathname.startsWith("/admin/cuti")) return "Cuti";
    if (pathname.startsWith("/admin/gaji")) return "Gaji";

    // User routes
    if (pathname === "/user/dashboard") return "Dashboard";
    if (pathname.startsWith("/user/presensi")) return "Presensi";
    if (pathname.startsWith("/user/cuti")) return "Cuti";
    if (pathname.startsWith("/user/gaji")) return "Gaji";

    // Fallback: try to prettify last segment
    const parts = pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1] || "";
    return last ? last.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Payroll System";
  };

  // Initial/avatar
  const getInitial = () => {
    const name = user?.name || user?.email || role;
    if (!name) return "U";
    return name.toString().charAt(0).toUpperCase();
  };

  const displayName = () => {
    if (role === "ADMIN") return "Administrator";
    return user?.name || user?.email || "User";
  };

  return (
    <nav className="h-16 border-b border-zinc-800 bg-[#050505] flex items-center justify-between px-8 text-white sticky top-0 z-10">
      {/* Judul Halaman Dinamis (Kiri) */}
      <h1 className="text-xl font-bold tracking-tight">{getTitle()}</h1>

      {/* Info Profil (Kanan) */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-bold leading-none">{displayName()}</p>
          <p className="text-[11px] text-gray-500 mt-1">{role === "ADMIN" ? "Administrator" : "Payroll Management"}</p>
        </div>

        {/* Avatar inisial */}
        <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-blue-500 font-bold shadow-sm">
          {getInitial()}
        </div>
      </div>
    </nav>
  );
}