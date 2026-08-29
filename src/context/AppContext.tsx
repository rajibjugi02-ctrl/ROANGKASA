import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Anggota, SekbidData, Aspirasi, AspirasiKategori, SchoolProfile } from '../types';
import { 
  OSIS_ANGGOTA as INITIAL_OSIS, 
  MPK_ANGGOTA as INITIAL_MPK, 
  PKS_ANGGOTA as INITIAL_PKS, 
  SEKBID_DATA as INITIAL_SEKBID, 
  INITIAL_ASPIRASI 
} from '../data/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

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
  // Cloud Database Status
  isCloudConnected: boolean;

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

// Safe LocalStorage helpers
const getSafeStorage = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch (e) {
    return fallback;
  }
};

const setSafeStorage = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`LocalStorage write error for ${key}:`, e);
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isCloudConnected = isSupabaseConfigured;

  // 1. STATE INITIALIZATION
  const [osisList, setOsisList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.OSIS, INITIAL_OSIS)
  );

  const [mpkList, setMpkList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.MPK, INITIAL_MPK)
  );

  const [pksList, setPksList] = useState<Anggota[]>(() => 
    getSafeStorage(STORAGE_KEYS.PKS, INITIAL_PKS)
  );

  const [sekbidList, setSekbidList] = useState<SekbidData[]>(() => 
    getSafeStorage(STORAGE_KEYS.SEKBID, INITIAL_SEKBID)
  );

  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(() => 
    getSafeStorage(STORAGE_KEYS.SCHOOL_PROFILE, INITIAL_SCHOOL_PROFILE)
  );

  const [aspirasiList, setAspirasiList] = useState<Aspirasi[]>(() => 
    getSafeStorage(STORAGE_KEYS.ASPIRASI, INITIAL_ASPIRASI)
  );

  const [userLikedIds, setUserLikedIds] = useState<string[]>(() => 
    getSafeStorage(STORAGE_KEYS.LIKES, [])
  );

  // 2. SUPABASE REALTIME FETCH & SYNC
  const fetchCloudData = useCallback(async () => {
    if (!supabase || !isSupabaseConfigured) return;

    try {
      // Fetch OSIS
      const { data: osisData } = await supabase.from('roa_osis').select('*').order('urutan', { ascending: true });
      if (osisData && osisData.length > 0) {
        setOsisList(osisData as Anggota[]);
      } else if (osisData && osisData.length === 0) {
        // Seed initial OSIS data to cloud
        await supabase.from('roa_osis').insert(INITIAL_OSIS);
      }

      // Fetch MPK
      const { data: mpkData } = await supabase.from('roa_mpk').select('*').order('urutan', { ascending: true });
      if (mpkData && mpkData.length > 0) {
        setMpkList(mpkData as Anggota[]);
      } else if (mpkData && mpkData.length === 0) {
        await supabase.from('roa_mpk').insert(INITIAL_MPK);
      }

      // Fetch PKS
      const { data: pksData } = await supabase.from('roa_pks').select('*').order('urutan', { ascending: true });
      if (pksData && pksData.length > 0) {
        setPksList(pksData as Anggota[]);
      } else if (pksData && pksData.length === 0) {
        await supabase.from('roa_pks').insert(INITIAL_PKS);
      }

      // Fetch Sekbid
      const { data: sekbidData } = await supabase.from('roa_sekbid').select('*').order('id', { ascending: true });
      if (sekbidData && sekbidData.length > 0) {
        const formatted = sekbidData.map(s => ({
          id: s.id,
          nama: s.nama,
          judulLengkap: s.judul_lengkap,
          deskripsi1: s.deskripsi1,
          deskripsi2: s.deskripsi2 || '',
          foto: s.foto || '',
          programKerja: Array.isArray(s.program_kerja) ? s.program_kerja : [],
          koordinator: s.koordinator || '',
          iconName: s.icon_name || '',
        }));
        setSekbidList(formatted);
      } else if (sekbidData && sekbidData.length === 0) {
        const payload = INITIAL_SEKBID.map(s => ({
          id: s.id,
          nama: s.nama,
          judul_lengkap: s.judulLengkap,
          deskripsi1: s.deskripsi1,
          deskripsi2: s.deskripsi2 || '',
          foto: s.foto || '',
          program_kerja: s.programKerja,
          koordinator: s.koordinator || '',
        }));
        await supabase.from('roa_sekbid').insert(payload);
      }

      // Fetch Aspirasi
      const { data: aspirasiData } = await supabase.from('roa_aspirasi').select('*').order('created_at', { ascending: false });
      if (aspirasiData && aspirasiData.length > 0) {
        setAspirasiList(aspirasiData as Aspirasi[]);
      } else if (aspirasiData && aspirasiData.length === 0) {
        await supabase.from('roa_aspirasi').insert(INITIAL_ASPIRASI);
      }

      // Fetch Profile
      const { data: profileData } = await supabase.from('roa_profile').select('*').eq('id', 1).single();
      if (profileData) {
        setSchoolProfile({
          heroImage: profileData.hero_image,
          statsTarunaValue: profileData.stats_taruna_value || '1.200+',
          statsTarunaLabel: profileData.stats_taruna_label || 'Taruna & Taruni',
          statsTarunaDesc: profileData.stats_taruna_desc || 'Siswa SMK Penerbangan',
          statsSekbidValue: profileData.stats_sekbid_value || '10 Sekbid',
          statsSekbidDesc: profileData.stats_sekbid_desc || 'Bidang Pembinaan Terpadu',
          statsPilarValue: profileData.stats_pilar_value || '3 Pilar',
          statsPilarDesc: profileData.stats_pilar_desc || 'OSIS, MPK & PKS Sinergis',
          aboutBadge: profileData.about_badge || 'Mengenal Sekolah',
          aboutTitle: profileData.about_title || 'Tentang SMK Penerbangan Bogor',
          aboutDescription: profileData.about_description || INITIAL_SCHOOL_PROFILE.aboutDescription,
          aboutPoint1Title: profileData.about_point1_title || 'Standar Kedirgantaraan',
          aboutPoint1Desc: profileData.about_point1_desc || 'Berbasis kompetensi teknologi pesawat udara teruji.',
          aboutPoint2Title: profileData.about_point2_title || 'Disiplin & Tangguh',
          aboutPoint2Desc: profileData.about_point2_desc || 'Membentuk watak kepemimpinan dan jiwa korsa yang kuat.',
          schoolMotto: profileData.school_motto || 'Disiplin • Tangguh • Profesional',
          schoolAddress: profileData.school_address || 'Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310',
          schoolPhone: profileData.school_phone || '(0251) 7533459',
          schoolEmail: profileData.school_email || 'K1.atssmk@gmail.com',
        });
      }
    } catch (err) {
      console.warn('Supabase fetch error, using local data:', err);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      fetchCloudData();

      // Realtime subscription across all devices
      const channel = supabase.channel('roa-global-sync')
        .on('postgres_changes', { event: '*', schema: 'public' }, () => {
          fetchCloudData();
        })
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    }
  }, [fetchCloudData]);

  // Local storage backups
  useEffect(() => { setSafeStorage(STORAGE_KEYS.OSIS, osisList); }, [osisList]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.MPK, mpkList); }, [mpkList]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.PKS, pksList); }, [pksList]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.SEKBID, sekbidList); }, [sekbidList]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.ASPIRASI, aspirasiList); }, [aspirasiList]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.LIKES, userLikedIds); }, [userLikedIds]);
  useEffect(() => { setSafeStorage(STORAGE_KEYS.SCHOOL_PROFILE, schoolProfile); }, [schoolProfile]);

  // 3. ACTION HANDLERS WITH CLOUD SYNC

  // OSIS
  const addOsis = async (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `osis-${Date.now()}`,
      urutan: osisList.length + 1,
    };
    setOsisList(prev => [...prev, newMember]);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_osis').insert(newMember);
    }
  };

  const updateOsis = async (id: string, data: Partial<Anggota>) => {
    setOsisList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_osis').update(data).eq('id', id);
    }
  };

  const deleteOsis = async (id: string) => {
    setOsisList(prev => prev.filter(m => m.id !== id));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_osis').delete().eq('id', id);
    }
  };

  // MPK
  const addMpk = async (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `mpk-${Date.now()}`,
      urutan: mpkList.length + 1,
    };
    setMpkList(prev => [...prev, newMember]);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_mpk').insert(newMember);
    }
  };

  const updateMpk = async (id: string, data: Partial<Anggota>) => {
    setMpkList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_mpk').update(data).eq('id', id);
    }
  };

  const deleteMpk = async (id: string) => {
    setMpkList(prev => prev.filter(m => m.id !== id));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_mpk').delete().eq('id', id);
    }
  };

  // PKS
  const addPks = async (data: Omit<Anggota, 'id' | 'urutan'>) => {
    const newMember: Anggota = {
      ...data,
      id: `pks-${Date.now()}`,
      urutan: pksList.length + 1,
    };
    setPksList(prev => [...prev, newMember]);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_pks').insert(newMember);
    }
  };

  const updatePks = async (id: string, data: Partial<Anggota>) => {
    setPksList(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_pks').update(data).eq('id', id);
    }
  };

  const deletePks = async (id: string) => {
    setPksList(prev => prev.filter(m => m.id !== id));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_pks').delete().eq('id', id);
    }
  };

  // Sekbid
  const updateSekbid = async (id: number, data: Partial<SekbidData>) => {
    setSekbidList(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
    if (isSupabaseConfigured && supabase) {
      const payload: any = {};
      if (data.judulLengkap !== undefined) payload.judul_lengkap = data.judulLengkap;
      if (data.deskripsi1 !== undefined) payload.deskripsi1 = data.deskripsi1;
      if (data.deskripsi2 !== undefined) payload.deskripsi2 = data.deskripsi2;
      if (data.foto !== undefined) payload.foto = data.foto;
      if (data.programKerja !== undefined) payload.program_kerja = data.programKerja;
      if (data.koordinator !== undefined) payload.koordinator = data.koordinator;
      await supabase.from('roa_sekbid').update(payload).eq('id', id);
    }
  };

  // School Profile
  const updateSchoolProfile = async (data: Partial<SchoolProfile>) => {
    setSchoolProfile(prev => ({ ...prev, ...data }));
    if (isSupabaseConfigured && supabase) {
      const payload: any = {};
      if (data.heroImage !== undefined) payload.hero_image = data.heroImage;
      if (data.statsTarunaValue !== undefined) payload.stats_taruna_value = data.statsTarunaValue;
      if (data.statsTarunaLabel !== undefined) payload.stats_taruna_label = data.statsTarunaLabel;
      if (data.statsTarunaDesc !== undefined) payload.stats_taruna_desc = data.statsTarunaDesc;
      if (data.statsSekbidValue !== undefined) payload.stats_sekbid_value = data.statsSekbidValue;
      if (data.statsSekbidDesc !== undefined) payload.stats_sekbid_desc = data.statsSekbidDesc;
      if (data.statsPilarValue !== undefined) payload.stats_pilar_value = data.statsPilarValue;
      if (data.statsPilarDesc !== undefined) payload.stats_pilar_desc = data.statsPilarDesc;
      if (data.aboutBadge !== undefined) payload.about_badge = data.aboutBadge;
      if (data.aboutTitle !== undefined) payload.about_title = data.aboutTitle;
      if (data.aboutDescription !== undefined) payload.about_description = data.aboutDescription;
      if (data.aboutPoint1Title !== undefined) payload.about_point1_title = data.aboutPoint1Title;
      if (data.aboutPoint1Desc !== undefined) payload.about_point1_desc = data.aboutPoint1Desc;
      if (data.aboutPoint2Title !== undefined) payload.about_point2_title = data.aboutPoint2Title;
      if (data.aboutPoint2Desc !== undefined) payload.about_point2_desc = data.aboutPoint2Desc;
      if (data.schoolMotto !== undefined) payload.school_motto = data.schoolMotto;
      if (data.schoolAddress !== undefined) payload.school_address = data.schoolAddress;
      if (data.schoolPhone !== undefined) payload.school_phone = data.schoolPhone;
      if (data.schoolEmail !== undefined) payload.school_email = data.schoolEmail;
      payload.updated_at = new Date().toISOString();
      await supabase.from('roa_profile').update(payload).eq('id', 1);
    }
  };

  // Aspirasi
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
    if (isSupabaseConfigured && supabase) {
      supabase.from('roa_aspirasi').insert(newAspirasi).then();
    }
    return newAspirasi;
  };

  const toggleTampilAspirasi = async (id: string) => {
    const target = aspirasiList.find(a => a.id === id);
    const newTampil = target ? !target.tampil : true;
    setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, tampil: newTampil } : a));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_aspirasi').update({ tampil: newTampil }).eq('id', id);
    }
  };

  const deleteAspirasi = async (id: string) => {
    setAspirasiList(prev => prev.filter(a => a.id !== id));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_aspirasi').delete().eq('id', id);
    }
  };

  const updateStatusAspirasi = async (id: string, status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti') => {
    setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_aspirasi').update({ status }).eq('id', id);
    }
  };

  const toggleLikeAspirasi = async (id: string) => {
    const isLiked = userLikedIds.includes(id);
    const target = aspirasiList.find(a => a.id === id);
    const newLikes = target ? (isLiked ? Math.max(0, target.likes - 1) : target.likes + 1) : 0;

    if (isLiked) {
      setUserLikedIds(prev => prev.filter(i => i !== id));
    } else {
      setUserLikedIds(prev => [...prev, id]);
    }
    setAspirasiList(prev => prev.map(a => a.id === id ? { ...a, likes: newLikes } : a));

    if (isSupabaseConfigured && supabase) {
      await supabase.from('roa_aspirasi').update({ likes: newLikes }).eq('id', id);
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
    localStorage.clear();
  };

  return (
    <AppContext.Provider
      value={{
        isCloudConnected,
        osisList,
        addOsis,
        updateOsis,
        deleteOsis,
        mpkList,
        addMpk,
        updateMpk,
        deleteMpk,
        pksList,
        addPks,
        updatePks,
        deletePks,
        sekbidList,
        updateSekbid,
        schoolProfile,
        updateSchoolProfile,
        aspirasiList,
        addAspirasi,
        toggleTampilAspirasi,
        deleteAspirasi,
        updateStatusAspirasi,
        toggleLikeAspirasi,
        userLikedIds,
        resetAllData,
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
