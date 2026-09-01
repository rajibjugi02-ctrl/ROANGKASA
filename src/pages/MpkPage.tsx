import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Send, ShieldCheck, 
  MessageSquare, FileText, Scale 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { VISI_MISI_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MemberCard } from '../components/MemberCard';
import { VisiMisiSection } from '../components/VisiMisiSection';

export const MpkPage: React.FC = () => {
  const { mpkList } = useApp();

  return (
    <div className="space-y-12 sm:space-y-16 pb-16 sm:pb-20 pt-20 sm:pt-28 overflow-hidden">
      
      {/* 1. HERO MPK (HIJAU GRADIENT) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 text-white p-6 sm:p-10 lg:p-14 shadow-xl shadow-emerald-900/15 overflow-hidden"
        >
          {/* Subtle glow decorations */}
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-teal-400/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-3xl space-y-3 sm:space-y-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider"
            >
              <Scale className="w-3.5 h-3.5 text-emerald-300" />
              Lembaga Legislatif & Pengawasan
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
            >
              MAJELIS PERWAKILAN KELAS <br className="hidden sm:inline" />
              <span className="text-teal-200">MPK SMK PENERBANGAN</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-emerald-100 text-xs sm:text-base leading-relaxed"
            >
              MPK adalah representasi suara demokratis siswa yang bertugas menampung dan mengkaji aspirasi siswa, mengawasi keterlaksanaan program kerja OSIS, serta memimpin sidang permusyawaratan perwakilan kelas.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-1 sm:pt-2"
            >
              <Link
                to="/aspirasi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-white text-emerald-800 font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-50 transition-all hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Aspirasi ke MPK</span>
              </Link>
            </motion.div>
          </div>

        </motion.div>
      </section>

      {/* 2. 3 FUNGSI UTAMA MPK */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3 sm:mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">1. Fungsi Aspirasi</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Menghimpun seluruh masukan, kritik, dan usulan siswa dari tiap kelas untuk dirumuskan menjadi rekomendasi resmi.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3 sm:mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">2. Fungsi Pengawasan</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Mengawal dan mengevaluasi keterlaksanaan program kerja OSIS secara objektif dan transparan.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3 sm:mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">3. Fungsi Musyawarah</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Menyelenggarakan Sidang Pleno, Musyawarah Siswa (Musis), dan Laporan Pertanggungjawaban (LPJ).
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. VISI & MISI MPK */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <VisiMisiSection data={VISI_MISI_DATA.mpk} />
      </section>

      {/* 4. STRUKTUR PENGURUS MPK */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            Dewan Parlemen Siswa
          </div>
          <h2 className="font-display font-black text-xl sm:text-3xl text-slate-900 tracking-tight">
            Pengurus & Komisi MPK
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Presidium sidang serta perwakilan tingkat kelas X dan XI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {mpkList.map((member) => (
            <MemberCard key={member.id} member={member} colorScheme="emerald" />
          ))}
        </div>
      </section>

    </div>
  );
};
