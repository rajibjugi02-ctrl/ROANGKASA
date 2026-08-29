-- ==============================================================================
-- DATABASE SCHEMA & INITIAL DATA: ROA SMK PENERBANGAN BOGOR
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

-- ENABLE PUBLIC ACCESS (ROW LEVEL SECURITY POLICIES)
ALTER TABLE roa_osis ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_mpk ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_pks ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_sekbid ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_aspirasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE roa_profile ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_osis" ON roa_osis FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_mpk" ON roa_mpk FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_pks" ON roa_pks FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_sekbid" ON roa_sekbid FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_aspirasi" ON roa_aspirasi FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Allow public all access on roa_profile" ON roa_profile FOR ALL USING (true) WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- SEED DATA OSIS
INSERT INTO roa_osis (id, nama, jabatan, foto, visi, misi, urutan, tag) VALUES
('osis_001', 'Kiko Ramadhan', 'Ketua OSIS', '/uploads/osis/69f3ec8c94c5b.jpg', 'Mewujudkan kepengurusan OSIS yang berintegritas, responsif terhadap kemajuan era dirgantara modern, dan solutif.', 'Mengoptimalkan potensi 10 Seksi Bidang untuk menciptakan program kerja yang berdampak nyata bagi seluruh taruna/taruni.', 1, 'Pimpinan Utama'),
('osis_002', 'Bagas Tri Apridiansyah & Adha Farhan Baleara', 'Wakil Ketua OSIS 1 & 2', '/uploads/osis/69f3ed023e013.jpg', 'Mendampingi serta mengawal sinergi koordinasi antar divisi secara solid dan presisi.', 'Membantu Ketua OSIS dalam pengawasan operasional dan implementasi program kerja berkala.', 2, 'Koordinator Internal'),
('osis_003', 'Anggita Putri Rahmawati & Mayori Cantika', 'Bendahara 1 & 2', '/uploads/osis/69f44d6b47152.jpg', 'Pengelolaan anggaran organisasi yang akuntabel, transparan, dan terencana secara profesional.', 'Mengatur arus kas kas organisasi, memfasilitasi pendanaan kegiatan sekbid, dan menyusun laporan keuangan berkala.', 3, 'Keuangan'),
('osis_004', 'Muhammad Rayn Ramadhan & Hidayani Aprillia Astiningrum', 'Sekretaris 1 & 2', '/uploads/osis/69f44e5de56a5.jpg', 'Tata kelola administrasi dan pengarsipan surat-menyurat OSIS yang tertib dan modern.', 'Menyusun notulensi rapat, proposal kegiatan, dan database dokumentasi seluruh aktivitas kepengurusan.', 4, 'Administrasi')
ON CONFLICT (id) DO UPDATE SET foto = EXCLUDED.foto, nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan;

-- SEED DATA MPK
INSERT INTO roa_mpk (id, nama, jabatan, foto, visi, misi, urutan, tag) VALUES
('mpk_001', 'Putra Rizky Pratama', 'Ketua MPK', '/uploads/mpk/69f48c0249783.jpg', 'Mewujudkan parlemen perwakilan siswa yang berwibawa, objektif, dan berorientasi pada kemajuan bersama.', 'Memimpin sidang pleno serta mengawasi realisasi program kerja OSIS secara transparan.', 1, 'Presidium Sidang'),
('mpk_002', 'Danish Azri Adityono & M. Syahdan Febriyantara', 'Wakil Ketua MPK 1 & 2', '/uploads/mpk/69f48cde0665f.jpg', 'Menguatkan jejaring perwakilan aspirasi dari seluruh tingkatan kelas.', 'Menjembatani musyawarah siswa dan mengawal rekomendasi kebijakan taruna.', 2, 'Wakil Presidium'),
('mpk_003', 'Rifa Tri Cahya & Haura Maughny Shaliha S', 'Bendahara 1 & 2', '/uploads/mpk/69f48d7864694.jpg', 'Manajemen anggaran pengawasan dan evaluasi yang transparan.', 'Mendokumentasikan dan mengelola logistik sidang kerja perwakilan siswa.', 3, 'Keuangan MPK'),
('mpk_004', 'Rahma Talitha Puteri', 'Sekretaris MPK', '/uploads/mpk/69fc567db256f.jpg', 'Tertib administrasi risalah sidang dan rekapitulasi aspirasi komprehensif.', 'Mencatat ketetapan sidang musyawarah siswa dan menyusun laporan evaluasi OSIS.', 4, 'Administrasi MPK'),
('mpk_005', 'Adhitya Galuh Hermawan, Ardene Tito Atreyu, Giani Eka Lestari, Jovan Pramuditya, Mega Diva Aulia, Muhammad Dafa Triaji, Raden Damar Firdausyah Putra Ridwan', 'Anggota Perwakilan Tingkat 1 (Kelas X)', '/uploads/mpk/69fc4ca71820b.jpg', 'Menghimpun dinamika serta aspirasi taruna tingkat awal secara intensif.', 'Mewakili suara taruna baru dalam forum musyawarah perwakilan kelas.', 5, 'Komisi Tingkat 1'),
('mpk_006', 'Adila Luvita Ningrum, Citra Kusuma Wardhani, Muhammad Diki Ramadhani Saputro, Muhammad Ridho Arofah', 'Anggota Perwakilan Tingkat 2 (Kelas XI)', '/uploads/mpk/69fc4d251caa3.jpg', 'Menjaga kesinambungan evaluasi program dan pengawasan implementasi kegiatan lapangan.', 'Melakukan pendampingan dan evaluasi kritis terhadap kegiatan siswa.', 6, 'Komisi Tingkat 2')
ON CONFLICT (id) DO UPDATE SET foto = EXCLUDED.foto, nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan;

