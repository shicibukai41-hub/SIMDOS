import React, { useEffect, useState } from 'react';
import { CheckCircle2, FilePlus2, FolderPlus, Trash2, Upload, UserPlus, X } from 'lucide-react';
import {
  BuktiDokumen,
  Dosen,
  PublikasiDokumenItem,
  RiwayatFieldKey,
  RiwayatModalType,
  TimPeranItem,
} from '../types/simdos';
import { normalizeExternalUrl, uploadDocumentFile } from '../utils/documentUtils';
import { DocumentEvidenceInput } from './DocumentEvidenceInput';

export const FIELD_TO_MODAL_TYPE: Record<RiwayatFieldKey, RiwayatModalType> = {
  pendidikan: 'pendidikan',
  pendidikanNonFormal: 'pendidikanNonFormal',
  sertifikasiDosen: 'sertifikasi',
  riwayatPengangkatan: 'pengangkatan',
  riwayatPangkat: 'pangkat',
  riwayatJabatan: 'jabatan',
  riwayatPengajaran: 'pengajaran',
  riwayatBimbingan: 'bimbingan',
  riwayatPenguji: 'penguji',
  riwayatPerwalian: 'perwalian',
  riwayatBukuAjar: 'buku',
  penelitian: 'penelitian',
  pengabdian: 'pengabdian',
  penunjang: 'penunjang',
  kegiatanIlmiah: 'kegiatanIlmiah',
  publikasi: 'publikasi',
  penghargaan: 'penghargaan',
  riwayatPelatihan: 'pelatihan',
  layananKarir: 'karir',
};

const MODAL_TITLES: Record<RiwayatModalType, string> = {
  pendidikan: 'Tambah Riwayat Pendidikan Formal',
  pendidikanNonFormal: 'Tambah Pendidikan Non Formal',
  sertifikasi: 'Tambah Sertifikasi Dosen',
  pengangkatan: 'Tambah Data Pengangkatan sebagai Dosen',
  pangkat: 'Tambah Riwayat Pangkat dan Golongan',
  jabatan: 'Tambah Riwayat Jabatan Fungsional',
  pengajaran: 'Tambah Riwayat Pengajaran Mata Kuliah',
  bimbingan: 'Tambah Riwayat Bimbingan Mahasiswa',
  penguji: 'Tambah Riwayat Penguji Mahasiswa',
  perwalian: 'Tambah Riwayat Dosen Wali Mahasiswa',
  buku: 'Tambah Daftar Buku / Materi Ajar',
  penelitian: 'Tambah Riwayat Penelitian',
  pengabdian: 'Tambah Pengabdian kepada Masyarakat',
  penunjang: 'Tambah Kepanitiaan / Pengembangan Instansi',
  kegiatanIlmiah: 'Tambah Kegiatan Ilmiah',
  publikasi: 'Tambah Publikasi Ilmiah',
  penghargaan: 'Tambah Daftar Penghargaan',
  pelatihan: 'Tambah Riwayat Pelatihan',
  karir: 'Ajukan Layanan Karir & Pengembangan Dosen',
};

const TIM_ROLE_OPTIONS: Record<'buku' | 'penelitian' | 'pengabdian', string[]> = {
  penelitian: ['Ketua', 'Anggota', 'Asisten Peneliti'],
  pengabdian: ['Ketua', 'Anggota', 'Instruktur', 'Tenaga Ahli', 'Narasumber'],
  buku: ['Penulis Utama', 'Penulis Anggota', 'Editor', 'Kontributor'],
};

interface RiwayatModalProps {
  open: boolean;
  type: RiwayatModalType | null;
  editIndex: number | null;
  dosen: Dosen | null;
  onClose: () => void;
  onSave: (type: RiwayatModalType, payload: unknown, editIndex: number | null) => void;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error') => void;
}

