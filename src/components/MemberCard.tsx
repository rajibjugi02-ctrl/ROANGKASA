import React from 'react';
import { motion } from 'framer-motion';
import type { Anggota } from '../types';
import { Eye, Target, User } from 'lucide-react';

interface MemberCardProps {
  member: Anggota;
  colorScheme?: 'blue' | 'emerald' | 'rose' | 'sky' | 'cyan';
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, colorScheme = 'blue' }) => {
  const isEmerald = colorScheme === 'emerald';
  const isRose = colorScheme === 'rose';

  const theme = isEmerald
    ? {
        borderHover: 'hover:border-emerald-300',
        textHover: 'group-hover:text-emerald-700',
        tag: 'bg-slate-900/80 text-emerald-300 border-white/20',
        roleBadge: 'bg-emerald-600/90 text-white shadow-emerald-950/20',
        fallbackBg: 'from-emerald-700 to-teal-500',
        visiIcon: 'text-emerald-700',
        misiIcon: 'text-teal-700',
      }
    : isRose
    ? {
        borderHover: 'hover:border-rose-300',
        textHover: 'group-hover:text-rose-700',
        tag: 'bg-slate-900/80 text-rose-300 border-white/20',
        roleBadge: 'bg-rose-600/90 text-white shadow-rose-950/20',
        fallbackBg: 'from-rose-700 to-red-500',
        visiIcon: 'text-rose-700',
        misiIcon: 'text-red-700',
      }
    : {
        borderHover: 'hover:border-blue-300',
        textHover: 'group-hover:text-blue-600',
        tag: 'bg-slate-900/80 text-blue-300 border-white/20',
        roleBadge: 'bg-blue-600/90 text-white shadow-blue-950/20',
        fallbackBg: 'from-blue-700 to-sky-500',
        visiIcon: 'text-blue-700',
        misiIcon: 'text-sky-700',
      };

  const hasPhoto = member.foto && member.foto.trim() !== '';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`group relative rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm hover:shadow-xl ${theme.borderHover} transition-all flex flex-col justify-between overflow-hidden`}
    >
      <div>
        
        {/* Modern Portrait Photo Banner (Optimized for 9:16 vertical photos) */}
        <div className="relative h-56 sm:h-64 -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 mb-3 sm:mb-4 overflow-hidden bg-slate-950 flex items-center justify-center">
          {hasPhoto ? (
            <img
              src={member.foto}
              alt={member.nama}
              className="w-full h-full object-cover object-[center_68%] group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${theme.fallbackBg} flex flex-col items-center justify-center text-white p-4`}>
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2">
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <span className="font-bold text-xs sm:text-sm text-center line-clamp-1">{member.nama}</span>
            </div>
          )}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />

          {/* Top Badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between pointer-events-none">
            {member.tag ? (
              <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full backdrop-blur-md border ${theme.tag}`}>
                {member.tag}
              </span>
            ) : <span />}
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-white/90 bg-black/60 px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full backdrop-blur-md">
              #{member.urutan}
            </span>
          </div>

          {/* Bottom Role on Banner */}
          <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 pointer-events-none text-white">
            <span className={`inline-block text-[10px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md ${theme.roleBadge} shadow-sm mb-1`}>
              {member.jabatan}
            </span>
          </div>
        </div>

        {/* Member Name */}
        <div className="mb-2.5 sm:mb-3">
          <h3 className={`font-display font-black text-sm sm:text-base lg:text-lg text-slate-900 leading-snug ${theme.textHover} transition-colors break-words`}>
            {member.nama}
          </h3>
        </div>

        {/* Visi Misi if exists */}
        {(member.visi || member.misi) && (
          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            {member.visi && (
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className={`flex items-center gap-1 font-bold ${theme.visiIcon} mb-0.5`}>
                  <Eye className="w-3 h-3" /> Visi:
                </div>
                <p className="text-slate-600 leading-relaxed italic text-[11px]">
                  "{member.visi}"
                </p>
              </div>
            )}
            {member.misi && (
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className={`flex items-center gap-1 font-bold ${theme.misiIcon} mb-0.5`}>
                  <Target className="w-3 h-3" /> Misi:
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {member.misi}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};
