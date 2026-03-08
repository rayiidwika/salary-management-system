"use client";
import { useState } from "react";
import { Plus, Edit3, Trash2, ShieldCheck } from "lucide-react";

export default function UserPage() {
  // State Utama untuk CRUD User
  const [userList, setUserList] = useState([
    { id: 1, nama: "Admin HRD", email: "hrd@mail.com", role: "ADMIN" },
    { id: 2, nama: "John Doe", email: "john@mail.com", role: "USER" },
    { id: 3, nama: "Jane Smith", email: "jane@mail.com", role: "USER" }
  ]);

  // State Form
  const [formData, setFormData] = useState({
    nama: "", email: "", password: "", role: "User / Karyawan"
  });
  const [editId, setEditId] = useState<number | null>(null);

  // Fungsi Create & Update
  const handleSimpan = () => {
    if (!formData.nama || !formData.email) return alert("Nama dan Email wajib diisi!");

    const formattedRole = formData.role.includes("Admin") ? "ADMIN" : "USER";

    if (editId) {
      setUserList(userList.map(item => 
        item.id === editId ? { ...item, nama: formData.nama, email: formData.email, role: formattedRole } : item
      ));
      setEditId(null);
    } else {
      const newUser = {
        id: userList.length > 0 ? Math.max(...userList.map(u => u.id)) + 1 : 1,
        nama: formData.nama,
        email: formData.email,
        role: formattedRole
      };
      setUserList([...userList, newUser]);
    }
    setFormData({ nama: "", email: "", password: "", role: "User / Karyawan" });
  };

  // Fungsi Hapus
  const handleHapus = (id: number) => {
    if (confirm("Hapus akses user ini?")) {
      setUserList(userList.filter(item => item.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Management User</h2>
        <p className="text-gray-500 text-sm mt-1">Control system access and user permissions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FORM TAMBAH/EDIT USER */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600/20 text-blue-500 rounded-lg flex items-center justify-center">
              <Plus size={18} />
            </div>
            <h3 className="font-bold text-white">{editId ? "Edit User" : "Tambah User"}</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nama</label>
              <input 
                type="text" 
                value={formData.nama}
                onChange={(e) => setFormData({...formData, nama: e.target.value})}
                placeholder="Nama Lengkap" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="email@example.com" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
              />
            </div>

            {!editId && (
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="********" 
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
                />
              </div>
            )}

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Role</label>
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none cursor-pointer"
              >
                <option>User / Karyawan</option>
                <option>Admin / HRD</option>
              </select>
            </div>

            <button 
              onClick={handleSimpan}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all mt-2"
            >
              Simpan
            </button>
          </div>
        </div>

        {/* TABEL DATA USER */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Data User</h3>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-500 px-3 py-1 rounded-full font-bold border border-cyan-500/20">
              ● {userList.length} Items Total
            </span>
          </div>
          
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Nama</th>
                <th className="px-6 py-4 font-bold">Email</th>
                <th className="px-6 py-4 font-bold">Role</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {userList.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-bold text-white">{item.nama}</td>
                  <td className="px-6 py-5 text-sm text-gray-400">{item.email}</td>
                  <td className="px-6 py-5">
                    <span className={`text-[9px] px-3 py-1 rounded-full font-bold uppercase tracking-widest ${
                      item.role === 'ADMIN' 
                      ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' 
                      : 'bg-zinc-800 text-gray-400 border border-zinc-700'
                    }`}>
                      {item.role}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => {
                          setEditId(item.id);
                          setFormData({
                            nama: item.nama, 
                            email: item.email, 
                            password: "", 
                            role: item.role === "ADMIN" ? "Admin / HRD" : "User / Karyawan"
                          });
                        }} 
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => handleHapus(item.id)} 
                        className="text-rose-500 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}