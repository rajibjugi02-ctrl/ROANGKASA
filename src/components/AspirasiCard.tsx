import React from 'react';
import type { Aspirasi } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Clock } from 'lucide-react';

interface AspirasiCardProps {
  aspirasi: Aspirasi;
  compact?: boolean;
}

export const AspirasiCard: React.FC<AspirasiCardProps> = ({ aspirasi, compact = false }) => {
  const { toggleLikeAspirasi, userLikedIds } = useApp();
  const isLiked = userLikedIds.includes(aspirasi.id);

  const orgStyles = {
    osis: {
      border: 'border-blue-200 hover:border-blue-300',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      name: 'OSIS'
    },
    mpk: {
      border: 'border-emerald-200 hover:border-emerald-300',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      name: 'MPK'
    },
    pks: {
      border: 'border-rose-200 hover:border-rose-300',
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      name: 'PKS'
    }
  };

  const currentOrg = orgStyles[aspirasi.tujuan] || orgStyles.osis;

  const categoryStyles: Record<string, string> = {
    Kritik: 'bg-rose-50 text-rose-700 border-rose-200',
    Saran: 'bg-amber-50 text-amber-700 border-amber-200',
    Lainnya: 'bg-slate-100 text-slate-700 border-slate-200',
    Fasilitas: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Kegiatan: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  const statusStyles: Record<string, { bg: string, text: string }> = {
    'Menunggu': { bg: 'bg-amber-50 text-amber-700 border-amber-300 font-semibold', text: '⏳ Menunggu Review' },
    'Diproses': { bg: 'bg-amber-50 text-amber-700 border-amber-300 font-semibold', text: '⏳ Menunggu Review' },
    'Diterima': { bg: 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold', text: '✓ Diterima' },
    'Ditindaklanjuti': { bg: 'bg-blue-50 text-blue-700 border-blue-300 font-semibold', text: '⚡ Ditindaklanjuti' },
    'Ditolak': { bg: 'bg-rose-50 text-rose-700 border-rose-300 font-semibold', text: '✕ Ditolak' },
  };

  return (
    <div className={`relative flex flex-col justify-between rounded-2xl bg-white border ${currentOrg.border} p-5 shadow-sm hover:shadow-md transition-all ${compact ? 'min-w-[320px] max-w-[340px] shrink-0' : 'w-full'}`}>
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${currentOrg.badge}`}>
              Tujuan: {currentOrg.name}
            </span>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${categoryStyles[aspirasi.kategori] || categoryStyles.Lainnya}`}>
              {aspirasi.kategori}
            </span>
          </div>

          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusStyles[aspirasi.status]?.bg || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
            {statusStyles[aspirasi.status]?.text || aspirasi.status}
          </span>
        </div>

        {/* Title */}
        <h4 className="font-display font-bold text-base text-slate-900 line-clamp-2 mb-2">
          {aspirasi.judul}
        </h4>

        {/* Body Text */}
        <p className={`text-slate-600 text-sm leading-relaxed mb-4 ${compact ? 'line-clamp-3' : ''}`}>
          "{aspirasi.isi}"
        </p>
      </div>

      {/* Footer Meta */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold uppercase">
            {aspirasi.nama.charAt(0)}
          </div>
          <div>
            <span className="font-semibold text-slate-700 block truncate max-w-[140px]">
              {aspirasi.nama}
            </span>
            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" />
              {aspirasi.waktu.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Like Button */}
        <button
          onClick={() => toggleLikeAspirasi(aspirasi.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            isLiked
              ? 'bg-rose-50 text-rose-600 border-rose-200'
              : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-rose-600 hover:border-rose-200'
          }`}
          title="Dukung aspirasi ini"
        >
          <Heart className={`w-3.5 h-3.5 transition-transform ${isLiked ? 'fill-rose-500 text-rose-500 scale-110' : ''}`} />
          <span>{aspirasi.likes}</span>
        </button>
      </div>
    </div>
  );
};
