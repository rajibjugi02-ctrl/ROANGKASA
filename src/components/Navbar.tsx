import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Send } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'OSIS', path: '/osis' },
    { name: 'MPK', path: '/mpk' },
    { name: 'PKS', path: '/pks' },
    { name: 'Aspirasi', path: '/aspirasi' },
  ];

  // Dynamic Theme Colors based on active Route
  const currentPath = location.pathname;
  const isMpk = currentPath === '/mpk';
  const isPks = currentPath === '/pks';

  const theme = isMpk
    ? {
        name: 'MPK (Hijau)',
        logoGradient: 'from-emerald-700 to-teal-500 shadow-emerald-600/20',
        logoBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        activePill: 'bg-gradient-to-r from-emerald-700 to-teal-500 text-white shadow-md shadow-emerald-600/25',
        buttonGradient: 'bg-gradient-to-r from-emerald-700 to-teal-500 shadow-emerald-600/20 hover:shadow-emerald-600/30',
        mobileActive: 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-200',
        brandHover: 'group-hover:text-emerald-700',
      }
    : isPks
    ? {
        name: 'PKS (Merah)',
        logoGradient: 'from-rose-700 to-red-500 shadow-rose-600/20',
        logoBadge: 'bg-rose-50 text-rose-700 border-rose-200',
        activePill: 'bg-gradient-to-r from-rose-700 to-red-500 text-white shadow-md shadow-rose-600/25',
        buttonGradient: 'bg-gradient-to-r from-rose-700 to-red-500 shadow-rose-600/20 hover:shadow-rose-600/30',
        mobileActive: 'bg-rose-50 text-rose-700 font-bold border border-rose-200',
        brandHover: 'group-hover:text-rose-700',
      }
    : {
        name: 'OSIS & Beranda (Biru)',
        logoGradient: 'from-blue-700 to-sky-500 shadow-blue-600/20',
        logoBadge: 'bg-blue-50 text-blue-600 border-blue-200',
        activePill: 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-blue-500/25',
        buttonGradient: 'bg-gradient-to-r from-blue-600 to-sky-500 shadow-blue-500/20 hover:shadow-blue-500/30',
        mobileActive: 'bg-blue-50 text-blue-600 font-bold border border-blue-200',
        brandHover: 'group-hover:text-blue-600',
      };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/95 backdrop-blur-md shadow-md shadow-slate-900/5 border-b border-slate-200'
            : 'py-4 bg-white/80 backdrop-blur-sm border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo with Dynamic Theme Accent */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${theme.logoGradient} p-0.5 shadow-md group-hover:scale-105 transition-all duration-300 flex items-center justify-center`}>
                <img
                  src="/assets/img/logo.png"
                  alt="Logo SMK Penerbangan"
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`font-display font-black text-xl tracking-tight text-slate-900 ${theme.brandHover} transition-colors`}>
                    ROA
                  </span>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded border transition-colors duration-300 ${theme.logoBadge}`}>
                    Radar Aspirasi
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 hidden sm:block">
                  SMK PENERBANGAN BOGOR
                </span>
              </div>
            </Link>

            {/* Desktop Navigation with Dynamic Active Pill */}
            <nav className="hidden md:flex items-center gap-1.5 bg-slate-50/90 p-1.5 rounded-full border border-slate-200/80 shadow-xs">
              {navLinks.map((link) => {
                // Link-specific active pill color when that link is active
                const linkActiveColor = link.path === '/mpk'
                  ? 'bg-gradient-to-r from-emerald-700 to-teal-500 text-white shadow-md shadow-emerald-600/25'
                  : link.path === '/pks'
                  ? 'bg-gradient-to-r from-rose-700 to-red-500 text-white shadow-md shadow-rose-600/25'
                  : 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-blue-500/25';

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                        isActive
                          ? linkActiveColor
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                );
              })}
            </nav>

            {/* Action Buttons (Dynamic matching gradient button) */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/aspirasi"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl ${theme.buttonGradient} text-white text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300`}
              >
                <Send className="w-4 h-4" />
                <span>Kirim Aspirasi</span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-white/95 backdrop-blur-xl pt-24 px-6 pb-8 flex flex-col justify-between shadow-2xl animate-in fade-in duration-200">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 mb-1">
              Menu Navigasi
            </span>
            {navLinks.map((link) => {
              const linkMobileActive = link.path === '/mpk'
                ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-200'
                : link.path === '/pks'
                ? 'bg-rose-50 text-rose-700 font-bold border border-rose-200'
                : 'bg-blue-50 text-blue-600 font-bold border border-blue-200';

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-semibold transition-all ${
                      isActive
                        ? linkMobileActive
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-slate-400 font-mono">→</span>
                </NavLink>
              );
            })}
          </div>

          <div className="pt-6 border-t border-slate-200">
            <Link
              to="/aspirasi"
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl ${theme.buttonGradient} text-white font-bold shadow-md`}
            >
              <Send className="w-4 h-4" />
              <span>Kirim Aspirasi Sekarang</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
