import type { Anggota, SekbidData, VisiMisi, Aspirasi } from '../types';

export const VISI_MISI_DATA: Record<string, VisiMisi> = {
  sekolah: {
    organisasi: 'sekolah',
    judul: 'SMK Penerbangan Bogor',
    motto: 'Unggul, Berkarakter, Disiplin & Siap Terbang Menuju Masa Depan Dirgantara',
    visi: 'Terwujudnya sekolah angkasa yang unggul dan rujukan dalam menghasilkan abdi yang beragama, berbangsa dan bernegara serta berilmu demi kejayaan nusantara.',
    misi: [
      'Menyelenggarakan pendidikan dan pembelajaran agama guna menghasilkan lulusan yang beriman dan bertakwa terhadap Tuhan Yang Maha Esa dan berakhlak mulia.',
      'Menyelenggarakan pendidikan dan pembelajaran kebangsaan guna menghasilkan lulusan yang cinta tanah air, cinta alam sekitar, cinta sesama dan cinta diri sendiri.',
      'Menyelenggarakan pendidikan dan pembelajaran ilmu pengetahuan dan teknologi guna menghasilkan lulusan yang cerdas intelektual, kinestetik dan estetis, cinta ilmu pengetahuan, teknologi, dan keunggulan sesuai minat dan bakat peserta didik.'
    ]
  },
  osis: {
    organisasi: 'osis',
    judul: 'Organisasi Siswa Intra Sekolah (OSIS)',
    motto: 'Progresif, Inovatif, dan Berkarakter Dirgantara',
    visi: 'Menjadikan OSIS SMK Penerbangan Bogor sebagai organisasi yang progresif, inovatif, dan menjadi teladan yang baik bagi seluruh siswa dalam hal kedisiplinan maupun kreativitas.',
    misi: [
      'Menyelenggarakan berbagai kegiatan positif yang dapat mewadahi serta mengembangkan minat dan bakat seluruh siswa.',
      'Membangun komunikasi yang harmonis dan efektif antara siswa, guru, serta pihak sekolah.',
      'Turut serta aktif dalam meningkatkan kedisiplinan dan pembentukan karakter positif di lingkungan sekolah.',
      'Meningkatkan rasa solidaritas, jiwa kepemimpinan, dan kepedulian sosial di kalangan taruna/taruni.'
    ]
  },
  mpk: {
    organisasi: 'mpk',
    judul: 'Majelis Perwakilan Kelas (MPK)',
    motto: 'Aspiratif, Transparan, Objektif & Berkeadilan',
    visi: 'Mewujudkan Majelis Perwakilan Kelas (MPK) SMK Penerbangan Bogor yang aspiratif, transparan, dan berkeadilan dalam menjalankan fungsi pengawasan dan evaluasi kinerja OSIS.',
    misi: [
      'Menampung, mengkaji, dan menyalurkan setiap aspirasi siswa secara efektif dan profesional.',
      'Melakukan pengawasan yang objektif dan konstruktif terhadap seluruh program kerja dan kebijakan OSIS.',
      'Menyelenggarakan musyawarah siswa yang demokratis, mufakat, dan berorientasi pada kemajuan sekolah.',
      'Menjadi jembatan komunikasi yang solid antara perwakilan kelas dengan jajaran pimpinan organisasi.'
    ]
  },
  pks: {
    organisasi: 'pks',
    judul: 'Patroli Keamanan Sekolah (PKS)',
    motto: 'Disiplin Tinggi, Waspada, Tegas, dan Humanis',
    visi: 'Menjadikan Patroli Keamanan Sekolah (PKS) sebagai pelopor kedisiplinan, ketertiban, dan keamanan yang tangguh di lingkungan SMK Penerbangan Bogor.',
    misi: [
      'Menegakkan setiap peraturan dan tata tertib sekolah dengan sikap yang tegas, disiplin, dan tetap humanis.',
      'Menjaga keamanan, ketertiban, dan kelancaran setiap kegiatan yang diselenggarakan oleh sekolah maupun organisasi.',
      'Menjadi contoh dan teladan yang baik dalam sikap serta perilaku disiplin bagi seluruh siswa lainnya.',
      'Membina kepekaan sosial dan tanggap situasi darurat di lingkungan internal maupun eksternal sekolah.'
    ]
  }
};

