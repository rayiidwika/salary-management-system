"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login gagal");
      }

      // Simpan di localStorage (untuk kebutuhan client-side)
      localStorage.setItem("access_token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Simpan di Cookie agar Middleware bisa baca (non-HTTP-only, dev use)
      document.cookie = `access_token=${data.token}; path=/; max-age=${60 * 60 * 24}`; // 24 hours
      const userRole = (data.user?.role || "").toString().toUpperCase();
      document.cookie = `role=${userRole}; path=/; max-age=${60 * 60 * 24}`;

      if (userRole === "ADMIN") router.push("/admin/dashboard");
      else router.push("/user/dashboard");

    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white px-4">
      {/* Logo Section - Ukuran dikecilkan dari w-16 ke w-12 */}
      <div className="mb-6 flex flex-col items-center">
        <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-[#004a80] shadow-lg shadow-blue-900/10">
          <span className="text-xl font-black tracking-tighter text-white">S</span>
        </div>
        <h1 className="text-2xl font-bold mb-1 text-center">Welcome Back</h1>
        <p className="text-gray-500 text-xs text-center">Sign in to your payroll dashboard</p>
      </div>

      {/* Login Card - Lebar dikurangi menjadi 380px agar identik dengan Register */}
      <main className="w-full max-w-[380px] bg-[#121212] border border-zinc-800/50 rounded-[1.5rem] p-8 shadow-2xl">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-400 ml-1 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              placeholder="admin@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center px-1">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Password
              </label>
              <a href="#" className="text-[10px] font-bold text-blue-500 hover:text-blue-400">Forgot?</a>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
              required
            />
          </div>

          {error && (
            <div className="py-2 px-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <p className="text-[10px] text-rose-500 font-bold text-center uppercase tracking-tight">
                {error}
              </p>
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-[#004a80] py-3 text-sm font-bold text-white hover:bg-[#005da1] transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50 mt-2"
          >
            {loading ? "Processing..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-[12px]">
          <p className="text-gray-500">
            Don't have an account?{" "}
            <a href="/register" className="text-blue-500 hover:text-blue-400 font-bold transition-colors">
              Register
            </a>
          </p>
        </div>
      </main>

      {/* Footer Branding - Ukuran dikecilkan */}
      <footer className="mt-8 text-center text-[9px] font-bold tracking-[0.2em] text-gray-700 uppercase">
        © 2024 SalaryApp
      </footer>
    </div>
  );
}