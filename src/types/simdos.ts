export interface BuktiDokumen {
  label?: string;
  url?: string;
  fileName?: string;
  mimeType?: string;
  size?: string;
  dataUrl?: string;
}

export interface KtpData {
  nik: string;
  nama: string;
  ttl: string;
  jk: string;
  goldar: string;
  alamat: string;
  rtrw: string;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  provinsi: string;
  agama: string;
  statusKawin: string;
  pekerjaan: string;
  kewarganegaraan: string;
  berlaku: string;
}

export interface KkAnggota {
  nama: string;
  nik: string;
  jk: string;
  tempatLahir: string;
  tglLahir: string;
  agama: string;
  pendidikan: string;
  pekerjaan: string;
  statusKawin: string;
  hubungan: string;
  ayah: string;
  ibu: string;
}

export interface KkData {
  noKk: string;
  kepalaKeluarga: string;
  alamat: string;
  rtrw: string;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  provinsi: string;
  kodePos: string;
  anggota: KkAnggota[];
}

export interface PendidikanItem {
  jenjang: string;
  pt: string;
  prodi: string;
  tahun: number;
  gelar?: string;
}

export interface PendidikanNonFormalItem {
  program: string;
  penyelenggara: string;
  kompetensi: string;
  tahun: number;
}

export interface SertifikasiItem {
  nama: string;
  noSertifikat: string;
  bidangLembaga: string;
  tahun: number;
}

export interface PengangkatanItem {
  jenis: string;
  noSk: string;
  tmt: string;
  status: string;
}

export interface PangkatItem {
  pangkat: string;
  noSk: string;
  tmt: string;
  status: string;
}

export interface JabatanItem {
  jabatan: string;
  noSk: string;
  tmt: string;
  status: string;
}

export interface RiwayatPengajaranItem {
  matkul: string;
  prodi: string;
  semester: string;
  sks: number;
  buktiSkDekan?: BuktiDokumen;
  buktiKuesioner?: BuktiDokumen;
}

export interface BimbinganItem {
  mahasiswa: string;
  judul: string;
  peran: string;
  semester: string;
}

export interface PengujiItem {
  mahasiswa: string;
  judul: string;
  peran: string;
  semester: string;
}

export interface PerwalianItem {
  semester: string;
  prodiAngkatan: string;
  jumlahMhs: number;
  noSk: string;
}

export interface TimPeranItem {
  nama: string;
  peran: string;
}

export interface BukuAjarItem {
  judul: string;
  jenis: string;
  penerbitIsbn: string;
  tahun: number;
  timList?: TimPeranItem[];
  timText?: string;
}

export interface PenelitianItem {
  judul: string;
  skema: string;
  peran: string;
  tahun: number;
  timList?: TimPeranItem[];
  timText?: string;
}

export interface PengabdianItem {
  judul: string;
  mitra: string;
  peran: string;
  tahun: number;
  timList?: TimPeranItem[];
  timText?: string;
}

export interface PenunjangItem {
  kegiatan: string;
  institusi: string;
  peran: string;
  tingkat: string;
  tahun: number;
}

export interface PublikasiDokumenItem {
  jenis: string;
  namaFile: string;
  ukuran?: string;
  fileUrl?: string;
}

export interface PublikasiItem {
  jenisPublikasi?: string;
  judul: string;
  penulisList?: TimPeranItem[];
  penulis?: string;
  jurnal: string;
  volume?: string;
  nomor?: string;
  tanggalTerbit?: string;
  tahun: number;
  penerbit?: string;
  issn?: string;
  indeks: string;
  sjr?: string;
  doi?: string;
  dokumenList?: PublikasiDokumenItem[];
  dokumen?: string;
}

export interface PenghargaanItem {
  nama: string;
  penyelenggara: string;
  jenis: string;
  tahun: number;
}

export interface PelatihanItem {
  nama: string;
  penyelenggara: string;
  peranDurasi: string;
  tahun: number;
}

export interface LayananKarirItem {
  jenis: string;
  keterangan: string;
  tanggal: string;
  status: string;
}

export interface Dosen {
  id: string;
  nidn: string;
  nip: string;
  nama: string;
  fakultas: string;
  prodi: string;
  jabatan: string;
  status: string;
  email: string;
  keahlian: string;
  sintaId: string;
  ktp?: KtpData;
  kk?: KkData;
  pendidikan: PendidikanItem[];
  pendidikanNonFormal: PendidikanNonFormalItem[];
  sertifikasiDosen: SertifikasiItem[];
  riwayatPengangkatan: PengangkatanItem[];
  riwayatPangkat: PangkatItem[];
  riwayatJabatan: JabatanItem[];
  riwayatPengajaran: RiwayatPengajaranItem[];
  riwayatBimbingan: BimbinganItem[];
  riwayatPenguji: PengujiItem[];
  riwayatPerwalian: PerwalianItem[];
  riwayatBukuAjar: BukuAjarItem[];
  penelitian: PenelitianItem[];
  pengabdian: PengabdianItem[];
  penunjang: PenunjangItem[];
  kegiatanIlmiah: PenunjangItem[];
  publikasi: PublikasiItem[];
  penghargaan: PenghargaanItem[];
  riwayatPelatihan: PelatihanItem[];
  layananKarir: LayananKarirItem[];
}

export interface Jadwal {
  id: string;
  dosenId: string;
  matkul: string;
  hari: string;
  jam: string;
  sks: number;
  kelas: string;
  ruang: string;
  buktiSkDekan?: BuktiDokumen;
  buktiKuesioner?: BuktiDokumen;
}

export type MainTab = 'dashboard' | 'dosen' | 'jadwal' | 'tridharma' | 'profil-dosen';

export type ProfilSectionId =
  | 'sec-profil'
  | 'sec-pendidikan'
  | 'sec-jabatan'
  | 'sec-mengajar'
  | 'sec-penelitian'
  | 'sec-pengabdian'
  | 'sec-penunjang'
  | 'sec-publikasi'
  | 'sec-penghargaan'
  | 'sec-layanan-karir';

export type RiwayatModalType =
  | 'pendidikan'
  | 'pendidikanNonFormal'
  | 'sertifikasi'
  | 'pengangkatan'
  | 'pangkat'
  | 'jabatan'
  | 'pengajaran'
  | 'bimbingan'
  | 'penguji'
  | 'perwalian'
  | 'buku'
  | 'penelitian'
  | 'pengabdian'
  | 'penunjang'
  | 'kegiatanIlmiah'
  | 'publikasi'
  | 'penghargaan'
  | 'pelatihan'
  | 'karir';

export type RiwayatFieldKey =
  | 'pendidikan'
  | 'pendidikanNonFormal'
  | 'sertifikasiDosen'
  | 'riwayatPengangkatan'
  | 'riwayatPangkat'
  | 'riwayatJabatan'
  | 'riwayatPengajaran'
  | 'riwayatBimbingan'
  | 'riwayatPenguji'
  | 'riwayatPerwalian'
  | 'riwayatBukuAjar'
  | 'penelitian'
  | 'pengabdian'
  | 'penunjang'
  | 'kegiatanIlmiah'
  | 'publikasi'
  | 'penghargaan'
  | 'riwayatPelatihan'
  | 'layananKarir';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'error';
}