export const OSIS_ANGGOTA: Anggota[] = [
  {
    id: 'osis_001',
    nama: 'Kiko Ramadhan',
    jabatan: 'Ketua OSIS',
    foto: '/uploads/osis/69f3ec8c94c5b.jpg',
    visi: 'Mewujudkan kepengurusan OSIS yang berintegritas, responsif terhadap kemajuan era dirgantara modern, dan solutif.',
    misi: 'Mengoptimalkan potensi 10 Seksi Bidang untuk menciptakan program kerja yang berdampak nyata bagi seluruh taruna/taruni.',
    urutan: 1,
    tag: 'Pimpinan Utama'
  },
  {
    id: 'osis_002',
    nama: 'Bagas Tri Apridiansyah & Adha Farhan Baleara',
    jabatan: 'Wakil Ketua OSIS 1 & 2',
    foto: '/uploads/osis/69f3ed023e013.jpg',
    visi: 'Mendampingi serta mengawal sinergi koordinasi antar divisi secara solid dan presisi.',
    misi: 'Membantu Ketua OSIS dalam pengawasan operasional dan implementasi program kerja berkala.',
    urutan: 2,
    tag: 'Koordinator Internal'
  },
  {
    id: 'osis_003',
    nama: 'Anggita Putri Rahmawati & Mayori Cantika',
    jabatan: 'Bendahara 1 & 2',
    foto: '/uploads/osis/69f44d6b47152.jpg',
    visi: 'Pengelolaan anggaran organisasi yang akuntabel, transparan, dan terencana secara profesional.',
    misi: 'Mengatur arus kas kas organisasi, memfasilitasi pendanaan kegiatan sekbid, dan menyusun laporan keuangan berkala.',
    urutan: 3,
    tag: 'Keuangan'
  },
  {
    id: 'osis_004',
    nama: 'Muhammad Rayn Ramadhan & Hidayani Aprillia Astiningrum',
    jabatan: 'Sekretaris 1 & 2',
    foto: '/uploads/osis/69f44e5de56a5.jpg',
    visi: 'Tata kelola administrasi dan pengarsipan surat-menyurat OSIS yang tertib dan modern.',
    misi: 'Menyusun notulensi rapat, proposal kegiatan, dan database dokumentasi seluruh aktivitas kepengurusan.',
    urutan: 4,
    tag: 'Administrasi'
  }
];

