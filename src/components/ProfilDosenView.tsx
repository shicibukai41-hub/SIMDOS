import React from 'react';
import {
  Award,
  BadgeCheck,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  ExternalLink,
  Eye,
  FileBadge,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  GraduationCap,
  HandHeart,
  IdCard,
  Library,
  Mail,
  Medal,
  PanelLeft,
  Pencil,
  Plus,
  Presentation,
  Printer,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  BuktiDokumen,
  Dosen,
  Jadwal,
  ProfilSectionId,
  RiwayatFieldKey,
  RiwayatModalType,
} from '../types/simdos';
import { getInitials } from '../data/defaultData';
import { getDocumentDisplayLabel, hasDocumentProof, resolveClickableHref } from '../utils/documentUtils';

interface ProfilDosenViewProps {
  dosen: Dosen;
  dosenList: Dosen[];
  jadwalList: Jadwal[];
  activeSection: ProfilSectionId;
  onSwitchDosen: (id: string) => void;
  onEditProfil: (id: string) => void;
  onOpenCvPreview: () => void;
  onOpenKtpModal: () => void;
  onOpenKkHeaderModal: () => void;
  onOpenKkAnggotaModal: (editIndex?: number) => void;
  onViewKkAnggotaDetail: (idx: number) => void;
  onDeleteKkAnggota: (idx: number) => void;
  onOpenRiwayatModal: (type: RiwayatModalType, editIndex?: number) => void;
  onViewRiwayatDetail: (fieldKey: RiwayatFieldKey, idx: number) => void;
  onDeleteRiwayatItem: (fieldKey: RiwayatFieldKey, idx: number) => void;
  onViewJadwalDetail: (jadwalId: string) => void;
  onEditJadwal: (jadwalId: string) => void;
  onDeleteJadwal: (jadwalId: string) => void;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
}

