"use client";
import { useState } from "react";
import { Plus, Edit3, Trash2, Info } from "lucide-react";

export default function KonfigurasiPage() {
  // State Utama untuk Konfigurasi
  const [konfigurasiList, setKonfigurasiList] = useState([
    { id: 1, tahun: "2024", jatahCuti: 12, nilaiUang: 150000, status: "Aktif" }
  ]);

  // State Form
  const [formData, setFormData] = useState({
    tahun: "", jatahCuti: 0, nilaiUang: 0, status: "Aktif"
  });
  const [editId, setEditId] = useState<number | null>(null);

  // Cek apakah sudah ada data (untuk membatasi input sesuai gambar referensi)
  const isDataExists = konfigurasiList.length > 0 && !editId;

  // Fungsi Create & Update
  const handleSimpan = () => {
    if (!formData.tahun || formData.jatahCuti <= 0) return alert("Lengkapi data tahun dan jatah cuti!");

    if (editId) {
      setKonfigurasiList(konfigurasiList.map(item => 
        item.id === editId ? { ...item, ...formData } : item
      ));
      setEditId(null);
    } else {
      const newConfig = {
        id: Date.now(),
        ...formData
      };
      setKonfigurasiList([...konfigurasiList, newConfig]);
    }
    setFormData({ tahun: "", jatahCuti: 0, nilaiUang: 0, status: "Aktif" });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Konfigurasi Tahun</h2>
        <p className="text-gray-500 text-sm mt-1">Setup annual leave and compensation parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FORM INPUT KONFIGURASI */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600/20 text-blue-500 rounded-lg flex items-center justify-center">
              <Plus size={18} />
            </div>
            <h3 className="font-bold text-white">{editId ? "Edit Konfigurasi" : "Tambah Konfigurasi"}</h3>
          </div>

          {/* Alert Info sesuai gambar referensi */}
          {isDataExists && (
            <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl flex gap-3 mb-6">
              <Info className="text-orange-500 shrink-0" size={18} />
              <p className="text-[10px] font-bold text-orange-500 leading-tight">
                Jika sudah terdapat satu data maka tidak dapat menambah data lagi.
              </p>
            </div>
          )}
          
          <div className={`space-y-4 ${isDataExists ? 'opacity-50 pointer-events-none' : ''}`}>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tahun</label>
              <input 
                type="text" 
                value={formData.tahun}
                onChange={(e) => setFormData({...formData, tahun: e.target.value})}
                placeholder="2024" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Jatah Cuti Tahunan</label>
              <div className="relative mt-1">
                <input 
                  type="number" 
                  value={formData.jatahCuti}
                  onChange={(e) => setFormData({...formData, jatahCuti: parseInt(e.target.value) || 0})}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
                />
                <span className="absolute right-4 top-3 text-[10px] font-black text-gray-500 uppercase">Hari</span>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nilai Uang Per Cuti</label>
              <div className="relative mt-1">
                <span className="absolute left-4 top-3 text-sm text-gray-500 font-bold">Rp</span>
                <input 
                  type="number" 
                  value={formData.nilaiUang}
                  onChange={(e) => setFormData({...formData, nilaiUang: parseInt(e.target.value) || 0})}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 pl-12 text-sm text-white focus:ring-2 focus:ring-blue-500/50 outline-none" 
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-1 text-sm text-white appearance-none cursor-pointer"
              >
                <option value="Aktif">Aktif</option>
                <option value="Non-Aktif">Non-Aktif</option>
              </select>
            </div>

            <button 
              onClick={handleSimpan}
              disabled={isDataExists}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-800 disabled:text-gray-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all mt-2"
            >
              Simpan
            </button>
          </div>
        </div>

        {/* TABEL DATA KONFIGURASI */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Data Konfigurasi</h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full font-bold border border-emerald-500/20">
              ● {konfigurasiList.length} Items Total
            </span>
          </div>
          
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Tahun</th>
                <th className="px-6 py-4 font-bold">Jatah Cuti</th>
                <th className="px-6 py-4 font-bold">Nilai Uang</th>
                <th className="px-6 py-4 font-bold text-center">Status</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {konfigurasiList.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-black text-white uppercase">{item.tahun}</td>
                  <td className="px-6 py-5 text-sm text-gray-400 font-bold">{item.jatahCuti} Hari</td>
                  <td className="px-6 py-5 text-sm font-bold text-emerald-400">
                    Rp {item.nilaiUang.toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full font-bold border border-emerald-500/20 uppercase">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => {setEditId(item.id); setFormData(item)}} 
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => setKonfigurasiList([])} 
                        className="text-rose-500 hover:text-rose-400"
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