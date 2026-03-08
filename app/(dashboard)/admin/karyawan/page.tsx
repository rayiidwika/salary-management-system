"use client";
import { useState } from "react";
import { Plus, Edit3, Trash2, UserPlus } from "lucide-react";

export default function KaryawanPage() {
  // Mock Data untuk pilihan Jabatan
  const jabatanOptions = ["Manager IT", "HR Specialist", "Staff Admin", "Finance"];

  // State Utama untuk CRUD Karyawan
  const [karyawanList, setKaryawanList] = useState([
    { id: 1, nik: "12345", nama: "Ahmad Fauzi", email: "ahmad@company.com", tempatLahir: "Jakarta", tanggalLahir: "1990-01-01", alamat: "Jl. Merdeka No. 1", jabatan: "Manager IT", status: "Aktif" },
    { id: 2, nik: "12346", nama: "Siti Aminah", email: "siti@company.com", tempatLahir: "Bandung", tanggalLahir: "1992-05-12", alamat: "Jl. Melati No. 5", jabatan: "HR Specialist", status: "Aktif" }
  ]);

  // State Form
  const [formData, setFormData] = useState({
    nik: "", nama: "", email: "", tempatLahir: "", tanggalLahir: "", alamat: "", jabatan: "", status: "Aktif"
  });
  const [editId, setEditId] = useState<number | null>(null);

  // Fungsi Create & Update
  const handleSimpan = () => {
    if (!formData.nik || !formData.nama || !formData.jabatan) return alert("Mohon lengkapi data utama (NIK, Nama, Jabatan)!");

    if (editId) {
      setKaryawanList(karyawanList.map(item => 
        item.id === editId ? { ...item, ...formData } : item
      ));
      setEditId(null);
    } else {
      const newKaryawan = {
        id: karyawanList.length > 0 ? Math.max(...karyawanList.map(k => k.id)) + 1 : 1,
        ...formData
      };
      setKaryawanList([...karyawanList, newKaryawan]);
    }
    setFormData({ nik: "", nama: "", email: "", tempatLahir: "", tanggalLahir: "", alamat: "", jabatan: "", status: "Aktif" });
  };

  // Fungsi Delete
  const handleHapus = (id: number) => {
    if (confirm("Hapus data karyawan ini?")) {
      setKaryawanList(karyawanList.filter(item => item.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Management Karyawan</h2>
        <p className="text-gray-500 text-sm mt-1">Manage employee records and information.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FORM TAMBAH/EDIT KARYAWAN */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600/20 text-blue-500 rounded-lg flex items-center justify-center font-bold">
              <Plus size={18} />
            </div>
            <h3 className="font-bold text-white">{editId ? "Edit Karyawan" : "Tambah Karyawan"}</h3>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">NIK</label>
                <input type="text" value={formData.nik} onChange={(e) => setFormData({...formData, nik: e.target.value})} placeholder="NIK" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nama</label>
                <input type="text" value={formData.nama} onChange={(e) => setFormData({...formData, nama: e.target.value})} placeholder="Nama Lengkap" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="email@company.com" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tempat Lahir</label>
                <input type="text" value={formData.tempatLahir} onChange={(e) => setFormData({...formData, tempatLahir: e.target.value})} placeholder="Kota" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tanggal Lahir</label>
                <input type="date" value={formData.tanggalLahir} onChange={(e) => setFormData({...formData, tanggalLahir: e.target.value})} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Alamat</label>
              <textarea value={formData.alamat} onChange={(e) => setFormData({...formData, alamat: e.target.value})} placeholder="Alamat Lengkap" rows={3} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none resize-none" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Jabatan</label>
              <select value={formData.jabatan} onChange={(e) => setFormData({...formData, jabatan: e.target.value})} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none cursor-pointer">
                <option value="">Pilih Jabatan</option>
                {jabatanOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status Aktif</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none cursor-pointer">
                <option value="Aktif">Aktif</option>
                <option value="Non-Aktif">Non-Aktif</option>
              </select>
            </div>

            <button onClick={handleSimpan} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all mt-2">
              {editId ? "Update Data" : "Simpan"}
            </button>
          </div>
        </div>

        {/* TABEL DATA KARYAWAN */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Data Karyawan</h3>
            <span className="text-[10px] bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full font-bold border border-blue-500/20">
              ● {karyawanList.length} Items Total
            </span>
          </div>
          
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Nama</th>
                <th className="px-6 py-4 font-bold">Jabatan</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {karyawanList.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-bold text-white">{item.nama}</td>
                  <td className="px-6 py-5">
                    <span className="text-[10px] bg-zinc-800 text-gray-400 px-3 py-1 rounded-lg border border-zinc-700 font-bold uppercase tracking-tight">
                      {item.jabatan}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[9px] px-3 py-1 rounded-full font-bold uppercase ${item.status === 'Aktif' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-3">
                      <button onClick={() => {setEditId(item.id); setFormData(item)}} className="text-blue-400 hover:text-blue-300">
                        <Edit3 size={18} />
                      </button>
                      <button onClick={() => handleHapus(item.id)} className="text-rose-500 hover:text-rose-400">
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