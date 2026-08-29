-- ==============================================================================
-- DATABASE SCHEMA: RADAR ORGANISASI DAN ASPIRASI (ROA) - SMK PENERBANGAN BOGOR
-- Salin dan jalankan seluruh script ini di Supabase SQL Editor (supabase.com)
-- ==============================================================================

-- 1. TABEL PENGURUS OSIS
CREATE TABLE IF NOT EXISTS roa_osis (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  jabatan TEXT NOT NULL,
  foto TEXT DEFAULT '',
  visi TEXT DEFAULT '',
  misi TEXT DEFAULT '',
  urutan INT DEFAULT 1,
  tag TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TABEL PENGURUS MPK
CREATE TABLE IF NOT EXISTS roa_mpk (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  jabatan TEXT NOT NULL,
  foto TEXT DEFAULT '',
  visi TEXT DEFAULT '',
  misi TEXT DEFAULT '',
  urutan INT DEFAULT 1,
  tag TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TABEL PERSONEL PKS
CREATE TABLE IF NOT EXISTS roa_pks (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  jabatan TEXT NOT NULL,
  foto TEXT DEFAULT '',
  visi TEXT DEFAULT '',
  misi TEXT DEFAULT '',
  urutan INT DEFAULT 1,
  tag TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TABEL 10 SEKSI BIDANG (SEKBID)
CREATE TABLE IF NOT EXISTS roa_sekbid (
  id INT PRIMARY KEY,
  nama TEXT NOT NULL,
  judul_lengkap TEXT NOT NULL,
  deskripsi1 TEXT NOT NULL,
  deskripsi2 TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  program_kerja JSONB DEFAULT '[]'::JSONB,
  koordinator TEXT DEFAULT '',
  icon_name TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TABEL ASPIRASI TARUNA
CREATE TABLE IF NOT EXISTS roa_aspirasi (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL DEFAULT 'Taruna Anonim',
  kelas TEXT DEFAULT '',
  tujuan TEXT NOT NULL,
  kategori TEXT NOT NULL,
  judul TEXT NOT NULL,
  isi TEXT NOT NULL,
  waktu TEXT NOT NULL,
  tampil BOOLEAN DEFAULT TRUE,
  likes INT DEFAULT 0,
  status TEXT DEFAULT 'Diterima',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. TABEL PROFIL SEKOLAH & PENGATURAN BERANDA
CREATE TABLE IF NOT EXISTS roa_profile (
  id INT PRIMARY KEY DEFAULT 1,
  hero_image TEXT DEFAULT '',
  stats_taruna_value TEXT DEFAULT '1.200+',
  stats_taruna_label TEXT DEFAULT 'Taruna & Taruni',
  stats_taruna_desc TEXT DEFAULT 'Siswa SMK Penerbangan',
  stats_sekbid_value TEXT DEFAULT '10 Sekbid',
  stats_sekbid_desc TEXT DEFAULT 'Bidang Pembinaan Terpadu',
  stats_pilar_value TEXT DEFAULT '3 Pilar',
  stats_pilar_desc TEXT DEFAULT 'OSIS, MPK & PKS Sinergis',
  about_badge TEXT DEFAULT 'Mengenal Sekolah',
  about_title TEXT DEFAULT 'Tentang SMK Penerbangan Bogor',
  about_description TEXT DEFAULT 'SMK Penerbangan Bogor adalah wadah untuk siswa-siswi yang memiliki cita-cita tinggi dalam dunia kedirgantaraan.',
  about_point1_title TEXT DEFAULT 'Standar Kedirgantaraan',
  about_point1_desc TEXT DEFAULT 'Berbasis kompetensi teknologi pesawat udara teruji.',
  about_point2_title TEXT DEFAULT 'Disiplin & Tangguh',
  about_point2_desc TEXT DEFAULT 'Membentuk watak kepemimpinan dan jiwa korsa yang kuat.',
  school_motto TEXT DEFAULT 'Disiplin • Tangguh • Profesional',
  school_address TEXT DEFAULT 'Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310',
  school_phone TEXT DEFAULT '(0251) 7533459',
  school_email TEXT DEFAULT 'K1.atssmk@gmail.com',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert row default untuk roa_profile
INSERT INTO roa_profile (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- ENABLE PUBLIC ACCESS (ROW LEVEL SECURITY POLICIES)
ALTER TABLE roa_osis ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_mpk ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_pks ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_sekbid ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_aspirasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public all access on roa_osis" ON roa_osis FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on roa_mpk" ON roa_mpk FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on roa_pks" ON roa_pks FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on roa_sekbid" ON roa_sekbid FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on roa_aspirasi" ON roa_aspirasi FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on roa_profile" ON roa_profile FOR ALL USING (true) WITH CHECK (true);
