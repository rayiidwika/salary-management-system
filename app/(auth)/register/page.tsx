"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!name || !email || !password) {
            setError("Lengkapi semua field");
            return;
        }
        if (password !== confirmPassword) {
            setError("Password tidak cocok");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role: "USER" }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Gagal registrasi");

            setSuccess("Berhasil! Mengalihkan...");
            setTimeout(() => router.push("/sign-in"), 1200);
        } catch (err: any) {
            setError(err.message || "Terjadi kesalahan");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white px-4">
            {/* Logo Section - Ukuran dikecilkan */}
            <div className="mb-6 flex flex-col items-center">
                <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-[#004a80] shadow-lg shadow-blue-900/10">
                    <span className="text-xl font-black tracking-tighter text-white">S</span>
                </div>
                <h1 className="text-2xl font-bold mb-1 text-center">Create Account</h1>
                <p className="text-gray-500 text-xs text-center">Join SalaryApp to manage your payroll</p>
            </div>

            {/* Register Card - Lebar dikurangi dari 440px ke 380px */}
            <main className="w-full max-w-[380px] bg-[#121212] border border-zinc-800/50 rounded-[1.5rem] p-8 shadow-2xl">
                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-gray-400 ml-1 uppercase tracking-wider">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-gray-400 ml-1 uppercase tracking-wider">Email Address</label>
                        <input
                            type="email"
                            placeholder="admin@mail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-bold text-gray-400 ml-1 uppercase tracking-wider">Password</label>
                            <input
                                type="password"
                                placeholder="••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-bold text-gray-400 ml-1 uppercase tracking-wider">Confirm</label>
                            <input
                                type="password"
                                placeholder="••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full rounded-xl bg-[#1c1c1c] border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-600/50 transition-all"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="py-2 px-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
                            <p className="text-[10px] text-rose-500 font-bold text-center uppercase tracking-tight">{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <p className="text-[10px] text-emerald-400 font-bold text-center uppercase tracking-tight">{success}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#004a80] py-3 text-sm font-bold text-white hover:bg-[#005da1] transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50 mt-2"
                    >
                        {loading ? "Processing..." : "Register"}
                    </button>
                </form>

                <div className="mt-6 text-center text-[12px]">
                    <p className="text-gray-500">
                        Have an account?{" "}
                        <a href="/sign-in" className="text-blue-500 hover:text-blue-400 font-bold transition-colors">
                            Sign in
                        </a>
                    </p>
                </div>
            </main>

            <footer className="mt-8 text-center text-[9px] font-bold tracking-[0.2em] text-gray-700 uppercase">
                © 2024 SalaryApp
            </footer>
        </div>
    );
}