export const RiwayatModal: React.FC<RiwayatModalProps> = ({
  open,
  type,
  editIndex,
  dosen,
  onClose,
  onSave,
  onPreviewDoc,
  onToast,
}) => {
  const [f1, setF1] = useState('');
  const [f2, setF2] = useState('');
  const [f3, setF3] = useState('');
  const [f4, setF4] = useState('');
  const [f5, setF5] = useState('');

  // Pengajaran proofs (SK Dekan & Kuesioner)
  const [buktiSkDekan, setBuktiSkDekan] = useState<BuktiDokumen | undefined>(undefined);
  const [buktiKuesioner, setBuktiKuesioner] = useState<BuktiDokumen | undefined>(undefined);

  // Tim & peran (buku, penelitian, pengabdian)
  const [timList, setTimList] = useState<TimPeranItem[]>([]);

  // Publikasi extended state
  const [pubJenis, setPubJenis] = useState('Jurnal Internasional Bereputasi');
  const [pubPenerbit, setPubPenerbit] = useState('');
  const [pubVolume, setPubVolume] = useState('');
  const [pubNomor, setPubNomor] = useState('');
  const [pubTanggal, setPubTanggal] = useState('');
  const [pubIssn, setPubIssn] = useState('');
  const [pubSjr, setPubSjr] = useState('');
  const [pubDoi, setPubDoi] = useState('');
  const [pubPenulis, setPubPenulis] = useState<TimPeranItem[]>([]);
  const [pubDokumen, setPubDokumen] = useState<PublikasiDokumenItem[]>([]);

  useEffect(() => {
    if (!open || !type || !dosen) return;

    setBuktiSkDekan(undefined);
    setBuktiKuesioner(undefined);

    const isEdit = editIndex !== null;

    if (type === 'pendidikan') {
      const item = isEdit ? dosen.pendidikan[editIndex] : null;
      setF1(item?.jenjang || 'S3');
      setF2(item?.pt || '');
      setF3(item?.prodi || '');
      setF4(String(item?.tahun || 2024));
    } else if (type === 'pendidikanNonFormal') {
      const item = isEdit ? dosen.pendidikanNonFormal[editIndex] : null;
      setF1(item?.program || '');
      setF2(item?.penyelenggara || '');
      setF3(item?.kompetensi || '');
      setF4(String(item?.tahun || 2025));
    } else if (type === 'sertifikasi') {
      const item = isEdit ? dosen.sertifikasiDosen[editIndex] : null;
      setF1(item?.nama || 'Sertifikasi Pendidik Profesional (Serdos)');
      setF2(item?.noSertifikat || '');
      setF3(item?.bidangLembaga || '');
      setF4(String(item?.tahun || 2024));
    } else if (type === 'pengangkatan') {
      const item = isEdit ? dosen.riwayatPengangkatan[editIndex] : null;
      setF1(item?.jenis || 'PNS (Pegawai Negeri Sipil)');
      setF2(item?.noSk || '');
      setF3(item?.tmt || '');
      setF4(item?.status || 'Aktif');
    } else if (type === 'pangkat') {
      const item = isEdit ? dosen.riwayatPangkat[editIndex] : null;
      setF1(item?.pangkat || 'Pembina (IV/a)');
      setF2(item?.noSk || '');
      setF3(item?.tmt || '');
      setF4(item?.status || 'Aktif');
    } else if (type === 'jabatan') {
      const item = isEdit ? dosen.riwayatJabatan[editIndex] : null;
      setF1(item?.jabatan || 'Lektor Kepala (400 KUM)');
      setF2(item?.noSk || '');
      setF3(item?.tmt || '');
      setF4(item?.status || 'Aktif');
    } else if (type === 'pengajaran') {
      const item = isEdit ? dosen.riwayatPengajaran[editIndex] : null;
      setF1(item?.matkul || '');
      setF2(item?.prodi || dosen.prodi || '');
      setF3(item?.semester || 'Genap 2025/2026');
      setF4(String(item?.sks || 3));
      setBuktiSkDekan(item?.buktiSkDekan ? { ...item.buktiSkDekan } : undefined);
      setBuktiKuesioner(item?.buktiKuesioner ? { ...item.buktiKuesioner } : undefined);
    } else if (type === 'bimbingan') {
      const item = isEdit ? dosen.riwayatBimbingan[editIndex] : null;
      setF1(item?.mahasiswa || '');
      setF2(item?.judul || '');
      setF3(item?.peran || 'Pembimbing Utama');
      setF4(item?.semester || 'Ganjil 2026/2027');
    } else if (type === 'penguji') {
      const item = isEdit ? dosen.riwayatPenguji[editIndex] : null;
      setF1(item?.mahasiswa || '');
      setF2(item?.judul || '');
      setF3(item?.peran || 'Penguji Utama');
      setF4(item?.semester || 'Ganjil 2026/2027');
    } else if (type === 'perwalian') {
      const item = isEdit ? dosen.riwayatPerwalian[editIndex] : null;
      setF1(item?.semester || 'Ganjil 2026/2027');
      setF2(item?.prodiAngkatan || '');
      setF3(String(item?.jumlahMhs || 22));
      setF4(item?.noSk || '');
    } else if (type === 'buku') {
      const item = isEdit ? dosen.riwayatBukuAjar[editIndex] : null;
      setF1(item?.judul || '');
      setF2(item?.jenis || 'Buku Ajar Ber-ISBN');
      setF3(item?.penerbitIsbn || '');
      setF4(String(item?.tahun || 2026));
      setTimList(
        item?.timList && item.timList.length > 0
          ? item.timList.map((t) => ({ ...t }))
          : [
              { nama: dosen.nama, peran: 'Penulis Utama' },
              { nama: '', peran: 'Penulis Anggota' },
            ],
      );
    } else if (type === 'penelitian') {
      const item = isEdit ? dosen.penelitian[editIndex] : null;
      setF1(item?.judul || '');
      setF2(item?.skema || '');
      setF3(item?.peran || 'Ketua');
      setF4(String(item?.tahun || 2026));
      setTimList(
        item?.timList && item.timList.length > 0
          ? item.timList.map((t) => ({ ...t }))
          : [
              { nama: dosen.nama, peran: 'Ketua' },
              { nama: '', peran: 'Anggota' },
            ],
      );
    } else if (type === 'pengabdian') {
      const item = isEdit ? dosen.pengabdian[editIndex] : null;
      setF1(item?.judul || '');
      setF2(item?.mitra || '');
      setF3(item?.peran || 'Ketua');
      setF4(String(item?.tahun || 2026));
      setTimList(
        item?.timList && item.timList.length > 0
          ? item.timList.map((t) => ({ ...t }))
          : [
              { nama: dosen.nama, peran: 'Ketua' },
              { nama: '', peran: 'Anggota' },
            ],
      );
    } else if (type === 'penunjang') {
      const item = isEdit ? dosen.penunjang[editIndex] : null;
      setF1(item?.kegiatan || '');
      setF2(item?.institusi || '');
      setF3(item?.peran || '');
      setF4(String(item?.tahun || 2026));
      setF5(item?.tingkat || 'Institusi');
    } else if (type === 'kegiatanIlmiah') {
      const item = isEdit ? dosen.kegiatanIlmiah[editIndex] : null;
      setF1(item?.kegiatan || '');
      setF2(item?.institusi || '');
      setF3(item?.peran || 'Narasumber / Pemakalah Utama');
      setF4(String(item?.tahun || 2026));
      setF5(item?.tingkat || 'Internasional');
    } else if (type === 'publikasi') {
      const item = isEdit ? dosen.publikasi[editIndex] : null;
      setPubJenis(item?.jenisPublikasi || 'Jurnal Internasional Bereputasi');
      setF1(item?.judul || '');
      setF2(item?.jurnal || '');
      setF3(item?.indeks || 'Scopus Q1');
      setF4(String(item?.tahun || 2026));
      setPubPenerbit(item?.penerbit || '');
      setPubVolume(item?.volume || '');
      setPubNomor(item?.nomor || '');
      setPubTanggal(item?.tanggalTerbit || '');
      setPubIssn(item?.issn || '');
      setPubSjr(item?.sjr || '');
      setPubDoi(item?.doi || '');
      setPubPenulis(
        item?.penulisList && item.penulisList.length > 0
          ? item.penulisList.map((p) => ({ ...p }))
          : [
              { nama: dosen.nama, peran: 'Penulis Pertama & Korespondensi' },
              { nama: '', peran: 'Penulis Anggota (Co-Author)' },
            ],
      );
      setPubDokumen(
        item?.dokumenList && item.dokumenList.length > 0
          ? item.dokumenList.map((d) => ({ ...d }))
          : [
              { jenis: 'Dokumen Artikel', namaFile: '', ukuran: '', fileUrl: '' },
              { jenis: 'Dokumen Korespondensi', namaFile: '', ukuran: '', fileUrl: '' },
              { jenis: 'Dokumen Turnitin', namaFile: '', ukuran: '', fileUrl: '' },
            ],
      );
    } else if (type === 'penghargaan') {
      const item = isEdit ? dosen.penghargaan[editIndex] : null;
      setF1(item?.nama || '');
      setF2(item?.penyelenggara || '');
      setF3(item?.jenis || 'Penghargaan Nasional');
      setF4(String(item?.tahun || 2026));
    } else if (type === 'pelatihan') {
      const item = isEdit ? dosen.riwayatPelatihan[editIndex] : null;
      setF1(item?.nama || '');
      setF2(item?.penyelenggara || '');
      setF3(item?.peranDurasi || '');
      setF4(String(item?.tahun || 2026));
    } else if (type === 'karir') {
      const item = isEdit ? dosen.layananKarir[editIndex] : null;
      setF1(item?.jenis || 'Usulan Kenaikan Jabatan Fungsional (PAK)');
      setF2(item?.keterangan || '');
      setF3(item?.tanggal || '02 Desember 2026');
      setF4(item?.status || 'Diajukan ke Kepegawaian');
    }
  }, [open, type, editIndex, dosen]);

  if (!open || !type || !dosen) return null;

  const normalizeDocBeforeSave = (doc?: BuktiDokumen): BuktiDokumen | undefined => {
    if (!doc) return undefined;
    const label = doc.label?.trim() || '';
    const url = doc.url?.trim() ? normalizeExternalUrl(doc.url) : '';
    const fileName = doc.fileName?.trim() || undefined;
    if (!label && !url && !fileName && !doc.dataUrl) return undefined;
    return {
      label: label || undefined,
      url: url || undefined,
      fileName,
      mimeType: doc.mimeType,
      size: doc.size,
      dataUrl: doc.dataUrl,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const s1 = f1.trim();
    const s2 = f2.trim();
    const s3 = f3.trim();
    const s4 = f4.trim();

    if (type === 'pendidikan') {
      onSave(type, { jenjang: s1, pt: s2, prodi: s3, tahun: Number(s4) }, editIndex);
    } else if (type === 'pendidikanNonFormal') {
      onSave(type, { program: s1, penyelenggara: s2, kompetensi: s3, tahun: Number(s4) }, editIndex);
    } else if (type === 'sertifikasi') {
      onSave(type, { nama: s1, noSertifikat: s2, bidangLembaga: s3, tahun: Number(s4) }, editIndex);
    } else if (type === 'pengangkatan') {
      onSave(type, { jenis: s1, noSk: s2, tmt: s3, status: s4 }, editIndex);
    } else if (type === 'pangkat') {
      onSave(type, { pangkat: s1, noSk: s2, tmt: s3, status: s4 }, editIndex);
    } else if (type === 'jabatan') {
      onSave(type, { jabatan: s1, noSk: s2, tmt: s3, status: s4 }, editIndex);
    } else if (type === 'pengajaran') {
      onSave(
        type,
        {
          matkul: s1,
          prodi: s2,
          semester: s3,
          sks: Number(s4),
          buktiSkDekan: normalizeDocBeforeSave(buktiSkDekan),
          buktiKuesioner: normalizeDocBeforeSave(buktiKuesioner),
        },
        editIndex,
      );
    } else if (type === 'bimbingan') {
      onSave(type, { mahasiswa: s1, judul: s2, peran: s3, semester: s4 }, editIndex);
    } else if (type === 'penguji') {
      onSave(type, { mahasiswa: s1, judul: s2, peran: s3, semester: s4 }, editIndex);
    } else if (type === 'perwalian') {
      onSave(type, { semester: s1, prodiAngkatan: s2, jumlahMhs: Number(s3), noSk: s4 }, editIndex);
    } else if (type === 'buku') {
      const cleanTim = timList.filter((t) => t.nama.trim() !== '');
      const finalTim = cleanTim.length > 0 ? cleanTim : [{ nama: dosen.nama, peran: 'Penulis Utama' }];
      onSave(
        type,
        {
          judul: s1,
          jenis: s2,
          penerbitIsbn: s3,
          tahun: Number(s4),
          timList: finalTim,
          timText: finalTim.map((t) => `${t.nama} (${t.peran})`).join('; '),
        },
        editIndex,
      );
    } else if (type === 'penelitian') {
      const cleanTim = timList.filter((t) => t.nama.trim() !== '');
      const finalTim = cleanTim.length > 0 ? cleanTim : [{ nama: dosen.nama, peran: s3 || 'Ketua' }];
      onSave(
        type,
        {
          judul: s1,
          skema: s2,
          peran: s3,
          tahun: Number(s4),
          timList: finalTim,
          timText: finalTim.map((t) => `${t.nama} (${t.peran})`).join('; '),
        },
        editIndex,
      );
    } else if (type === 'pengabdian') {
      const cleanTim = timList.filter((t) => t.nama.trim() !== '');
      const finalTim = cleanTim.length > 0 ? cleanTim : [{ nama: dosen.nama, peran: s3 || 'Ketua' }];
      onSave(
        type,
        {
          judul: s1,
          mitra: s2,
          peran: s3,
          tahun: Number(s4),
          timList: finalTim,
          timText: finalTim.map((t) => `${t.nama} (${t.peran})`).join('; '),
        },
        editIndex,
      );
    } else if (type === 'penunjang') {
      onSave(type, { kegiatan: s1, institusi: s2, peran: s3, tingkat: f5 || 'Institusi', tahun: Number(s4) }, editIndex);
    } else if (type === 'kegiatanIlmiah') {
      onSave(type, { kegiatan: s1, institusi: s2, peran: s3, tingkat: f5 || 'Nasional', tahun: Number(s4) }, editIndex);
    } else if (type === 'publikasi') {
      const cleanAuthors = pubPenulis.filter((p) => p.nama.trim() !== '');
      const finalAuthors =
        cleanAuthors.length > 0 ? cleanAuthors : [{ nama: dosen.nama, peran: 'Penulis Pertama & Korespondensi' }];
      const cleanDocs = pubDokumen.filter((d) => d.namaFile.trim() !== '');
      const finalDocs =
        cleanDocs.length > 0
          ? cleanDocs
          : [{ jenis: 'Dokumen Artikel', namaFile: `Fullpaper_${s1.split(' ').slice(0, 2).join('_')}.pdf`, ukuran: '1.1 MB', fileUrl: '' }];
      onSave(
        type,
        {
          jenisPublikasi: pubJenis,
          judul: s1,
          penulisList: finalAuthors,
          penulis: finalAuthors.map((p) => `${p.nama} (${p.peran})`).join('; '),
          jurnal: s2,
          volume: pubVolume.trim() || '-',
          nomor: pubNomor.trim() || '-',
          tanggalTerbit: pubTanggal.trim() || s4,
          tahun: Number(s4),
          penerbit: pubPenerbit.trim() || '-',
          issn: pubIssn.trim() || '-',
          indeks: s3,
          sjr: pubSjr.trim() || '-',
          doi: pubDoi.trim() || '-',
          dokumenList: finalDocs,
          dokumen: finalDocs.map((d) => `${d.jenis}: ${d.namaFile}`).join('; '),
        },
        editIndex,
      );
    } else if (type === 'penghargaan') {
      onSave(type, { nama: s1, penyelenggara: s2, jenis: s3, tahun: Number(s4) }, editIndex);
    } else if (type === 'pelatihan') {
      onSave(type, { nama: s1, penyelenggara: s2, peranDurasi: s3, tahun: Number(s4) }, editIndex);
    } else if (type === 'karir') {
      onSave(type, { jenis: s1, keterangan: s2, tanggal: s3, status: s4 }, editIndex);
    }
  };

  const handleUploadPubDoc = async (idx: number, file: File) => {
    try {
      const uploaded = await uploadDocumentFile(file);
      setPubDokumen((prev) =>
        prev.map((row, i) =>
          i === idx ? { ...row, namaFile: uploaded.fileName, ukuran: uploaded.size, fileUrl: uploaded.url || uploaded.dataUrl || '' } : row,
        ),
      );
      onToast(`Dokumen "${uploaded.fileName}" (${uploaded.size}) berhasil dilampirkan`);
    } catch {
      onToast('Gagal mengunggah dokumen publikasi', 'error');
    }
  };

  const renderTimSection = (roleType: 'buku' | 'penelitian' | 'pengabdian', title: string, desc: string) => {
    const roles = TIM_ROLE_OPTIONS[roleType];
    return (
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <label className="block text-xs font-bold text-slate-800">{title}</label>
            <p className="text-[11px] text-slate-500">{desc}</p>
          </div>
          <button
            type="button"
            onClick={() => setTimList((prev) => [...prev, { nama: '', peran: roles[1] || roles[0] }])}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Tambah Nama</span>
          </button>
        </div>
        <div className="space-y-2">
          {timList.map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded-xl border border-slate-200/80 shadow-2xs"
            >
              <div className="col-span-1 text-center">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                  {idx + 1}
                </span>
              </div>
              <div className="col-span-11 sm:col-span-6">
                <input
                  type="text"
                  value={row.nama}
                  onChange={(e) =>
                    setTimList((prev) => prev.map((it, i) => (i === idx ? { ...it, nama: e.target.value } : it)))
                  }
                  placeholder="Nama lengkap..."
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="col-span-10 sm:col-span-4">
                <select
                  value={row.peran}
                  onChange={(e) =>
                    setTimList((prev) => prev.map((it, i) => (i === idx ? { ...it, peran: e.target.value } : it)))
                  }
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white focus:outline-none focus:border-indigo-500"
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1 text-right">
                <button
                  type="button"
                  onClick={() => {
                    if (timList.length <= 1) {
                      onToast('Minimal harus terdapat 1 nama', 'warning');
                      return;
                    }
                    setTimList((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const title = editIndex !== null ? MODAL_TITLES[type].replace(/^Tambah|^Ajukan/, 'Edit') : MODAL_TITLES[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <FolderPlus className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">{title}</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {type === 'pengajaran' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Mata Kuliah <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={f1}
                  onChange={(e) => setF1(e.target.value)}
                  placeholder="Contoh: Struktur Data & Algoritma"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Program Studi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={f2}
                  onChange={(e) => setF2(e.target.value)}
                  placeholder="Contoh: Teknik Informatika / S2 Farmasi"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Semester <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={f3}
                    onChange={(e) => setF3(e.target.value)}
                    placeholder="Contoh: Genap 2025/2026"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SKS <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={6}
                    value={f4}
                    onChange={(e) => setF4(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* KOLOM BUKTI SK DEKAN & KUESIONER */}
              <div className="pt-2 border-t border-slate-200/80 space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Bukti Dokumen Pengajaran (Aktif &amp; Dapat Diklik di CV PDF)
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Masukkan link (Google Drive / Repositori) atau unggah file PDF/gambar agar tautan bisa langsung diklik dan dilihat saat unduh/cetak CV (PDF).
                  </p>
                </div>

                <DocumentEvidenceInput
                  title="Bukti SK Dekan"
                  subtitle="SK Mengajar / Penugasan Perkuliahan"
                  labelPlaceholder="Contoh: SK Dekan No. 112/SK/DEKAN/2026"
                  urlPlaceholder="https://drive.google.com/file/d/..."
                  accentColor="indigo"
                  value={buktiSkDekan}
                  onChange={setBuktiSkDekan}
                  onPreview={onPreviewDoc}
                  onToast={onToast}
                />

                <DocumentEvidenceInput
                  title="Bukti Kuesioner"
                  subtitle="Hasil Evaluasi / Kuesioner Perkuliahan"
                  labelPlaceholder="Contoh: Kuesioner Perkuliahan (IPD 3.92)"
                  urlPlaceholder="https://drive.google.com/file/d/..."
                  accentColor="emerald"
                  value={buktiKuesioner}
                  onChange={setBuktiKuesioner}
                  onPreview={onPreviewDoc}
                  onToast={onToast}
                />
              </div>
            </>
          )}

          {type === 'pendidikan' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jenjang Pendidikan</label>
                <select value={f1} onChange={(e) => setF1(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                  <option value="S3">S3 (Doktor)</option>
                  <option value="Sp.2">Spesialis 2 (Sp.2)</option>
                  <option value="S2">S2 (Magister)</option>
                  <option value="Sp.1">Spesialis 1 (Sp.1)</option>
                  <option value="S1">S1 (Sarjana)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Perguruan Tinggi</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} placeholder="Contoh: Institut Teknologi Bandung" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Program Studi</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} placeholder="Contoh: Ilmu Komputer" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun Lulus</label>
                  <input type="number" required value={f4} onChange={(e) => setF4(e.target.value)} min={1970} max={2030} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'pendidikanNonFormal' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Program / Kursus / Fellowship</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} placeholder="Contoh: Post-Doctoral Research Fellowship" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Lembaga Penyelenggara / Negara</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} placeholder="Contoh: Leiden University, Belanda" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Durasi / Bidang Kompetensi</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} placeholder="Contoh: 6 Bulan • Drug Delivery System" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required value={f4} onChange={(e) => setF4(e.target.value)} min={1980} max={2030} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'sertifikasi' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis / Nama Sertifikasi</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Registrasi / Sertifikat</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Bidang Ilmu / Lembaga Penerbit</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun Lulus</label>
                  <input type="number" required value={f4} onChange={(e) => setF4(e.target.value)} min={1990} max={2030} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {(type === 'pengangkatan' || type === 'pangkat' || type === 'jabatan') && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {type === 'pengangkatan'
                    ? 'Jenis / Status Pengangkatan'
                    : type === 'pangkat'
                      ? 'Pangkat / Golongan Ruang'
                      : 'Jabatan Fungsional & Angka Kredit'}
                </label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor SK</label>
                  <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">TMT</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} placeholder="Contoh: 01 Oktober 2025" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select value={f4} onChange={(e) => setF4(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                  <option value="Aktif">Aktif</option>
                  <option value="Selesai">Selesai (Riwayat Sebelumnya)</option>
                </select>
              </div>
            </>
          )}

          {(type === 'bimbingan' || type === 'penguji') && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama &amp; NIM Mahasiswa</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} placeholder="Contoh: Muhammad Rizky (10722014)" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jenjang &amp; Judul Karya Akhir / Sidang</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} placeholder="Contoh: [S1] Formulasi Sediaan Nanoemulsi" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peran</label>
                  <select value={f3} onChange={(e) => setF3(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    {type === 'bimbingan' ? (
                      <>
                        <option value="Pembimbing Utama">Pembimbing Utama</option>
                        <option value="Pembimbing Pendamping">Pembimbing Pendamping</option>
                        <option value="Promotor (S3)">Promotor (S3)</option>
                        <option value="Ko-Promotor (S3)">Ko-Promotor (S3)</option>
                      </>
                    ) : (
                      <>
                        <option value="Penguji Utama">Penguji Utama</option>
                        <option value="Ketua Sidang">Ketua Sidang</option>
                        <option value="Anggota Penguji">Anggota Penguji</option>
                      </>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Semester / Tahun</label>
                  <input type="text" required value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'perwalian' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Semester &amp; Tahun Akademik</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Program Studi &amp; Angkatan</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jml Mahasiswa</label>
                  <input type="number" required min={1} max={150} value={f3} onChange={(e) => setF3(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">No. SK Perwalian</label>
                  <input type="text" required value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'buku' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Buku / Materi Ajar</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              {renderTimSection('buku', 'Nama Penyusun & Peran', 'Satu baris untuk satu nama penyusun beserta perannya')}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Materi Ajar</label>
                  <select value={f2} onChange={(e) => setF2(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Buku Ajar Ber-ISBN">Buku Ajar Ber-ISBN</option>
                    <option value="Buku Referensi">Buku Referensi</option>
                    <option value="Modul Praktikum">Modul Praktikum</option>
                    <option value="Diktat Perkuliahan">Diktat Perkuliahan</option>
                    <option value="Monograf Akademik">Monograf Akademik</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun Terbit</label>
                  <input type="number" required min={1995} max={2030} value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Penerbit &amp; Nomor ISBN</label>
                <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
            </>
          )}

          {(type === 'penelitian' || type === 'pengabdian') && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {type === 'penelitian' ? 'Judul Penelitian' : 'Judul Kegiatan PkM'}
                </label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              {renderTimSection(
                type,
                type === 'penelitian' ? 'Tim Peneliti (Nama & Peran)' : 'Tim Pengabdian (Nama & Peran)',
                'Satu baris untuk satu nama pelaksana beserta perannya',
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {type === 'penelitian' ? 'Skema / Sumber Dana' : 'Mitra / Lokasi Sasaran'}
                </label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peran Pengusul</label>
                  <select value={f3} onChange={(e) => setF3(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Ketua">Ketua</option>
                    <option value="Anggota">Anggota</option>
                    {type === 'pengabdian' && <option value="Instruktur">Instruktur</option>}
                    {type === 'pengabdian' && <option value="Tenaga Ahli">Tenaga Ahli</option>}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required min={2000} max={2030} value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {(type === 'penunjang' || type === 'kegiatanIlmiah') && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {type === 'penunjang' ? 'Nama Kegiatan / Kepanitiaan' : 'Nama Kegiatan Ilmiah / Forum'}
                </label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Institusi / Penyelenggara</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peran</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tingkat</label>
                  <select value={f5} onChange={(e) => setF5(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Institusi">Institusi</option>
                    <option value="Fakultas / Sekolah">Fakultas / Sekolah</option>
                    <option value="Regional">Regional</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Internasional">Internasional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required min={2000} max={2030} value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'publikasi' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Publikasi</label>
                  <select value={pubJenis} onChange={(e) => setPubJenis(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Jurnal Internasional Bereputasi">Jurnal Internasional Bereputasi</option>
                    <option value="Jurnal Internasional">Jurnal Internasional</option>
                    <option value="Jurnal Nasional Terakreditasi">Jurnal Nasional Terakreditasi</option>
                    <option value="Jurnal Nasional">Jurnal Nasional</option>
                    <option value="Prosiding Seminar Internasional">Prosiding Seminar Internasional</option>
                    <option value="Prosiding Seminar Nasional">Prosiding Seminar Nasional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Indeks</label>
                  <select value={f3} onChange={(e) => setF3(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Scopus Q1">Scopus Q1</option>
                    <option value="Scopus Q2">Scopus Q2</option>
                    <option value="Scopus Q3/Q4">Scopus Q3/Q4</option>
                    <option value="SINTA 1">SINTA 1</option>
                    <option value="SINTA 2">SINTA 2</option>
                    <option value="SINTA 3/4">SINTA 3/4</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Artikel</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>

              {/* Penulis list */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800">Nama Penulis &amp; Peran Penulis</label>
                    <span className="text-[11px] text-slate-500">Satu baris untuk satu nama penulis beserta perannya</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPubPenulis((prev) => [...prev, { nama: '', peran: 'Penulis Anggota (Co-Author)' }])}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Tambah Penulis</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {pubPenulis.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded-xl border border-slate-200/80">
                      <div className="col-span-1 text-center">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="col-span-11 sm:col-span-6">
                        <input
                          type="text"
                          value={row.nama}
                          onChange={(e) =>
                            setPubPenulis((prev) => prev.map((it, i) => (i === idx ? { ...it, nama: e.target.value } : it)))
                          }
                          placeholder="Nama lengkap penulis..."
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs sm:text-sm"
                        />
                      </div>
                      <div className="col-span-10 sm:col-span-4">
                        <select
                          value={row.peran}
                          onChange={(e) =>
                            setPubPenulis((prev) => prev.map((it, i) => (i === idx ? { ...it, peran: e.target.value } : it)))
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
                        >
                          <option value="Penulis Pertama (First Author)">Penulis Pertama (First Author)</option>
                          <option value="Penulis Korespondensi (Corresponding Author)">Penulis Korespondensi</option>
                          <option value="Penulis Pertama & Korespondensi">Penulis Pertama &amp; Korespondensi</option>
                          <option value="Penulis Anggota (Co-Author)">Penulis Anggota (Co-Author)</option>
                        </select>
                      </div>
                      <div className="col-span-2 sm:col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (pubPenulis.length <= 1) return;
                            setPubPenulis((prev) => prev.filter((_, i) => i !== idx));
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Jurnal</label>
                  <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Penerbit</label>
                  <input type="text" value={pubPenerbit} onChange={(e) => setPubPenerbit(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Volume</label>
                  <input type="text" value={pubVolume} onChange={(e) => setPubVolume(e.target.value)} placeholder="Vol. 18" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor</label>
                  <input type="text" value={pubNomor} onChange={(e) => setPubNomor(e.target.value)} placeholder="No. 2" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Terbit</label>
                  <input type="text" value={pubTanggal} onChange={(e) => setPubTanggal(e.target.value)} placeholder="15 Maret 2026" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required value={f4} onChange={(e) => setF4(e.target.value)} min={1995} max={2030} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ISSN</label>
                  <input type="text" value={pubIssn} onChange={(e) => setPubIssn(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">SJR</label>
                  <input type="text" value={pubSjr} onChange={(e) => setPubSjr(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">DOI</label>
                  <input type="text" value={pubDoi} onChange={(e) => setPubDoi(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
                </div>
              </div>

              {/* Publikasi dokumen list */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800">Dokumen Publikasi</label>
                    <span className="text-[11px] text-slate-500">Artikel, Korespondensi, Turnitin</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPubDokumen((prev) => [...prev, { jenis: 'Dokumen Pendukung Lainnya', namaFile: '', ukuran: '', fileUrl: '' }])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    <span>Tambah Dokumen</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {pubDokumen.map((row, idx) => (
                    <div key={idx} className="bg-white p-2.5 rounded-xl border border-slate-200/80 space-y-1.5">
                      <div className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-12 sm:col-span-4">
                          <select
                            value={row.jenis}
                            onChange={(e) =>
                              setPubDokumen((prev) => prev.map((it, i) => (i === idx ? { ...it, jenis: e.target.value } : it)))
                            }
                            className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                          >
                            <option value="Dokumen Artikel">Dokumen Artikel</option>
                            <option value="Dokumen Korespondensi">Dokumen Korespondensi</option>
                            <option value="Dokumen Turnitin">Dokumen Turnitin</option>
                            <option value="Dokumen Pendukung Lainnya">Dokumen Pendukung Lainnya</option>
                          </select>
                        </div>
                        <div className="col-span-12 sm:col-span-5">
                          <input
                            type="text"
                            value={row.namaFile}
                            onChange={(e) =>
                              setPubDokumen((prev) => prev.map((it, i) => (i === idx ? { ...it, namaFile: e.target.value } : it)))
                            }
                            placeholder="Nama file atau upload..."
                            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                          />
                        </div>
                        <div className="col-span-10 sm:col-span-2">
                          <label className="w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-lg text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleUploadPubDoc(idx, file);
                                e.target.value = '';
                              }}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <div className="col-span-2 sm:col-span-1 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              if (pubDokumen.length <= 1) return;
                              setPubDokumen((prev) => prev.filter((_, i) => i !== idx));
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      {row.namaFile && (
                        <div className="flex items-center gap-1 text-[11px] text-emerald-700 px-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            Terlampir: {row.namaFile} {row.ukuran ? `(${row.ukuran})` : ''}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {type === 'penghargaan' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Penghargaan / Tanda Kehormatan</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Instansi Pemberi Penghargaan</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tingkat Penghargaan</label>
                  <select value={f3} onChange={(e) => setF3(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Penghargaan Nasional">Penghargaan Nasional</option>
                    <option value="Penghargaan Internasional">Penghargaan Internasional</option>
                    <option value="Penghargaan Institusi">Penghargaan Institusi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required min={1990} max={2030} value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'pelatihan' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pelatihan / Workshop</label>
                <input type="text" required value={f1} onChange={(e) => setF1(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Instansi Penyelenggara</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peran / Durasi (JP)</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} placeholder="Contoh: Peserta • 40 JP" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
                  <input type="number" required min={1990} max={2030} value={f4} onChange={(e) => setF4(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
              </div>
            </>
          )}

          {type === 'karir' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Layanan Karir</label>
                <select value={f1} onChange={(e) => setF1(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                  <option value="Usulan Kenaikan Jabatan Fungsional (PAK)">Usulan Kenaikan Jabatan Fungsional (PAK)</option>
                  <option value="Usulan Kenaikan Pangkat / Golongan Reguler">Usulan Kenaikan Pangkat / Golongan Reguler</option>
                  <option value="Pelaporan Beban Kerja Dosen (BKD) & LKD">Pelaporan Beban Kerja Dosen (BKD) &amp; LKD</option>
                  <option value="Pendaftaran Sertifikasi Dosen (Serdos)">Pendaftaran Sertifikasi Dosen (Serdos)</option>
                  <option value="Pengajuan Tugas Belajar / Izin Belajar">Pengajuan Tugas Belajar / Izin Belajar</option>
                  <option value="Usulan Insentif Publikasi Bereputasi">Usulan Insentif Publikasi Bereputasi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Keterangan / Target Usulan</label>
                <input type="text" required value={f2} onChange={(e) => setF2(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Pengajuan</label>
                  <input type="text" required value={f3} onChange={(e) => setF3(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status Proses</label>
                  <select value={f4} onChange={(e) => setF4(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                    <option value="Diajukan ke Kepegawaian">Diajukan ke Kepegawaian</option>
                    <option value="Dalam Verifikasi Senat">Dalam Verifikasi Senat</option>
                    <option value="Disetujui Asesor">Disetujui Asesor</option>
                    <option value="Selesai Dicairkan">Selesai Dicairkan</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Riwayat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
