import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Send, ArrowRight, 
  Sparkles, Users, Compass, 
  CheckCircle2, MessageSquareText,
  ChevronRight
} from 'lucide-react';
import { StatsTicker } from '../components/StatsTicker';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { VisiMisiSection } from '../components/VisiMisiSection';
import { VISI_MISI_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const Home: React.FC = () => {
  const { schoolProfile } = useApp();

  return (
    <div className="space-y-12 sm:space-y-20 pb-16 sm:pb-20 pt-20 sm:pt-28 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative rounded-3xl gradient-hero text-white p-5 sm:p-10 lg:p-14 overflow-hidden shadow-xl shadow-blue-900/10"
        >
          
          {/* Subtle Animated Background Elements */}
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none animate-pulse-glow" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-sky-400/20 rounded-full blur-2xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center relative z-10">
            
            {/* Text Left */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '6s' }} />
                Wadah Aspirasi & Ruang Kolaborasi Siswa
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
              >
                RADAR ORGANISASI & ASPIRASI <br className="hidden sm:inline" />
                <span className="text-sky-300">SMK PENERBANGAN BOGOR</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-blue-100 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl"
              >
                Suarakan aspirasimu secara cepat dan transparan. Pantau struktur dan program kerja <span className="font-bold text-white">OSIS</span>, <span className="font-bold text-white">MPK</span>, dan <span className="font-bold text-white">PKS</span> dalam satu platform terpadu.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1 sm:pt-2"
              >
                <Link
                  to="/aspirasi"
                  className="flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-white text-blue-700 font-bold text-xs sm:text-sm shadow-md hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Sampaikan Aspirasi</span>
                </Link>

                <Link
                  to="/osis"
                  className="flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
                >
                  <span>Jelajahi Organisasi</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 pt-2 text-[11px] sm:text-xs text-blue-100 font-medium"
              >
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" /> Bebas & Bertanggung Jawab
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" /> Opsi Anonim Tersedia
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" /> Real-time Update
                </span>
              </motion.div>
            </div>

            {/* Visual Right (Siswa Illustration & Floating Badge) */}
            <div className="lg:col-span-5 flex justify-center relative mt-2 lg:mt-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="relative w-full max-w-xs sm:max-w-md"
              >
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/25 bg-gradient-to-b from-blue-600/40 to-blue-950/80 backdrop-blur-md p-2 sm:p-2.5 animate-float">
                  <img
                    src={schoolProfile.heroImage || '/assets/img/Hero.png'}
                    alt="Siswa-Siswi SMK Penerbangan"
                    className="w-full h-64 sm:h-80 lg:h-[420px] object-cover object-[center_20%] rounded-xl sm:rounded-2xl drop-shadow-xl"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
              </motion.div>
            </div>

          </div>

        </motion.div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StatsTicker />
      </section>

      {/* 3. TENTANG SEKOLAH */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lg:p-12 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                {schoolProfile.aboutBadge || 'Mengenal Sekolah'}
              </div>
              
              <h2 className="font-display font-black text-xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                {schoolProfile.aboutTitle || 'Tentang SMK Penerbangan Bogor'}
              </h2>
              
              <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
                {schoolProfile.aboutDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1 sm:pt-2">
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{schoolProfile.aboutPoint1Title || 'Standar Kedirgantaraan'}</h4>
                  <p className="text-[11px] sm:text-xs text-slate-500">{schoolProfile.aboutPoint1Desc || 'Berbasis kompetensi teknologi pesawat udara teruji.'}</p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{schoolProfile.aboutPoint2Title || 'Disiplin & Tangguh'}</h4>
                  <p className="text-[11px] sm:text-xs text-slate-500">{schoolProfile.aboutPoint2Desc || 'Membentuk watak kepemimpinan dan jiwa korsa yang kuat.'}</p>
                </motion.div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center mt-2 lg:mt-0">
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 text-center max-w-xs sm:max-w-sm w-full shadow-sm"
              >
                <img
                  src="/assets/img/logo.png"
                  alt="Logo"
                  className="w-20 h-20 sm:w-28 sm:h-28 mx-auto object-contain mb-3 drop-shadow"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
                <h3 className="font-display font-black text-base sm:text-lg text-slate-900">SMK PENERBANGAN BOGOR</h3>
                <p className="text-[11px] sm:text-xs text-blue-700 font-semibold mt-0.5">{schoolProfile.schoolMotto || 'Disiplin • Tangguh • Profesional'}</p>
              </motion.div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* 4. VISI & MISI SEKOLAH */}
      <section id="visi-misi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VisiMisiSection data={VISI_MISI_DATA.sekolah} />
      </section>

      {/* 5. 3 PILAR ORGANISASI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            Trisula Organisasi Siswa
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
            3 Pilar Rumpun Organisasi
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Kolaborasi harmonis antara OSIS, MPK, dan PKS.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* OSIS */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 font-black flex items-center justify-center text-lg mb-5 border border-blue-200">
                OSIS
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                OSIS Dirgantara
              </h3>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3">
                Eksekutif & Kreativitas Siswa
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Mengkoordinasikan 10 Seksi Bidang untuk menyelenggarakan program kerja, kegiatan, dan prestasi sekolah.
              </p>
            </div>

            <Link
              to="/osis"
              className="flex items-center justify-between p-3 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs transition-all"
            >
              <span>Profil Pengurus & 10 Sekbid</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* MPK (HIJAU GRADIENT) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 font-black flex items-center justify-center text-lg mb-5 border border-emerald-200 shadow-xs">
                MPK
              </div>
              <h3 className="font-display font-black text-xl text-slate-900 mb-2">
                Majelis Perwakilan Kelas
              </h3>
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-3">
                Legislatif & Pengawasan
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Menampung aspirasi perwakilan kelas, mengawasi pelaksanaan program OSIS, dan memimpin musyawarah perwakilan siswa.
              </p>
            </div>

            <Link
              to="/mpk"
              className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold text-xs transition-all"
            >
              <span>Profil Dewan MPK</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* PKS (MERAH GRADIENT) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 font-black flex items-center justify-center text-lg mb-5 border border-rose-200 shadow-xs">
                PKS
              </div>
              <h3 className="font-display font-black text-xl text-slate-900 mb-2">
                Patroli Keamanan Sekolah
              </h3>
              <p className="text-xs font-bold text-rose-700 uppercase tracking-wider mb-3">
                Kedisiplinan & Ketertiban
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Menegakkan tata tertib, mengatur apel harian, upacara bendera, dan menjaga keamanan lingkungan sekolah.
              </p>
            </div>

            <Link
              to="/pks"
              className="flex items-center justify-between p-3.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white font-bold text-xs transition-all"
            >
              <span>Profil Personel PKS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* 6. LIVE ASPIRASI FEED TICKER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <MessageSquareText className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                Suara & Aspirasi Terbaru Siswa
              </h3>
            </div>
            <Link
              to="/aspirasi"
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <MarqueeTicker />
        </motion.div>
      </section>

    </div>
  );
};
