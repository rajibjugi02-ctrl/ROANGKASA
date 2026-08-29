import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Aspirasi, AspirasiKategori } from '../types';
import { INITIAL_ASPIRASI } from '../data/mockData';

interface AspirasiContextType {
  aspirasiList: Aspirasi[];
  addAspirasi: (data: {
    nama: string;
    kelas?: string;
    tujuan: 'osis' | 'mpk' | 'pks';
    kategori: AspirasiKategori;
    judul: string;
    isi: string;
  }) => boolean;
  toggleLike: (id: string) => void;
  userLikedIds: string[];
  toggleTampil: (id: string) => void;
  deleteAspirasi: (id: string) => void;
  updateStatus: (id: string, status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti') => void;
  resetToDefault: () => void;
}

const STORAGE_KEY = 'roa_smkpenerbangan_aspirasi';
const LIKES_STORAGE_KEY = 'roa_smkpenerbangan_user_likes';

const AspirasiContext = createContext<AspirasiContextType | undefined>(undefined);

export const AspirasiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [aspirasiList, setAspirasiList] = useState<Aspirasi[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse aspirasi from localStorage', e);
      }
    }
    return INITIAL_ASPIRASI;
  });

  const [userLikedIds, setUserLikedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(LIKES_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse likes from localStorage', e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(aspirasiList));
  }, [aspirasiList]);

  useEffect(() => {
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(userLikedIds));
  }, [userLikedIds]);

  const addAspirasi = (data: {
    nama: string;
    kelas?: string;
    tujuan: 'osis' | 'mpk' | 'pks';
    kategori: AspirasiKategori;
    judul: string;
    isi: string;
  }): boolean => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newEntry: Aspirasi = {
      id: `asp-${Date.now()}`,
      nama: data.nama.trim() || 'Anonymous Taruna',
      kelas: data.kelas?.trim() || 'Taruna SMK Penerbangan',
      tujuan: data.tujuan,
      kategori: data.kategori,
      judul: data.judul.trim(),
      isi: data.isi.trim(),
      waktu: formattedDate,
      tampil: true,
      likes: 1,
      status: 'Diterima'
    };

    setAspirasiList(prev => [newEntry, ...prev]);
    return true;
  };

  const toggleLike = (id: string) => {
    const isLiked = userLikedIds.includes(id);
    if (isLiked) {
      setUserLikedIds(prev => prev.filter(item => item !== id));
      setAspirasiList(prev =>
        prev.map(item =>
          item.id === id ? { ...item, likes: Math.max(0, item.likes - 1) } : item
        )
      );
    } else {
      setUserLikedIds(prev => [...prev, id]);
      setAspirasiList(prev =>
        prev.map(item =>
          item.id === id ? { ...item, likes: item.likes + 1 } : item
        )
      );
    }
  };

  const toggleTampil = (id: string) => {
    setAspirasiList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, tampil: !item.tampil } : item
      )
    );
  };

  const deleteAspirasi = (id: string) => {
    setAspirasiList(prev => prev.filter(item => item.id !== id));
  };

  const updateStatus = (id: string, status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti') => {
    setAspirasiList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const resetToDefault = () => {
    setAspirasiList(INITIAL_ASPIRASI);
    setUserLikedIds([]);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LIKES_STORAGE_KEY);
  };

  return (
    <AspirasiContext.Provider
      value={{
        aspirasiList,
        addAspirasi,
        toggleLike,
        userLikedIds,
        toggleTampil,
        deleteAspirasi,
        updateStatus,
        resetToDefault
      }}
    >
      {children}
    </AspirasiContext.Provider>
  );
};

export const useAspirasi = () => {
  const context = useContext(AspirasiContext);
  if (!context) {
    throw new Error('useAspirasi must be used within an AspirasiProvider');
  }
  return context;
};
