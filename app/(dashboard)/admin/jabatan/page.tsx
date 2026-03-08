"use client";
import { useState } from "react";
import { Plus, Edit3, Trash2 } from "lucide-react";

export default function JabatanPage() {
  // Mock Data untuk pilihan Divisi (Relasi sederhana)
  const divisiOptions = ["HRD", "Teknologi Informasi", "Marketing", "Finance"];

  // State Utama untuk CRUD Jabatan [cite: 34, 70]
  const [jabatanList, setJabatanList] = useState([
    { id: 1, nama: "STAFF", divisi: "N/A", gaji: 3000000 }
  ]);

  // State Form
  const [formData, setFormData] = useState({ nama: "", divisi: "", gaji: 0 });
  const [editId, setEditId] = useState<number | null>(null);

  // Fungsi Create & Update
  const handleSimpan = () => {
    if (!formData.nama || !formData.divisi) return alert("Mohon lengkapi data!");

    if (editId) {
      setJabatanList(jabatanList.map(item => 
        item.id === editId ? { ...item, ...formData } : item
      ));
      setEditId(null);
    } else {
      const newJabatan = {
        id: jabatanList.length > 0 ? Math.max(...jabatanList.map(j => j.id)) + 1 : 1,
        ...formData
      };
      setJabatanList([...jabatanList, newJabatan]);
    }
    setFormData({ nama: "", divisi: "", gaji: 0 });
  };

  // Fungsi Delete
  const handleHapus = (id: number) => {
    if (confirm("Hapus data jabatan ini?")) {
      setJabatanList(jabatanList.filter(item => item.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Management Jabatan</h2>
        <p className="text-gray-500 text-sm mt-1">Configure positions and salary structures.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FORM TAMBAH/EDIT JABATAN */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600/20 text-blue-500 rounded-lg flex items-center justify-center font-bold">
              <Plus size={18} />
            </div>
            <h3 className="font-bold">{editId ? "Edit Jabatan" : "Tambah Jabatan"}</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nama Jabatan</label>
              <input 
                type="text" 
                value={formData.nama}
                onChange={(e) => setFormData({...formData, nama: e.target.value})}
                placeholder="Contoh: Manager IT" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pilih Divisi</label>
              <select 
                value={formData.divisi}
                onChange={(e) => setFormData({...formData, divisi: e.target.value})}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-2 text-sm text-white focus:outline-none appearance-none cursor-pointer"
              >
                <option value="">Pilih Divisi</option>
                {divisiOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gaji Pokok</label>
              <div className="relative mt-2">
                <span className="absolute left-4 top-3 text-sm text-gray-500 font-bold">Rp</span>
                <input 
                  type="number" 
                  value={formData.gaji}
                  onChange={(e) => setFormData({...formData, gaji: parseInt(e.target.value) || 0})}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 pl-12 text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <button 
              onClick={handleSimpan}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all mt-2"
            >
              {editId ? "Update Data" : "Simpan"}
            </button>
          </div>
        </div>

        {/* TABEL DATA JABATAN [cite: 70] */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-bold">Data Jabatan</h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full font-bold border border-emerald-500/20">
              ● {jabatanList.length} Items Total
            </span>
          </div>
          
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Jabatan</th>
                <th className="px-6 py-4 font-bold text-center">Divisi</th>
                <th className="px-6 py-4 font-bold">Gaji Pokok</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {jabatanList.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-black uppercase tracking-tight">{item.nama}</td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-[10px] bg-zinc-800 text-gray-400 px-3 py-1 rounded-lg border border-zinc-700 font-bold">
                      {item.divisi}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-emerald-400">
                    Rp {item.gaji.toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => {setEditId(item.id); setFormData({nama: item.nama, divisi: item.divisi, gaji: item.gaji})}}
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