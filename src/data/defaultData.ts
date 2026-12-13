import { Dosen, Jadwal, KkData, KtpData } from '../types/simdos';

export const STORAGE_KEYS = {
  DOSEN: 'simdos_terpadu_v10_dosen',
  JADWAL: 'simdos_terpadu_v10_jadwal',
};

export const DAFTAR_KK = [
  'Biologi Farmasi',
  'Farmakokimia',
  'Farmasetika',
  'Farmakologi-Farmasi Klinik',
  'Ilmu Keolahragaan',
];

const LEGACY_MAP: Record<string, string> = {
  'Fakultas Teknik & Informatika': 'Biologi Farmasi',
  'Fakultas Ekonomi & Bisnis': 'Farmakokimia',
  'Fakultas Hukum': 'Farmasetika',
  'Fakultas Kedokteran': 'Farmakologi-Farmasi Klinik',
  'Fakultas Ilmu Sosial & Politik': 'Ilmu Keolahragaan',
};

export const DEFAULT_DOSEN: Partial<Dosen>[] = [
  {
    id: 'dsn-1',
    nidn: '0014057201',
    nip: '197205141998031002',
    nama: 'Prof. Dr. Ir. Bambang Sudibyo, M.Sc.',
    fakultas: 'Biologi Farmasi',
    prodi: 'Teknik Informatika',
    jabatan: 'Guru Besar',
    status: 'Aktif',
    email: 'bambang.sudibyo@unusantara.ac.id',
    keahlian: 'Kecerdasan Buatan & Sistem Cerdas',
    sintaId: '5982104',
    pendidikan: [
      { jenjang: 'S3', pt: 'Institut Teknologi Bandung (ITB)', prodi: 'Teknik Elektro dan Informatika', tahun: 2008 },
      { jenjang: 'S2', pt: 'Delft University of Technology, Belanda', prodi: 'Computer Science & AI', tahun: 2001 },
      { jenjang: 'S1', pt: 'Universitas Gadjah Mada (UGM)', prodi: 'Teknik Elektro', tahun: 1996 },
    ],
    riwayatJabatan: [
      { jabatan: 'Guru Besar / Profesor (850 KUM)', noSk: '14290/M/07/2021', tmt: '01 Oktober 2021', status: 'Aktif' },
      { jabatan: 'Lektor Kepala (550 KUM)', noSk: '08100/A4.3/KP/2014', tmt: '01 Februari 2014', status: 'Selesai' },
      { jabatan: 'Lektor (300 KUM)', noSk: '02981/A2.7/KP/2008', tmt: '01 Mei 2008', status: 'Selesai' },
    ],
    riwayatPengajaran: [
      {
        matkul: 'Sistem Cerdas & Deep Learning',
        prodi: 'Teknik Informatika',
        semester: 'Genap 2025/2026',
        sks: 3,
        buktiSkDekan: {
          label: 'SK Dekan No. 041/SK/DEKAN/II/2026',
          url: 'https://drive.google.com/file/d/simdos-sk-dekan-genap-2026/view',
        },
        buktiKuesioner: {
          label: 'Hasil Kuesioner IPD 3.92 (Genap 2025/2026)',
          url: 'https://drive.google.com/file/d/simdos-kuesioner-genap-2026/view',
        },
      },
      {
        matkul: 'Algoritma Lanjut & Optimasi',
        prodi: 'Magister Informatika',
        semester: 'Genap 2025/2026',
        sks: 3,
        buktiSkDekan: {
          label: 'SK Dekan No. 042/SK/DEKAN/II/2026',
          url: 'https://drive.google.com/file/d/simdos-sk-dekan-s2-2026/view',
        },
        buktiKuesioner: {
          label: 'Hasil Kuesioner IPD 3.88 (S2 Genap 2025/2026)',
          url: 'https://drive.google.com/file/d/simdos-kuesioner-s2-2026/view',
        },
      },
    ],
    penelitian: [
      {
        judul: 'Pengembangan Sistem Peringatan Dini Bencana Hidrometeorologi Nasional',
        skema: 'Hibah Penelitian Dasar Unggulan Perguruan Tinggi (PDUPT)',
        peran: 'Ketua',
        tahun: 2026,
      },
      {
        judul: 'Arsitektur Edge-AI Hemat Energi untuk Pemantauan Kualitas Udara Perkotaan',
        skema: 'Riset Konsorsium Unggulan Kemendikbudristek',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    pengabdian: [
      {
        judul: 'Pelatihan Literasi Kecerdasan Buatan & Pemrograman Python bagi Guru SMK',
        mitra: 'MGMP TIK Provinsi Jawa Barat',
        peran: 'Ketua',
        tahun: 2025,
      },
      {
        judul: 'Implementasi Sistem Informasi Desa Cerdas & Peta Digital UMKM',
        mitra: 'Pemerintah Desa Ciburial, Kab. Bandung',
        peran: 'Anggota',
        tahun: 2024,
      },
    ],
    penunjang: [
      {
        kegiatan: 'Ketua Panitia Seminar Nasional Teknologi Informasi & AI (SNTIA)',
        institusi: 'Fakultas Teknik & Informatika UN',
        peran: 'Ketua Panitia',
        tingkat: 'Nasional',
        tahun: 2025,
      },
    ],
    kegiatanIlmiah: [
      {
        kegiatan: 'Reviewer Jurnal Internasional Bereputasi (IEEE Access)',
        institusi: 'IEEE Computational Intelligence Society',
        peran: 'Mitra Bestari / Reviewer',
        tingkat: 'Internasional',
        tahun: 2026,
      },
    ],
    publikasi: [
      {
        judul: 'Federated Learning Optimization for Smart Healthcare Edge Devices',
        jurnal: 'IEEE Transactions on Industrial Informatics',
        indeks: 'Scopus Q1',
        tahun: 2026,
      },
      {
        judul: 'Model Prediksi Banjir Perkotaan Berbasis IoT dan LSTM',
        jurnal: 'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',
        indeks: 'SINTA 2',
        tahun: 2025,
      },
    ],
    penghargaan: [
      {
        nama: 'Satyalancana Karya Satya XX Tahun',
        penyelenggara: 'Presiden Republik Indonesia',
        jenis: 'Penghargaan Nasional',
        tahun: 2020,
      },
    ],
    layananKarir: [
      {
        jenis: 'Pelaporan Beban Kerja Dosen (BKD) & LKD',
        keterangan: 'Semester Ganjil 2026/2027 (16 SKS Ekuivalen)',
        tanggal: '15 November 2026',
        status: 'Disetujui Asesor',
      },
      {
        jenis: 'Usulan Insentif Publikasi Bereputasi',
        keterangan: 'Artikel Scopus Q1 - IEEE Transactions',
        tanggal: '02 Oktober 2026',
        status: 'Selesai Dicairkan',
      },
    ],
  },
  {
    id: 'dsn-2',
    nidn: '0422098003',
    nip: '198009222006042001',
    nama: 'Dr. Siti Rahmawati, S.E., M.Si., Ak.',
    fakultas: 'Farmakokimia',
    prodi: 'Akuntansi',
    jabatan: 'Lektor Kepala',
    status: 'Aktif',
    email: 'siti.rahmawati@unusantara.ac.id',
    keahlian: 'Akuntansi Sektor Publik & Audit Forensik',
    sintaId: '6045192',
    pendidikan: [
      { jenjang: 'S3', pt: 'Universitas Padjadjaran (UNPAD)', prodi: 'Ilmu Akuntansi', tahun: 2016 },
      { jenjang: 'S2', pt: 'Universitas Indonesia (UI)', prodi: 'Magister Sains Akuntansi', tahun: 2009 },
      { jenjang: 'S1', pt: 'Universitas Brawijaya (UB)', prodi: 'Akuntansi', tahun: 2003 },
    ],
    riwayatJabatan: [
      { jabatan: 'Lektor Kepala (400 KUM)', noSk: '09115/M/07/2020', tmt: '01 Maret 2020', status: 'Aktif' },
      { jabatan: 'Lektor (200 KUM)', noSk: '03890/UN/KP/2013', tmt: '01 Agustus 2013', status: 'Selesai' },
    ],
    riwayatPengajaran: [
      {
        matkul: 'Akuntansi Sektor Publik Lanjut',
        prodi: 'Akuntansi',
        semester: 'Genap 2025/2026',
        sks: 3,
      },
    ],
    penelitian: [
      {
        judul: 'Tata Kelola Keuangan BUMDes Berkelanjutan Pasca Digitalisasi',
        skema: 'Hibah Penelitian Terapan Kompetitif Nasional',
        peran: 'Ketua',
        tahun: 2026,
      },
    ],
    pengabdian: [
      {
        judul: 'Pendampingan Penyusunan Laporan Keuangan Berbasis SAK EMKM bagi Koperasi Wanita',
        mitra: 'Dinas Koperasi dan UKM Kota Bandung',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    penunjang: [
      {
        kegiatan: 'Anggota Dewan Pengurus Nasional Ikatan Akuntan Indonesia',
        institusi: 'Ikatan Akuntan Indonesia (IAI)',
        peran: 'Pengurus',
        tingkat: 'Nasional',
        tahun: 2025,
      },
    ],
    publikasi: [
      {
        judul: 'Green Accounting Disclosure and Firm Value in ASEAN Manufacturing',
        jurnal: 'Journal of Cleaner Production',
        indeks: 'Scopus Q1',
        tahun: 2025,
      },
      {
        judul: 'Transparansi Pengelolaan Dana Desa Berbasis Sistem Informasi',
        jurnal: 'Jurnal Akuntansi Multiparadigma',
        indeks: 'SINTA 2',
        tahun: 2024,
      },
    ],
    penghargaan: [
      {
        nama: 'Best Paper Award Simposium Nasional Akuntansi (SNA)',
        penyelenggara: 'IAI Kompartemen Akuntan Pendidik',
        jenis: 'Penghargaan Nasional',
        tahun: 2023,
      },
    ],
    layananKarir: [
      {
        jenis: 'Usulan Kenaikan Jabatan ke Guru Besar (850 KUM)',
        keterangan: 'Verifikasi Syarat Khusus Jurnal Internasional Q1',
        tanggal: '10 November 2026',
        status: 'Dalam Verifikasi Senat',
      },
    ],
  },
  {
    id: 'dsn-3',
    nidn: '0411038601',
    nip: '198603112012121001',
    nama: 'dr. Andhika Pratama, Sp.PD., Ph.D.',
    fakultas: 'Farmakologi-Farmasi Klinik',
    prodi: 'Pendidikan Dokter',
    jabatan: 'Lektor Kepala',
    status: 'Aktif',
    email: 'andhika.pratama@unusantara.ac.id',
    keahlian: 'Penyakit Dalam & Imunologi Klinis',
    sintaId: '6129044',
    pendidikan: [
      { jenjang: 'S3', pt: 'Osaka University, Jepang', prodi: 'Immunology & Frontier Medicine', tahun: 2018 },
      { jenjang: 'Sp.1', pt: 'Universitas Indonesia (UI)', prodi: 'Ilmu Penyakit Dalam', tahun: 2014 },
      { jenjang: 'S1', pt: 'Universitas Padjadjaran (UNPAD)', prodi: 'Pendidikan Dokter', tahun: 2009 },
    ],
    riwayatJabatan: [
      { jabatan: 'Lektor Kepala (400 KUM)', noSk: '10982/M/07/2023', tmt: '01 Mei 2023', status: 'Aktif' },
    ],
    riwayatPengajaran: [
      { matkul: 'Imunologi Dasar & Klinis', prodi: 'Pendidikan Dokter', semester: 'Genap 2025/2026', sks: 3 },
    ],
    penelitian: [
      {
        judul: 'Skrining Metabolik dan Edukasi Pencegahan Diabetes pada Masyarakat Urban',
        skema: 'Hibah Riset Konsorsium Kesehatan',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    pengabdian: [
      {
        judul: 'Pemeriksaan Kesehatan Gratis & Penyuluhan Hipertensi Lansia',
        mitra: 'Puskesmas Sukajadi Bandung',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    penunjang: [
      {
        kegiatan: 'Tim Satgas Tanggap Darurat Penyakit Tropis Rumah Sakit Pendidikan',
        institusi: 'RS Pendidikan Universitas Nusantara',
        peran: 'Koordinator Medis',
        tingkat: 'Institusi',
        tahun: 2025,
      },
    ],
    publikasi: [
      {
        judul: 'Biomarker Profiles in Tropical Infectious Diseases: A Cohort Study',
        jurnal: 'The Lancet Regional Health',
        indeks: 'Scopus Q1',
        tahun: 2026,
      },
    ],
    penghargaan: [
      {
        nama: 'Young Investigator Award Tropical Medicine',
        penyelenggara: 'ASEAN Medical Association',
        jenis: 'Penghargaan Internasional',
        tahun: 2022,
      },
    ],
    layananKarir: [],
  },
  {
    id: 'dsn-4',
    nidn: '0408118802',
    nip: '198811082015041003',
    nama: 'Dr. Ahmad Fauzi, S.H., M.H.',
    fakultas: 'Farmasetika',
    prodi: 'Ilmu Hukum',
    jabatan: 'Lektor',
    status: 'Aktif',
    email: 'ahmad.fauzi@unusantara.ac.id',
    keahlian: 'Hukum Siber & Perlindungan Data Pribadi',
    sintaId: '6208741',
    pendidikan: [
      { jenjang: 'S3', pt: 'Universitas Indonesia (UI)', prodi: 'Ilmu Hukum', tahun: 2021 },
      { jenjang: 'S2', pt: 'Universitas Gadjah Mada (UGM)', prodi: 'Magister Ilmu Hukum', tahun: 2014 },
      { jenjang: 'S1', pt: 'Universitas Diponegoro (UNDIP)', prodi: 'Ilmu Hukum', tahun: 2011 },
    ],
    riwayatJabatan: [
      { jabatan: 'Lektor (200 KUM)', noSk: '04750/UN/KP/2021', tmt: '01 Agustus 2021', status: 'Aktif' },
    ],
    riwayatPengajaran: [
      { matkul: 'Hukum Perlindungan Data Pribadi', prodi: 'Ilmu Hukum', semester: 'Genap 2025/2026', sks: 2 },
    ],
    penelitian: [
      {
        judul: 'Harmonisasi Regulasi Keamanan Siber Nasional dan Perlindungan Konsumen Digital',
        skema: 'Hibah Penelitian Fundamental',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    pengabdian: [
      {
        judul: 'Klinik Hukum Digital untuk UMKM Kota Bandung',
        mitra: 'Dinas Koperasi & UMKM',
        peran: 'Ketua',
        tahun: 2026,
      },
    ],
    penunjang: [],
    publikasi: [
      {
        judul: 'Aspek Yuridis Perlindungan Data Pribadi dalam Transaksi Fintech',
        jurnal: 'Jurnal Hukum IUS QUIA IUSTUM',
        indeks: 'SINTA 2',
        tahun: 2025,
      },
    ],
    penghargaan: [],
    layananKarir: [],
  },
  {
    id: 'dsn-5',
    nidn: '0419079204',
    nip: '199207192019032008',
    nama: 'Nadia Kusumawardani, S.Kom., M.T.',
    fakultas: 'Biologi Farmasi',
    prodi: 'Sistem Informasi',
    jabatan: 'Asisten Ahli',
    status: 'Tugas Belajar',
    email: 'nadia.kusuma@unusantara.ac.id',
    keahlian: 'Interaksi Manusia-Komputer & UX Research',
    sintaId: '6712309',
    pendidikan: [
      { jenjang: 'S2', pt: 'Institut Teknologi Bandung (ITB)', prodi: 'Informatika', tahun: 2018 },
      { jenjang: 'S1', pt: 'Institut Teknologi Sepuluh Nopember (ITS)', prodi: 'Sistem Informasi', tahun: 2015 },
    ],
    riwayatJabatan: [
      { jabatan: 'Asisten Ahli (150 KUM)', noSk: '02199/UN/KP/2020', tmt: '01 Maret 2020', status: 'Aktif' },
    ],
    riwayatPengajaran: [],
    penelitian: [
      {
        judul: 'Desain Antarmuka Aplikasi Pembelajaran Inklusif untuk Tunarungu',
        skema: 'Hibah Dosen Pemula (PDP)',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    pengabdian: [],
    penunjang: [],
    publikasi: [
      {
        judul: 'Evaluasi Aksesibilitas Portal Layanan Publik Pemerintah Daerah',
        jurnal: 'Jurnal Sistem Informasi',
        indeks: 'SINTA 2',
        tahun: 2025,
      },
    ],
    penghargaan: [],
    layananKarir: [
      {
        jenis: 'Pengajuan Tugas Belajar / Izin Belajar',
        keterangan: 'Studi Doktoral (S3) Ilmu Komputer',
        tanggal: '01 Agustus 2025',
        status: 'Disetujui Asesor',
      },
    ],
  },
  {
    id: 'dsn-6',
    nidn: '0027016902',
    nip: '196901271995121001',
    nama: 'Prof. Dr. Hendra Gunawan, M.A.',
    fakultas: 'Ilmu Keolahragaan',
    prodi: 'Hubungan Internasional',
    jabatan: 'Guru Besar',
    status: 'Aktif',
    email: 'hendra.gunawan@unusantara.ac.id',
    keahlian: 'Diplomasi Ekonomi & Politik Indo-Pasifik',
    sintaId: '5901128',
    pendidikan: [
      { jenjang: 'S3', pt: 'Australian National University (ANU)', prodi: 'International Relations', tahun: 2005 },
      { jenjang: 'S2', pt: 'Monash University, Australia', prodi: 'Master of Arts in Diplomacy', tahun: 1999 },
      { jenjang: 'S1', pt: 'Universitas Indonesia (UI)', prodi: 'Ilmu Hubungan Internasional', tahun: 1993 },
    ],
    riwayatJabatan: [
      { jabatan: 'Guru Besar / Profesor (850 KUM)', noSk: '09510/M/07/2019', tmt: '01 Oktober 2019', status: 'Aktif' },
    ],
    riwayatPengajaran: [
      { matkul: 'Geopolitik Kawasan Indo-Pasifik', prodi: 'Hubungan Internasional', semester: 'Genap 2025/2026', sks: 3 },
    ],
    penelitian: [
      {
        judul: 'Peta Jalan Diplomasi Budaya Indonesia di Kawasan ASEAN',
        skema: 'Hibah Penelitian Unggulan',
        peran: 'Ketua',
        tahun: 2025,
      },
    ],
    pengabdian: [],
    penunjang: [],
    publikasi: [
      {
        judul: 'Middle Power Diplomacy in Southeast Asia Supply Chain Resilience',
        jurnal: 'Pacific Review',
        indeks: 'Scopus Q1',
        tahun: 2026,
      },
    ],
    penghargaan: [],
    layananKarir: [],
  },
];

export const DEFAULT_JADWAL: Jadwal[] = [
  {
    id: 'jdw-1',
    dosenId: 'dsn-1',
    matkul: 'Kecerdasan Buatan & Machine Learning',
    hari: 'Senin',
    jam: '08:00 - 10:30',
    sks: 3,
    kelas: 'IF-4A',
    ruang: 'Lab AI Gedung C',
    buktiSkDekan: {
      label: 'SK Dekan No. 118/SK/DEKAN/VIII/2026',
      url: 'https://drive.google.com/file/d/simdos-sk-dekan-ganjil-2026/view',
    },
    buktiKuesioner: {
      label: 'Kuesioner Perkuliahan IF-4A (IPD 3.95)',
      url: 'https://drive.google.com/file/d/simdos-kuesioner-if4a-2026/view',
    },
  },
  { id: 'jdw-2', dosenId: 'dsn-2', matkul: 'Audit Sistem Informasi & Forensik', hari: 'Senin', jam: '13:00 - 15:30', sks: 3, kelas: 'AK-6B', ruang: 'FEB-204' },
  { id: 'jdw-3', dosenId: 'dsn-3', matkul: 'Patofisiologi Sistem Imun', hari: 'Selasa', jam: '09:00 - 11:30', sks: 3, kelas: 'KD-3A', ruang: 'R. Kuliah Utama FK' },
  { id: 'jdw-4', dosenId: 'dsn-4', matkul: 'Hukum Telematika & Keamanan Siber', hari: 'Rabu', jam: '10:00 - 11:40', sks: 2, kelas: 'HK-5C', ruang: 'FH-102' },
  { id: 'jdw-5', dosenId: 'dsn-6', matkul: 'Politik Ekonomi Internasional', hari: 'Kamis', jam: '13:30 - 16:00', sks: 3, kelas: 'HI-4A', ruang: 'FISIP-301' },
  { id: 'jdw-6', dosenId: 'dsn-1', matkul: 'Metodologi Penelitian Ilmu Komputer', hari: 'Jumat', jam: '08:30 - 10:10', sks: 2, kelas: 'IF-6A', ruang: 'Gedung B-401' },
];

const PRESET_KTP_KK: Record<string, { ktp: KtpData; kk: KkData }> = {
  'dsn-1': {
    ktp: {
      nik: '3273021405720001',
      nama: 'PROF. DR. IR. BAMBANG SUDIBYO, M.SC.',
      ttl: 'YOGYAKARTA, 14-05-1972',
      jk: 'LAKI-LAKI',
      goldar: 'O',
      alamat: 'JL. CISITU INDAH VI NO. 18',
      rtrw: '004 / 009',
      kelurahan: 'DAGO',
      kecamatan: 'COBLONG',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      agama: 'ISLAM',
      statusKawin: 'KAWIN',
      pekerjaan: 'DOSEN / PNS',
      kewarganegaraan: 'WNI',
      berlaku: 'SEUMUR HIDUP',
    },
    kk: {
      noKk: '3273020804050112',
      kepalaKeluarga: 'PROF. DR. IR. BAMBANG SUDIBYO, M.SC.',
      alamat: 'JL. CISITU INDAH VI NO. 18',
      rtrw: '004 / 009',
      kelurahan: 'DAGO',
      kecamatan: 'COBLONG',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      kodePos: '40135',
      anggota: [
        { nama: 'Prof. Dr. Ir. Bambang Sudibyo, M.Sc.', nik: '3273021405720001', jk: 'LAKI-LAKI', tempatLahir: 'Yogyakarta', tglLahir: '14-05-1972', agama: 'ISLAM', pendidikan: 'STRATA III (S3)', pekerjaan: 'DOSEN / PNS', statusKawin: 'KAWIN TERCATAT', hubungan: 'KEPALA KELUARGA', ayah: 'H. Sudibyo Joyo', ibu: 'Hj. Sri Rahayu' },
        { nama: 'drg. Ratna Puspitasari, Sp.KG.', nik: '3273025809750002', jk: 'PEREMPUAN', tempatLahir: 'Bandung', tglLahir: '18-09-1975', agama: 'ISLAM', pendidikan: 'STRATA II (S2)', pekerjaan: 'DOKTER GIGI', statusKawin: 'KAWIN TERCATAT', hubungan: 'ISTRI', ayah: 'H. Ahmad Hidayat', ibu: 'Hj. Nani Sumarni' },
        { nama: 'Bagas Aditya Sudibyo, S.T.', nik: '3273022103010003', jk: 'LAKI-LAKI', tempatLahir: 'Delft', tglLahir: '21-03-2001', agama: 'ISLAM', pendidikan: 'DIPLOMA IV / STRATA I', pekerjaan: 'KARYAWAN SWASTA', statusKawin: 'BELUM KAWIN', hubungan: 'ANAK', ayah: 'Bambang Sudibyo', ibu: 'Ratna Puspitasari' },
        { nama: 'Alya Nabila Sudibyo', nik: '3273026411060004', jk: 'PEREMPUAN', tempatLahir: 'Bandung', tglLahir: '24-11-2006', agama: 'ISLAM', pendidikan: 'SLTA / SEDERAJAT', pekerjaan: 'PELAJAR / MAHASISWA', statusKawin: 'BELUM KAWIN', hubungan: 'ANAK', ayah: 'Bambang Sudibyo', ibu: 'Ratna Puspitasari' },
      ],
    },
  },
  'dsn-2': {
    ktp: {
      nik: '3273076209800003',
      nama: 'DR. SITI RAHMAWATI, S.E., M.SI., AK.',
      ttl: 'MALANG, 22-09-1980',
      jk: 'PEREMPUAN',
      goldar: 'A',
      alamat: 'JL. SURYA SUMANTRI PERMAI BLOK B-12',
      rtrw: '002 / 005',
      kelurahan: 'SUKAWARNA',
      kecamatan: 'SUKAJADI',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      agama: 'ISLAM',
      statusKawin: 'KAWIN',
      pekerjaan: 'DOSEN / PNS',
      kewarganegaraan: 'WNI',
      berlaku: 'SEUMUR HIDUP',
    },
    kk: {
      noKk: '3273071506080045',
      kepalaKeluarga: 'IR. REZA KURNIAWAN, M.T.',
      alamat: 'JL. SURYA SUMANTRI PERMAI BLOK B-12',
      rtrw: '002 / 005',
      kelurahan: 'SUKAWARNA',
      kecamatan: 'SUKAJADI',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      kodePos: '40164',
      anggota: [
        { nama: 'Ir. Reza Kurniawan, M.T.', nik: '3273071104780001', jk: 'LAKI-LAKI', tempatLahir: 'Jakarta', tglLahir: '11-04-1978', agama: 'ISLAM', pendidikan: 'STRATA II (S2)', pekerjaan: 'ARSITEK / KONSULTAN', statusKawin: 'KAWIN TERCATAT', hubungan: 'KEPALA KELUARGA', ayah: 'H. Hasan Kurniawan', ibu: 'Hj. Fatimah' },
        { nama: 'Dr. Siti Rahmawati, S.E., M.Si., Ak.', nik: '3273076209800003', jk: 'PEREMPUAN', tempatLahir: 'Malang', tglLahir: '22-09-1980', agama: 'ISLAM', pendidikan: 'STRATA III (S3)', pekerjaan: 'DOSEN / PNS', statusKawin: 'KAWIN TERCATAT', hubungan: 'ISTRI', ayah: 'H. Abdul Rahman', ibu: 'Hj. Siti Khadijah' },
        { nama: 'Farel Putra Kurniawan', nik: '3273070907100002', jk: 'LAKI-LAKI', tempatLahir: 'Bandung', tglLahir: '09-07-2010', agama: 'ISLAM', pendidikan: 'SLTP / SEDERAJAT', pekerjaan: 'PELAJAR / MAHASISWA', statusKawin: 'BELUM KAWIN', hubungan: 'ANAK', ayah: 'Reza Kurniawan', ibu: 'Siti Rahmawati' },
      ],
    },
  },
  'dsn-3': {
    ktp: {
      nik: '3273141103860002',
      nama: 'DR. ANDHIKA PRATAMA, SP.PD., PH.D.',
      ttl: 'BANDUNG, 11-03-1986',
      jk: 'LAKI-LAKI',
      goldar: 'B',
      alamat: 'JL. CILIWUNG NO. 42',
      rtrw: '001 / 004',
      kelurahan: 'CIHAPIT',
      kecamatan: 'BANDUNG WETAN',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      agama: 'ISLAM',
      statusKawin: 'KAWIN',
      pekerjaan: 'DOSEN / DOKTER',
      kewarganegaraan: 'WNI',
      berlaku: 'SEUMUR HIDUP',
    },
    kk: {
      noKk: '3273142009140088',
      kepalaKeluarga: 'DR. ANDHIKA PRATAMA, SP.PD., PH.D.',
      alamat: 'JL. CILIWUNG NO. 42',
      rtrw: '001 / 004',
      kelurahan: 'CIHAPIT',
      kecamatan: 'BANDUNG WETAN',
      kota: 'KOTA BANDUNG',
      provinsi: 'JAWA BARAT',
      kodePos: '40114',
      anggota: [
        { nama: 'dr. Andhika Pratama, Sp.PD., Ph.D.', nik: '3273141103860002', jk: 'LAKI-LAKI', tempatLahir: 'Bandung', tglLahir: '11-03-1986', agama: 'ISLAM', pendidikan: 'STRATA III (S3)', pekerjaan: 'DOSEN / DOKTER', statusKawin: 'KAWIN TERCATAT', hubungan: 'KEPALA KELUARGA', ayah: 'dr. Hendrawan Pratama', ibu: 'Dra. Yulianti' },
        { nama: 'dr. Citra Maharani, Sp.A.', nik: '3273145506880005', jk: 'PEREMPUAN', tempatLahir: 'Surabaya', tglLahir: '15-06-1988', agama: 'ISLAM', pendidikan: 'STRATA II (S2)', pekerjaan: 'DOKTER SPESIALIS', statusKawin: 'KAWIN TERCATAT', hubungan: 'ISTRI', ayah: 'Ir. Bambang Setiawan', ibu: 'Rini Wulandari' },
        { nama: 'Keisya Almira Pratama', nik: '3273144402160001', jk: 'PEREMPUAN', tempatLahir: 'Osaka', tglLahir: '04-02-2016', agama: 'ISLAM', pendidikan: 'BELUM TAMAT SD/SEDERAJAT', pekerjaan: 'PELAJAR / MAHASISWA', statusKawin: 'BELUM KAWIN', hubungan: 'ANAK', ayah: 'Andhika Pratama', ibu: 'Citra Maharani' },
      ],
    },
  },
};

const PRESET_JP: Record<string, { pengangkatan: Dosen['riwayatPengangkatan']; pangkat: Dosen['riwayatPangkat']; jabatan: Dosen['riwayatJabatan'] }> = {
  'dsn-1': {
    pengangkatan: [
      { jenis: 'PNS (Pegawai Negeri Sipil)', noSk: '1942/A2.4/KP/1999', tmt: '01 Oktober 1999', status: 'Aktif' },
      { jenis: 'CPNS (Calon Pegawai Negeri Sipil)', noSk: '0814/A2.4/KP/1998', tmt: '01 Maret 1998', status: 'Selesai' },
    ],
    pangkat: [
      { pangkat: 'Pembina Utama Madya (IV/d)', noSk: '14880/M/KP/2021', tmt: '01 Oktober 2021', status: 'Aktif' },
      { pangkat: 'Pembina Tk. I (IV/b)', noSk: '08412/A4.3/KP/2014', tmt: '01 April 2014', status: 'Selesai' },
      { pangkat: 'Penata Tk. I (III/d)', noSk: '03119/A2.7/KP/2009', tmt: '01 Juli 2009', status: 'Selesai' },
    ],
    jabatan: [
      { jabatan: 'Guru Besar / Profesor (850 KUM)', noSk: '14290/M/07/2021', tmt: '01 Oktober 2021', status: 'Aktif' },
      { jabatan: 'Lektor Kepala (550 KUM)', noSk: '08100/A4.3/KP/2014', tmt: '01 Februari 2014', status: 'Selesai' },
      { jabatan: 'Lektor (300 KUM)', noSk: '02981/A2.7/KP/2008', tmt: '01 Mei 2008', status: 'Selesai' },
    ],
  },
  'dsn-2': {
    pengangkatan: [
      { jenis: 'PNS (Pegawai Negeri Sipil)', noSk: '2190/A2.4/KP/2007', tmt: '01 Agustus 2007', status: 'Aktif' },
      { jenis: 'CPNS (Calon Pegawai Negeri Sipil)', noSk: '0921/A2.4/KP/2006', tmt: '01 April 2006', status: 'Selesai' },
    ],
    pangkat: [
      { pangkat: 'Pembina (IV/a)', noSk: '09321/M/KP/2020', tmt: '01 April 2020', status: 'Aktif' },
      { pangkat: 'Penata (III/c)', noSk: '04112/UN/KP/2013', tmt: '01 Oktober 2013', status: 'Selesai' },
    ],
    jabatan: [
      { jabatan: 'Lektor Kepala (400 KUM)', noSk: '09115/M/07/2020', tmt: '01 Maret 2020', status: 'Aktif' },
      { jabatan: 'Lektor (200 KUM)', noSk: '03890/UN/KP/2013', tmt: '01 Agustus 2013', status: 'Selesai' },
    ],
  },
  'dsn-3': {
    pengangkatan: [
      { jenis: 'BHMN (Pegawai Tetap BHMN / PTN-BH)', noSk: '1520/SK/I1.B03/KP/2014', tmt: '01 Januari 2014', status: 'Aktif' },
      { jenis: 'CBHMN (Calon Pegawai BHMN / PTN-BH)', noSk: '0782/SK/I1.B03/KP/2012', tmt: '01 Desember 2012', status: 'Selesai' },
    ],
    pangkat: [
      { pangkat: 'Pembina (IV/a)', noSk: '11204/M/KP/2023', tmt: '01 Juni 2023', status: 'Aktif' },
      { pangkat: 'Penata Tk. I (III/d)', noSk: '06210/UN/KP/2019', tmt: '01 April 2019', status: 'Selesai' },
    ],
    jabatan: [
      { jabatan: 'Lektor Kepala (400 KUM)', noSk: '10982/M/07/2023', tmt: '01 Mei 2023', status: 'Aktif' },
      { jabatan: 'Lektor (300 KUM)', noSk: '05912/UN/KP/2018', tmt: '01 Desember 2018', status: 'Selesai' },
    ],
  },
  'dsn-4': {
    pengangkatan: [
      { jenis: 'PNS (Pegawai Negeri Sipil)', noSk: '1822/A2.4/KP/2016', tmt: '01 Juni 2016', status: 'Aktif' },
      { jenis: 'CPNS (Calon Pegawai Negeri Sipil)', noSk: '0654/A2.4/KP/2015', tmt: '01 April 2015', status: 'Selesai' },
    ],
    pangkat: [
      { pangkat: 'Penata (III/c)', noSk: '04910/UN/KP/2021', tmt: '01 September 2021', status: 'Aktif' },
      { pangkat: 'Penata Muda Tk. I (III/b)', noSk: '0654/A2.4/KP/2015', tmt: '01 April 2015', status: 'Selesai' },
    ],
    jabatan: [
      { jabatan: 'Lektor (200 KUM)', noSk: '04750/UN/KP/2021', tmt: '01 Agustus 2021', status: 'Aktif' },
      { jabatan: 'Asisten Ahli (150 KUM)', noSk: '02190/UN/KP/2017', tmt: '01 Maret 2017', status: 'Selesai' },
    ],
  },
  'dsn-5': {
    pengangkatan: [
      { jenis: 'BHMN (Pegawai Tetap BHMN / PTN-BH)', noSk: '0981/SK/I1.B03/KP/2020', tmt: '01 Mei 2020', status: 'Aktif' },
      { jenis: 'CBHMN (Calon Pegawai BHMN / PTN-BH)', noSk: '0311/SK/I1.B03/KP/2019', tmt: '01 Maret 2019', status: 'Selesai' },
    ],
    pangkat: [{ pangkat: 'Penata Muda Tk. I (III/b)', noSk: '02145/UN/KP/2020', tmt: '01 Maret 2020', status: 'Aktif' }],
    jabatan: [{ jabatan: 'Asisten Ahli (150 KUM)', noSk: '02199/UN/KP/2020', tmt: '01 Maret 2020', status: 'Aktif' }],
  },
  'dsn-6': {
    pengangkatan: [
      { jenis: 'PNS (Pegawai Negeri Sipil)', noSk: '1402/A2.4/KP/1997', tmt: '01 Februari 1997', status: 'Aktif' },
      { jenis: 'CPNS (Calon Pegawai Negeri Sipil)', noSk: '0512/A2.4/KP/1995', tmt: '01 Desember 1995', status: 'Selesai' },
    ],
    pangkat: [
      { pangkat: 'Pembina Utama (IV/e)', noSk: '09871/M/07/2019', tmt: '01 November 2019', status: 'Aktif' },
      { pangkat: 'Pembina Utama Madya (IV/d)', noSk: '05120/M/07/2013', tmt: '01 Oktober 2013', status: 'Selesai' },
    ],
    jabatan: [
      { jabatan: 'Guru Besar / Profesor (850 KUM)', noSk: '09510/M/07/2019', tmt: '01 Oktober 2019', status: 'Aktif' },
      { jabatan: 'Lektor Kepala (550 KUM)', noSk: '04112/M/07/2010', tmt: '01 April 2010', status: 'Selesai' },
    ],
  },
};

export function normalizeDosen(raw: Partial<Dosen>, idx = 0): Dosen {
  const fakultasRaw = raw.fakultas || 'Biologi Farmasi';
  const fakultas = LEGACY_MAP[fakultasRaw]
    ? LEGACY_MAP[fakultasRaw]
    : DAFTAR_KK.includes(fakultasRaw)
      ? fakultasRaw
      : 'Biologi Farmasi';

  const d: Dosen = {
    id: raw.id || `dsn-${Date.now()}-${idx}`,
    nidn: raw.nidn || '-',
    nip: raw.nip || '-',
    nama: raw.nama || 'Dosen Tanpa Nama',
    fakultas,
    prodi: raw.prodi || '-',
    jabatan: raw.jabatan || 'Tenaga Pengajar',
    status: raw.status || 'Aktif',
    email: raw.email || '-',
    keahlian: raw.keahlian || '-',
    sintaId: raw.sintaId || '-',
    ktp: raw.ktp,
    kk: raw.kk,
    pendidikan: Array.isArray(raw.pendidikan) ? raw.pendidikan : [],
    pendidikanNonFormal: Array.isArray(raw.pendidikanNonFormal) ? raw.pendidikanNonFormal : [],
    sertifikasiDosen: Array.isArray(raw.sertifikasiDosen) ? raw.sertifikasiDosen : [],
    riwayatPengangkatan: Array.isArray(raw.riwayatPengangkatan) ? raw.riwayatPengangkatan : [],
    riwayatPangkat: Array.isArray(raw.riwayatPangkat) ? raw.riwayatPangkat : [],
    riwayatJabatan: Array.isArray(raw.riwayatJabatan) ? raw.riwayatJabatan : [],
    riwayatPengajaran: Array.isArray(raw.riwayatPengajaran) ? raw.riwayatPengajaran : [],
    riwayatBimbingan: Array.isArray(raw.riwayatBimbingan) ? raw.riwayatBimbingan : [],
    riwayatPenguji: Array.isArray(raw.riwayatPenguji) ? raw.riwayatPenguji : [],
    riwayatPerwalian: Array.isArray(raw.riwayatPerwalian) ? raw.riwayatPerwalian : [],
    riwayatBukuAjar: Array.isArray(raw.riwayatBukuAjar) ? raw.riwayatBukuAjar : [],
    penelitian: Array.isArray(raw.penelitian) ? raw.penelitian : [],
    pengabdian: Array.isArray(raw.pengabdian) ? raw.pengabdian : [],
    penunjang: Array.isArray(raw.penunjang) ? raw.penunjang : [],
    kegiatanIlmiah: Array.isArray(raw.kegiatanIlmiah) ? raw.kegiatanIlmiah : [],
    publikasi: Array.isArray(raw.publikasi) ? raw.publikasi : [],
    penghargaan: Array.isArray(raw.penghargaan) ? raw.penghargaan : [],
    riwayatPelatihan: Array.isArray(raw.riwayatPelatihan) ? raw.riwayatPelatihan : [],
    layananKarir: Array.isArray(raw.layananKarir) ? raw.layananKarir : [],
  };

  // KTP & KK
  const presetKtp = PRESET_KTP_KK[d.id];
  if (!d.ktp) {
    if (presetKtp) {
      d.ktp = JSON.parse(JSON.stringify(presetKtp.ktp));
    } else {
      const isFemale = /siti|nadia|putri|dewi|ratna/i.test(d.nama);
      const nipBirth =
        d.nip && d.nip.length >= 8 ? `${d.nip.slice(6, 8)}-${d.nip.slice(4, 6)}-${d.nip.slice(0, 4)}` : '15-07-1988';
      d.ktp = {
        nik: '32730' + String(10000000000 + (idx + 1) * 140888002).slice(0, 11),
        nama: d.nama.toUpperCase(),
        ttl: `BANDUNG, ${nipBirth}`,
        jk: isFemale ? 'PEREMPUAN' : 'LAKI-LAKI',
        goldar: ['O', 'A', 'B', 'AB'][idx % 4],
        alamat: `JL. TAMANSARI RAYA NO. ${12 + idx * 5}`,
        rtrw: '002 / 007',
        kelurahan: 'TAMANSARI',
        kecamatan: 'BANDUNG WETAN',
        kota: 'KOTA BANDUNG',
        provinsi: 'JAWA BARAT',
        agama: 'ISLAM',
        statusKawin: 'KAWIN',
        pekerjaan: 'DOSEN / PNS',
        kewarganegaraan: 'WNI',
        berlaku: 'SEUMUR HIDUP',
      };
    }
  }
  if (!d.kk) {
    if (presetKtp) {
      d.kk = JSON.parse(JSON.stringify(presetKtp.kk));
    } else {
      const isFemale = d.ktp!.jk === 'PEREMPUAN';
      const tglPart = (d.ktp!.ttl.split(',')[1] || '15-07-1988').trim();
      d.kk = {
        noKk: '32730' + String(20000000000 + (idx + 1) * 23109004).slice(0, 11),
        kepalaKeluarga: d.nama.toUpperCase(),
        alamat: d.ktp!.alamat,
        rtrw: d.ktp!.rtrw,
        kelurahan: d.ktp!.kelurahan,
        kecamatan: d.ktp!.kecamatan,
        kota: d.ktp!.kota,
        provinsi: d.ktp!.provinsi,
        kodePos: '40116',
        anggota: [
          {
            nama: d.nama,
            nik: d.ktp!.nik,
            jk: d.ktp!.jk,
            tempatLahir: 'Bandung',
            tglLahir: tglPart,
            agama: d.ktp!.agama,
            pendidikan: d.pendidikan[0]?.jenjang === 'S3' ? 'STRATA III (S3)' : 'STRATA II (S2)',
            pekerjaan: 'DOSEN / PNS',
            statusKawin: 'KAWIN TERCATAT',
            hubungan: 'KEPALA KELUARGA',
            ayah: 'H. Suryono',
            ibu: 'Hj. Kartini',
          },
          {
            nama: isFemale ? 'Ir. Arif Budiman, M.T.' : 'Dewi Sartika, S.E., M.M.',
            nik: '32730' + String(50000000000 + (idx + 1) * 319088005).slice(0, 11),
            jk: isFemale ? 'LAKI-LAKI' : 'PEREMPUAN',
            tempatLahir: 'Jakarta',
            tglLahir: '20-04-1990',
            agama: d.ktp!.agama,
            pendidikan: 'STRATA II (S2)',
            pekerjaan: 'KARYAWAN SWASTA',
            statusKawin: 'KAWIN TERCATAT',
            hubungan: isFemale ? 'SUAMI' : 'ISTRI',
            ayah: 'H. Darmawan',
            ibu: 'Hj. Sulastri',
          },
        ],
      };
    }
  }

  // Jabatan & Pangkat
  const presetJp = PRESET_JP[d.id];
  if (d.riwayatPengangkatan.length === 0) {
    d.riwayatPengangkatan = presetJp
      ? JSON.parse(JSON.stringify(presetJp.pengangkatan))
      : [
          { jenis: 'BHMN (Pegawai Tetap BHMN / PTN-BH)', noSk: '0812/SK/KP/2022', tmt: '01 April 2022', status: 'Aktif' },
          { jenis: 'CBHMN (Calon Pegawai BHMN / PTN-BH)', noSk: '0219/SK/KP/2021', tmt: '01 Maret 2021', status: 'Selesai' },
        ];
  }
  if (d.riwayatPangkat.length === 0) {
    d.riwayatPangkat = presetJp
      ? JSON.parse(JSON.stringify(presetJp.pangkat))
      : [{ pangkat: 'Penata (III/c)', noSk: '05412/UN/KP/2024', tmt: '01 Oktober 2024', status: 'Aktif' }];
  }
  if (d.riwayatJabatan.length === 0) {
    d.riwayatJabatan = presetJp
      ? JSON.parse(JSON.stringify(presetJp.jabatan))
      : [{ jabatan: `${d.jabatan} (150 KUM)`, noSk: '04110/UN/KP/2024', tmt: '01 Oktober 2024', status: 'Aktif' }];
  }

  // Pengajaran Lengkap (Bimbingan, Penguji, Perwalian, Buku Ajar)
  if (d.riwayatBimbingan.length === 0) {
    d.riwayatBimbingan = [
      {
        mahasiswa: 'Rizky Ramadhan (10722019)',
        judul: `[S1] Optimalisasi Metode Analisis & Pemodelan pada Bidang ${d.keahlian || d.prodi}`,
        peran: 'Pembimbing Utama',
        semester: 'Ganjil 2026/2027',
      },
      {
        mahasiswa: 'Nabila Putri Lestari (20724011)',
        judul: `[S2] Studi Komparatif dan Pengembangan Sistem Terapan pada ${d.fakultas}`,
        peran: 'Pembimbing Utama',
        semester: 'Genap 2025/2026',
      },
      {
        mahasiswa: 'Dimas Arya Pratama (10721045)',
        judul: `[S1] Evaluasi Kinerja Instrumen dan Validasi Data Eksperimental ${d.prodi}`,
        peran: 'Pembimbing Pendamping',
        semester: 'Genap 2025/2026',
      },
    ];
  }
  if (d.riwayatPenguji.length === 0) {
    d.riwayatPenguji = [
      {
        mahasiswa: 'Farhan Maulana (20724003)',
        judul: `[S2] Sintesis dan Karakterisasi Lanjut pada Kelompok Keahlian ${d.fakultas}`,
        peran: 'Penguji Utama',
        semester: 'Ganjil 2026/2027',
      },
      {
        mahasiswa: 'Salma Khoirunnisa (10722032)',
        judul: `[S1] Kajian Literatur dan Uji Efektivitas Terapan pada ${d.prodi}`,
        peran: 'Ketua Sidang',
        semester: 'Genap 2025/2026',
      },
    ];
  }
  if (d.riwayatPerwalian.length === 0) {
    d.riwayatPerwalian = [
      { semester: 'Ganjil 2026/2027', prodiAngkatan: `${d.prodi} - Angkatan 2024`, jumlahMhs: 24, noSk: '112/SK/DEKAN/AKD/VIII/2026' },
      { semester: 'Genap 2025/2026', prodiAngkatan: `${d.prodi} - Angkatan 2024`, jumlahMhs: 24, noSk: '029/SK/DEKAN/AKD/I/2026' },
      { semester: 'Ganjil 2025/2026', prodiAngkatan: `${d.prodi} - Angkatan 2023`, jumlahMhs: 21, noSk: '098/SK/DEKAN/AKD/VIII/2025' },
    ];
  }
  if (d.riwayatBukuAjar.length === 0) {
    d.riwayatBukuAjar = [
      {
        judul: `Buku Ajar Fundamental & Aplikasi ${d.keahlian || d.prodi}`,
        jenis: 'Buku Ajar Ber-ISBN',
        penerbitIsbn: 'ITB Press • ISBN 978-623-297-318-3',
        tahun: 2025,
      },
      {
        judul: `Modul Praktikum & Panduan Laboratorium ${d.fakultas}`,
        jenis: 'Modul Praktikum',
        penerbitIsbn: 'Penerbit Akademik Nusantara • ISBN 978-602-541-902-1',
        tahun: 2024,
      },
    ];
  }

  // Pendidikan Non Formal, Sertifikasi, Penghargaan, Pelatihan
  if (d.pendidikanNonFormal.length === 0) {
    d.pendidikanNonFormal = [
      {
        program: `Visiting Scholar & Short Course on Advanced ${d.fakultas}`,
        penyelenggara: 'Leiden Academic Centre for Drug Research (LACDR), Belanda',
        kompetensi: '3 Bulan • Riset Terapan & Instrumentasi',
        tahun: 2023,
      },
      {
        program: 'Executive Academic Leadership & Curriculum Design Program',
        penyelenggara: 'Lembaga Pengembangan Pendidikan & Penjaminan Mutu',
        kompetensi: '48 JP • Kurikulum Berbasis Outcome (OBE)',
        tahun: 2022,
      },
    ];
  }
  if (d.sertifikasiDosen.length === 0) {
    const serdosYear = d.pendidikan[0]?.tahun ? Math.min(2024, d.pendidikan[0].tahun + 2) : 2016;
    d.sertifikasiDosen = [
      {
        nama: 'Sertifikasi Pendidik Profesional untuk Dosen (Serdos)',
        noSertifikat: `1410010040${2100 + idx * 17}`,
        bidangLembaga: `${d.fakultas} • Kemendikbudristek RI`,
        tahun: serdosYear,
      },
      {
        nama: 'Sertifikasi Kompetensi Asesor Akademik & Laboratorium',
        noSertifikat: `BNSP-LSP-2023-00${418 + idx}`,
        bidangLembaga: `${d.keahlian || d.prodi} • BNSP`,
        tahun: 2023,
      },
    ];
  }
  if (d.penghargaan.length === 0) {
    d.penghargaan = [
      {
        nama: 'Penghargaan Dosen Berprestasi Bidang Riset & Inovasi',
        penyelenggara: 'Universitas Nusantara',
        jenis: 'Penghargaan Institusi',
        tahun: 2025,
      },
      {
        nama: 'Best Paper & Presenter Award Konferensi Ilmiah Tahunan',
        penyelenggara: `Konsorsium Keilmuan ${d.fakultas} Indonesia`,
        jenis: 'Penghargaan Nasional',
        tahun: 2024,
      },
    ];
  }
  if (d.riwayatPelatihan.length === 0) {
    d.riwayatPelatihan = [
      {
        nama: 'Pelatihan Peningkatan Keterampilan Dasar Teknik Instruksional (PEKERTI) & AA',
        penyelenggara: 'Direktorat Pengembangan Pendidikan Perguruan Tinggi',
        peranDurasi: 'Lulus • 64 JP',
        tahun: 2021,
      },
      {
        nama: `Workshop Penulisan Artikel Ilmiah Bereputasi Q1 & Manajemen Riset ${d.fakultas}`,
        penyelenggara: 'LPPM & Direktorat Riset dan Pengabdian Masyarakat',
        peranDurasi: 'Peserta • 32 JP',
        tahun: 2025,
      },
    ];
  }

  // Penunjang & Kegiatan Ilmiah
  if (d.penunjang.length === 0) {
    d.penunjang = [
      {
        kegiatan: `Tim Taskforce Akreditasi Internasional & Kurikulum Prodi ${d.prodi}`,
        institusi: 'Universitas Nusantara',
        peran: 'Ketua Tim',
        tingkat: 'Institusi',
        tahun: 2026,
      },
      {
        kegiatan: `Panitia Pengembangan Laboratorium Terpadu Kelompok Keahlian ${d.fakultas}`,
        institusi: `Kelompok Keahlian ${d.fakultas}`,
        peran: 'Koordinator Bidang',
        tingkat: 'Fakultas / Sekolah',
        tahun: 2025,
      },
    ];
  }
  if (d.kegiatanIlmiah.length === 0) {
    d.kegiatanIlmiah = [
      {
        kegiatan: `Mitra Bestari (Peer Reviewer) Jurnal Ilmiah Bereputasi Bidang ${d.fakultas}`,
        institusi: 'Elsevier & Konsorsium Jurnal Ilmiah Nasional',
        peran: 'Mitra Bestari / Reviewer',
        tingkat: 'Internasional',
        tahun: 2026,
      },
      {
        kegiatan: `Konferensi Tahunan & Simposium Nasional ${d.fakultas} Indonesia`,
        institusi: 'Ikatan Profesi & Asosiasi Akademik Indonesia',
        peran: 'Narasumber / Pemakalah Utama',
        tingkat: 'Nasional',
        tahun: 2025,
      },
    ];
  }

  // Publikasi lengkap
  d.publikasi = d.publikasi.map((pub, pIdx) => {
    const isScopus = (pub.indeks || '').toLowerCase().includes('scopus');
    const penulisList =
      pub.penulisList && pub.penulisList.length > 0
        ? pub.penulisList
        : [
            { nama: d.nama, peran: 'Penulis Pertama & Korespondensi' },
            { nama: 'Dr. Rina Wulandari, M.Si.', peran: 'Penulis Anggota (Co-Author)' },
            { nama: 'Muhammad Rizky, S.Farm.', peran: 'Penulis Anggota (Co-Author)' },
          ];
    const slug = (pub.judul || 'Artikel')
      .split(' ')
      .slice(0, 3)
      .join('_')
      .replace(/[^a-zA-Z0-9_]/g, '');
    const yr = pub.tahun || 2026;
    const dokumenList =
      pub.dokumenList && pub.dokumenList.length > 0
        ? pub.dokumenList
        : [
            { jenis: 'Dokumen Artikel', namaFile: `Fullpaper_Artikel_${slug}_${yr}.pdf`, ukuran: '1.4 MB', fileUrl: '' },
            { jenis: 'Dokumen Korespondensi', namaFile: `Bukti_Korespondensi_${slug}_${yr}.pdf`, ukuran: '2.1 MB', fileUrl: '' },
            { jenis: 'Dokumen Turnitin', namaFile: `Hasil_Similarity_Turnitin_${slug}_${yr}.pdf`, ukuran: '860 KB', fileUrl: '' },
          ];

    return {
      ...pub,
      jenisPublikasi: pub.jenisPublikasi || (isScopus ? 'Jurnal Internasional Bereputasi' : 'Jurnal Nasional Terakreditasi'),
      penulisList,
      penulis: penulisList.map((p) => `${p.nama} (${p.peran})`).join('; '),
      jurnal: pub.jurnal || (isScopus ? 'International Journal of Applied Pharmaceutics' : 'Jurnal Sains Farmasi & Klinis'),
      volume: pub.volume || `Vol. ${14 + pIdx * 3}`,
      nomor: pub.nomor || `No. ${2 + pIdx}`,
      tanggalTerbit: pub.tanggalTerbit || `${12 + pIdx * 5} ${pIdx % 2 === 0 ? 'Maret' : 'Agustus'} ${yr}`,
      penerbit: pub.penerbit || (isScopus ? 'Elsevier / IEEE Publishing' : 'Ikatan Apoteker & Konsorsium Perguruan Tinggi'),
      issn: pub.issn || (isScopus ? '1551-3203 (Print) / 1941-0050 (Online)' : '2442-5435 (Print) / 2477-2364 (Online)'),
      indeks: pub.indeks || 'Scopus Q1',
      sjr: pub.sjr || (isScopus ? '1.84 (Q1)' : '0.32 (SINTA 2)'),
      doi: pub.doi || `10.1109/SIMDOS.${yr}.${84120 + idx * 100 + pIdx}`,
      dokumenList,
      dokumen: dokumenList.map((dk) => `${dk.jenis}: ${dk.namaFile}`).join('; '),
    };
  });

  return d;
}

export function getInitials(fullName: string): string {
  if (!fullName) return 'DS';
  const cleaned = fullName
    .replace(
      /Prof\.|Dr\.|dr\.|Ir\.|H\.|Hj\.|S\.Kom\.|S\.T\.|S\.E\.|S\.H\.|M\.Kom\.|M\.T\.|M\.Si\.|M\.Sc\.|M\.H\.|M\.A\.|Ph\.D\.|Sp\.PD\.|Ak\./gi,
      '',
    )
    .replace(/,/g, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getAvatarColor(id: string): string {
  const colors = [
    'from-blue-600 to-indigo-700',
    'from-indigo-600 to-purple-700',
    'from-slate-700 to-slate-900',
    'from-cyan-600 to-blue-700',
    'from-emerald-600 to-teal-700',
    'from-amber-600 to-orange-700',
  ];
  let hash = 0;
  const str = String(id || 'dsn');
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}
