import React from 'react';
import { motion } from 'framer-motion';
import type { VisiMisi } from '../types';
import { Eye, Target, Sparkles, Shield } from 'lucide-react';

interface VisiMisiSectionProps {
  data: VisiMisi;
}

export const VisiMisiSection: React.FC<VisiMisiSectionProps> = ({ data }) => {
  const isMpk = data.organisasi === 'mpk';
  const isPks = data.organisasi === 'pks';

  const theme = isMpk
    ? {
        badge: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        gradientCard: 'from-emerald-800 to-teal-600 shadow-emerald-900/10',
        misiIcon: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        numberBg: 'bg-emerald-600',
      }
    : isPks
    ? {
        badge: 'bg-rose-50 border-rose-200 text-rose-700',
        gradientCard: 'from-rose-800 to-red-600 shadow-rose-900/10',
        misiIcon: 'bg-rose-50 text-rose-600 border-rose-200',
        numberBg: 'bg-rose-600',
      }
    : {
        badge: 'bg-blue-50 border-blue-200 text-blue-700',
        gradientCard: 'from-blue-700 to-sky-600 shadow-blue-900/10',
        misiIcon: 'bg-blue-50 text-blue-600 border-blue-200',
        numberBg: 'bg-blue-600',
      };

  return (
    <div className="py-6">
      {/* Header Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-8"
      >
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${theme.badge} text-xs font-bold uppercase tracking-wider mb-2`}>
          <Sparkles className="w-3.5 h-3.5" />
          Komitmen & Arah Gerak
        </div>
        <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
          Visi & Misi {data.judul}
        </h2>
        {data.motto && (
          <p className="text-slate-600 text-sm mt-1 font-medium italic">
            "{data.motto}"
          </p>
        )}
      </motion.div>

      {/* Grid of Visi & Misi Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        
        {/* Visi Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          className={`lg:col-span-5 rounded-3xl bg-gradient-to-br ${theme.gradientCard} text-white p-5 sm:p-8 shadow-md flex flex-col justify-between`}
        >
          <div>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/20 flex items-center justify-center text-white mb-4 sm:mb-5 shadow-sm">
              <Eye className="w-5 h-5" />
            </div>
            
            <h3 className="font-display font-black text-lg sm:text-xl mb-2 sm:mb-3">
              Visi Utama
            </h3>
            
            <p className="text-white/90 text-xs sm:text-base leading-relaxed">
              "{data.visi}"
            </p>
          </div>

          <div className="pt-3.5 sm:pt-4 mt-5 sm:mt-6 border-t border-white/20 flex items-center gap-2 text-[11px] sm:text-xs text-white/80 font-semibold">
            <Shield className="w-4 h-4" />
            Pondasi Landasan Kepemimpinan
          </div>
        </motion.div>

        {/* Misi Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -4 }}
          className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border ${theme.misiIcon} flex items-center justify-center mb-4 sm:mb-5`}>
              <Target className="w-5 h-5" />
            </div>
            
            <h3 className="font-display font-black text-xl text-slate-900 mb-4">
              Misi & Program Pokok
            </h3>
            
            <div className="space-y-3">
              {data.misi.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className={`w-6 h-6 rounded-lg ${theme.numberBg} text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-xs`}>
                    {index + 1}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
