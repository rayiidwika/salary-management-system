"use client";
import { 
  Users, Building2, Wallet, Hourglass, 
  FileEdit, TrendingUp, TrendingDown, Minus 
} from "lucide-react";

export default function DashboardPage() {
  // Data statistik mock sesuai referensi
  const stats = [
    { label: "Total Karyawan", value: "124", trend: "+12%", trendColor: "text-emerald-500", icon: Users },
    { label: "Divisi", value: "8", trend: "Stable", trendColor: "text-gray-500", icon: Building2 },
    { label: "Payroll Bulan Ini", value: "Rp 450M", trend: "+5%", trendColor: "text-emerald-500", icon: Wallet },
    { label: "Pending Approval", value: "12", trend: "-2", trendColor: "text-rose-500", icon: Hourglass },
  ];

  const recentActivities = [
    { title: 'Updated Divisi "IT Support"', time: "2 hours ago" },
    { title: 'Updated Divisi "IT Support"', time: "4 hours ago" },
    { title: 'Updated Divisi "IT Support"', time: "6 hours ago" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* GREETING SECTION */}
      <div>
        <h2 className="text-3xl font-black tracking-tight text-white">Welcome back, admin!</h2>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your payroll system today.</p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[2rem] relative overflow-hidden group hover:border-zinc-700 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-zinc-800 rounded-2xl group-hover:scale-110 transition-transform">
                <stat.icon className="text-gray-400" size={20} />
              </div>
              <span className={`text-[10px] font-black px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 ${stat.trendColor}`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RECENT ACTIVITIES */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
            <h3 className="font-black text-white uppercase tracking-widest text-sm">Recent Activities</h3>
          </div>
          
          <div className="space-y-6">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-center gap-5 group cursor-default">
                <div className="p-3 bg-zinc-800/50 rounded-2xl border border-zinc-700/50 group-hover:bg-zinc-800 transition-all">
                  <FileEdit className="text-orange-400" size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors">
                    {activity.title}
                  </p>
                  <p className="text-[10px] text-gray-500 font-medium mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ANALYTICS PREVIEW */}
        <div className="bg-zinc-900/20 border-2 border-dashed border-zinc-800 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center group">
          <div className="p-5 bg-zinc-900 rounded-full mb-6 border border-zinc-800 group-hover:scale-110 transition-transform duration-500">
            <TrendingUp className="text-zinc-700" size={32} />
          </div>
          <h3 className="text-lg font-black text-white mb-2">New Reports Coming Soon</h3>
          <p className="text-xs text-gray-500 max-w-[240px] leading-relaxed">
            We're building advanced analytics for your payroll performance and employee growth.
          </p>
        </div>
      </div>
    </div>
  );
}