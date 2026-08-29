import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Shield, Mail, Phone, MapPin, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { schoolProfile } = useApp();

  const address = schoolProfile.schoolAddress || 'Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310';
  const phone = schoolProfile.schoolPhone || '(0251) 7533459';
  const email = schoolProfile.schoolEmail || 'K1.atssmk@gmail.com';

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 shadow-md flex items-center justify-center">
                <img
                  src="/assets/img/logo.png"
                  alt="Logo"
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <span className="font-display font-black text-lg text-white">
                  ROA PENERBANGAN
                </span>
                <p className="text-xs text-sky-400 font-medium">SMK Penerbangan Bogor</p>
              </div>
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Membentuk tenaga ahli dirgantara yang disiplin, tangguh, dan profesional. 
              Wadah aspirasi dan ruang kolaborasi siswa.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Sistem Radar Online 24 Jam
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-sky-400 pl-2">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" /> Beranda Utama
                </Link>
              </li>
              <li>
                <Link to="/osis" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" /> OSIS & 10 Sekbid
                </Link>
              </li>
              <li>
                <Link to="/mpk" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" /> Majelis Perwakilan Kelas (MPK)
                </Link>
              </li>
              <li>
                <Link to="/pks" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" /> Patroli Keamanan Sekolah (PKS)
                </Link>
              </li>
              <li>
                <Link to="/aspirasi" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" /> Kirim Aspirasi Siswa
                </Link>
              </li>
            </ul>
          </div>

          {/* Aspirasi & Admin */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-blue-400 pl-2">
              Layanan Suara
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/aspirasi" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" /> Formulir Aspirasi
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-sky-400" /> Panel Moderator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-cyan-400 pl-2">
              Kontak Sekolah
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Radar Organisasi dan Aspirasi (ROA) — SMK Penerbangan Bogor.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <Plane className="w-3.5 h-3.5 text-sky-400" /> Disiplin • Tangguh • Profesional
          </div>
        </div>
      </div>
    </footer>
  );
};
