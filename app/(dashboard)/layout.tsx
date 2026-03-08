import Sidebar from "@/components/sidebar";
import Navbar from "@/components/navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#050505]">
      {/* Sidebar tetap di kiri */}
      <Sidebar />

      {/* Area Konten */}
      <div className="flex-1 flex flex-col ml-64">
        <Navbar /> {/* Navbar otomatis mendeteksi halaman */}
        
        <main className="p-10 text-white">
          {children}
        </main>
      </div>
    </div>
  );
}