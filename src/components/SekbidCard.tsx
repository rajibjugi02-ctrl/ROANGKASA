import React from 'react';
import { motion } from 'framer-motion';
import type { SekbidData } from '../types';
import { Layers, CheckCircle2 } from 'lucide-react';

interface SekbidCardProps {
  sekbid: SekbidData;
  onSelect?: (sekbid: SekbidData) => void;
}

export const SekbidCard: React.FC<SekbidCardProps> = ({ sekbid, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={() => onSelect && onSelect(sekbid)}
      className="group relative rounded-3xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-blue-300 transition-colors flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      <div>
        {/* Header with image - Optimized aspect ratio and object position for 9:16 vertical photos */}
        <div className="relative h-48 sm:h-56 -mx-4 -mt-4 sm:-mx-5 sm:-mt-5 mb-3 sm:mb-4 overflow-hidden bg-slate-900 flex items-center justify-center">
          {sekbid.foto ? (
            <img
              src={sekbid.foto}
              alt={sekbid.nama}
              className="w-full h-full object-cover object-[center_68%] group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&auto=format&fit=crop&q=80`;
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-700 to-sky-500 flex flex-col items-center justify-center p-4 text-center text-white">
              <Layers className="w-8 h-8 mb-1" />
              <span className="font-display font-black text-lg">{sekbid.nama}</span>
            </div>
          )}
          
          {/* Subtle gradient vignette to make badge readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none" />

          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/85 text-white text-[11px] font-black uppercase tracking-wider backdrop-blur-md shadow-md">
            {sekbid.nama}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-base text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
          {sekbid.judulLengkap}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-3">
          {sekbid.deskripsi1}
        </p>

        {/* Key Programs */}
        <div className="space-y-1.5 mb-2">
          {sekbid.programKerja.slice(0, 2).map((proker, idx) => (
            <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{proker}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-xs text-blue-600 font-bold">
        <span>Detail & Program Kerja</span>
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </motion.div>
  );
};
