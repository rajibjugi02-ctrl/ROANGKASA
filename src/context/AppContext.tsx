import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Anggota, SekbidData, Aspirasi, AspirasiKategori, SchoolProfile } from '../types';
import { 
  OSIS_ANGGOTA as INITIAL_OSIS, 
  MPK_ANGGOTA as INITIAL_MPK, 
  PKS_ANGGOTA as INITIAL_PKS, 
  SEKBID_DATA as INITIAL_SEKBID, 
  INITIAL_ASPIRASI 
} from '../data/mockData';

const INITIAL_SCHOOL_PROFILE: SchoolProfile = {
  statsTarunaValue: '1.200+',
  statsTarunaLabel: 'Taruna & Taruni',
  statsTarunaDesc: 'Siswa SMK Penerbangan',
  statsSekbidValue: '10 Sekbid',
  statsSekbidDesc: 'Bidang Pembinaan Terpadu',
  statsPilarValue: '3 Pilar',
  statsPilarDesc: 'OSIS, MPK & PKS Sinergis',
  aboutBadge: 'Mengenal Sekolah',
  aboutTitle: 'Tentang SMK Penerbangan Bogor',
  aboutDescription: 'SMK Penerbangan Bogor adalah wadah untuk siswa-siswi yang memiliki cita-cita tinggi dalam dunia kedirgantaraan. Sekolah ini membekali siswa dengan ilmu teknologi penerbangan, membentuk karakter disiplin, tangguh, dan profesional, serta mewadahi aspirasi dan kolaborasi antar siswa.',
  aboutPoint1Title: 'Standar Kedirgantaraan',
  aboutPoint1Desc: 'Berbasis kompetensi teknologi pesawat udara teruji.',
  aboutPoint2Title: 'Disiplin & Tangguh',
  aboutPoint2Desc: 'Membentuk watak kepemimpinan dan jiwa korsa yang kuat.',
  schoolMotto: 'Disiplin • Tangguh • Profesional',
  schoolAddress: 'Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310',
  schoolPhone: '(0251) 7533459',
  schoolEmail: 'K1.atssmk@gmail.com',
};

interface AppContextType {
  // OSIS
  osisList: Anggota[];
  addOsis: (data: Omit<Anggota, 'id' | 'urutan'>) => void;
  updateOsis: (id: string, data: Partial<Anggota>) => void;
  deleteOsis: (id: string) => void;

  // MPK
  mpkList: Anggota[];
  addMpk: (data: Omit<Anggota, 'id' | 'urutan'>) => void;
  updateMpk: (id: string, data: Partial<Anggota>) => void;
  deleteMpk: (id: string) => void;

  // PKS
  pksList: Anggota[];
  addPks: (data: Omit<Anggota, 'id' | 'urutan'>) => void;
  updatePks: (id: string, data: Partial<Anggota>) => void;
  deletePks: (id: string) => void;

  // Sekbid (1-10)
  sekbidList: SekbidData[];
  updateSekbid: (id: number, data: Partial<SekbidData>) => void;

  // School Profile & Homepage Settings
  schoolProfile: SchoolProfile;
  updateSchoolProfile: (data: Partial<SchoolProfile>) => void;

