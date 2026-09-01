import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, ShieldCheck, Scale, 
  Layers, MessageSquareText, Lock, Plus, 
  Trash2, Edit, Eye, EyeOff, Image as ImageIcon,
  AlertCircle, LogOut, ArrowLeft, User,
  Search, X, RefreshCw, Sparkles, CheckCircle2,
  Save, Menu, Compass, Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Anggota, SekbidData, SchoolProfile } from '../types';

type AdminTab = 'dashboard' | 'beranda' | 'osis' | 'mpk' | 'pks' | 'aspirasi' | 'bidang';

export const AdminPage: React.FC = () => {
  const {
    isCloudConnected,
    osisList, addOsis, updateOsis, deleteOsis,
    mpkList, addMpk, updateMpk, deleteMpk,
    pksList, addPks, updatePks, deletePks,
    sekbidList, updateSekbid,
    schoolProfile, updateSchoolProfile,
    aspirasiList, toggleTampilAspirasi, deleteAspirasi, updateStatusAspirasi,
    resetAllData
  } = useApp();

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('roa_admin_auth') === 'true';
  });
  const [adminName, setAdminName] = useState(() => {
    return sessionStorage.getItem('roa_admin_username') || 'Admin Ketos ROA';
  });

  // Login Form Inputs (KOSONG SECARA DEFAULT)
  const [inputUsername, setInputUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Active Sidebar Tab
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Search & Filter in Admin
  const [searchQuery, setSearchQuery] = useState('');
  const [sekbidSearch, setSekbidSearch] = useState('');

  // Modals for Members (OSIS, MPK, PKS)
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [modalTargetOrg, setModalTargetOrg] = useState<'osis' | 'mpk' | 'pks'>('osis');
  const [editingMember, setEditingMember] = useState<Anggota | null>(null);
  const [formNama, setFormNama] = useState('');
  const [formJabatan, setFormJabatan] = useState('');
  const [formFoto, setFormFoto] = useState('');
  const [formVisi, setFormVisi] = useState('');
  const [formMisi, setFormMisi] = useState('');
  const [formTag, setFormTag] = useState('');

  // Modal for Sekbid Edit (POP-UP)
  const [isSekbidModalOpen, setIsSekbidModalOpen] = useState(false);
  const [editingSekbid, setEditingSekbid] = useState<SekbidData | null>(null);
  const [sekbidFormJudul, setSekbidFormJudul] = useState('');
  const [sekbidFormDesc1, setSekbidFormDesc1] = useState('');
  const [sekbidFormDesc2, setSekbidFormDesc2] = useState('');
  const [sekbidFormFoto, setSekbidFormFoto] = useState('');
  const [sekbidProkerList, setSekbidProkerList] = useState<string[]>([]);
  const [newProkerInput, setNewProkerInput] = useState('');

  // Form State for Kelola Beranda (School Profile & Stats)
  const [homeProfileForm, setHomeProfileForm] = useState<SchoolProfile>(schoolProfile);

  useEffect(() => {
    setHomeProfileForm(schoolProfile);
  }, [schoolProfile]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Login handler khusus: Nama 'AdminKetosROA', Password 'Ketua Osis123'
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = inputUsername.trim();
    if (cleanUser === 'AdminKetosROA' && password === 'Ketua Osis123') {
      const finalName = 'Admin Ketos ROA';
      setIsAuthenticated(true);
      setAdminName(finalName);
      sessionStorage.setItem('roa_admin_auth', 'true');
      sessionStorage.setItem('roa_admin_username', finalName);
      setAuthError(false);
      setErrorMessage('');
    } else {
      setAuthError(true);
      setErrorMessage('Akses Ditolak: Nama atau Kata Sandi salah. Gunakan akun khusus moderator.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setInputUsername('');
    setPassword('');
    setAuthError(false);
    sessionStorage.removeItem('roa_admin_auth');
    sessionStorage.removeItem('roa_admin_username');
  };

  // High-performance Canvas Image Compressor & Uploader
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setTarget: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 700;
        const MAX_HEIGHT = 900;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setTarget(compressedDataUrl);
        } else {
          setTarget(event.target?.result as string);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Open Member Modal
  const openAddMemberModal = (org: 'osis' | 'mpk' | 'pks') => {
    setModalTargetOrg(org);
    setEditingMember(null);
    setFormNama('');
    setFormJabatan('');
    setFormFoto('');
    setFormVisi('');
    setFormMisi('');
    setFormTag('');
    setIsMemberModalOpen(true);
  };

  const openEditMemberModal = (org: 'osis' | 'mpk' | 'pks', member: Anggota) => {
    setModalTargetOrg(org);
    setEditingMember(member);
    setFormNama(member.nama);
    setFormJabatan(member.jabatan);
    setFormFoto(member.foto || '');
    setFormVisi(member.visi || '');
    setFormMisi(member.misi || '');
    setFormTag(member.tag || '');
    setIsMemberModalOpen(true);
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim() || !formJabatan.trim()) {
      alert('Nama dan jabatan wajib diisi.');
      return;
    }

    const payload = {
      nama: formNama.trim(),
      jabatan: formJabatan.trim(),
      foto: formFoto,
      visi: formVisi.trim(),
      misi: formMisi.trim(),
      tag: formTag.trim(),
    };

    if (modalTargetOrg === 'osis') {
      if (editingMember) updateOsis(editingMember.id, payload);
      else addOsis(payload);
    } else if (modalTargetOrg === 'mpk') {
      if (editingMember) updateMpk(editingMember.id, payload);
      else addMpk(payload);
    } else if (modalTargetOrg === 'pks') {
      if (editingMember) updatePks(editingMember.id, payload);
      else addPks(payload);
    }

    setIsMemberModalOpen(false);
    triggerToast('Data pengurus berhasil disimpan!');
  };

  // Open Sekbid Modal
  const openEditSekbidModal = (sekbid: SekbidData) => {
    setEditingSekbid(sekbid);
    setSekbidFormJudul(sekbid.judulLengkap);
    setSekbidFormDesc1(sekbid.deskripsi1);
    setSekbidFormDesc2(sekbid.deskripsi2 || '');
    setSekbidFormFoto(sekbid.foto || '');
    setSekbidProkerList([...sekbid.programKerja]);
    setNewProkerInput('');
    setIsSekbidModalOpen(true);
  };

  const handleRemoveProkerFromSekbid = (idx: number) => {
    setSekbidProkerList(sekbidProkerList.filter((_, i) => i !== idx));
  };

  const handleSaveSekbidModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSekbid) return;

    if (!sekbidFormJudul.trim() || !sekbidFormDesc1.trim()) {
      alert('Judul dan Deskripsi tidak boleh kosong.');
      return;
    }

    updateSekbid(editingSekbid.id, {
      judulLengkap: sekbidFormJudul.trim(),
      deskripsi1: sekbidFormDesc1.trim(),
      deskripsi2: sekbidFormDesc2.trim(),
      foto: sekbidFormFoto,
      programKerja: sekbidProkerList.length > 0 ? sekbidProkerList : ['Program kerja umum'],
    });

    setIsSekbidModalOpen(false);
    triggerToast(`Perubahan ${editingSekbid.nama} berhasil disimpan!`);
  };

  // Save Kelola Beranda handler
  const handleSaveBeranda = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolProfile(homeProfileForm);
    triggerToast('Pengaturan Beranda & Profil Sekolah berhasil diperbarui!');
  };

  // 1. ANIMATED LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative z-10 mx-auto"
        >
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.05 }}
            className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shadow-sm"
          >
            <Lock className="w-7 h-7" />
          </motion.div>

          <div className="text-center space-y-1">
            <h2 className="font-display font-black text-2xl text-slate-900">
              Admin Portal ROA
            </h2>
            <p className="text-xs text-slate-500">
              SMK Penerbangan Bogor — Akses Khusus Moderator
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Nama Pengguna Khusus
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama pengguna"
                  value={inputUsername}
                  onChange={(e) => {
                    setInputUsername(e.target.value);
                    if (authError) setAuthError(false);
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (authError) setAuthError(false);
                  }}
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 absolute right-3 top-1/2 -translate-y-1/2 rounded-lg hover:bg-slate-200/60 transition-colors"
                  title={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-blue-600" />}
                </button>
              </div>
            </div>

            {authError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage || 'Nama atau kata sandi tidak sesuai.'}</span>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
            >
              Masuk Dashboard Admin
            </motion.button>
          </form>

          <div className="pt-2 text-center border-t border-slate-100">
            <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-blue-600 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Website Utama
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Sidebar Menu Items
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'beranda', label: 'Kelola Beranda', icon: Compass },
    { id: 'osis', label: 'Kelola OSIS', icon: Users },
    { id: 'mpk', label: 'Kelola MPK', icon: Scale },
    { id: 'pks', label: 'Kelola PKS', icon: ShieldCheck },
    { id: 'aspirasi', label: 'Kelola Aspirasi', icon: MessageSquareText, count: aspirasiList.length },
    { id: 'bidang', label: 'Kelola Bidang', icon: Layers },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      
      {/* GLOBAL TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-5 left-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2 border border-slate-700 max-w-[90vw] truncate"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE TOP HEADER BAR */}
      <div className="md:hidden bg-slate-900 text-white px-4 py-3 border-b border-slate-800 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 flex items-center justify-center shadow">
            <img
              src="/assets/img/logo.png"
              alt="Logo"
              className="w-full h-full object-contain p-0.5"
              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
            />
          </div>
          <div>
            <span className="font-display font-black text-sm text-white block leading-tight">
              ADMIN ROA
            </span>
            <span className="text-[9px] text-sky-400 font-semibold tracking-wider uppercase">
              SMK Penerbangan
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs"
            title="Ke Website"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="p-2 rounded-xl bg-blue-600 text-white shadow-sm"
            aria-label="Toggle menu"
          >
            {isMobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR (DESKTOP + MOBILE DRAWER) */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-72 md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 shadow-2xl md:shadow-xl transform transition-transform duration-300 ease-in-out ${
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div>
          {/* Sidebar Brand Header (Desktop) */}
          <div className="hidden md:flex p-6 border-b border-slate-800 items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                whileHover={{ rotate: 10, scale: 1.05 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 flex items-center justify-center shadow"
              >
                <img
                  src="/assets/img/logo.png"
                  alt="Logo"
                  className="w-full h-full object-contain p-1"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
              </motion.div>
              <div>
                <span className="font-display font-black text-lg text-white block leading-none">
                  ADMIN ROA
                </span>
                <span className="text-[10px] text-sky-400 font-semibold tracking-wider uppercase">
                  SMK Penerbangan
                </span>
              </div>
            </div>
          </div>

          {/* Moderator Profile Badge */}
          <div className="px-4 py-3 mx-4 mt-4 rounded-xl bg-slate-800/80 border border-slate-750 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500 text-white font-bold text-xs flex items-center justify-center uppercase shrink-0">
              {adminName.charAt(0)}
            </div>
            <div className="overflow-hidden flex-1">
              <div className="text-xs font-bold text-white truncate">{adminName}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isCloudConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span className={`text-[9px] font-semibold ${isCloudConnected ? 'text-emerald-400' : 'text-amber-300'}`}>
                  {isCloudConnected ? 'Cloud Realtime Aktif' : 'Penyimpanan Lokal'}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as AdminTab);
                    setSearchQuery('');
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-sky-400" />
            <span>Lihat Website Utama</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white text-xs font-semibold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Admin</span>
          </button>
        </div>
      </aside>

      {/* 3. MAIN CONTENT AREA */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 overflow-y-auto max-h-[calc(100vh-56px)] md:max-h-screen">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 sm:space-y-8 max-w-6xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    Panel Moderator
                  </div>
                  <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                    Selamat Datang, {adminName}!
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Statistik kepengurusan dan aspirasi siswa SMK Penerbangan Bogor.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (confirm('Reset seluruh data ke pengaturan awal demo?')) {
                      resetAllData();
                      triggerToast('Data demo berhasil direset ke awal.');
                    }
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition-colors self-start"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Data Demo</span>
                </motion.button>
              </div>

              {/* Quick Animated Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setActiveTab('aspirasi')} 
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg cursor-pointer transition-colors"
                >
                  <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase">Total Aspirasi</span>
                  <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1">{aspirasiList.length}</div>
                  <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 block">Klik untuk kelola →</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setActiveTab('osis')} 
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg cursor-pointer transition-colors"
                >
                  <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase">Anggota OSIS</span>
                  <div className="text-2xl sm:text-3xl font-black text-sky-600 mt-1">{osisList.length}</div>
                  <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 block">Klik untuk kelola →</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setActiveTab('mpk')} 
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg cursor-pointer transition-colors"
                >
                  <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase">Anggota MPK</span>
                  <div className="text-2xl sm:text-3xl font-black text-indigo-600 mt-1">{mpkList.length}</div>
                  <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 block">Klik untuk kelola →</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setActiveTab('pks')} 
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg cursor-pointer transition-colors"
                >
                  <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase">Anggota PKS</span>
                  <div className="text-2xl sm:text-3xl font-black text-cyan-600 mt-1">{pksList.length}</div>
                  <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1 block">Klik untuk kelola →</span>
                </motion.div>
              </div>

              {/* Recent Aspirasi preview */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">Aspirasi Masuk Terbaru</h3>
                  <button
                    onClick={() => setActiveTab('aspirasi')}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    Lihat Semua
                  </button>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  {aspirasiList.slice(0, 4).map((item) => (
                    <motion.div 
                      key={item.id} 
                      whileHover={{ x: 4 }}
                      className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold uppercase bg-blue-100 text-blue-700 shrink-0">
                            {item.tujuan}
                          </span>
                          <span className="font-bold text-slate-900 text-xs truncate">{item.judul}</span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">"{item.isi}"</p>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-slate-400 whitespace-nowrap shrink-0">{item.waktu.split(' ')[0]}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 1.5: KELOLA BERANDA (RICH ANIMATIONS & LIVE SIMULATOR UX) */}
          {activeTab === 'beranda' && (
            <motion.div 
              key="beranda"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 sm:space-y-8 max-w-6xl"
            >
              {/* Header with Quick Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    Editor Beranda & Profil Sekolah
                  </div>
                  <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                    Kelola Tampilan Beranda
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Kustomisasi banner hero, 4 angka statistik, dan teks profil sekolah secara visual & interaktif.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    to="/"
                    target="_blank"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Halaman Depan</span>
                  </Link>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSaveBeranda}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-xs shadow-md shadow-blue-600/25 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan</span>
                  </motion.button>
                </div>
              </div>

              {/* LIVE REAL-TIME PREVIEW SIMULATOR CARD */}
              <motion.div 
                whileHover={{ scale: 1.005 }}
                className="rounded-3xl gradient-hero text-white p-6 sm:p-8 shadow-xl shadow-blue-900/15 relative overflow-hidden"
              >
                <div className="absolute top-3 right-4 px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                  ✨ Live Preview Simulator
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase backdrop-blur-sm">
                      {homeProfileForm.aboutBadge || 'Mengenal Sekolah'}
                    </span>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                      {homeProfileForm.aboutTitle || 'Tentang SMK Penerbangan Bogor'}
                    </h2>
                    <p className="text-xs sm:text-sm text-blue-100 line-clamp-3 leading-relaxed">
                      {homeProfileForm.aboutDescription}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-white/20 text-sky-200 text-xs font-semibold">
                        {homeProfileForm.schoolMotto || 'Disiplin • Tangguh • Profesional'}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-40 h-52 sm:w-48 sm:h-60 rounded-2xl overflow-hidden border-2 border-white/30 shadow-2xl bg-slate-900 animate-float">
                      <img
                        src={homeProfileForm.heroImage || '/assets/img/Hero.png'}
                        alt="Preview"
                        className="w-full h-full object-cover object-[center_20%]"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2 right-2 text-center">
                        <span className="text-[10px] font-black uppercase text-white tracking-wider bg-black/60 px-2 py-0.5 rounded-md">
                          Banner Siswa
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <form onSubmit={handleSaveBeranda} className="space-y-6">
                
                {/* SECTION 0: HERO BANNER IMAGE SETTINGS */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-900 leading-none">
                          Foto Banner Hero Utama
                        </h3>
                        <span className="text-[11px] text-slate-400">Foto siswa/hero besar di sebelah kanan judul beranda</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <motion.div 
                      whileHover={{ scale: 1.04 }}
                      className="w-32 h-44 rounded-2xl bg-slate-900 overflow-hidden shrink-0 flex items-center justify-center border-2 border-blue-200 shadow-md relative"
                    >
                      <img
                        src={homeProfileForm.heroImage || '/assets/img/Hero.png'}
                        alt="Hero Banner Preview"
                        className="w-full h-full object-cover object-[center_20%]"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                    
                    <div className="flex-1 space-y-2.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Upload Foto Siswa / Hero Baru
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (val) => setHomeProfileForm({ ...homeProfileForm, heroImage: val }))}
                        className="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer transition-colors"
                      />
                      <p className="text-[11px] text-slate-500">
                        💡 Rekomendasi: Gunakan foto vertikal (9:16 atau 3:4 portrait) dengan kualitas tajam.
                      </p>
                      {homeProfileForm.heroImage && (
                        <button
                          type="button"
                          onClick={() => setHomeProfileForm({ ...homeProfileForm, heroImage: '' })}
                          className="text-xs font-bold text-rose-600 hover:underline inline-block pt-1"
                        >
                          ✕ Reset ke Foto Bawaan (Hero.png)
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* SECTION 1: STATS TICKER SETTINGS */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-900 leading-none">
                          Pengaturan 4 Kotak Angka Statistik
                        </h3>
                        <span className="text-[11px] text-slate-400">Nilai counter interaktif yang tampil di bawah hero</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    {/* Kotak 1 */}
                    <motion.div 
                      whileHover={{ y: -3 }}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-700 uppercase">Kotak 1: Siswa</span>
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Angka / Nilai</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsTarunaValue}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsTarunaValue: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Label Judul</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsTarunaLabel}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsTarunaLabel: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Keterangan Sub</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsTarunaDesc}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsTarunaDesc: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </motion.div>

                    {/* Kotak 2 */}
                    <motion.div 
                      whileHover={{ y: -3 }}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-sky-700 uppercase">Kotak 2: Sekbid</span>
                        <span className="w-2 h-2 rounded-full bg-sky-500" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Angka / Nilai</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsSekbidValue}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsSekbidValue: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Keterangan Sub</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsSekbidDesc}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsSekbidDesc: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </motion.div>

                    {/* Kotak 3 */}
                    <motion.div 
                      whileHover={{ y: -3 }}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-300 space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700 uppercase">Kotak 3: Pilar</span>
                        <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Angka / Nilai</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsPilarValue}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsPilarValue: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Keterangan Sub</label>
                        <input
                          type="text"
                          value={homeProfileForm.statsPilarDesc}
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, statsPilarDesc: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </motion.div>

                  </div>
                </motion.div>

                {/* SECTION 2: TENTANG SEKOLAH */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-900 leading-none">
                          Bagian "Tentang SMK Penerbangan Bogor"
                        </h3>
                        <span className="text-[11px] text-slate-400">Profil institusi dan keunggulan dirgantara</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Teks Badge Atas
                      </label>
                      <input
                        type="text"
                        value={homeProfileForm.aboutBadge}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutBadge: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Judul Utama
                      </label>
                      <input
                        type="text"
                        value={homeProfileForm.aboutTitle}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutTitle: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Paragraf Deskripsi Profil Sekolah
                    </label>
                    <textarea
                      rows={4}
                      value={homeProfileForm.aboutDescription}
                      onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutDescription: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 leading-relaxed focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* 2 Poin Unggulan */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-800 block">Poin Unggulan 1</span>
                      <input
                        type="text"
                        placeholder="Judul Poin 1"
                        value={homeProfileForm.aboutPoint1Title}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutPoint1Title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        placeholder="Deskripsi Poin 1"
                        value={homeProfileForm.aboutPoint1Desc}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutPoint1Desc: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600"
                      />
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-800 block">Poin Unggulan 2</span>
                      <input
                        type="text"
                        placeholder="Judul Poin 2"
                        value={homeProfileForm.aboutPoint2Title}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutPoint2Title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        placeholder="Deskripsi Poin 2"
                        value={homeProfileForm.aboutPoint2Desc}
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, aboutPoint2Desc: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600"
                      />
                    </div>
                  </div>

                  {/* Slogan / Motto */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Slogan / Motto Sekolah (Di Bawah Logo)
                    </label>
                    <input
                      type="text"
                      value={homeProfileForm.schoolMotto}
                      onChange={(e) => setHomeProfileForm({ ...homeProfileForm, schoolMotto: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-blue-700 font-bold focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Kontak & Lokasi Sekolah (Footer Info) */}
                  <div className="pt-3 border-t border-slate-100 space-y-4">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                      Informasi Kontak & Lokasi Sekolah (Footer)
                    </span>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Alamat Lengkap Sekolah
                      </label>
                      <input
                        type="text"
                        value={homeProfileForm.schoolAddress || ''}
                        placeholder="Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310"
                        onChange={(e) => setHomeProfileForm({ ...homeProfileForm, schoolAddress: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Nomor Telepon
                        </label>
                        <input
                          type="text"
                          value={homeProfileForm.schoolPhone || ''}
                          placeholder="(0251) 7533459"
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, schoolPhone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Email Resmi Sekolah
                        </label>
                        <input
                          type="email"
                          value={homeProfileForm.schoolEmail || ''}
                          placeholder="K1.atssmk@gmail.com"
                          onChange={(e) => setHomeProfileForm({ ...homeProfileForm, schoolEmail: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                </motion.div>

                {/* Bottom Floating Save Button */}
                <div className="pt-2 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Seluruh Pengaturan Beranda</span>
                  </motion.button>
                </div>

              </form>
            </motion.div>
          )}

          {/* TAB 2: KELOLA OSIS */}
          {activeTab === 'osis' && (
            <motion.div 
              key="osis"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-6xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-black text-2xl text-slate-900">
                    Kelola Pengurus OSIS
                  </h1>
                  <p className="text-xs text-slate-500">
                    Tambah, ubah data pengurus, dan upload foto anggota OSIS.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openAddMemberModal('osis')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all self-start"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Pengurus OSIS</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {osisList.map((member) => (
                  <motion.div 
                    key={member.id} 
                    whileHover={{ y: -5 }}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg flex flex-col justify-between transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={member.foto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.nama)}&background=e0effe&color=0284c7`}
                        alt={member.nama}
                        className="w-14 h-14 rounded-xl object-cover object-[center_25%] border border-slate-200 shrink-0 bg-slate-100"
                      />
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-slate-900 text-sm leading-snug truncate">{member.nama}</h4>
                        <span className="inline-block text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md mt-1 truncate max-w-full">
                          {member.jabatan}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditMemberModal('osis', member)}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus ${member.nama}?`)) {
                            deleteOsis(member.id);
                            triggerToast(`${member.nama} dihapus.`);
                          }
                        }}
                        className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: KELOLA MPK (HIJAU GRADIENT) */}
          {activeTab === 'mpk' && (
            <motion.div 
              key="mpk"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-6xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-black text-2xl text-slate-900">
                    Kelola Pengurus MPK
                  </h1>
                  <p className="text-xs text-slate-500">
                    Tambah, ubah data dan upload foto anggota dewan MPK.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openAddMemberModal('mpk')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all self-start"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Anggota MPK</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mpkList.map((member) => (
                  <motion.div 
                    key={member.id} 
                    whileHover={{ y: -5 }}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300 flex flex-col justify-between transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={member.foto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.nama)}&background=d1fae5&color=059669`}
                        alt={member.nama}
                        className="w-14 h-14 rounded-xl object-cover object-[center_25%] border border-slate-200 shrink-0 bg-slate-100"
                      />
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-slate-900 text-sm leading-snug truncate">{member.nama}</h4>
                        <span className="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mt-1 truncate max-w-full">
                          {member.jabatan}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditMemberModal('mpk', member)}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus ${member.nama}?`)) {
                            deleteMpk(member.id);
                            triggerToast(`${member.nama} dihapus.`);
                          }
                        }}
                        className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: KELOLA PKS (MERAH GRADIENT) */}
          {activeTab === 'pks' && (
            <motion.div 
              key="pks"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-6xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-black text-2xl text-slate-900">
                    Kelola Personel PKS
                  </h1>
                  <p className="text-xs text-slate-500">
                    Tambah, ubah data dan upload foto personel korps PKS.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openAddMemberModal('pks')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition-all self-start"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Personel PKS</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pksList.map((member) => (
                  <motion.div 
                    key={member.id} 
                    whileHover={{ y: -5 }}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-rose-300 flex flex-col justify-between transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={member.foto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.nama)}&background=ffe4e6&color=e11d48`}
                        alt={member.nama}
                        className="w-14 h-14 rounded-xl object-cover object-[center_25%] border border-slate-200 shrink-0 bg-slate-100"
                      />
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-slate-900 text-sm leading-snug truncate">{member.nama}</h4>
                        <span className="inline-block text-[11px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md mt-1 truncate max-w-full">
                          {member.jabatan}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditMemberModal('pks', member)}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus ${member.nama}?`)) {
                            deletePks(member.id);
                            triggerToast(`${member.nama} dihapus.`);
                          }
                        }}
                        className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 5: KELOLA ASPIRASI */}
          {activeTab === 'aspirasi' && (
            <motion.div 
              key="aspirasi"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-6xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-black text-2xl text-slate-900">
                    Kelola Aspirasi Siswa
                  </h1>
                  <p className="text-xs text-slate-500">
                    Seluruh aspirasi yang dikirim siswa otomatis masuk ke tabel ini secara real-time.
                  </p>
                </div>
              </div>

              {/* Search */}
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari aspirasi / masalah..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-xs text-slate-900 shadow-sm"
                />
              </div>

              {/* Table with responsive horizontal scroll */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600 min-w-[640px]">
                    <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-[11px] border-b border-slate-200">
                      <tr>
                        <th className="px-4 sm:px-5 py-3.5">Waktu & Pengirim</th>
                        <th className="px-4 sm:px-5 py-3.5">Tujuan & Kategori</th>
                        <th className="px-4 sm:px-5 py-3.5">Judul & Isi Pesan</th>
                        <th className="px-4 sm:px-5 py-3.5">Status</th>
                        <th className="px-4 sm:px-5 py-3.5 text-center">Tampilkan</th>
                        <th className="px-4 sm:px-5 py-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {aspirasiList
                        .filter(a => {
                          if (!searchQuery.trim()) return true;
                          const q = searchQuery.toLowerCase();
                          return a.judul.toLowerCase().includes(q) || a.isi.toLowerCase().includes(q);
                        })
                        .map((item) => (
                          <motion.tr 
                            key={item.id} 
                            whileHover={{ backgroundColor: '#f8fafc' }}
                            className="transition-colors"
                          >
                            <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                              <div className="font-bold text-slate-900">{item.nama}</div>
                              <div className="text-[10px] text-slate-400">{item.waktu}</div>
                            </td>
                            <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                              <span className="px-2 py-0.5 rounded-md font-bold uppercase text-[10px] bg-blue-50 text-blue-700 mr-1.5">
                                {item.tujuan}
                              </span>
                              <span className="px-2 py-0.5 rounded-md font-medium text-[10px] bg-slate-100 text-slate-700">
                                {item.kategori}
                              </span>
                            </td>
                            <td className="px-4 sm:px-5 py-3.5 max-w-xs">
                              <div className="font-bold text-slate-900 mb-0.5">{item.judul}</div>
                              <p className="text-slate-600 text-xs line-clamp-2">"{item.isi}"</p>
                            </td>
                            <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                              <select
                                value={item.status}
                                onChange={(e) => {
                                  updateStatusAspirasi(item.id, e.target.value as any);
                                  triggerToast(`Status aspirasi diubah menjadi: ${e.target.value}`);
                                }}
                                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                                  item.status === 'Diterima'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                    : item.status === 'Ditindaklanjuti'
                                    ? 'bg-blue-50 text-blue-700 border-blue-300'
                                    : item.status === 'Ditolak'
                                    ? 'bg-rose-50 text-rose-700 border-rose-300'
                                    : 'bg-amber-50 text-amber-700 border-amber-300'
                                }`}
                              >
                                <option value="Menunggu">⏳ Menunggu (Review)</option>
                                <option value="Diterima">✓ Diterima</option>
                                <option value="Ditindaklanjuti">⚡ Ditindaklanjuti</option>
                                <option value="Ditolak">✕ Ditolak</option>
                              </select>
                            </td>
                            <td className="px-4 sm:px-5 py-3.5 text-center whitespace-nowrap">
                              <button
                                onClick={() => {
                                  toggleTampilAspirasi(item.id);
                                  triggerToast(item.tampil ? 'Aspirasi disembunyikan.' : 'Aspirasi ditampilkan.');
                                }}
                                className={`p-1.5 rounded-lg border transition-all ${
                                  item.tampil
                                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                    : 'bg-slate-100 text-slate-400 border-slate-200'
                                }`}
                                title={item.tampil ? 'Ditampilkan' : 'Disembunyikan'}
                              >
                                {item.tampil ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                              </button>
                            </td>
                            <td className="px-4 sm:px-5 py-3.5 text-right whitespace-nowrap">
                              <button
                                onClick={() => {
                                  if (confirm('Hapus pesan aspirasi ini?')) {
                                    deleteAspirasi(item.id);
                                    triggerToast('Pesan aspirasi dihapus.');
                                  }
                                }}
                                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: KELOLA BIDANG (UNIFIED GRID CARDS + POP-UP MODAL EDIT) */}
          {activeTab === 'bidang' && (
            <motion.div 
              key="bidang"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-7xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-black text-2xl text-slate-900">
                    Kelola 10 Seksi Bidang (Sekbid)
                  </h1>
                  <p className="text-xs text-slate-500">
                    Klik tombol "Edit Bidang" pada salah satu kartu untuk memunculkan pop-up formulir pengeditan.
                  </p>
                </div>

                {/* Search Box */}
                <div className="relative min-w-full sm:min-w-[260px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Cari sekbid / program kerja..."
                    value={sekbidSearch}
                    onChange={(e) => setSekbidSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-xs text-slate-900 shadow-sm"
                  />
                </div>
              </div>

              {/* UNIFIED 10 SEKBID GRID CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {sekbidList
                  .filter(s =>
                    s.nama.toLowerCase().includes(sekbidSearch.toLowerCase()) ||
                    s.judulLengkap.toLowerCase().includes(sekbidSearch.toLowerCase()) ||
                    s.deskripsi1.toLowerCase().includes(sekbidSearch.toLowerCase())
                  )
                  .map((sekbid) => (
                    <motion.div
                      key={sekbid.id}
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:border-blue-300 transition-colors flex flex-col justify-between overflow-hidden"
                    >
                      <div className="space-y-3">
                        
                        {/* Banner Image Preview */}
                        <div className="h-48 sm:h-52 -mx-5 -mt-5 mb-3 overflow-hidden bg-slate-900 relative">
                          {sekbid.foto ? (
                            <img
                              src={sekbid.foto}
                              alt={sekbid.nama}
                              className="w-full h-full object-cover object-[center_68%]"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-r from-blue-700 to-sky-500 flex items-center justify-center text-white">
                              <Layers className="w-8 h-8 opacity-80" />
                            </div>
                          )}
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-sm">
                            {sekbid.nama}
                          </div>
                        </div>

                        {/* Title */}
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">
                          {sekbid.judulLengkap}
                        </h4>

                        {/* Description */}
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {sekbid.deskripsi1}
                        </p>

                        {/* Proker Pills Preview */}
                        <div className="space-y-1 pt-1">
                          {sekbid.programKerja.slice(0, 2).map((p, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
                              <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0" />
                              <span className="truncate">{p}</span>
                            </div>
                          ))}
                          {sekbid.programKerja.length > 2 && (
                            <span className="text-[10px] text-slate-400 font-semibold block">
                              +{sekbid.programKerja.length - 2} program kerja lainnya
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Edit Button -> Triggers Popup Modal */}
                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          {sekbid.programKerja.length} Proker Terdaftar
                        </span>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openEditSekbidModal(sekbid)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold transition-all shadow-sm"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit Bidang</span>
                        </motion.button>
                      </div>

                    </motion.div>
                  ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* POP-UP MODAL: ADD / EDIT MEMBER (OSIS, MPK, PKS) */}
      <AnimatePresence>
        {isMemberModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-lg bg-white rounded-3xl p-5 sm:p-8 shadow-2xl space-y-5 my-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">
                  {editingMember ? 'Edit Data Pengurus' : `Tambah Pengurus ${modalTargetOrg.toUpperCase()}`}
                </h3>
                <button onClick={() => setIsMemberModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveMember} className="space-y-4">
                
                {/* Photo Upload Area */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Upload Foto Pengurus
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                      {formFoto ? (
                        <img src={formFoto} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, setFormFoto)}
                        className="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400 mt-1 block">JPG, PNG atau WebP (Maks 2.5MB)</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kiko Ramadhan"
                    value={formNama}
                    onChange={(e) => setFormNama(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ketua OSIS / Komandan PKS"
                    value={formJabatan}
                    onChange={(e) => setFormJabatan(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Visi (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Visi pengurus..."
                    value={formVisi}
                    onChange={(e) => setFormVisi(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Misi (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Misi pengurus..."
                    value={formMisi}
                    onChange={(e) => setFormMisi(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMemberModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-colors"
                  >
                    Simpan Data
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* POP-UP MODAL: EDIT 10 SEKBID */}
      <AnimatePresence>
        {isSekbidModalOpen && editingSekbid && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-2xl bg-white rounded-3xl p-5 sm:p-8 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto my-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="px-3 py-0.5 rounded-full bg-blue-600 text-white text-xs font-black uppercase tracking-wider shrink-0">
                    {editingSekbid.nama}
                  </span>
                  <h3 className="font-display font-bold text-sm sm:text-lg text-slate-900 truncate">
                    Edit Informasi Bidang
                  </h3>
                </div>
                <button 
                  onClick={() => setIsSekbidModalOpen(false)} 
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveSekbidModal} className="space-y-4 sm:space-y-5">
                
                {/* Photo Upload & Preview Banner */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Foto / Banner Bidang
                  </label>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="w-full sm:w-36 h-28 sm:h-24 rounded-xl bg-slate-900 overflow-hidden shrink-0 flex items-center justify-center border border-slate-300">
                      {sekbidFormFoto ? (
                        <img src={sekbidFormFoto} alt="Preview" className="w-full h-full object-cover object-[center_68%]" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1.5 w-full">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, setSekbidFormFoto)}
                        className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                      />
                      {sekbidFormFoto && (
                        <button
                          type="button"
                          onClick={() => setSekbidFormFoto('')}
                          className="text-[11px] font-semibold text-rose-600 hover:underline block"
                        >
                          Hapus Foto Banner
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Nama Lengkap */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Nama / Judul Lengkap Bidang <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={sekbidFormJudul}
                    onChange={(e) => setSekbidFormJudul(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                  />
                </div>

                {/* Deskripsi 1 */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Deskripsi Pokok Bidang <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={sekbidFormDesc1}
                    onChange={(e) => setSekbidFormDesc1(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white leading-relaxed"
                  />
                </div>

                {/* Deskripsi 2 */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Deskripsi Tambahan / Latar Belakang (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={sekbidFormDesc2}
                    onChange={(e) => setSekbidFormDesc2(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white leading-relaxed"
                  />
                </div>

                {/* Interactive Program Kerja Manager in Modal */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Daftar Program Kerja Pokok ({sekbidProkerList.length})
                  </label>

                  {/* Add Proker Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ketik program kerja baru..."
                      value={newProkerInput}
                      onChange={(e) => setNewProkerInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newProkerInput.trim()) {
                            setSekbidProkerList([...sekbidProkerList, newProkerInput.trim()]);
                            setNewProkerInput('');
                          }
                        }
                      }}
                      className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newProkerInput.trim()) {
                          setSekbidProkerList([...sekbidProkerList, newProkerInput.trim()]);
                          setNewProkerInput('');
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah
                    </button>
                  </div>

                  {/* Proker Items */}
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {sekbidProkerList.map((proker, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="flex-1 text-xs text-slate-700 font-medium truncate">{proker}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveProkerFromSekbid(idx)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Modal Actions */}
                <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsSekbidModalOpen(false)}
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-colors"
                  >
                    Batal
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan</span>
                  </motion.button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