export const MPK_ANGGOTA: Anggota[] = [
  {
    id: 'mpk_001',
    nama: 'Putra Rizky Pratama',
    jabatan: 'Ketua MPK',
    foto: '/uploads/mpk/69f48c0249783.jpg',
    visi: 'Mewujudkan parlemen perwakilan siswa yang berwibawa, objektif, dan berorientasi pada kemajuan bersama.',
    misi: 'Memimpin sidang pleno serta mengawasi realisasi program kerja OSIS secara transparan.',
    urutan: 1,
    tag: 'Presidium Sidang'
  },
  {
    id: 'mpk_002',
    nama: 'Danish Azri Adityono & M. Syahdan Febriyantara',
    jabatan: 'Wakil Ketua MPK 1 & 2',
    foto: '/uploads/mpk/69f48cde0665f.jpg',
    visi: 'Menguatkan jejaring perwakilan aspirasi dari seluruh tingkatan kelas.',
    misi: 'Menjembatani musyawarah siswa dan mengawal rekomendasi kebijakan taruna.',
    urutan: 2,
    tag: 'Wakil Presidium'
  },
  {
    id: 'mpk_003',
    nama: 'Rifa Tri Cahya & Haura Maughny Shaliha S',
    jabatan: 'Bendahara 1 & 2',
    foto: '/uploads/mpk/69f48d7864694.jpg',
    visi: 'Manajemen anggaran pengawasan dan evaluasi yang transparan.',
    misi: 'Mendokumentasikan dan mengelola logistik sidang kerja perwakilan siswa.',
    urutan: 3,
    tag: 'Keuangan MPK'
  },
  {
    id: 'mpk_004',
    nama: 'Rahma Talitha Puteri',
    jabatan: 'Sekretaris MPK',
    foto: '/uploads/mpk/69fc567db256f.jpg',
    visi: 'Tertib administrasi risalah sidang dan rekapitulasi aspirasi komprehensif.',
    misi: 'Mencatat ketetapan sidang musyawarah siswa dan menyusun laporan evaluasi OSIS.',
    urutan: 4,
    tag: 'Administrasi MPK'
  },
  {
    id: 'mpk_005',
    nama: 'Adhitya Galuh Hermawan, Ardene Tito Atreyu, Giani Eka Lestari, Jovan Pramuditya, Mega Diva Aulia, Muhammad Dafa Triaji, Raden Damar Firdausyah Putra Ridwan',
    jabatan: 'Anggota Perwakilan Tingkat 1 (Kelas X)',
    foto: '/uploads/mpk/69fc4ca71820b.jpg',
    visi: 'Menghimpun dinamika serta aspirasi taruna tingkat awal secara intensif.',
    misi: 'Mewakili suara taruna baru dalam forum musyawarah perwakilan kelas.',
    urutan: 5,
    tag: 'Komisi Tingkat 1'
  },
  {
    id: 'mpk_006',
    nama: 'Adila Luvita Ningrum, Citra Kusuma Wardhani, Muhammad Diki Ramadhani Saputro, Muhammad Ridho Arofah',
    jabatan: 'Anggota Perwakilan Tingkat 2 (Kelas XI)',
    foto: '/uploads/mpk/69fc4d251caa3.jpg',
    visi: 'Menjaga kesinambungan evaluasi program dan pengawasan implementasi kegiatan lapangan.',
    misi: 'Melakukan pendampingan dan evaluasi kritis terhadap kegiatan siswa.',
    urutan: 6,
    tag: 'Komisi Tingkat 2'
  }
];