-- SEED DATA PKS
INSERT INTO roa_pks (id, nama, jabatan, foto, visi, misi, urutan, tag) VALUES
('pks_001', 'Satria Yuko Bagaskara & Muhammad Raja Herlambang', 'Komandan & Wakil Komandan PKS', '/uploads/pks/69f4535d90b40.jpg', 'Menjadikan PKS sebagai garda terdepan penegak disiplin, kehormatan dan kebanggaan taruna.', 'Memimpin pengamanan apel harian, upacara bendera, dan patroli lingkungan sekolah.', 1, 'Komando Utama'),
('pks_002', 'Muhammad Afif Al Ihsan & Achmad Azzam Al Mudzacky', 'Koordinator & Wakil Koordinator Lapangan', '/uploads/pks/69f453f9d7036.jpg', 'Pengorganisasian plot keamanan dan ketertiban harian yang sistematis.', 'Mengatur penempatan personel patroli di titik-titik vital sekolah.', 2, 'Operasional Lapangan'),
('pks_003', 'Chelsea Nurfadila Amran, Aurantiasya Naura Shafana & Fellsya Love Qia', 'Bendahara 1, 2 & 3', '/uploads/pks/69f457b5779ac.jpg', 'Manajemen perbekalan dan operasional perlengkapan ketertiban taruna.', 'Mengelola logistik perlengkapan patroli dan kas internal kesatuan PKS.', 3, 'Logistik & Kas'),
('pks_004', 'Ni Putu Ayu Nasya D.K, Fanezha Putri Clara & Nikeysha Aurellia Shaki', 'Sekretaris 1, 2 & 3', '/uploads/pks/69f458ad6d700.jpg', 'Pengarsipan catatan kedisiplinan dan absensi patroli yang rapi.', 'Merekapitulasi data pelanggaran tata tertib dan jadwal jaga harian anggota.', 4, 'Administrasi PKS'),
('pks_005', 'Mahdan Zakka Hafiyyan, Dzaki Waldan Falah, Maulana Satria Wicaksana, Azriel El Sabiil Soeherman, Sopian Adriansah, Shacka Ridhoaji Prakoso, M. Zahran Rasyad Ayyash & Yudhistira Restu Alfitra', 'Divisi Penegak Ketertiban (Algojo / Satgas)', '/uploads/pks/69f47230773bd.jpg', 'Ketegasan dan kepatuhan mutlak terhadap aturan tata tertib taruna dirgantara.', 'Melaksanakan razia kerapian atribut seragam, keterlambatan, dan pencegahan pelanggaran.', 5, 'Satgas Ketertiban'),
('pks_006', 'Bagus Satrio S., Fadli Sobar, Amirul Haq & Khairul Azri Putra Ervian', 'Divisi Pembinaan Mental & Rohani', '/uploads/pks/69f47294119eb.jpg', 'Membangun karakter taruna yang taat ibadah dan berakhlak terpuji.', 'Mengkoordinasikan ketertiban ibadah bersama, shalat berjamaah, dan kegiatan keagamaan.', 6, 'Pembinaan Rohani')
ON CONFLICT (id) DO UPDATE SET foto = EXCLUDED.foto, nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan;

-- SEED DATA PROFIL SEKOLAH
INSERT INTO roa_profile (id, stats_taruna_value, stats_taruna_label, stats_taruna_desc, stats_sekbid_value, stats_sekbid_desc, stats_pilar_value, stats_pilar_desc, about_badge, about_title, about_description, about_point1_title, about_point1_desc, about_point2_title, about_point2_desc, school_motto, school_address, school_phone, school_email)
VALUES (1, '1.200+', 'Taruna & Taruni', 'Siswa SMK Penerbangan', '10 Sekbid', 'Bidang Pembinaan Terpadu', '3 Pilar', 'OSIS, MPK & PKS Sinergis', 'Mengenal Sekolah', 'Tentang SMK Penerbangan Bogor', 'SMK Penerbangan Bogor adalah wadah untuk siswa-siswi yang memiliki cita-cita tinggi dalam dunia kedirgantaraan.', 'Standar Kedirgantaraan', 'Berbasis kompetensi teknologi pesawat udara teruji.', 'Disiplin & Tangguh', 'Membentuk watak kepemimpinan dan jiwa korsa yang kuat.', 'Disiplin • Tangguh • Profesional', 'Jl. Raya Semplak Km.9 Atang Sendjaja -Bogor Jawa Barat 16310', '(0251) 7533459', 'K1.atssmk@gmail.com')
ON CONFLICT (id) DO UPDATE SET school_address = EXCLUDED.school_address, school_phone = EXCLUDED.school_phone, school_email = EXCLUDED.school_email;
