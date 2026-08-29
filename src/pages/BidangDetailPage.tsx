import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Send } from 'lucide-react';
import { SEKBID_DATA } from '../data/mockData';

export const BidangDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const sekbidId = parseInt(id || '1', 10);
  const sekbid = SEKBID_DATA.find(s => s.id === sekbidId);

  if (!sekbid) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-24">
        <h2 className="text-2xl font-bold text-white mb-2">Bidang Tidak Ditemukan</h2>
        <p className="text-slate-400 mb-6">Informasi Seksi Bidang dengan ID {id} tidak tersedia.</p>
        <Link
          to="/bidang"
          className="px-6 py-3 rounded-2xl bg-sky-500 text-white font-bold text-sm shadow-lg shadow-sky-500/30"
        >
          Kembali ke Daftar Bidang
        </Link>
      </div>
    );
  }

  // Next & Prev navigation
  const prevId = sekbidId > 1 ? sekbidId - 1 : 10;
  const nextId = sekbidId < 10 ? sekbidId + 1 : 1;

  return (
    <div className="space-y-12 pb-20 pt-28 sm:pt-32 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Breadcrumb & Back */}
      <div className="flex items-center justify-between">
        <Link
          to="/bidang"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Direktori Sekbid</span>
        </Link>

        {/* Quick Prev / Next */}
        <div className="flex items-center gap-2">
          <Link
            to={`/bidang/${prevId}`}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white"
          >
            ← Sekbid {prevId}
          </Link>
          <Link
            to={`/bidang/${nextId}`}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white"
          >
            Sekbid {nextId} →
          </Link>
        </div>
      </div>

      {/* Main Detail Header Card */}
      <div className="relative rounded-3xl bg-slate-900/90 border border-sky-500/30 overflow-hidden shadow-2xl backdrop-blur-2xl">
        
        {/* Banner Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950">
          <img
            src={sekbid.foto || '/assets/img/bidang_1.jpg'}
            alt={sekbid.nama}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&auto=format&fit=crop&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          
          <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-sky-500/40 text-sky-400 text-xs font-black uppercase tracking-widest">
            {sekbid.nama}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 -mt-12 relative z-10 space-y-8">
          <div>
            <h1 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight mb-3">
              {sekbid.judulLengkap}
            </h1>
            <p className="text-sky-400 text-sm font-semibold">
              Departemen Operasional OSIS SMK Penerbangan Bogor
            </p>
          </div>

          {/* Deskripsi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800/80">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
              <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                Visi & Fokus Bidang
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {sekbid.deskripsi1}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
              <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                Sasaran & Komitmen
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {sekbid.deskripsi2}
              </p>
            </div>
          </div>

          {/* Program Kerja */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Agenda & Program Kerja
            </div>
            
            <h3 className="font-display font-bold text-xl text-white mb-4">
              Daftar Program Kerja Unggulan
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sekbid.programKerja.map((proker, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-sky-500/30 transition-all">
                  <div className="w-7 h-7 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border border-sky-500/30">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{proker}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Program kerja terencana di bawah koordinasi OSIS.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-950/60 to-blue-950/60 border border-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-white">Ingin memberikan usulan kegiatan untuk {sekbid.nama}?</h4>
              <p className="text-xs text-slate-400 mt-0.5">Sampaikan langsung melalui portal aspirasi online kami.</p>
            </div>
            <Link
              to="/aspirasi"
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-lg shadow-sky-500/25 shrink-0 flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Beri Masukan untuk Bidang Ini</span>
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};