export const PKS_ANGGOTA: Anggota[] = [
  {
    id: 'pks_001',
    nama: 'Satria Yuko Bagaskara & Muhammad Raja Herlambang',
    jabatan: 'Komandan & Wakil Komandan PKS',
    foto: '/uploads/pks/69f4535d90b40.jpg',
    visi: 'Menjadikan PKS sebagai garda terdepan penegak disiplin, kehormatan dan kebanggaan taruna.',
    misi: 'Memimpin pengamanan apel harian, upacara bendera, dan patroli lingkungan sekolah.',
    urutan: 1,
    tag: 'Komando Utama'
  },
  {
    id: 'pks_002',
    nama: 'Muhammad Afif Al Ihsan & Achmad Azzam Al Mudzacky',
    jabatan: 'Koordinator & Wakil Koordinator Lapangan',
    foto: '/uploads/pks/69f453f9d7036.jpg',
    visi: 'Pengorganisasian plot keamanan dan ketertiban harian yang sistematis.',
    misi: 'Mengatur penempatan personel patroli di titik-titik vital sekolah.',
    urutan: 2,
    tag: 'Operasional Lapangan'
  },
  {
    id: 'pks_003',
    nama: 'Chelsea Nurfadila Amran, Aurantiasya Naura Shafana & Fellsya Love Qia',
    jabatan: 'Bendahara 1, 2 & 3',
    foto: '/uploads/pks/69f457b5779ac.jpg',
    visi: 'Manajemen perbekalan dan operasional perlengkapan ketertiban taruna.',
    misi: 'Mengelola logistik perlengkapan patroli dan kas internal kesatuan PKS.',
    urutan: 3,
    tag: 'Logistik & Kas'
  },
  {
    id: 'pks_004',
    nama: 'Ni Putu Ayu Nasya D.K, Fanezha Putri Clara & Nikeysha Aurellia Shaki',
    jabatan: 'Sekretaris 1, 2 & 3',
    foto: '/uploads/pks/69f458ad6d700.jpg',
    visi: 'Pengarsipan catatan kedisiplinan dan absensi patroli yang rapi.',
    misi: 'Merekapitulasi data pelanggaran tata tertib dan jadwal jaga harian anggota.',
    urutan: 4,
    tag: 'Administrasi PKS'
  },
  {
    id: 'pks_005',
    nama: 'Mahdan Zakka Hafiyyan, Dzaki Waldan Falah, Maulana Satria Wicaksana, Azriel El Sabiil Soeherman, Sopian Adriansah, Shacka Ridhoaji Prakoso, M. Zahran Rasyad Ayyash & Yudhistira Restu Alfitra',
    jabatan: 'Divisi Penegak Ketertiban (Algojo / Satgas)',
    foto: '/uploads/pks/69f47230773bd.jpg',
    visi: 'Ketegasan dan kepatuhan mutlak terhadap aturan tata tertib taruna dirgantara.',
    misi: 'Melaksanakan razia kerapian atribut seragam, keterlambatan, dan pencegahan pelanggaran.',
    urutan: 5,
    tag: 'Satgas Ketertiban'
  },
  {
    id: 'pks_006',
    nama: 'Bagus Satrio S., Fadli Sobar, Amirul Haq & Khairul Azri Putra Ervian',
    jabatan: 'Divisi Pembinaan Mental & Rohani',
    foto: '/uploads/pks/69f47294119eb.jpg',
    visi: 'Membangun karakter taruna yang taat ibadah dan berakhlak terpuji.',
    misi: 'Mengkoordinasikan ketertiban ibadah bersama, shalat berjamaah, dan kegiatan keagamaan.',
    urutan: 6,
    tag: 'Pembinaan Rohani'
  }
];