const ProofBadgeList: React.FC<{
  skDekan?: BuktiDokumen;
  kuesioner?: BuktiDokumen;
  matkul: string;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
}> = ({ skDekan, kuesioner, matkul, onPreviewDoc }) => {
  const hasSk = hasDocumentProof(skDekan);
  const hasKues = hasDocumentProof(kuesioner);

  if (!hasSk && !hasKues) {
    return <span className="text-xs text-slate-400 italic">Belum dilampirkan</span>;
  }

  const renderBadge = (
    prefix: string,
    doc: BuktiDokumen | undefined,
    colorCls: string,
  ) => {
    if (!hasDocumentProof(doc)) return null;
    const href = resolveClickableHref(doc);
    const label = getDocumentDisplayLabel(doc, prefix);

    return (
      <div className="flex items-center gap-1 flex-wrap">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border transition-colors hover:underline max-w-[210px] ${colorCls}`}
            title={`${prefix}: ${label} (${href})`}
          >
            <ExternalLink className="w-3 h-3 shrink-0" />
            <span className="truncate">
              {prefix}: {label}
            </span>
          </a>
        ) : (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border max-w-[210px] ${colorCls}`}
            title={`${prefix}: ${label}`}
          >
            <FileText className="w-3 h-3 shrink-0" />
            <span className="truncate">
              {prefix}: {label}
            </span>
          </span>
        )}
        {href && doc && (
          <button
            type="button"
            onClick={() => onPreviewDoc(doc, `${prefix} — ${matkul}`)}
            className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors cursor-pointer"
            title={`Pratinjau ${prefix}`}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-1">
      {renderBadge('SK Dekan', skDekan, 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100')}
      {renderBadge('Kuesioner', kuesioner, 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100')}
    </div>
  );
};

export const ProfilDosenView: React.FC<ProfilDosenViewProps> = ({
  dosen,
  dosenList,
  jadwalList,
  activeSection,
  onSwitchDosen,
  onEditProfil,
  onOpenCvPreview,
  onOpenKtpModal,
  onOpenKkHeaderModal,
  onOpenKkAnggotaModal,
  onViewKkAnggotaDetail,
  onDeleteKkAnggota,
  onOpenRiwayatModal,
  onViewRiwayatDetail,
  onDeleteRiwayatItem,
  onViewJadwalDetail,
  onEditJadwal,
  onDeleteJadwal,
  onPreviewDoc,
}) => {
  const activeCourses = jadwalList.filter((j) => j.dosenId === dosen.id);
  const ktp = dosen.ktp;
  const kk = dosen.kk;

  const nextRankMap: Record<string, string> = {
    'Tenaga Pengajar': 'Asisten Ahli (150 KUM)',
    'Asisten Ahli': 'Lektor (200 / 300 KUM)',
    Lektor: 'Lektor Kepala (400 / 550 KUM)',
    'Lektor Kepala': 'Guru Besar / Profesor (850 KUM)',
    'Guru Besar': 'Puncak Karir Akademik (1050 KUM)',
  };
  const baseKumMap: Record<string, number> = {
    'Tenaga Pengajar': 100,
    'Asisten Ahli': 150,
    Lektor: 250,
    'Lektor Kepala': 450,
    'Guru Besar': 850,
  };
  const estKum =
    (baseKumMap[dosen.jabatan] || 150) +
    dosen.publikasi.length * 20 +
    dosen.penelitian.length * 15 +
    dosen.pengabdian.length * 10;

  const renderActions = (fieldKey: RiwayatFieldKey, modalType: RiwayatModalType, idx: number) => (
    <div className="inline-flex items-center justify-end gap-1.5">
      <button
        type="button"
        onClick={() => onViewRiwayatDetail(fieldKey, idx)}
        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
        title="Lihat Detail"
      >
        <Eye className="w-3.5 h-3.5" />
        <span>Detail</span>
      </button>
      <button
        type="button"
        onClick={() => onOpenRiwayatModal(modalType, idx)}
        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
        title="Edit Data"
      >
        <Pencil className="w-3.5 h-3.5" />
        <span>Edit</span>
      </button>
      <button
        type="button"
        onClick={() => onDeleteRiwayatItem(fieldKey, idx)}
        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
        title="Hapus Data"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <section className="space-y-6 fade-in">
      {/* Top Bar Pemilih Dosen Cepat */}
      <div className="bg-white p-3.5 sm:px-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold">
            <PanelLeft className="w-3.5 h-3.5" />
            Menu Riwayat di Sidebar Kiri
          </span>
          <span className="hidden md:inline">
            Pilih menu Profil di sebelah kiri untuk Data Pribadi (KTP) &amp; Keluarga (KK), atau pilih menu riwayat lainnya.
          </span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <label htmlFor="profil-quick-switch" className="text-xs font-semibold text-slate-600 shrink-0">
            Ganti Dosen:
          </label>
          <select
            id="profil-quick-switch"
            value={dosen.id}
            onChange={(e) => onSwitchDosen(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500 max-w-[270px]"
          >
            {dosenList.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hero Profil Dosen */}
      <div className="bg-gradient-to-br from-academic-950 via-academic-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-indigo-900/40 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center font-display font-extrabold text-2xl sm:text-3xl text-white shadow-xl border-2 border-white/25 shrink-0">
              {getInitials(dosen.nama)}
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-400/30">
                  {dosen.jabatan}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                  {dosen.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-white/10 text-indigo-100 border border-white/15">
                  SINTA ID: {dosen.sintaId || '-'}
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight">{dosen.nama}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs sm:text-sm text-indigo-100/90 pt-1">
                <div className="flex items-center gap-2">
                  <IdCard className="w-4 h-4 text-indigo-300 shrink-0" />
                  <span>
                    NIDN: <strong className="font-mono text-white">{dosen.nidn}</strong> &bull; NIP:{' '}
                    <strong className="font-mono text-white">{dosen.nip || '-'}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-indigo-300 shrink-0" />
                  <span>
                    KK {dosen.fakultas} &bull; Prodi {dosen.prodi}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-300 shrink-0" />
                  <span>{dosen.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-300 shrink-0" />
                  <span>
                    Kepakaran: <strong className="text-white font-medium">{dosen.keahlian}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap lg:flex-col gap-2.5 shrink-0 no-print">
            <button
              type="button"
              onClick={() => onEditProfil(dosen.id)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profil</span>
            </button>
            <button
              type="button"
              onClick={onOpenCvPreview}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Unduh / Cetak CV (PDF)</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION: PROFIL (KTP & KK) */}
      {activeSection === 'sec-profil' && ktp && kk && (
        <div className="space-y-6 fade-in">
          {/* A. DATA PRIBADI KTP */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-sky-50/90 via-indigo-50/50 to-white border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
                  <IdCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-base text-slate-900">Data Pribadi Dosen (Sesuai KTP)</h3>
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-800 rounded-md border border-sky-200">
                      e-KTP Terverifikasi
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Identitas kependudukan resmi sesuai Kartu Tanda Penduduk Republik Indonesia
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenKtpModal}
                className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-sky-600" />
                <span>Edit Data KTP</span>
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 bg-gradient-to-br from-sky-100/90 via-blue-50 to-indigo-100/80 rounded-2xl p-5 border border-sky-200/90 shadow-xs">
                  <div className="text-center border-b border-sky-300/70 pb-2.5 mb-3.5">
                    <p className="text-[11px] font-extrabold tracking-widest text-slate-800 uppercase">
                      PROVINSI {ktp.provinsi}
                    </p>
                    <p className="text-[11px] font-extrabold tracking-widest text-slate-800 uppercase">{ktp.kota}</p>
                  </div>
                  <div className="mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">NIK</span>
                    <p className="font-mono font-extrabold text-base sm:text-lg tracking-wider text-slate-900">{ktp.nik}</p>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Nama</span>
                      <span className="col-span-7 font-bold text-slate-900 uppercase">{ktp.nama}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Tempat/Tgl Lahir</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.ttl}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Jenis Kelamin</span>
                      <span className="col-span-4 font-semibold text-slate-800 uppercase">{ktp.jk}</span>
                      <span className="col-span-3 text-slate-600 text-[11px]">
                        Gol. Darah: <strong className="text-slate-900">{ktp.goldar}</strong>
                      </span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Alamat</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.alamat}</span>
                    </div>
                    <div className="grid grid-cols-12 pl-3">
                      <span className="col-span-5 text-slate-500">RT/RW</span>
                      <span className="col-span-7 font-semibold text-slate-800">{ktp.rtrw}</span>
                    </div>
                    <div className="grid grid-cols-12 pl-3">
                      <span className="col-span-5 text-slate-500">Kel/Desa</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.kelurahan}</span>
                    </div>
                    <div className="grid grid-cols-12 pl-3">
                      <span className="col-span-5 text-slate-500">Kecamatan</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.kecamatan}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Agama</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.agama}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Status Perkawinan</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.statusKawin}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Pekerjaan</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.pekerjaan}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Kewarganegaraan</span>
                      <span className="col-span-7 font-semibold text-slate-800 uppercase">{ktp.kewarganegaraan}</span>
                    </div>
                    <div className="grid grid-cols-12">
                      <span className="col-span-5 text-slate-500 font-medium">Berlaku Hingga</span>
                      <span className="col-span-7 font-semibold text-emerald-700 uppercase">{ktp.berlaku}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Nomor Induk Kependudukan (NIK)
                    </span>
                    <strong className="font-mono text-sm text-slate-900 mt-0.5 block">{ktp.nik}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Nama Lengkap (Sesuai KTP)
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block">{ktp.nama}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Tempat &amp; Tanggal Lahir
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block">{ktp.ttl}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Jenis Kelamin &amp; Gol. Darah
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block">
                      {ktp.jk} &bull; Gol. Darah: {ktp.goldar}
                    </strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Agama &amp; Kewarganegaraan
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block">
                      {ktp.agama} &bull; {ktp.kewarganegaraan}
                    </strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Status Perkawinan &amp; Pekerjaan
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block">
                      {ktp.statusKawin} &bull; {ktp.pekerjaan}
                    </strong>
                  </div>
                  <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Alamat Domisili KTP Lengkap
                    </span>
                    <strong className="text-sm text-slate-900 mt-0.5 block leading-relaxed">
                      {ktp.alamat}, RT/RW {ktp.rtrw}, Kel. {ktp.kelurahan}, Kec. {ktp.kecamatan}, {ktp.kota}, Provinsi{' '}
                      {ktp.provinsi}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* B. DATA KELUARGA KK */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-indigo-50/80 via-slate-50 to-white border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-base text-slate-900">
                      Data Keluarga Dosen (Sesuai Kartu Keluarga / KK)
                    </h3>
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 rounded-md border border-indigo-200">
                      Kartu Keluarga
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Susunan anggota keluarga, NIK, pendidikan, pekerjaan, dan hubungan keluarga sesuai KK
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={onOpenKkHeaderModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Edit Info KK</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenKkAnggotaModal()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Tambah Anggota Keluarga</span>
                </button>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">Nomor KK</span>
                <strong className="font-mono text-sm font-bold text-slate-900 mt-0.5 block">{kk.noKk}</strong>
              </div>
              <div>
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
                  Nama Kepala Keluarga
                </span>
                <strong className="text-sm font-bold text-slate-900 mt-0.5 block uppercase">{kk.kepalaKeluarga}</strong>
              </div>
              <div>
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
                  Alamat &amp; RT/RW
                </span>
                <strong className="text-xs font-semibold text-slate-800 mt-0.5 block">
                  {kk.alamat}, RT/RW {kk.rtrw}
                </strong>
              </div>
              <div>
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
                  Kelurahan, Kecamatan, Kota &amp; Kode Pos
                </span>
                <strong className="text-xs font-semibold text-slate-800 mt-0.5 block">
                  Kel. {kk.kelurahan}, Kec. {kk.kecamatan}, {kk.kota} ({kk.kodePos})
                </strong>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-200 text-[11px] font-semibold uppercase tracking-wider">
                    <th className="py-3 px-4 text-center">No</th>
                    <th className="py-3 px-4">Nama Lengkap &amp; NIK</th>
                    <th className="py-3 px-3">L/P</th>
                    <th className="py-3 px-4">Tempat, Tgl Lahir</th>
                    <th className="py-3 px-3">Agama</th>
                    <th className="py-3 px-4">Pendidikan &amp; Pekerjaan</th>
                    <th className="py-3 px-4">Status Kawin &amp; Hubungan</th>
                    <th className="py-3 px-4">Nama Orang Tua</th>
                    <th className="py-3 px-4 text-right no-print">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {kk.anggota.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-6 px-6 text-center text-xs text-slate-400 italic">
                        Belum ada data anggota keluarga di KK.
                      </td>
                    </tr>
                  ) : (
                    kk.anggota.map((ang, idx) => {
                      const hubBadge =
                        ang.hubungan === 'KEPALA KELUARGA'
                          ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                          : ang.hubungan === 'ISTRI' || ang.hubungan === 'SUAMI'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-sky-50 text-sky-700 border-sky-200';
                      return (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-3.5 px-4 text-center font-bold text-slate-500">{idx + 1}</td>
                          <td className="py-3.5 px-4">
                            <span className="font-bold text-slate-900 block">{ang.nama}</span>
                            <span className="font-mono text-xs text-slate-500">NIK: {ang.nik}</span>
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-slate-700">
                            {ang.jk === 'PEREMPUAN' ? 'P' : 'L'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {ang.tempatLahir}, {ang.tglLahir}
                          </td>
                          <td className="py-3.5 px-3 text-slate-700">{ang.agama}</td>
                          <td className="py-3.5 px-4">
                            <span className="font-medium text-slate-800 block">{ang.pendidikan}</span>
                            <span className="text-xs text-slate-500">{ang.pekerjaan}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold border ${hubBadge}`}>
                              {ang.hubungan}
                            </span>
                            <span className="text-xs text-slate-500 block mt-0.5">{ang.statusKawin}</span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            <div>
                              Ayah: <strong className="text-slate-800">{ang.ayah || '-'}</strong>
                            </div>
                            <div>
                              Ibu: <strong className="text-slate-800">{ang.ibu || '-'}</strong>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right no-print">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => onViewKkAnggotaDetail(idx)}
                                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Detail</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenKkAnggotaModal(idx)}
                                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteKkAnggota(idx)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: PENDIDIKAN */}
      {activeSection === 'sec-pendidikan' && (
        <div className="space-y-6 fade-in">
          {/* 1. Pendidikan Formal */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">1. Riwayat Pendidikan Formal</h3>
                  <p className="text-[11px] text-slate-500">Riwayat pendidikan jenjang akademik perguruan tinggi</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pendidikan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pendidikan Formal</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Jenjang</th>
                    <th className="py-3 px-4">Perguruan Tinggi</th>
                    <th className="py-3 px-4">Program Studi</th>
                    <th className="py-3 px-4">Tahun Lulus</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.pendidikan.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-xs text-slate-400 italic">
                        Belum ada data riwayat pendidikan.
                      </td>
                    </tr>
                  ) : (
                    dosen.pendidikan.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80">
                        <td className="py-3.5 px-6 font-bold text-indigo-700">{item.jenjang}</td>
                        <td className="py-3.5 px-4 font-medium text-slate-800">{item.pt}</td>
                        <td className="py-3.5 px-4 text-slate-600">{item.prodi}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                        <td className="py-3.5 px-6 text-right">{renderActions('pendidikan', 'pendidikan', idx)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Pendidikan Non Formal */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <BookMarked className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">2. Pendidikan Non Formal</h3>
                  <p className="text-[11px] text-slate-500">Kursus intensif, post-doctoral fellowship, dan short course</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pendidikanNonFormal')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pendidikan Non Formal</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama Program</th>
                    <th className="py-3 px-4">Lembaga Penyelenggara</th>
                    <th className="py-3 px-4">Durasi / Bidang Kompetensi</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.pendidikanNonFormal.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.program}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.penyelenggara}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                          {item.kompetensi}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">
                        {renderActions('pendidikanNonFormal', 'pendidikanNonFormal', idx)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Sertifikasi Dosen */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">3. Sertifikasi Dosen</h3>
                  <p className="text-[11px] text-slate-500">Sertifikasi Pendidik Profesional (Serdos) &amp; kompetensi</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('sertifikasi')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Sertifikasi Dosen</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Jenis / Nama Sertifikasi</th>
                    <th className="py-3 px-4">No. Registrasi / Sertifikat</th>
                    <th className="py-3 px-4">Bidang Ilmu / Lembaga</th>
                    <th className="py-3 px-4">Tahun Lulus</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.sertifikasiDosen.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.nama}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{item.noSertifikat}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {item.bidangLembaga}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">
                        {renderActions('sertifikasiDosen', 'sertifikasi', idx)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: JABATAN & PANGKAT */}
      {activeSection === 'sec-jabatan' && (
        <div className="space-y-6 fade-in">
          {/* 1. Pengangkatan */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <FileBadge className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  1. Pengangkatan sebagai Dosen (CPNS/PNS, CBHMN/BHMN)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pengangkatan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pengangkatan</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Jenis / Status Pengangkatan</th>
                    <th className="py-3 px-4">No. SK Pengangkatan</th>
                    <th className="py-3 px-4">TMT</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatPengangkatan.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-800">{item.jenis}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{item.noSk}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.tmt}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                            item.status === 'Aktif'
                              ? 'font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'font-medium bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {renderActions('riwayatPengangkatan', 'pengangkatan', idx)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Pangkat */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">2. Pangkat dan Golongan</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pangkat')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pangkat/Golongan</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Pangkat / Golongan Ruang</th>
                    <th className="py-3 px-4">No. SK Kepangkatan</th>
                    <th className="py-3 px-4">TMT</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatPangkat.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-800">{item.pangkat}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{item.noSk}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.tmt}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                            item.status === 'Aktif'
                              ? 'font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'font-medium bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatPangkat', 'pangkat', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Jabatan Fungsional */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">3. Jabatan Fungsional</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('jabatan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Jabatan Fungsional</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Jabatan Fungsional</th>
                    <th className="py-3 px-4">No. SK Jabatan</th>
                    <th className="py-3 px-4">TMT</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatJabatan.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-800">{item.jabatan}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{item.noSk}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.tmt}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                            item.status === 'Aktif'
                              ? 'font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'font-medium bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatJabatan', 'jabatan', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: PENGAJARAN (5 TABEL — TABEL 1 DENGAN KOLOM BUKTI SK DEKAN & KUESIONER) */}
      {activeSection === 'sec-mengajar' && (
        <div className="space-y-6 fade-in">
          {/* 1. Riwayat Pengajaran Mata Kuliah */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">1. Riwayat Pengajaran Mata Kuliah</h3>
                  <p className="text-[11px] text-slate-500">
                    Dilengkapi kolom bukti SK Dekan &amp; Kuesioner yang langsung dapat diklik saat unduh/cetak CV (PDF)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pengajaran')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pengajaran</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Mata Kuliah</th>
                    <th className="py-3 px-4">Program Studi</th>
                    <th className="py-3 px-4">Semester</th>
                    <th className="py-3 px-4 text-center">SKS</th>
                    <th className="py-3 px-4">Bukti SK Dekan &amp; Kuesioner</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {activeCourses.map((j) => (
                    <tr key={j.id} className="bg-indigo-50/30 hover:bg-indigo-50/60">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">
                        {j.matkul}
                        <span className="ml-2 px-2 py-0.5 text-[10px] font-bold bg-indigo-100 text-indigo-700 rounded-md">
                          Jadwal Aktif
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {dosen.prodi} ({j.kelas})
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">Ganjil 2026/2027</td>
                      <td className="py-3.5 px-4 text-center font-bold text-slate-800">{j.sks}</td>
                      <td className="py-3.5 px-4">
                        <ProofBadgeList
                          skDekan={j.buktiSkDekan}
                          kuesioner={j.buktiKuesioner}
                          matkul={j.matkul}
                          onPreviewDoc={onPreviewDoc}
                        />
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onViewJadwalDetail(j.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Detail</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditJadwal(j.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteJadwal(j.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {dosen.riwayatPengajaran.map((item, idx) => (
                    <tr key={`hist-${idx}`} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-medium text-slate-800">{item.matkul}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.prodi}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.semester}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-slate-800">{item.sks}</td>
                      <td className="py-3.5 px-4">
                        <ProofBadgeList
                          skDekan={item.buktiSkDekan}
                          kuesioner={item.buktiKuesioner}
                          matkul={item.matkul}
                          onPreviewDoc={onPreviewDoc}
                        />
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {renderActions('riwayatPengajaran', 'pengajaran', idx)}
                      </td>
                    </tr>
                  ))}

                  {activeCourses.length === 0 && dosen.riwayatPengajaran.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-xs text-slate-400 italic">
                        Belum ada riwayat pengajaran tercatat.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Bimbingan */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">2. Riwayat Bimbingan Mahasiswa</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('bimbingan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Bimbingan</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama &amp; NIM Mahasiswa</th>
                    <th className="py-3 px-4">Jenjang &amp; Judul Karya Akhir</th>
                    <th className="py-3 px-4">Peran Pembimbing</th>
                    <th className="py-3 px-4">Semester / Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatBimbingan.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.mahasiswa}</td>
                      <td className="py-3.5 px-4 max-w-md text-slate-700 font-medium">{item.judul}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {item.peran}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{item.semester}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatBimbingan', 'bimbingan', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Penguji */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ClipboardCheck className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">3. Riwayat Penguji Mahasiswa</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('penguji')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Penguji</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama &amp; NIM Mahasiswa</th>
                    <th className="py-3 px-4">Jenjang &amp; Judul Sidang</th>
                    <th className="py-3 px-4">Peran Penguji</th>
                    <th className="py-3 px-4">Semester / Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatPenguji.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.mahasiswa}</td>
                      <td className="py-3.5 px-4 max-w-md text-slate-700">{item.judul}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {item.peran}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{item.semester}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatPenguji', 'penguji', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Dosen Wali */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">4. Riwayat Dosen Wali Mahasiswa</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('perwalian')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Perwalian</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Semester &amp; Tahun Akademik</th>
                    <th className="py-3 px-4">Program Studi &amp; Angkatan</th>
                    <th className="py-3 px-4 text-center">Jumlah Mahasiswa</th>
                    <th className="py-3 px-4">No. SK Perwalian</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatPerwalian.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.semester}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.prodiAngkatan}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          {item.jumlahMhs} Mahasiswa
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{item.noSk}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatPerwalian', 'perwalian', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Buku / Materi Ajar */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Library className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">5. Daftar Buku / Materi Ajar</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('buku')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Buku/Materi Ajar</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Judul Buku / Materi Ajar</th>
                    <th className="py-3 px-4">Jenis Materi Ajar</th>
                    <th className="py-3 px-4">Penerbit &amp; ISBN</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatBukuAjar.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900 max-w-md">{item.judul}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                          {item.jenis}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs sm:text-sm">{item.penerbitIsbn}</td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatBukuAjar', 'buku', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: PENELITIAN */}
      {activeSection === 'sec-penelitian' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden fade-in">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <FlaskConical className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">Riwayat Penelitian</h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenRiwayatModal('penelitian')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Data</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                  <th className="py-3 px-6">Judul Penelitian</th>
                  <th className="py-3 px-4">Skema / Sumber Dana</th>
                  <th className="py-3 px-4">Peran</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {dosen.penelitian.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-slate-400 italic">
                      Belum ada riwayat penelitian tercatat.
                    </td>
                  </tr>
                ) : (
                  dosen.penelitian.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-medium text-slate-800 max-w-md">{item.judul}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.skema}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700">
                          {item.peran || 'Ketua'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('penelitian', 'penelitian', idx)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: PENGABDIAN */}
      {activeSection === 'sec-pengabdian' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden fade-in">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <HandHeart className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">Pengabdian kepada Masyarakat</h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenRiwayatModal('pengabdian')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Data</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                  <th className="py-3 px-6">Judul Kegiatan</th>
                  <th className="py-3 px-4">Mitra / Lokasi</th>
                  <th className="py-3 px-4">Peran</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {dosen.pengabdian.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-slate-400 italic">
                      Belum ada kegiatan pengabdian tercatat.
                    </td>
                  </tr>
                ) : (
                  dosen.pengabdian.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-medium text-slate-800 max-w-md">{item.judul}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.mitra}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700">
                          {item.peran || 'Ketua'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('pengabdian', 'pengabdian', idx)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: PENUNJANG */}
      {activeSection === 'sec-penunjang' && (
        <div className="space-y-6 fade-in">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  1. Kepanitiaan / Pengembangan Instansi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('penunjang')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Kepanitiaan/Instansi</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama Kegiatan / Kepanitiaan</th>
                    <th className="py-3 px-4">Institusi</th>
                    <th className="py-3 px-4">Peran</th>
                    <th className="py-3 px-4">Tingkat</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.penunjang.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900 max-w-md">{item.kegiatan}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.institusi}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                          {item.peran}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          {item.tingkat}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('penunjang', 'penunjang', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Presentation className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">2. Kegiatan Ilmiah</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('kegiatanIlmiah')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Kegiatan Ilmiah</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama Kegiatan Ilmiah</th>
                    <th className="py-3 px-4">Institusi</th>
                    <th className="py-3 px-4">Peran</th>
                    <th className="py-3 px-4">Tingkat</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.kegiatanIlmiah.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900 max-w-md">{item.kegiatan}</td>
                      <td className="py-3.5 px-4 text-slate-600">{item.institusi}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {item.peran}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200">
                          {item.tingkat}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">
                        {renderActions('kegiatanIlmiah', 'kegiatanIlmiah', idx)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: PUBLIKASI */}
      {activeSection === 'sec-publikasi' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden fade-in">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">Publikasi Ilmiah</h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenRiwayatModal('publikasi')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Data</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                  <th className="py-3 px-6">Judul Artikel</th>
                  <th className="py-3 px-4">Jenis Publikasi</th>
                  <th className="py-3 px-4">Indeks</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {dosen.publikasi.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-slate-400 italic">
                      Belum ada publikasi ilmiah tercatat.
                    </td>
                  </tr>
                ) : (
                  dosen.publikasi.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900 max-w-md">{item.judul}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                          {item.jenisPublikasi || 'Jurnal Internasional Bereputasi'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200">
                          {item.indeks}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('publikasi', 'publikasi', idx)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: PENGHARGAAN & PELATIHAN */}
      {activeSection === 'sec-penghargaan' && (
        <div className="space-y-6 fade-in">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Medal className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">1. Daftar Penghargaan</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('penghargaan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Penghargaan</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama Penghargaan</th>
                    <th className="py-3 px-4">Instansi Pemberi</th>
                    <th className="py-3 px-4">Tingkat</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.penghargaan.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.nama}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.penyelenggara}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                          {item.jenis}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('penghargaan', 'penghargaan', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">2. Riwayat Pelatihan</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenRiwayatModal('pelatihan')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pelatihan</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                    <th className="py-3 px-6">Nama Pelatihan / Workshop</th>
                    <th className="py-3 px-4">Penyelenggara</th>
                    <th className="py-3 px-4">Peran / Durasi (JP)</th>
                    <th className="py-3 px-4">Tahun</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {dosen.riwayatPelatihan.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{item.nama}</td>
                      <td className="py-3.5 px-4 text-slate-700">{item.penyelenggara}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          {item.peranDurasi}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{item.tahun}</td>
                      <td className="py-3.5 px-6 text-right">{renderActions('riwayatPelatihan', 'pelatihan', idx)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: LAYANAN KARIR */}
      {activeSection === 'sec-layanan-karir' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden fade-in">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Layanan Karir &amp; Pengembangan Dosen</h3>
                <p className="text-[11px] text-slate-500">
                  Pengajuan kenaikan jabatan fungsional, penilaian angka kredit (PAK), Serdos, dan BKD
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenRiwayatModal('karir')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>Ajukan Layanan Karir</span>
            </button>
          </div>

          <div className="p-6 pb-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                Jabatan Saat Ini
              </span>
              <strong className="text-sm font-bold text-slate-900 mt-1 block">{dosen.jabatan}</strong>
              <span className="text-xs text-indigo-600 font-medium mt-0.5 block">
                Target: {nextRankMap[dosen.jabatan] || 'Pengembangan Karir'}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                Status Sertifikasi Dosen
              </span>
              <strong className="text-sm font-bold text-emerald-700 mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Tersertifikasi (Serdos)
              </strong>
              <span className="text-xs text-slate-500 mt-0.5 block">BKD Semester Ganjil: Memenuhi</span>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <span className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider block">
                Estimasi Angka Kredit (KUM)
              </span>
              <strong className="text-sm font-bold text-indigo-950 mt-1 block">{estKum} KUM Terestimasi</strong>
              <span className="text-xs text-indigo-600 mt-0.5 block">Sinkron SINTA &amp; Tridharma</span>
            </div>
          </div>

          <div className="overflow-x-auto mt-3">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/70">
                  <th className="py-3 px-6">Jenis Pengajuan Layanan</th>
                  <th className="py-3 px-4">Keterangan / Target Usulan</th>
                  <th className="py-3 px-4">Tanggal Pengajuan</th>
                  <th className="py-3 px-4">Status Proses</th>
                  <th className="py-3 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {dosen.layananKarir.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-slate-400 italic">
                      Belum ada pengajuan layanan karir aktif.
                    </td>
                  </tr>
                ) : (
                  dosen.layananKarir.map((item, idx) => {
                    const isDone = item.status.includes('Disetujui') || item.status.includes('Selesai');
                    return (
                      <tr key={idx} className="hover:bg-slate-50/80">
                        <td className="py-3.5 px-6 font-semibold text-slate-800">{item.jenis}</td>
                        <td className="py-3.5 px-4 text-slate-600">{item.keterangan}</td>
                        <td className="py-3.5 px-4 text-xs font-mono text-slate-600">{item.tanggal}</td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                              isDone
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right">{renderActions('layananKarir', 'karir', idx)}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
