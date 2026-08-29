import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Users, Layers, MessageSquare, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const StatsTicker: React.FC = () => {
  const { aspirasiList, schoolProfile } = useApp();

  const stats = [
    {
      label: schoolProfile.statsTarunaLabel || 'Taruna & Taruni',
      value: schoolProfile.statsTarunaValue || '1.200+',
      desc: schoolProfile.statsTarunaDesc || 'Siswa SMK Penerbangan',
      icon: Users,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      label: 'Seksi Bidang',
      value: schoolProfile.statsSekbidValue || '10 Sekbid',
      desc: schoolProfile.statsSekbidDesc || 'Bidang Pembinaan Terpadu',
      icon: Layers,
      color: 'bg-sky-50 text-sky-600 border-sky-200',
    },
    {
      label: 'Pilar Organisasi',
      value: schoolProfile.statsPilarValue || '3 Pilar',
      desc: schoolProfile.statsPilarDesc || 'OSIS, MPK & PKS Sinergis',
      icon: Award,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      label: 'Aspirasi Masuk',
      value: `${aspirasiList.length} Suara`,
      desc: 'Tersampaikan & Terpantau',
      icon: MessageSquare,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.4 } 
    },
  };

  return (
    <motion.div 
      className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
    >
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-3.5 sm:p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="overflow-hidden flex-1">
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block mb-0.5 truncate">
                  {stat.label}
                </span>
                <span className="font-display font-black text-lg sm:text-2xl lg:text-3xl text-slate-900 tracking-tight block truncate">
                  {stat.value}
                </span>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 font-medium truncate">
                  {stat.desc}
                </p>
              </div>
              <div className={`p-2 sm:p-2.5 rounded-xl border ${stat.color} shrink-0`}>
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