export const SEKBID_DATA: SekbidData[] = [
  {
    id: 1,
    nama: 'SEKBID 1',
    judulLengkap: 'Pembinaan Keimanan & Ketaqwaan Terhadap Tuhan Yang Maha Esa',
    deskripsi1: 'Bidang 1 berkomitmen menjadi garda terdepan dalam memupuk nilai religiusitas, toleransi, dan budi pekerti luhur bagi seluruh taruna/taruni SMK Penerbangan Bogor.',
    deskripsi2: 'Kami berfokus pada penguatan spiritual, pembinaan ibadah harian, perayaan hari besar keagamaan, serta penanaman akhlak mulia sebagai pondasi utama calon abdi bangsa.',
    foto: '/assets/img/bidang_1.jpg',
    programKerja: [
      'Peringatan Hari Besar Keagamaan (PHBK)',
      'Kajian & Pembinaan Rohani Rutin Taruna',
      'Pengawasan Sholat Berjamaah & Ibadah Bersama',
      'Bakti Sosial & Santunan Berbagi Ramadhan'
    ],
    koordinator: 'Koordinator Sekbid 1'
  },
  {
    id: 2,
    nama: 'SEKBID 2',
    judulLengkap: 'Pembinaan Karakter, Budi Pekerti Luhur & Kedisiplinan Taruna',
    deskripsi1: 'Bidang 2 berkomitmen menegakkan marwah tata krama, etika keperwiraan, serta sikap saling menghormati antara senior, junior, guru, dan staf sekolah.',
    deskripsi2: 'Kami menumbuhkan nilai-nilai integritas, sopan santun 5S (Senyum, Salam, Sapa, Sopan, Santun), dan kepedulian terhadap budaya kebersihan lingkungan.',
    foto: '/assets/img/Bidang_2.jpg',
    programKerja: [
      'Sosialisasi & Gerakan 5S di Lingkungan Sekolah',
      'Pendidikan Karakter & Etiket Taruna Penerbangan',
      'Razia Kebersihan & Kerapian Kelas Bersama',
      'Program Duta Karakter & Taruna Teladan'
    ],
    koordinator: 'Koordinator Sekbid 2'
  },
  {
    id: 3,
    nama: 'SEKBID 3',
    judulLengkap: 'Pembinaan Kepribadian Unggul, Wawasan Kebangsaan & Bela Negara',
    deskripsi1: 'Bidang 3 menanamkan rasa cinta tanah air, jiwa patriotisme, dan kesadaran bela negara yang kokoh sebagai generasi penerus pertahanan dirgantara.',
    deskripsi2: 'Kami mengelola upacara bendera, pelatihan baris-berbaris (PBB), peringatan hari pahlawan, serta napak tilas sejarah perjuangan pahlawan kedirgantaraan.',
    foto: '/assets/img/Bidang_3.jpg',
    programKerja: [
      'Pelaksanaan Upacara Hari Kemerdekaan & Nasional',
      'Lomba & Pelatihan Peraturan Baris Berbaris (PBB)',
      'Seminar Wawasan Nusantara & Bela Negara',
      'Kunjungan Edukasi Pangkalan Udara & Monumen Dirgantara'
    ],
    koordinator: 'Koordinator Sekbid 3'
  },
  {
    id: 4,
    nama: 'SEKBID 4',
    judulLengkap: 'Pembinaan Prestasi Akademik, Seni, Olahraga & Kedirgantaraan',
    deskripsi1: 'Bidang 4 mewadahi dan mengasah bakat minat taruna di bidang sains penerbangan, aeromodelling, olahraga prestasi, dan ekspresi seni budaya.',
    deskripsi2: 'Kami mendorong taruna untuk aktif berpartisipasi dalam kejuaraan tingkat kota, provinsi, hingga nasional demi mengharumkan nama almamater.',
    foto: '/assets/img/Bidang_5.jpg',
    programKerja: [
      'Pekan Olahraga & Seni Antar Kelas (Classmeeting)',
      'Kompetisi Aeromodelling & Drone Racing Taruna',
      'Bimbingan Lomba LKS & Olimpiade Kejuruan',
      'Pameran Karya Inovasi Teknologi Penerbangan'
    ],
    koordinator: 'Koordinator Sekbid 4'
  },
  {
    id: 5,
    nama: 'SEKBID 5',
    judulLengkap: 'Pembinaan Demokrasi, HAM, Pendidikan Politik & Lingkungan Hidup',
    deskripsi1: 'Bidang 5 mendidik taruna agar memiliki kesadaran berorganisasi yang demokratis, menghormati hak asasi sesama, dan peduli terhadap kelestarian lingkungan.',
    deskripsi2: 'Kami mengawal pelaksanaan pemilihan umum Ketua OSIS secara Luber Jurdil serta gerakan penghijauan (Go Green) di kawasan kampus penerbangan.',
    foto: '/assets/img/Bidang_5.jpg',
    programKerja: [
      'Pemilihan Umum Ketua & Wakil OSIS (Pemilos)',
      'Latihan Dasar Kepemimpinan Taruna (LDKT)',
      'Gerakan Kampus Hijau & Penanaman Pohon',
      'Forum Dialog Terbuka Siswa & Manajemen Sekolah'
    ],
    koordinator: 'Koordinator Sekbid 5'
  },
  {
    id: 6,
    nama: 'SEKBID 6',
    judulLengkap: 'Pembinaan Kreativitas, Keterampilan & Kewirausahaan (Entrepreneurship)',
    deskripsi1: 'Bidang 6 menumbuhkan jiwa inovasi, kemandirian finansial, serta keterampilan vokasional praktis di era industri 4.0.',
    deskripsi2: 'Kami mengelola stan bazar kewirausahaan siswa, merchandise resmi taruna, dan workshop keterampilan teknis yang bernilai ekonomis tinggi.',
    foto: '/assets/img/Bidang_6.jpg',
    programKerja: [
      'Bazaar & Festival Entrepreneur Taruna',
      'Produksi & Penjualan Merchandise Resmi ROA',
      'Workshop Digital Marketing & E-Commerce',
      'Koperasi Siswa & Pengelolaan Dana Usaha Mandiri'
    ],
    koordinator: 'Koordinator Sekbid 6'
  },
  {
    id: 7,
    nama: 'SEKBID 7',
    judulLengkap: 'Pembinaan Kualitas Jasmani, Kesehatan & Gizi Taruna',
    deskripsi1: 'Bidang 7 berfokus pada ketahanan fisik prima (Samapta), kesegaran jasmani, serta edukasi pola hidup sehat dan bebas narkoba bagi taruna penerbangan.',
    deskripsi2: 'Kami berkolaborasi dengan PMR dan UKS untuk memantau standar kesehatan taruna, tes samapta berkala, serta penanganan pertolongan pertama.',
    foto: '/assets/img/Bidang_6.jpg',
    programKerja: [
      'Tes Kesamaptaan Jasmani Berkala Taruna',
      'Senam Pagi Bersama & Jalan Sehat Dirgantara',
      'Penyuluhan Bahaya Narkoba & Rokok Bersama BNN',
      'Operasional & Pendampingan Posko UKS Sekolah'
    ],
    koordinator: 'Koordinator Sekbid 7'
  },
  {
    id: 8,
    nama: 'SEKBID 8',
    judulLengkap: 'Pembinaan Sastra, Bahasa, Budaya & Publikasi Kreatif',
    deskripsi1: 'Bidang 8 mengembangkan apresiasi karya sastra, jurnalistik sekolah, majalah dinding, dan konten publikasi inspiratif bagi seluruh siswa.',
    deskripsi2: 'Kami mendokumentasikan setiap momen penting sekolah, meliput prestasi taruna, dan menerbitkan buletin berkala Radar Dirgantara.',
    foto: '/assets/img/Bidang_3.jpg',
    programKerja: [
      'Penerbitan Mading Digital & Majalah Radar Siswa',
      'Liputan Jurnalistik & Podcast Suara Taruna',
      'Lomba Menulis Puisi, Cerpen & Esai Kebangsaan',
      'Pentas Budaya Nusantara & Teater Siswa'
    ],
    koordinator: 'Koordinator Sekbid 8'
  },
  {
    id: 9,
    nama: 'SEKBID 9',
    judulLengkap: 'Pembinaan Teknologi Informasi, Komunikasi (TIK) & Multimedia',
    deskripsi1: 'Bidang 9 mengawal transformasi digital organisasi, pengelolaan website resmi ROA, media sosial resmi, serta produksi video visual berkualitas sinematik.',
    deskripsi2: 'Kami bertanggung jawab penuh atas siaran langsung kegiatan akbar, desain grafis publikasi, serta pemeliharaan infrastruktur data portal aspirasi.',
    foto: '/assets/img/Bidang_2.jpg',
    programKerja: [
      'Pengembangan & Maintenance Website ROA Portal',
      'Produksi Video Profil & Aftermovie Acara Sekolah',
      'Manajemen Konten Instagram, TikTok, & YouTube ROA',
      'Workshop Desain Grafis, Video Editing & UI/UX'
    ],
    koordinator: 'Koordinator Sekbid 9'
  },
  {
    id: 10,
    nama: 'SEKBID 10',
    judulLengkap: 'Pembinaan Komunikasi Bahasa Asing & Wawasan Global Aviation',
    deskripsi1: 'Bidang 10 mempersiapkan taruna untuk fasih berkomunikasi dalam bahasa internasional (khususnya English for Aviation & ICAO Standards).',
    deskripsi2: 'Kami menyelenggarakan English Day, Aviation Vocabulary Club, debate competition, serta sharing session alumni yang berkarir di maskapai internasional.',
    foto: '/assets/img/bidang_1.jpg',
    programKerja: [
      'English Speaking Day di Lingkungan Kampus',
      'Aviation English & Radio Telephony Club',
      'English Speech & Storytelling Competition',
      'Webinar Karir Industri Penerbangan Internasional'
    ],
    koordinator: 'Koordinator Sekbid 10'
  }
];

