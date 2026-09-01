import React from 'react';
import { motion } from 'framer-motion';
import { Users, Send, ShieldCheck, Siren, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VISI_MISI_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MemberCard } from '../components/MemberCard';
import { VisiMisiSection } from '../components/VisiMisiSection';

export const PksPage: React.FC = () => {
  const { pksList } = useApp();

  return (
    <div className="space-y-12 sm:space-y-16 pb-16 sm:pb-20 pt-20 sm:pt-28 overflow-hidden">
      
      {/* 1. HERO PKS (MERAH GRADIENT) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-rose-800 via-red-700 to-rose-600 text-white p-6 sm:p-10 lg:p-14 shadow-xl shadow-rose-900/15 overflow-hidden"
        >
          {/* Subtle glow decorations */}
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-rose-400/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-3xl space-y-3 sm:space-y-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider"
            >
              <Siren className="w-3.5 h-3.5 text-yellow-300" />
              Korps Penegak Disiplin & Ketertiban
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
            >
              PATROLI KEAMANAN SEKOLAH <br className="hidden sm:inline" />
              <span className="text-rose-200">PKS SMK PENERBANGAN</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-rose-100 text-xs sm:text-base leading-relaxed"
            >
              Patroli Keamanan Sekolah (PKS) adalah korps kesatuan yang bertugas menjaga marwah ketertiban, keamanan, kedisiplinan apel harian, dan kepatuhan atribut seragam siswa-siswi.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-1 sm:pt-2"
            >
              <Link
                to="/aspirasi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-white text-rose-800 font-bold text-xs sm:text-sm shadow-md hover:bg-rose-50 transition-all hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Masukan Ketertiban ke PKS</span>
              </Link>
            </motion.div>
          </div>

        </motion.div>
      </section>

      {/* 2. PILAR KEDISIPLINAN PKS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-rose-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center mb-3 sm:mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">Penegakan Atribut Siswa</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Memastikan kepatuhan pemakaian baret, sepatu dinas, papan nama, dan kerapian rambut siswa sesuai standar kedisiplinan.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-rose-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center mb-3 sm:mb-4">
              <Siren className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">Pengamanan Apel & Patroli</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Mengatur formasi barisan apel pagi dan siang, mengamankan gerbang sekolah, serta patroli ketertiban harian.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-rose-300 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center mb-3 sm:mb-4">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5 sm:mb-2">Jiwa Korsa & Solidaritas</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Menumbuhkan rasa persaudaraan antar siswa-siswi dengan pendekatan kedisiplinan yang tegas, santun, dan humanis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. VISI & MISI PKS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <VisiMisiSection data={VISI_MISI_DATA.pks} />
      </section>

      {/* 4. STRUKTUR PENGURUS PKS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            Korps Penegak Ketertiban
          </div>
          <h2 className="font-display font-black text-xl sm:text-3xl text-slate-900 tracking-tight">
            Struktur Personel PKS
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Komandan kesatuan, koordinator lapangan, satgas ketertiban, dan pembinaan rohani.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {pksList.map((member) => (
            <MemberCard key={member.id} member={member} colorScheme="rose" />
          ))}
        </div>
      </section>

    </div>
  );
};
