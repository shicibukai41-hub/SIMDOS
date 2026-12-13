import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CalendarPlus,
  FileText,
  IdCard,
  Pencil,
  UserCog,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { BuktiDokumen, Dosen, Jadwal, KkAnggota, KkData, KtpData } from '../types/simdos';
import { DAFTAR_KK } from '../data/defaultData';
import { normalizeExternalUrl } from '../utils/documentUtils';
import { DocumentEvidenceInput } from './DocumentEvidenceInput';

/* ==================== 1. MODAL DOSEN ==================== */
export const DosenModal: React.FC<{
  open: boolean;
  editingDosen: Dosen | null;
  onClose: () => void;
  onSave: (payload: Omit<Dosen, 'id' | 'pendidikan' | 'pendidikanNonFormal' | 'sertifikasiDosen' | 'riwayatPengangkatan' | 'riwayatPangkat' | 'riwayatJabatan' | 'riwayatPengajaran' | 'riwayatBimbingan' | 'riwayatPenguji' | 'riwayatPerwalian' | 'riwayatBukuAjar' | 'penelitian' | 'pengabdian' | 'penunjang' | 'kegiatanIlmiah' | 'publikasi' | 'penghargaan' | 'riwayatPelatihan' | 'layananKarir'>, id?: string) => void;
}> = ({ open, editingDosen, onClose, onSave }) => {
  const [nidn, setNidn] = useState('');
  const [nip, setNip] = useState('');
  const [status, setStatus] = useState('Aktif');
  const [nama, setNama] = useState('');
  const [fakultas, setFakultas] = useState(DAFTAR_KK[0]);
  const [prodi, setProdi] = useState('');
  const [jabatan, setJabatan] = useState('Asisten Ahli');
  const [email, setEmail] = useState('');
  const [keahlian, setKeahlian] = useState('');
  const [sintaId, setSintaId] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingDosen) {
      setNidn(editingDosen.nidn);
      setNip(editingDosen.nip);
      setStatus(editingDosen.status);
      setNama(editingDosen.nama);
      setFakultas(editingDosen.fakultas);
      setProdi(editingDosen.prodi);
      setJabatan(editingDosen.jabatan);
      setEmail(editingDosen.email);
      setKeahlian(editingDosen.keahlian);
      setSintaId(editingDosen.sintaId !== '-' ? editingDosen.sintaId : '');
    } else {
      setNidn('');
      setNip('');
      setStatus('Aktif');
      setNama('');
      setFakultas(DAFTAR_KK[0]);
      setProdi('');
      setJabatan('Asisten Ahli');
      setEmail('');
      setKeahlian('');
      setSintaId('');
    }
  }, [open, editingDosen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UserCog className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">
              {editingDosen ? 'Edit Data Dosen' : 'Tambah Data Dosen Baru'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(
              {
                nidn: nidn.trim(),
                nip: nip.trim(),
                status,
                nama: nama.trim(),
                fakultas,
                prodi: prodi.trim(),
                jabatan,
                email: email.trim(),
                keahlian: keahlian.trim(),
                sintaId: sintaId.trim() || '-',
              },
              editingDosen?.id,
            );
          }}
          className="p-6 overflow-y-auto space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                NIDN <span className="text-rose-500">*</span>
              </label>
              <input type="text" required value={nidn} onChange={(e) => setNidn(e.target.value)} placeholder="Contoh: 0415088502" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                NIP <span className="text-rose-500">*</span>
              </label>
              <input type="text" required value={nip} onChange={(e) => setNip(e.target.value)} placeholder="Contoh: 198508152010121002" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Status Keaktifan <span className="text-rose-500">*</span>
              </label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                <option value="Aktif">Aktif</option>
                <option value="Tugas Belajar">Tugas Belajar</option>
                <option value="Cuti Akademik">Cuti Akademik</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Lengkap beserta Gelar Akademik <span className="text-rose-500">*</span>
            </label>
            <input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Contoh: Dr. Ir. Hendra Wijaya, S.T., M.Kom." className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kelompok Keahlian <span className="text-rose-500">*</span>
              </label>
              <select value={fakultas} onChange={(e) => setFakultas(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {DAFTAR_KK.map((kk) => (
                  <option key={kk} value={kk}>
                    {kk}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program Studi <span className="text-rose-500">*</span>
              </label>
              <input type="text" required value={prodi} onChange={(e) => setProdi(e.target.value)} placeholder="Contoh: Teknik Informatika" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jabatan Fungsional <span className="text-rose-500">*</span>
              </label>
              <select value={jabatan} onChange={(e) => setJabatan(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                <option value="Asisten Ahli">Asisten Ahli</option>
                <option value="Lektor">Lektor</option>
                <option value="Lektor Kepala">Lektor Kepala</option>
                <option value="Guru Besar">Guru Besar</option>
                <option value="Tenaga Pengajar">Tenaga Pengajar</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Institusi <span className="text-rose-500">*</span>
              </label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama.dosen@unusantara.ac.id" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bidang Keahlian / Kepakaran <span className="text-rose-500">*</span>
              </label>
              <input type="text" required value={keahlian} onChange={(e) => setKeahlian(e.target.value)} placeholder="Contoh: Kecerdasan Buatan & Sains Data" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ID SINTA</label>
              <input type="text" value={sintaId} onChange={(e) => setSintaId(e.target.value)} placeholder="Contoh: 6012489" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-xs cursor-pointer">
              Simpan Data Dosen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 2. MODAL JADWAL (DENGAN BUKTI SK DEKAN & KUESIONER) ==================== */
export const JadwalModal: React.FC<{
  open: boolean;
  editingJadwal: Jadwal | null;
  dosenList: Dosen[];
  onClose: () => void;
  onSave: (payload: Omit<Jadwal, 'id'>, editId?: string) => void;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error') => void;
}> = ({ open, editingJadwal, dosenList, onClose, onSave, onPreviewDoc, onToast }) => {
  const [dosenId, setDosenId] = useState('');
  const [matkul, setMatkul] = useState('');
  const [hari, setHari] = useState('Senin');
  const [jam, setJam] = useState('');
  const [sks, setSks] = useState(3);
  const [kelas, setKelas] = useState('');
  const [ruang, setRuang] = useState('');
  const [buktiSkDekan, setBuktiSkDekan] = useState<BuktiDokumen | undefined>(undefined);
  const [buktiKuesioner, setBuktiKuesioner] = useState<BuktiDokumen | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    if (editingJadwal) {
      setDosenId(editingJadwal.dosenId);
      setMatkul(editingJadwal.matkul);
      setHari(editingJadwal.hari);
      setJam(editingJadwal.jam);
      setSks(editingJadwal.sks);
      setKelas(editingJadwal.kelas);
      setRuang(editingJadwal.ruang);
      setBuktiSkDekan(editingJadwal.buktiSkDekan ? { ...editingJadwal.buktiSkDekan } : undefined);
      setBuktiKuesioner(editingJadwal.buktiKuesioner ? { ...editingJadwal.buktiKuesioner } : undefined);
    } else {
      setDosenId(dosenList[0]?.id || '');
      setMatkul('');
      setHari('Senin');
      setJam('');
      setSks(3);
      setKelas('');
      setRuang('');
      setBuktiSkDekan(undefined);
      setBuktiKuesioner(undefined);
    }
  }, [open, editingJadwal, dosenList]);

  if (!open) return null;

  const cleanDoc = (doc?: BuktiDokumen): BuktiDokumen | undefined => {
    if (!doc) return undefined;
    const label = doc.label?.trim() || '';
    const url = doc.url?.trim() ? normalizeExternalUrl(doc.url) : '';
    if (!label && !url && !doc.fileName && !doc.dataUrl) return undefined;
    return { ...doc, label: label || undefined, url: url || undefined };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <CalendarPlus className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">
              {editingJadwal ? 'Edit Jadwal Mengajar' : 'Tambah Jadwal Mengajar'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(
              {
                dosenId,
                matkul: matkul.trim(),
                hari,
                jam: jam.trim(),
                sks: Number(sks),
                kelas: kelas.trim(),
                ruang: ruang.trim(),
                buktiSkDekan: cleanDoc(buktiSkDekan),
                buktiKuesioner: cleanDoc(buktiKuesioner),
              },
              editingJadwal?.id,
            );
          }}
          className="p-6 overflow-y-auto space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Dosen Pengampu <span className="text-rose-500">*</span>
            </label>
            <select value={dosenId} onChange={(e) => setDosenId(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
              {dosenList.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nama} ({d.prodi})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Mata Kuliah <span className="text-rose-500">*</span>
            </label>
            <input type="text" required value={matkul} onChange={(e) => setMatkul(e.target.value)} placeholder="Contoh: Pemrograman Web Lanjut" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hari</label>
              <select value={hari} onChange={(e) => setHari(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jam Perkuliahan</label>
              <input type="text" required value={jam} onChange={(e) => setJam(e.target.value)} placeholder="08:00 - 10:30" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">SKS</label>
              <input type="number" min={1} max={6} required value={sks} onChange={(e) => setSks(Number(e.target.value))} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kelas</label>
              <input type="text" required value={kelas} onChange={(e) => setKelas(e.target.value)} placeholder="TI-4A" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Ruangan</label>
              <input type="text" required value={ruang} onChange={(e) => setRuang(e.target.value)} placeholder="Gedung B-302" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/80 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Bukti SK Dekan &amp; Kuesioner (Opsional — Terhubung ke CV PDF)
            </h4>
            <DocumentEvidenceInput
              title="Bukti SK Dekan"
              subtitle="SK Mengajar Semester Aktif"
              labelPlaceholder="Contoh: SK Dekan No. 118/SK/DEKAN/2026"
              urlPlaceholder="https://drive.google.com/file/d/..."
              accentColor="indigo"
              value={buktiSkDekan}
              onChange={setBuktiSkDekan}
              onPreview={onPreviewDoc}
              onToast={onToast}
            />
            <DocumentEvidenceInput
              title="Bukti Kuesioner"
              subtitle="Hasil Kuesioner Perkuliahan"
              labelPlaceholder="Contoh: Kuesioner Perkuliahan (IPD 3.90)"
              urlPlaceholder="https://drive.google.com/file/d/..."
              accentColor="emerald"
              value={buktiKuesioner}
              onChange={setBuktiKuesioner}
              onPreview={onPreviewDoc}
              onToast={onToast}
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Jadwal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 3. MODAL TRIDHARMA GLOBAL ==================== */
export const TridharmaGlobalModal: React.FC<{
  open: boolean;
  dosenList: Dosen[];
  onClose: () => void;
  onSave: (data: { dosenId: string; kategori: 'publikasi' | 'penelitian' | 'pengabdian'; tahun: number; judul: string; keterangan: string; extra: string }) => void;
}> = ({ open, dosenList, onClose, onSave }) => {
  const [dosenId, setDosenId] = useState('');
  const [kategori, setKategori] = useState<'publikasi' | 'penelitian' | 'pengabdian'>('publikasi');
  const [tahun, setTahun] = useState(2026);
  const [judul, setJudul] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [extra, setExtra] = useState('');

  useEffect(() => {
    if (open) {
      setDosenId(dosenList[0]?.id || '');
      setKategori('publikasi');
      setTahun(2026);
      setJudul('');
      setKeterangan('');
      setExtra('');
    }
  }, [open, dosenList]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <h3 className="font-display font-bold text-base">Tambah Karya / Hibah Tridharma</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ dosenId, kategori, tahun: Number(tahun), judul: judul.trim(), keterangan: keterangan.trim(), extra: extra.trim() });
          }}
          className="p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Dosen</label>
            <select value={dosenId} onChange={(e) => setDosenId(e.target.value)} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
              {dosenList.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nama}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori Tridharma</label>
              <select value={kategori} onChange={(e) => setKategori(e.target.value as 'publikasi' | 'penelitian' | 'pengabdian')} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                <option value="publikasi">Publikasi Ilmiah</option>
                <option value="penelitian">Penelitian</option>
                <option value="pengabdian">Pengabdian Masyarakat</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tahun</label>
              <input type="number" value={tahun} onChange={(e) => setTahun(Number(e.target.value))} min={2015} max={2030} required className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Karya / Kegiatan</label>
            <input type="text" required value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Masukkan judul lengkap..." className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {kategori === 'publikasi' ? 'Nama Jurnal / Prosiding' : kategori === 'penelitian' ? 'Skema / Sumber Dana' : 'Mitra / Lokasi Sasaran'}
              </label>
              <input type="text" required value={keterangan} onChange={(e) => setKeterangan(e.target.value)} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {kategori === 'publikasi' ? 'Indeks (SINTA / Scopus)' : 'Peran (Ketua / Anggota)'}
              </label>
              <input type="text" required value={extra} onChange={(e) => setExtra(e.target.value)} placeholder={kategori === 'publikasi' ? 'Scopus Q1 / SINTA 2' : 'Ketua'} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Rekam Jejak
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 4. MODAL KTP ==================== */
export const KtpModal: React.FC<{
  open: boolean;
  ktp?: KtpData;
  onClose: () => void;
  onSave: (next: KtpData) => void;
}> = ({ open, ktp, onClose, onSave }) => {
  const [form, setForm] = useState<KtpData | null>(null);

  useEffect(() => {
    if (open && ktp) setForm({ ...ktp });
  }, [open, ktp]);

  if (!open || !form) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <IdCard className="w-5 h-5 text-sky-400" />
            <h3 className="font-display font-bold text-base">Edit Data Pribadi Dosen (Sesuai KTP)</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...form,
              nama: form.nama.trim().toUpperCase(),
              ttl: form.ttl.trim().toUpperCase(),
              alamat: form.alamat.trim().toUpperCase(),
              kelurahan: form.kelurahan.trim().toUpperCase(),
              kecamatan: form.kecamatan.trim().toUpperCase(),
              kota: form.kota.trim().toUpperCase(),
              provinsi: form.provinsi.trim().toUpperCase(),
              pekerjaan: form.pekerjaan.trim().toUpperCase(),
              kewarganegaraan: form.kewarganegaraan.trim().toUpperCase(),
              berlaku: 'SEUMUR HIDUP',
            });
          }}
          className="p-6 overflow-y-auto space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NIK (16 Digit)</label>
              <input type="text" required maxLength={16} value={form.nik} onChange={(e) => setForm({ ...form, nik: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap Sesuai KTP</label>
              <input type="text" required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tempat, Tanggal Lahir</label>
              <input type="text" required value={form.ttl} onChange={(e) => setForm({ ...form, ttl: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
              <select value={form.jk} onChange={(e) => setForm({ ...form, jk: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                <option value="LAKI-LAKI">LAKI-LAKI</option>
                <option value="PEREMPUAN">PEREMPUAN</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gol. Darah</label>
              <select value={form.goldar} onChange={(e) => setForm({ ...form, goldar: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['O', 'A', 'B', 'AB', '-'].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Jalan / Perumahan</label>
              <input type="text" required value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">RT / RW</label>
              <input type="text" required value={form.rtrw} onChange={(e) => setForm({ ...form, rtrw: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kelurahan</label>
              <input type="text" required value={form.kelurahan} onChange={(e) => setForm({ ...form, kelurahan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kecamatan</label>
              <input type="text" required value={form.kecamatan} onChange={(e) => setForm({ ...form, kecamatan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kota / Kab</label>
              <input type="text" required value={form.kota} onChange={(e) => setForm({ ...form, kota: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Provinsi</label>
              <input type="text" required value={form.provinsi} onChange={(e) => setForm({ ...form, provinsi: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Agama</label>
              <select value={form.agama} onChange={(e) => setForm({ ...form, agama: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['ISLAM', 'KRISTEN', 'KATOLIK', 'HINDU', 'BUDDHA', 'KHONGHUCU'].map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status Kawin</label>
              <select value={form.statusKawin} onChange={(e) => setForm({ ...form, statusKawin: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['KAWIN', 'BELUM KAWIN', 'CERAI HIDUP', 'CERAI MATI'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pekerjaan</label>
              <input type="text" required value={form.pekerjaan} onChange={(e) => setForm({ ...form, pekerjaan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Warga Negara</label>
              <input type="text" required value={form.kewarganegaraan} onChange={(e) => setForm({ ...form, kewarganegaraan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Data KTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 5. MODAL KK HEADER ==================== */
export const KkHeaderModal: React.FC<{
  open: boolean;
  kk?: KkData;
  onClose: () => void;
  onSave: (next: Omit<KkData, 'anggota'>) => void;
}> = ({ open, kk, onClose, onSave }) => {
  const [form, setForm] = useState<Omit<KkData, 'anggota'> | null>(null);

  useEffect(() => {
    if (open && kk) {
      const { anggota: _omit, ...rest } = kk;
      setForm({ ...rest });
    }
  }, [open, kk]);

  if (!open || !form) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">Edit Informasi Kartu Keluarga (KK)</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...form,
              kepalaKeluarga: form.kepalaKeluarga.trim().toUpperCase(),
              alamat: form.alamat.trim().toUpperCase(),
              kelurahan: form.kelurahan.trim().toUpperCase(),
              kecamatan: form.kecamatan.trim().toUpperCase(),
              kota: form.kota.trim().toUpperCase(),
              provinsi: form.provinsi.trim().toUpperCase(),
            });
          }}
          className="p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor KK</label>
              <input type="text" required maxLength={16} value={form.noKk} onChange={(e) => setForm({ ...form, noKk: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Kepala Keluarga</label>
              <input type="text" required value={form.kepalaKeluarga} onChange={(e) => setForm({ ...form, kepalaKeluarga: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat KK</label>
              <input type="text" required value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">RT / RW</label>
              <input type="text" required value={form.rtrw} onChange={(e) => setForm({ ...form, rtrw: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kelurahan</label>
              <input type="text" required value={form.kelurahan} onChange={(e) => setForm({ ...form, kelurahan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kecamatan</label>
              <input type="text" required value={form.kecamatan} onChange={(e) => setForm({ ...form, kecamatan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kota</label>
              <input type="text" required value={form.kota} onChange={(e) => setForm({ ...form, kota: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Provinsi</label>
              <input type="text" required value={form.provinsi} onChange={(e) => setForm({ ...form, provinsi: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kode Pos</label>
              <input type="text" required value={form.kodePos} onChange={(e) => setForm({ ...form, kodePos: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Info KK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 6. MODAL KK ANGGOTA ==================== */
export const KkAnggotaModal: React.FC<{
  open: boolean;
  editingAnggota: KkAnggota | null;
  editIndex: number | null;
  onClose: () => void;
  onSave: (payload: KkAnggota, editIndex: number | null) => void;
}> = ({ open, editingAnggota, editIndex, onClose, onSave }) => {
  const [form, setForm] = useState<KkAnggota>({
    nama: '',
    nik: '',
    jk: 'LAKI-LAKI',
    tempatLahir: '',
    tglLahir: '',
    agama: 'ISLAM',
    pendidikan: 'DIPLOMA IV / STRATA I',
    pekerjaan: '',
    statusKawin: 'KAWIN TERCATAT',
    hubungan: 'ANAK',
    ayah: '',
    ibu: '',
  });

  useEffect(() => {
    if (!open) return;
    if (editingAnggota) {
      setForm({ ...editingAnggota });
    } else {
      setForm({
        nama: '',
        nik: '',
        jk: 'LAKI-LAKI',
        tempatLahir: '',
        tglLahir: '',
        agama: 'ISLAM',
        pendidikan: 'DIPLOMA IV / STRATA I',
        pekerjaan: '',
        statusKawin: 'KAWIN TERCATAT',
        hubungan: 'ANAK',
        ayah: '',
        ibu: '',
      });
    }
  }, [open, editingAnggota]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">
              {editingAnggota ? 'Edit Data Anggota Keluarga (KK)' : 'Tambah Anggota Keluarga (Sesuai Kartu Keluarga)'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ ...form, pekerjaan: form.pekerjaan.trim().toUpperCase() }, editIndex);
          }}
          className="p-6 overflow-y-auto space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
              <input type="text" required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NIK (16 Digit)</label>
              <input type="text" required maxLength={16} value={form.nik} onChange={(e) => setForm({ ...form, nik: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
              <select value={form.jk} onChange={(e) => setForm({ ...form, jk: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                <option value="LAKI-LAKI">LAKI-LAKI</option>
                <option value="PEREMPUAN">PEREMPUAN</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tempat Lahir</label>
              <input type="text" required value={form.tempatLahir} onChange={(e) => setForm({ ...form, tempatLahir: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
              <input type="text" required value={form.tglLahir} onChange={(e) => setForm({ ...form, tglLahir: e.target.value })} placeholder="12-08-1990" className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Agama</label>
              <select value={form.agama} onChange={(e) => setForm({ ...form, agama: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['ISLAM', 'KRISTEN', 'KATOLIK', 'HINDU', 'BUDDHA'].map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pendidikan</label>
              <select value={form.pendidikan} onChange={(e) => setForm({ ...form, pendidikan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {[
                  'STRATA III (S3)',
                  'STRATA II (S2)',
                  'DIPLOMA IV / STRATA I',
                  'SLTA / SEDERAJAT',
                  'SLTP / SEDERAJAT',
                  'TAMAT SD / SEDERAJAT',
                  'BELUM TAMAT SD/SEDERAJAT',
                ].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pekerjaan</label>
              <input type="text" required value={form.pekerjaan} onChange={(e) => setForm({ ...form, pekerjaan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status Kawin</label>
              <select value={form.statusKawin} onChange={(e) => setForm({ ...form, statusKawin: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['KAWIN TERCATAT', 'BELUM KAWIN', 'CERAI HIDUP', 'CERAI MATI'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hubungan Keluarga</label>
              <select value={form.hubungan} onChange={(e) => setForm({ ...form, hubungan: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                {['KEPALA KELUARGA', 'ISTRI', 'SUAMI', 'ANAK', 'ORANG TUA', 'FAMILI LAIN'].map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Ayah Kandung</label>
              <input type="text" required value={form.ayah} onChange={(e) => setForm({ ...form, ayah: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Ibu Kandung</label>
              <input type="text" required value={form.ibu} onChange={(e) => setForm({ ...form, ibu: e.target.value })} className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
              Simpan Anggota Keluarga
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 7. MODAL DETAIL ITEM ==================== */
export interface DetailModalState {
  open: boolean;
  title: string;
  subtitle: string;
  rows: Array<{ label: string; value: React.ReactNode }>;
  onEdit?: () => void;
}

export const DetailItemModal: React.FC<{
  state: DetailModalState;
  onClose: () => void;
}> = ({ state, onClose }) => {
  if (!state.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-bold text-base">{state.title}</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="px-3.5 py-2.5 rounded-xl bg-indigo-50/80 border border-indigo-100 text-xs text-indigo-900 font-medium">
            {state.subtitle}
          </div>
          <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden bg-slate-50/40">
            {state.rows.map((r, idx) => (
              <div key={idx} className="px-4 py-3 grid grid-cols-12 gap-2 text-xs sm:text-sm">
                <span className="col-span-5 text-slate-500 font-medium">{r.label}</span>
                <div className="col-span-7 font-semibold text-slate-900 break-words">{r.value || '-'}</div>
              </div>
            ))}
          </div>
          <div className="pt-2 flex items-center justify-end gap-2">
            {state.onEdit && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  state.onEdit?.();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Data Ini</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== 8. MODAL KONFIRMASI ==================== */
export const ConfirmModal: React.FC<{
  open: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ open, title, message, onCancel, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 fade-in">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="font-display font-bold text-lg text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 mt-1.5">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer">
            Batal
          </button>
          <button type="button" onClick={onConfirm} className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold rounded-xl cursor-pointer">
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
};