export const INITIAL_ASPIRASI: Aspirasi[] = [
  {
    id: 'asp-1',
    nama: 'Taruna Angkatan 2025',
    kelas: 'XII Airframe Powerplant 1',
    tujuan: 'osis',
    kategori: 'Saran',
    judul: 'Penambahan Jam Latihan Simulasi Kokpit & Aeromodelling',
    isi: 'Mohon agar Sekbid 4 dapat mengkoordinasikan jadwal tambahan untuk latihan simulator penerbangan dan drone di lab sepulang sekolah agar persiapan lomba LKS lebih maksimal.',
    waktu: '2026-08-28 14:32:00',
    tampil: true,
    likes: 42,
    status: 'Ditindaklanjuti'
  },
  {
    id: 'asp-2',
    nama: 'Taruni Kelas XI',
    kelas: 'XI Avionic 2',
    tujuan: 'pks',
    kategori: 'Fasilitas',
    judul: 'Penerangan & Jalur Masuk Parkiran Taruna',
    isi: 'Lampu penerangan di area parkir timur agak redup saat sore hari setelah apel. Mohon bantuan koordinasi tim PKS untuk penertiban dan penambahan titik lampu.',
    waktu: '2026-08-27 18:15:20',
    tampil: true,
    likes: 29,
    status: 'Diproses'
  },
  {
    id: 'asp-3',
    nama: 'Perwakilan Kelas X',
    kelas: 'X Teknik Pesawat Udara 3',
    tujuan: 'mpk',
    kategori: 'Kritik',
    judul: 'Sosialisasi Program Kerja MPK ke Kelas X Baru',
    isi: 'Banyak rekan taruna tingkat 1 yang belum memahami alur pengaduan aspirasi melalui perwakilan kelas. Mohon diadakan roadshow singkat oleh MPK.',
    waktu: '2026-08-26 09:40:11',
    tampil: true,
    likes: 38,
    status: 'Diterima'
  },
  {
    id: 'asp-4',
    nama: 'Aero Enthusiast',
    kelas: 'XII Electrical Avionics',
    tujuan: 'osis',
    kategori: 'Kegiatan',
    judul: 'Kunjungan Industri ke Hanggar MRO Bandara Soekarno Hatta',
    isi: 'Saran untuk OSIS Sekbid 3 & 4 agar memfasilitasi program kunjungan industri khusus ke hanggar perawatan pesawat komersial dan militer tahun ini.',
    waktu: '2026-08-25 11:20:00',
    tampil: true,
    likes: 67,
    status: 'Ditindaklanjuti'
  },
  {
    id: 'asp-5',
    nama: 'Anonymous Taruna',
    kelas: 'XI Mesin Penerbangan',
    tujuan: 'pks',
    kategori: 'Saran',
    judul: 'Pemeriksaan Rutin Atribut Baret & Sepatu Taruna',
    isi: 'Apresiasi untuk PKS yang selalu sigap saat apel pagi. Mohon tetap humanis dan memberikan edukasi tata cara perawatan baret taruna yang baik.',
    waktu: '2026-08-24 07:45:00',
    tampil: true,
    likes: 19,
    status: 'Diterima'
  }
];
