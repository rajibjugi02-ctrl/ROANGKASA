import React, { useState } from 'react';
import { Layers, Search } from 'lucide-react';
import { SEKBID_DATA } from '../data/mockData';
import { SekbidCard } from '../components/SekbidCard';

export const BidangPage: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = SEKBID_DATA.filter(item =>
    item.nama.toLowerCase().includes(search.toLowerCase()) ||
    item.judulLengkap.toLowerCase().includes(search.toLowerCase()) ||
    item.deskripsi1.toLowerCase().includes(search.toLowerCase()) ||
    item.programKerja.some(p => p.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-16 pb-20 pt-28 sm:pt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="relative rounded-3xl bg-slate-900/80 border border-sky-500/25 p-8 sm:p-12 backdrop-blur-2xl overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            Direktori Lengkap Seksi Bidang
          </div>
          
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            10 Seksi Bidang OSIS
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Eksplorasi seluruh divisi operasional di OSIS SMK Penerbangan Bogor. Masing-masing bidang memiliki mandat dan program kerja strategis untuk mengembangkan segenap potensi taruna.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama bidang, topik, atau proker..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-700/80 focus:border-sky-400 focus:outline-none text-sm text-white placeholder-slate-500 shadow-inner"
            />
          </div>

          <span className="text-xs font-semibold text-slate-400">
            Menampilkan <span className="text-sky-400 font-bold">{filtered.length}</span> dari 10 Sekbid
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((sekbid) => (
          <SekbidCard key={sekbid.id} sekbid={sekbid} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="p-16 text-center rounded-3xl bg-slate-900/40 border border-slate-800 text-slate-400">
          <Layers className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">Bidang tidak ditemukan</h3>
          <p className="text-sm">Tidak ada hasil yang sesuai dengan kata kunci "{search}". Coba cari kata kunci lain.</p>
        </div>
      )}

    </div>
  );
};
