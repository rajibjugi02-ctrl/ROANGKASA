import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Sparkles, Send, Layers, 
  Search, X, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { VISI_MISI_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MemberCard } from '../components/MemberCard';
import { SekbidCard } from '../components/SekbidCard';
import { VisiMisiSection } from '../components/VisiMisiSection';
import type { SekbidData } from '../types';

export const OsisPage: React.FC = () => {
  const { osisList, sekbidList } = useApp();
  const [sekbidSearch, setSekbidSearch] = useState('');
  const [activeSekbidModal, setActiveSekbidModal] = useState<SekbidData | null>(null);

  const filteredSekbid = sekbidList.filter(item =>
    item.nama.toLowerCase().includes(sekbidSearch.toLowerCase()) ||
    item.judulLengkap.toLowerCase().includes(sekbidSearch.toLowerCase()) ||
    item.deskripsi1.toLowerCase().includes(sekbidSearch.toLowerCase()) ||
    item.programKerja.some(p => p.toLowerCase().includes(sekbidSearch.toLowerCase()))
  );

  return (
    <div className="space-y-16 pb-20 pt-24 sm:pt-28 overflow-hidden">
      
      {/* 1. HERO OSIS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl gradient-hero text-white p-6 sm:p-10 lg:p-12 shadow-xl shadow-blue-900/10 overflow-hidden"
        >
          
          <div className="max-w-3xl space-y-3 sm:space-y-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '6s' }} />
              Lembaga Eksekutif Siswa
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
            >
              OSIS SMK PENERBANGAN <br className="hidden sm:inline" />
              <span className="text-sky-300">DIRGANTARA BOGOR</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-blue-100 text-xs sm:text-base leading-relaxed"
            >
              Organisasi Siswa Intra Sekolah (OSIS) adalah motor penggerak kreativitas, kepemimpinan, dan kegiatan taruna/taruni di SMK Penerbangan Bogor yang menaungi 10 Seksi Bidang operasional.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-1 sm:pt-2"
            >
              <Link
                to="/aspirasi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-white text-blue-700 font-bold text-xs sm:text-sm shadow-md hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Aspirasi ke OSIS</span>
              </Link>
            </motion.div>
          </div>

        </motion.div>
      </section>

      {/* 2. VISI & MISI OSIS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <VisiMisiSection data={VISI_MISI_DATA.osis} />
      </section>

      {/* 3. STRUKTUR PENGURUS INTI OSIS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            Pimpinan Inti BPH
          </div>
          <h2 className="font-display font-black text-xl sm:text-3xl text-slate-900 tracking-tight">
            Struktur Pengurus Inti OSIS
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Ketua, wakil ketua, bendahara, dan sekretaris periode aktif.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {osisList.map((member) => (
            <MemberCard key={member.id} member={member} colorScheme="blue" />
          ))}
        </div>
      </section>

      {/* 4. 10 SEKSI BIDANG (SEKBID) */}
      <section id="sekbid" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-4 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6 sm:space-y-8"
        >
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
                <Layers className="w-3.5 h-3.5" />
                Departemen Operasional
              </div>
              <h2 className="font-display font-black text-xl sm:text-3xl text-slate-900 tracking-tight">
                10 Seksi Bidang (Sekbid)
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Klik salah satu bidang untuk melihat program kerja dan detail lengkapnya.
              </p>
            </div>

            {/* Search Box */}
            <div className="relative w-full md:w-auto md:min-w-[280px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari sekbid / topik / proker..."
                value={sekbidSearch}
                onChange={(e) => setSekbidSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 focus:border-blue-500 focus:outline-none text-xs text-slate-900 shadow-sm transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredSekbid.map((sekbid) => (
              <SekbidCard
                key={sekbid.id}
                sekbid={sekbid}
                onSelect={(selected) => setActiveSekbidModal(selected)}
              />
            ))}
          </div>

        </motion.div>
      </section>

      {/* MODAL DETAIL SEKBID WITH ANIMATE PRESENCE (COMPACT & SLEEK) */}
      <AnimatePresence>
        {activeSekbidModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
              
              {/* Compact Modal Image Header */}
              <div className="relative h-44 sm:h-48 bg-slate-950 overflow-hidden">
                {activeSekbidModal.foto ? (
                  <img
                    src={activeSekbidModal.foto}
                    alt={activeSekbidModal.nama}
                    className="w-full h-full object-cover object-[center_68%]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-blue-700 to-sky-500 flex items-center justify-center text-white">
                    <Layers className="w-10 h-10" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
                
                <button
                  onClick={() => setActiveSekbidModal(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all hover:scale-110 z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-3.5 left-5 right-5 text-white z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-black uppercase tracking-wider shadow">
                    {activeSekbidModal.nama}
                  </span>
                  <h3 className="font-display font-black text-sm sm:text-base mt-1 leading-snug text-white drop-shadow-md">
                    {activeSekbidModal.judulLengkap}
                  </h3>
                </div>
              </div>

              {/* Compact Modal Content Body */}
              <div className="p-5 sm:p-6 space-y-4 max-h-[50vh] overflow-y-auto">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                    Deskripsi & Peran Bidang
                  </h4>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                    {activeSekbidModal.deskripsi1}
                  </p>
                  {activeSekbidModal.deskripsi2 && (
                    <p className="text-slate-500 text-xs leading-relaxed mt-1.5">
                      {activeSekbidModal.deskripsi2}
                    </p>
                  )}
                </div>

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Program Kerja Pokok ({activeSekbidModal.programKerja.length})
                  </h4>
                  <div className="space-y-1.5">
                    {activeSekbidModal.programKerja.map((proker, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-800">{proker}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Punya usulan/ide?</span>
                  <Link
                    to="/aspirasi"
                    onClick={() => setActiveSekbidModal(null)}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform"
                  >
                    <Send className="w-3 h-3" />
                    <span>Kirim Aspirasi</span>
                  </Link>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
