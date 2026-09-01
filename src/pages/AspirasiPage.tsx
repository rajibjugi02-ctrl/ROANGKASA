import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Sparkles, CheckCircle2, 
  Flame, Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { AspirasiCard } from '../components/AspirasiCard';
import type { AspirasiKategori, TargetOrg } from '../types';

export const AspirasiPage: React.FC = () => {
  const { aspirasiList, addAspirasi } = useApp();

  // Form states
  const [tujuan, setTujuan] = useState<'osis' | 'mpk' | 'pks'>('osis');
  const [kategori, setKategori] = useState<AspirasiKategori>('Saran');
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');

  // Sending progress animation states
  const [isSending, setIsSending] = useState(false);
  const [sendProgress, setSendProgress] = useState(0);
  const [sendStage, setSendStage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Feed Filter States
  const [selectedFilterOrg, setSelectedFilterOrg] = useState<TargetOrg>('semua');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!judul.trim() || !isi.trim()) {
      alert('Mohon isi judul masalah dan detail isi pesan aspirasi.');
      return;
    }

    setIsSending(true);
    setSendProgress(10);
    setSendStage('Menghubungkan ke Server Radar Organisasi...');

    // Animated progress simulation
    setTimeout(() => {
      setSendProgress(45);
      setSendStage(`Mengenkripsi pesan untuk ${tujuan.toUpperCase()}...`);
    }, 400);

    setTimeout(() => {
      setSendProgress(80);
      setSendStage('Memvalidasi dan Menyimpan ke Database Radar...');
    }, 800);

    setTimeout(() => {
      setSendProgress(100);
      setSendStage('Aspirasi Berhasil Terkirim!');

      // Save to context & localStorage
      addAspirasi({
        tujuan,
        kategori,
        judul,
        isi,
      });

      // Confetti effect
      try {
        confetti({
          particleCount: 75,
          spread: 65,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log(err);
      }

      setIsSuccess(true);
      setIsSending(false);

      // Reset form fields
      setJudul('');
      setIsi('');
    }, 1300);
  };

  const handleSendAnother = () => {
    setIsSuccess(false);
    setSendProgress(0);
    setSendStage('');
  };

  // Filtered List for Feed Below
  const filteredList = aspirasiList
    .filter(item => item.tampil)
    .filter(item => {
      if (selectedFilterOrg !== 'semua' && item.tujuan !== selectedFilterOrg) return false;
      return true;
    });

  return (
    <div className="pb-16 sm:pb-24 pt-20 sm:pt-28 px-3 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10 sm:space-y-14 overflow-hidden">
      
      {/* 1. HEADER CENTERED */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin" style={{ animationDuration: '6s' }} />
          Radar Suara Siswa
        </div>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
          Formulir Aspirasi Siswa-Siswi
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
          Sampaikan kritik, saran, atau usulan langsung kepada <span className="font-semibold text-slate-700">OSIS</span>, <span className="font-semibold text-slate-700">MPK</span>, atau <span className="font-semibold text-slate-700">PKS</span>. Aspirasimu otomatis tersimpan ke sistem radar.
        </p>
      </motion.div>

      {/* 2. FORMULIR CENTERED CARD */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-8 lg:p-10 shadow-xl shadow-blue-900/5 relative overflow-hidden"
      >
        
        {/* Progress Overlay during sending */}
        <AnimatePresence>
          {isSending && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4"
              >
                <Loader2 className="w-8 h-8" />
              </motion.div>

              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                Mengirim Aspirasi...
              </h3>
              
              <p className="text-xs text-blue-600 font-semibold mb-6 h-5">
                {sendStage}
              </p>

              {/* Progress Bar */}
              <div className="w-full max-w-md bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200">
                <motion.div
                  className="bg-gradient-to-r from-blue-600 to-sky-500 h-full rounded-full"
                  animate={{ width: `${sendProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <span className="text-xs font-bold text-slate-400 mt-2">{sendProgress}%</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success State */}
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-5"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shadow-sm animate-bounce">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display font-black text-2xl text-slate-900">
                Aspirasi Berhasil Terkirim!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Terima kasih! Pesanmu telah tersimpan dan langsung masuk ke dashboard pimpinan <span className="font-bold text-blue-600 uppercase">{tujuan}</span> untuk ditindaklanjuti.
              </p>
            </div>

            <div className="pt-3">
              <button
                onClick={handleSendAnother}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                Kirim Aspirasi Lainnya
              </button>
            </div>
          </motion.div>
        ) : (
          /* Form Content */
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Tujuan Organisasi */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Tujuan Organisasi <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['osis', 'mpk', 'pks'] as const).map((org) => {
                  const isSelected = tujuan === org;
                  const activeColor = org === 'mpk'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25 scale-[1.02]'
                    : org === 'pks'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/25 scale-[1.02]'
                    : 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25 scale-[1.02]';

                  return (
                    <button
                      type="button"
                      key={org}
                      onClick={() => setTujuan(org)}
                      className={`py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                        isSelected
                          ? activeColor
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      {org}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Kategori */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Kategori Aspirasi <span className="text-rose-500">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {(['Kritik', 'Saran', 'Lainnya'] as AspirasiKategori[]).map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setKategori(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      kategori === cat
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm scale-105'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Judul Masalah */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Judul Masalah / Topik Aspirasi <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Usulan Perbaikan Lampu Parkir / Penambahan Buku Lab"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder-slate-400 transition-all"
              />
            </div>

            {/* 4. Isi Pesan */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Isi / Pesan Aspirasi <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tuliskan aspirasi, detail kendala, atau saran solusimu secara jelas..."
                value={isi}
                onChange={(e) => setIsi(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none text-sm text-slate-900 placeholder-slate-400 transition-all leading-relaxed"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSending}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-extrabold text-sm shadow-md shadow-blue-600/25 hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>KIRIM ASPIRASI SEKARANG</span>
              </motion.button>
            </div>

          </form>
        )}

      </motion.div>

      {/* 3. LIVE FEED DAFTAR ASPIRASI */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6 pt-4"
      >
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h3 className="font-display font-bold text-xl text-slate-900">
              Daftar Aspirasi Masuk
            </h3>
          </div>

          {/* Target Org Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            {(['semua', 'osis', 'mpk', 'pks'] as TargetOrg[]).map((org) => {
              const isSelected = selectedFilterOrg === org;
              const activeClass = org === 'mpk'
                ? 'bg-emerald-600 text-white shadow-sm'
                : org === 'pks'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-blue-600 text-white shadow-sm';

              return (
                <button
                  key={org}
                  onClick={() => setSelectedFilterOrg(org)}
                  className={`px-3 py-1.5 rounded-lg font-bold uppercase transition-all ${
                    isSelected
                      ? activeClass
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {org}
                </button>
              );
            })}
          </div>
        </div>

        {/* List */}
        <div className="space-y-4">
          {filteredList.map((item) => (
            <AspirasiCard key={item.id} aspirasi={item} />
          ))}

          {filteredList.length === 0 && (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-sm">
              Belum ada aspirasi untuk kategori ini.
            </div>
          )}
        </div>

      </motion.div>

    </div>
  );
};
