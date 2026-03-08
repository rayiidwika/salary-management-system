"use client";
import { useState } from "react";
import { Trash2, Edit3, Plus } from "lucide-react";

export default function DivisiPage() {
  // State untuk menampung data Divisi (Read)
  const [divisiList, setDivisiList] = useState([
    { id: 1, nama: "HRD" },
    { id: 2, nama: "Teknologi Informasi" }
  ]);

  // State untuk form input
  const [namaDivisi, setNamaDivisi] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // Fungsi Tambah & Update (Create & Update)
  const handleSimpan = () => {
    if (!namaDivisi) return alert("Nama divisi harus diisi!");

    if (editId) {
      // Logika Update
      setDivisiList(divisiList.map(item => 
        item.id === editId ? { ...item, nama: namaDivisi } : item
      ));
      setEditId(null);
    } else {
      // Logika Create
      const newDivisi = {
        id: divisiList.length > 0 ? Math.max(...divisiList.map(d => d.id)) + 1 : 1,
        nama: namaDivisi
      };
      setDivisiList([...divisiList, newDivisi]);
    }
    setNamaDivisi("");
  };

  // Fungsi Hapus (Delete)
  const handleHapus = (id: number) => {
    if (confirm("Yakin ingin menghapus divisi ini?")) {
      setDivisiList(divisiList.filter(item => item.id !== id));
    }
  };

  // Fungsi Persiapan Edit
  const startEdit = (item: { id: number; nama: string }) => {
    setEditId(item.id);
    setNamaDivisi(item.nama);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold">Management Divisi</h2>
        <p className="text-gray-500 text-sm">Configure and manage company departments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FORM INPUT */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600/20 text-blue-500 rounded-lg flex items-center justify-center font-bold">
              {editId ? <Edit3 size={16} /> : <Plus size={16} />}
            </div>
            <h3 className="font-bold">{editId ? "Edit Divisi" : "Tambah Divisi"}</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Nama Divisi</label>
              <input 
                type="text" 
                value={namaDivisi}
                onChange={(e) => setNamaDivisi(e.target.value)}
                placeholder="Contoh: IT Support" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 mt-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="flex gap-2">
               <button 
                onClick={handleSimpan}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all"
               >
                {editId ? "Update" : "Simpan"}
              </button>
              {editId && (
                <button onClick={() => {setEditId(null); setNamaDivisi("");}} className="bg-zinc-700 px-4 rounded-xl text-white">Batal</button>
              )}
            </div>
          </div>
        </div>

        {/* TABEL DATA */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-bold">Data Divisi</h3>
            <span className="text-[10px] bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full font-bold border border-blue-500/20">
              ● {divisiList.length} Items Total
            </span>
          </div>
          
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-widest text-gray-500 bg-zinc-900/80">
              <tr>
                <th className="px-6 py-4 font-bold">No</th>
                <th className="px-6 py-4 font-bold">Nama Divisi</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {divisiList.map((item, index) => (
                <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm text-gray-400">{index + 1}</td>
                  <td className="px-6 py-5 text-sm font-bold">{item.nama}</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-3">
                      <button onClick={() => startEdit(item)} className="text-blue-400 hover:text-blue-300">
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