  // Aspirasi
  aspirasiList: Aspirasi[];
  addAspirasi: (data: {
    tujuan: 'osis' | 'mpk' | 'pks';
    kategori: AspirasiKategori;
    judul: string;
    isi: string;
    nama?: string;
  }) => Aspirasi;
  toggleTampilAspirasi: (id: string) => void;
  deleteAspirasi: (id: string) => void;
  updateStatusAspirasi: (id: string, status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti') => void;
  toggleLikeAspirasi: (id: string) => void;
  userLikedIds: string[];

  // Global Reset
  resetAllData: () => void;
}

const STORAGE_KEYS = {
  OSIS: 'roa_clean_osis',
  MPK: 'roa_clean_mpk',
  PKS: 'roa_clean_pks',
  SEKBID: 'roa_clean_sekbid',
  ASPIRASI: 'roa_clean_aspirasi',
  LIKES: 'roa_clean_user_likes',
  SCHOOL_PROFILE: 'roa_clean_school_profile',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper for bulletproof LocalStorage retrieval
const getSafeStorage = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch (e) {
    console.warn(`LocalStorage read error for ${key}, resetting to fallback.`, e);
    return fallback;
  }
};

// Helper for bulletproof LocalStorage saving
const setSafeStorage = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`LocalStorage write error for ${key} (Quota Exceeded):`, e);
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // OSIS
  const [osisList, setOsisList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.OSIS, INITIAL_OSIS)
  );

  // MPK
  const [mpkList, setMpkList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.MPK, INITIAL_MPK)
  );

  // PKS
  const [pksList, setPksList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.PKS, INITIAL_PKS)
  );

  // Sekbid
  const [sekbidList, setSekbidList] = useState<SekbidData[]>(() => 
    getSafeStorage(STORAGE_KEYS.SEKBID, INITIAL_SEKBID)
  );

  // School Profile
  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(() => 
    getSafeStorage(STORAGE_KEYS.SCHOOL_PROFILE, INITIAL_SCHOOL_PROFILE)
  );

  // Aspirasi
  const [aspirasiList, setAspirasiList] = useState<Aspirasi[]>(() => 
    getSafeStorage(STORAGE_KEYS.ASPIRASI, INITIAL_ASPIRASI)
  );

  const [userLikedIds, setUserLikedIds] = useState<string[]>(() => 
    getSafeStorage(STORAGE_KEYS.LIKES, [])
  );

  // Sync to localStorage safely
  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.OSIS, osisList);
  }, [osisList]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.MPK, mpkList);
  }, [mpkList]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.PKS, pksList);
  }, [pksList]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.SEKBID, sekbidList);
  }, [sekbidList]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.ASPIRASI, aspirasiList);
  }, [aspirasiList]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.LIKES, userLikedIds);
  }, [userLikedIds]);

  useEffect(() => {
    setSafeStorage(STORAGE_KEYS.SCHOOL_PROFILE, schoolProfile);
  }, [schoolProfile]);

  // Actions for OSIS
  const addOsis = (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `osis-${Date.now()}`,
      urutan: osisList.length + 1,
    };
    setOsisList(prev => [...prev, newMember]);
  };

  const updateOsis = (id: string, data: Partial<Anggota>) => {
    setOsisList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const deleteOsis = (id: string) => {
    setOsisList(prev => prev.filter(m => m.id !== id));
  };

  // Actions for MPK
  const addMpk = (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `mpk-${Date.now()}`,
      urutan: mpkList.length + 1,
    };
    setMpkList(prev => [...prev, newMember]);
  };

  const updateMpk = (id: string, data: Partial<Anggota>) => {
    setMpkList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const deleteMpk = (id: string) => {
    setMpkList(prev => prev.filter(m => m.id !== id));
  };

  // Actions for PKS
  const addPks = (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `pks-${Date.now()}`,
      urutan: pksList.length + 1,
    };
    setPksList(prev => [...prev, newMember]);
  };

  const updatePks = (id: string, data: Partial<Anggota>) => {
    setPksList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const deletePks = (id: string) => {
    setPksList(prev => prev.filter(m => m.id !== id));
  };

  // Actions for Sekbid
  const updateSekbid = (id: number, data: Partial<SekbidData>) => {
    setSekbidList(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };

  // Actions for School Profile
  const updateSchoolProfile = (data: Partial<SchoolProfile>) => {
    setSchoolProfile(prev => ({ ...prev, ...data }));
  };

  // Actions for Aspirasi
  const addAspirasi = (data: {
    tujuan: 'osis' | 'mpk' | 'pks';
    kategori: AspirasiKategori;
    judul: string;
    isi: string;
    nama?: string;
  }): Aspirasi => {
    const newAspirasi: Aspirasi = {
      id: `asp-${Date.now()}`,
      nama: data.nama || 'Taruna Anonim',
      tujuan: data.tujuan,
      kategori: data.kategori,
      judul: data.judul,
      isi: data.isi,
      waktu: 'Baru saja',
      tampil: true,
      likes: 0,
      status: 'Diterima',
    };
    setAspirasiList(prev => [newAspirasi, ...prev]);
    return newAspirasi;
  };

  const toggleTampilAspirasi = (id: string) => {
    setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, tampil: !a.tampil } : a));
  };

  const deleteAspirasi = (id: string) => {
    setAspirasiList(prev => prev.filter(a => a.id !== id));
  };

  const updateStatusAspirasi = (id: string, status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti') => {
    setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const toggleLikeAspirasi = (id: string) => {
    const isLiked = userLikedIds.includes(id);
    if (isLiked) {
      setUserLikedIds(prev => prev.filter(i => i !== id));
      setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, likes: Math.max(0, a.likes - 1) } : a));
    } else {
      setUserLikedIds(prev => [...prev, id]);
      setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, likes: a.likes + 1 } : a));
    }
  };

  const resetAllData = () => {
    setOsisList(INITIAL_OSIS);
    setMpkList(INITIAL_MPK);
    setPksList(INITIAL_PKS);
    setSekbidList(INITIAL_SEKBID);
    setSchoolProfile(INITIAL_SCHOOL_PROFILE);
    setAspirasiList(INITIAL_ASPIRASI);
    setUserLikedIds([]);
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  };

  return (
    <AppContext.Provider
      value={{
        osisList, addOsis, updateOsis, deleteOsis,
        mpkList, addMpk, updateMpk, deleteMpk,
        pksList, addPks, updatePks, deletePks,
        sekbidList, updateSekbid,
        schoolProfile, updateSchoolProfile,
        aspirasiList, addAspirasi, toggleTampilAspirasi, deleteAspirasi, updateStatusAspirasi, toggleLikeAspirasi, userLikedIds,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
