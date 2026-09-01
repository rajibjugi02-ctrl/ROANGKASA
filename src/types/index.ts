export type TargetOrg = 'osis' | 'mpk' | 'pks' | 'semua';
export type AspirasiKategori = 'Kritik' | 'Saran' | 'Fasilitas' | 'Kegiatan' | 'Lainnya';

export interface Aspirasi {
  id: string;
  nama: string;
  kelas?: string;
  tujuan: 'osis' | 'mpk' | 'pks';
  kategori: AspirasiKategori;
  judul: string;
  isi: string;
  waktu: string;
  tampil: boolean;
  likes: number;
  status: 'Menunggu' | 'Diterima' | 'Diproses' | 'Ditindaklanjuti' | 'Ditolak';
}

export interface Anggota {
  id: string;
  nama: string;
  jabatan: string;
  foto?: string;
  visi?: string;
  misi?: string;
  urutan: number;
  tag?: string;
}

export interface SekbidData {
  id: number;
  nama: string;
  judulLengkap: string;
  deskripsi1: string;
  deskripsi2: string;
  foto?: string;
  programKerja: string[];
  koordinator?: string;
  iconName?: string;
}

export interface VisiMisi {
  organisasi: 'osis' | 'mpk' | 'pks' | 'sekolah';
  judul: string;
  visi: string;
  misi: string[];
  motto?: string;
}

export interface SchoolProfile {
  heroImage?: string;
  statsTarunaValue: string;
  statsTarunaLabel: string;
  statsTarunaDesc: string;
  statsSekbidValue: string;
  statsSekbidDesc: string;
  statsPilarValue: string;
  statsPilarDesc: string;
  aboutBadge: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutPoint1Title: string;
  aboutPoint1Desc: string;
  aboutPoint2Title: string;
  aboutPoint2Desc: string;
  schoolMotto: string;
  schoolAddress?: string;
  schoolPhone?: string;
  schoolEmail?: string;
}
