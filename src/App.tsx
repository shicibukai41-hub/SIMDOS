import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calendar,
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  FilterX,
  FlaskConical,
  GraduationCap,
  HandHeart,
  Info,
  LayoutDashboard,
  Medal,
  Menu,
  Pencil,
  PlusCircle,
  RotateCcw,
  Search,
  SearchX,
  Trash2,
  TrendingUp,
  UserCheck,
  UserCircle,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  BuktiDokumen,
  Dosen,
  Jadwal,
  KkAnggota,
  KkData,
  KtpData,
  MainTab,
  ProfilSectionId,
  RiwayatFieldKey,
  RiwayatModalType,
  ToastMessage,
} from './types/simdos';
import {
  DAFTAR_KK,
  DEFAULT_DOSEN,
  DEFAULT_JADWAL,
  STORAGE_KEYS,
  getAvatarColor,
  getInitials,
  normalizeDosen,
} from './data/defaultData';
import { getDocumentDisplayLabel, hasDocumentProof, resolveClickableHref } from './utils/documentUtils';
import { ProfilDosenView } from './components/ProfilDosenView';
import { FIELD_TO_MODAL_TYPE, RiwayatModal } from './components/RiwayatModal';
import {
  ConfirmModal,
  DetailItemModal,
  DetailModalState,
  DosenModal,
  JadwalModal,
  KkAnggotaModal,
  KkHeaderModal,
  KtpModal,
  TridharmaGlobalModal,
} from './components/OtherModals';
import { CvPreviewModal } from './components/CvPreviewModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';

function loadInitialDosen(): Dosen[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DOSEN);
    const parsed = raw ? (JSON.parse(raw) as Partial<Dosen>[]) : DEFAULT_DOSEN;
    return parsed.map((d, idx) => normalizeDosen(d, idx));
  } catch {
    return DEFAULT_DOSEN.map((d, idx) => normalizeDosen(d, idx));
  }
}

function loadInitialJadwal(): Jadwal[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.JADWAL);
    return raw ? (JSON.parse(raw) as Jadwal[]) : JSON.parse(JSON.stringify(DEFAULT_JADWAL));
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_JADWAL));
  }
}

export default function App() {
  const [dosenList, setDosenList] = useState<Dosen[]>(() => loadInitialDosen());
  const [jadwalList, setJadwalList] = useState<Jadwal[]>(() => loadInitialJadwal());

  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [prevTab, setPrevTab] = useState<MainTab>('dosen');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [currentProfilDosenId, setCurrentProfilDosenId] = useState<string | null>(null);
  const [activeProfilSection, setActiveProfilSection] = useState<ProfilSectionId>('sec-profil');

  // Filters
  const [searchText, setSearchText] = useState('');
  const [filterFakultas, setFilterFakultas] = useState('');
  const [filterJabatan, setFilterJabatan] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterHari, setFilterHari] = useState('');

  // Modals
  const [dosenModalOpen, setDosenModalOpen] = useState(false);
  const [editingDosenId, setEditingDosenId] = useState<string | null>(null);

  const [jadwalModalOpen, setJadwalModalOpen] = useState(false);
  const [editingJadwalId, setEditingJadwalId] = useState<string | null>(null);

  const [tridharmaModalOpen, setTridharmaModalOpen] = useState(false);

  const [riwayatModalOpen, setRiwayatModalOpen] = useState(false);
  const [riwayatModalType, setRiwayatModalType] = useState<RiwayatModalType | null>(null);
  const [riwayatEditIndex, setRiwayatEditIndex] = useState<number | null>(null);

  const [ktpModalOpen, setKtpModalOpen] = useState(false);
  const [kkHeaderModalOpen, setKkHeaderModalOpen] = useState(false);
  const [kkAnggotaModalOpen, setKkAnggotaModalOpen] = useState(false);
  const [kkAnggotaEditIdx, setKkAnggotaEditIdx] = useState<number | null>(null);

  const [detailModal, setDetailModal] = useState<DetailModalState>({
    open: false,
    title: '',
    subtitle: '',
    rows: [],
  });

  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    open: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  const [docViewer, setDocViewer] = useState<{ open: boolean; title: string; doc: BuktiDokumen | null }>({
    open: false,
    title: '',
    doc: null,
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const mainScrollRef = useRef<HTMLDivElement | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DOSEN, JSON.stringify(dosenList));
      localStorage.setItem(STORAGE_KEYS.JADWAL, JSON.stringify(jadwalList));
    } catch {
      // ignore quota error
    }
  }, [dosenList, jadwalList]);

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const currentProfilDosen = useMemo(
    () => dosenList.find((d) => d.id === currentProfilDosenId) || dosenList[0] || null,
    [dosenList, currentProfilDosenId],
  );

  const openProfilDosen = (dosenId: string, fromTab?: MainTab) => {
    if (fromTab) setPrevTab(fromTab);
    setCurrentProfilDosenId(dosenId);
    setActiveTab('profil-dosen');
    if (fromTab) setActiveProfilSection('sec-profil');
    setSidebarOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchMainTab = (tab: MainTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectProfilSection = (sec: ProfilSectionId) => {
    setActiveProfilSection(sec);
    setSidebarOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered lecturers
  const filteredDosen = useMemo(() => {
    const kw = searchText.toLowerCase().trim();
    return dosenList.filter((d) => {
      const matchText =
        !kw ||
        d.nama.toLowerCase().includes(kw) ||
        d.nidn.toLowerCase().includes(kw) ||
        d.nip.toLowerCase().includes(kw) ||
        d.keahlian.toLowerCase().includes(kw) ||
        d.prodi.toLowerCase().includes(kw);
      const matchFak = !filterFakultas || d.fakultas === filterFakultas;
      const matchJab = !filterJabatan || d.jabatan === filterJabatan;
      const matchStat = !filterStatus || d.status === filterStatus;
      return matchText && matchFak && matchJab && matchStat;
    });
  }, [dosenList, searchText, filterFakultas, filterJabatan, filterStatus]);

  const filteredJadwal = useMemo(() => {
    const order: Record<string, number> = { Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };
    return jadwalList
      .filter((j) => !filterHari || j.hari === filterHari)
      .sort((a, b) => (order[a.hari] || 9) - (order[b.hari] || 9));
  }, [jadwalList, filterHari]);

  // Stats
  const stats = useMemo(() => {
    const total = dosenList.length;
    const aktif = dosenList.filter((d) => d.status === 'Aktif').length;
    const guruBesar = dosenList.filter((d) => d.jabatan === 'Guru Besar').length;
    const totalPublikasi = dosenList.reduce((acc, d) => acc + d.publikasi.length, 0);
    const totalSks = jadwalList.reduce((acc, j) => acc + Number(j.sks || 0), 0);
    return {
      total,
      aktif,
      persenAktif: total > 0 ? Math.round((aktif / total) * 100) : 0,
      guruBesar,
      totalPublikasi,
      totalJadwal: jadwalList.length,
      totalSks,
    };
  }, [dosenList, jadwalList]);

  // CRUD Dosen
  const handleSaveDosen = (
    payload: {
      nidn: string;
      nip: string;
      status: string;
      nama: string;
      fakultas: string;
      prodi: string;
      jabatan: string;
      email: string;
      keahlian: string;
      sintaId: string;
    },
    id?: string,
  ) => {
    if (id) {
      setDosenList((prev) => prev.map((d) => (d.id === id ? { ...d, ...payload } : d)));
      showToast('Data dosen berhasil diperbarui');
    } else {
      const yr = new Date().getFullYear();
      const created = normalizeDosen(
        {
          id: `dsn-${Date.now()}`,
          ...payload,
          riwayatPengangkatan: [
            { jenis: 'BHMN (Pegawai Tetap BHMN / PTN-BH)', noSk: `SK-PENGANGKATAN/${yr}`, tmt: `01 September ${yr}`, status: 'Aktif' },
          ],
          riwayatPangkat: [{ pangkat: 'Penata Muda Tk. I (III/b)', noSk: `SK-PANGKAT/${yr}`, tmt: `01 September ${yr}`, status: 'Aktif' }],
          riwayatJabatan: [{ jabatan: payload.jabatan, noSk: `SK-JABATAN/${yr}`, tmt: `01 September ${yr}`, status: 'Aktif' }],
        },
        dosenList.length,
      );
      setDosenList((prev) => [created, ...prev]);
      showToast('Dosen baru berhasil ditambahkan');
    }
    setDosenModalOpen(false);
    setEditingDosenId(null);
  };

  const handleDeleteDosen = (id: string) => {
    const target = dosenList.find((d) => d.id === id);
    if (!target) return;
    setConfirmState({
      open: true,
      title: 'Hapus Data Dosen?',
      message: `Anda akan menghapus data "${target.nama}" beserta jadwal mengajar terkait. Tindakan ini tidak dapat dibatalkan.`,
      onConfirm: () => {
        setDosenList((prev) => prev.filter((d) => d.id !== id));
        setJadwalList((prev) => prev.filter((j) => j.dosenId !== id));
        if (currentProfilDosenId === id) {
          setCurrentProfilDosenId(null);
          setActiveTab('dosen');
        }
        setConfirmState((s) => ({ ...s, open: false }));
        showToast('Data dosen telah dihapus', 'warning');
      },
    });
  };

  // CRUD Jadwal
  const handleSaveJadwal = (payload: Omit<Jadwal, 'id'>, editId?: string) => {
    if (editId) {
      setJadwalList((prev) => prev.map((j) => (j.id === editId ? { ...j, ...payload } : j)));
      showToast('Jadwal mengajar berhasil diperbarui');
    } else {
      setJadwalList((prev) => [...prev, { id: `jdw-${Date.now()}`, ...payload }]);
      showToast('Jadwal mengajar berhasil ditambahkan');
    }
    setJadwalModalOpen(false);
    setEditingJadwalId(null);
  };

  const handleDeleteJadwal = (id: string) => {
    setJadwalList((prev) => prev.filter((j) => j.id !== id));
    showToast('Jadwal mengajar dihapus', 'warning');
  };

  const renderDocProofDetailNode = (doc: BuktiDokumen | undefined, labelPrefix: string, matkul: string) => {
    if (!hasDocumentProof(doc)) {
      return <span className="text-slate-400 font-normal italic">Belum dilampirkan</span>;
    }
    const href = resolveClickableHref(doc);
    const label = getDocumentDisplayLabel(doc, labelPrefix);
    return (
      <div className="flex flex-wrap items-center gap-2">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900 underline font-semibold break-all"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
          </a>
        ) : (
          <span>{label}</span>
        )}
        {href && doc && (
          <button
            type="button"
            onClick={() => setDocViewer({ open: true, title: `${labelPrefix} — ${matkul}`, doc })}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            <span>Lihat Dokumen</span>
          </button>
        )}
      </div>
    );
  };

  const handleViewJadwalDetail = (jadwalId: string) => {
    const j = jadwalList.find((item) => item.id === jadwalId);
    if (!j) return;
    const dosen = dosenList.find((d) => d.id === j.dosenId);
    setDetailModal({
      open: true,
      title: 'Detail Jadwal Perkuliahan',
      subtitle: 'Semester Ganjil 2026/2027 • Status: Jadwal Aktif',
      rows: [
        { label: 'Mata Kuliah', value: j.matkul },
        { label: 'Dosen Pengampu', value: dosen?.nama || '-' },
        { label: 'NIDN / Kelompok Keahlian', value: dosen ? `${dosen.nidn} • KK ${dosen.fakultas}` : '-' },
        { label: 'Program Studi', value: dosen?.prodi || '-' },
        { label: 'Hari & Jam Perkuliahan', value: `${j.hari}, ${j.jam}` },
        { label: 'Beban SKS', value: `${j.sks} SKS` },
        { label: 'Kelas Paralel', value: `Kelas ${j.kelas}` },
        { label: 'Ruang Perkuliahan', value: j.ruang },
        { label: 'Bukti SK Dekan', value: renderDocProofDetailNode(j.buktiSkDekan, 'SK Dekan', j.matkul) },
        { label: 'Bukti Kuesioner', value: renderDocProofDetailNode(j.buktiKuesioner, 'Kuesioner', j.matkul) },
      ],
      onEdit: () => {
        setEditingJadwalId(j.id);
        setJadwalModalOpen(true);
      },
    });
  };

  // Tridharma global
  const handleSaveTridharmaGlobal = (data: {
    dosenId: string;
    kategori: 'publikasi' | 'penelitian' | 'pengabdian';
    tahun: number;
    judul: string;
    keterangan: string;
    extra: string;
  }) => {
    setDosenList((prev) =>
      prev.map((d, idx) => {
        if (d.id !== data.dosenId) return d;
        if (data.kategori === 'publikasi') {
          return normalizeDosen(
            { ...d, publikasi: [{ judul: data.judul, jurnal: data.keterangan, indeks: data.extra, tahun: data.tahun }, ...d.publikasi] },
            idx,
          );
        }
        if (data.kategori === 'penelitian') {
          return {
            ...d,
            penelitian: [{ judul: data.judul, skema: data.keterangan, peran: data.extra || 'Ketua', tahun: data.tahun }, ...d.penelitian],
          };
        }
        return {
          ...d,
          pengabdian: [{ judul: data.judul, mitra: data.keterangan, peran: data.extra || 'Ketua', tahun: data.tahun }, ...d.pengabdian],
        };
      }),
    );
    setTridharmaModalOpen(false);
    showToast('Rekam jejak Tridharma berhasil ditambahkan');
  };

  // CRUD Riwayat on active lecturer
  const handleSaveRiwayat = (type: RiwayatModalType, payload: unknown, editIndex: number | null) => {
    if (!currentProfilDosen) return;
    const fieldMap: Record<RiwayatModalType, RiwayatFieldKey> = {
      pendidikan: 'pendidikan',
      pendidikanNonFormal: 'pendidikanNonFormal',
      sertifikasi: 'sertifikasiDosen',
      pengangkatan: 'riwayatPengangkatan',
      pangkat: 'riwayatPangkat',
      jabatan: 'riwayatJabatan',
      pengajaran: 'riwayatPengajaran',
      bimbingan: 'riwayatBimbingan',
      penguji: 'riwayatPenguji',
      perwalian: 'riwayatPerwalian',
      buku: 'riwayatBukuAjar',
      penelitian: 'penelitian',
      pengabdian: 'pengabdian',
      penunjang: 'penunjang',
      kegiatanIlmiah: 'kegiatanIlmiah',
      publikasi: 'publikasi',
      penghargaan: 'penghargaan',
      pelatihan: 'riwayatPelatihan',
      karir: 'layananKarir',
    };
    const key = fieldMap[type];

    setDosenList((prev) =>
      prev.map((d) => {
        if (d.id !== currentProfilDosen.id) return d;
        const arr = [...(d[key] as unknown[])];
        if (editIndex !== null && arr[editIndex] !== undefined) {
          arr[editIndex] = payload;
        } else {
          arr.unshift(payload);
        }
        return { ...d, [key]: arr };
      }),
    );

    setRiwayatModalOpen(false);
    setRiwayatModalType(null);
    setRiwayatEditIndex(null);
    showToast(editIndex !== null ? 'Data riwayat berhasil diperbarui' : 'Data riwayat dosen berhasil ditambahkan');
  };

  const handleDeleteRiwayatItem = (fieldKey: RiwayatFieldKey, idx: number) => {
    if (!currentProfilDosen) return;
    setDosenList((prev) =>
      prev.map((d) => {
        if (d.id !== currentProfilDosen.id) return d;
        const nextArr = (d[fieldKey] as unknown[]).filter((_, i) => i !== idx);
        return { ...d, [fieldKey]: nextArr };
      }),
    );
    showToast('Item riwayat dihapus', 'warning');
  };

  const handleViewRiwayatDetail = (fieldKey: RiwayatFieldKey, idx: number) => {
    if (!currentProfilDosen) return;
    const modalType = FIELD_TO_MODAL_TYPE[fieldKey];
    const subtitle = `${currentProfilDosen.nama} • NIDN: ${currentProfilDosen.nidn}`;
    const openEdit = () => {
      setRiwayatModalType(modalType);
      setRiwayatEditIndex(idx);
      setRiwayatModalOpen(true);
    };

    if (fieldKey === 'riwayatPengajaran') {
      const item = currentProfilDosen.riwayatPengajaran[idx];
      if (!item) return;
      setDetailModal({
        open: true,
        title: 'Detail Riwayat Pengajaran Mata Kuliah',
        subtitle,
        rows: [
          { label: 'Nama Mata Kuliah', value: item.matkul },
          { label: 'Program Studi', value: item.prodi },
          { label: 'Semester', value: item.semester },
          { label: 'Beban SKS', value: `${item.sks} SKS` },
          { label: 'Bukti SK Dekan', value: renderDocProofDetailNode(item.buktiSkDekan, 'SK Dekan', item.matkul) },
          { label: 'Bukti Kuesioner', value: renderDocProofDetailNode(item.buktiKuesioner, 'Kuesioner', item.matkul) },
        ],
        onEdit: openEdit,
      });
      return;
    }

    if (fieldKey === 'publikasi') {
      const item = currentProfilDosen.publikasi[idx];
      if (!item) return;
      setDetailModal({
        open: true,
        title: 'Detail Publikasi Ilmiah',
        subtitle,
        rows: [
          { label: 'Jenis Publikasi', value: item.jenisPublikasi || '-' },
          { label: 'Judul Artikel', value: item.judul },
          {
            label: 'Nama Penulis',
            value: item.penulisList ? (
              <div className="space-y-1">
                {item.penulisList.map((p, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-white border border-slate-200/80 text-xs">
                    <span>
                      {i + 1}. {p.nama}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">{p.peran}</span>
                  </div>
                ))}
              </div>
            ) : (
              item.penulis || '-'
            ),
          },
          { label: 'Nama Jurnal', value: item.jurnal },
          { label: 'Volume / Nomor', value: `${item.volume || '-'} / ${item.nomor || '-'}` },
          { label: 'Tanggal & Tahun Terbit', value: `${item.tanggalTerbit || '-'} (${item.tahun})` },
          { label: 'Penerbit', value: item.penerbit || '-' },
          { label: 'ISSN', value: item.issn || '-' },
          { label: 'Indeks / SJR', value: `${item.indeks} • ${item.sjr || '-'}` },
          {
            label: 'DOI',
            value: item.doi ? (
              <a
                href={`https://doi.org/${item.doi.replace(/^https?:\/\/doi\.org\//i, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline font-mono"
              >
                {item.doi}
              </a>
            ) : (
              '-'
            ),
          },
          {
            label: 'Dokumen',
            value: item.dokumenList ? (
              <div className="space-y-1.5">
                {item.dokumenList.map((dk, dIdx) => (
                  <div key={dIdx} className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200/80 text-xs">
                    <div className="min-w-0">
                      <span className="font-bold text-indigo-700">{dk.jenis}: </span>
                      <span className="text-slate-700">{dk.namaFile}</span>
                    </div>
                    {dk.fileUrl && (
                      <a
                        href={dk.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold shrink-0"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Buka</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              item.dokumen || '-'
            ),
          },
        ],
        onEdit: openEdit,
      });
      return;
    }

    const rawItem = (currentProfilDosen[fieldKey] as unknown[])[idx] as Record<string, unknown> | undefined;
    if (!rawItem) return;
    const rows = Object.entries(rawItem)
      .filter(([k]) => !['timList', 'penulisList', 'dokumenList'].includes(k))
      .map(([k, v]) => ({
        label: k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()),
        value: String(v ?? '-'),
      }));

    setDetailModal({
      open: true,
      title: 'Detail Riwayat Akademik',
      subtitle,
      rows,
      onEdit: openEdit,
    });
  };

  // KTP & KK handlers
  const handleSaveKtp = (nextKtp: KtpData) => {
    if (!currentProfilDosen) return;
    setDosenList((prev) => prev.map((d) => (d.id === currentProfilDosen.id ? { ...d, ktp: nextKtp } : d)));
    setKtpModalOpen(false);
    showToast('Data Pribadi (KTP) berhasil diperbarui');
  };

  const handleSaveKkHeader = (nextHeader: Omit<KkData, 'anggota'>) => {
    if (!currentProfilDosen) return;
    setDosenList((prev) =>
      prev.map((d) => (d.id === currentProfilDosen.id && d.kk ? { ...d, kk: { ...d.kk, ...nextHeader } } : d)),
    );
    setKkHeaderModalOpen(false);
    showToast('Informasi Kartu Keluarga (KK) berhasil diperbarui');
  };

  const handleSaveKkAnggota = (payload: KkAnggota, editIndex: number | null) => {
    if (!currentProfilDosen) return;
    setDosenList((prev) =>
      prev.map((d) => {
        if (d.id !== currentProfilDosen.id || !d.kk) return d;
        const anggota = [...d.kk.anggota];
        if (editIndex !== null && anggota[editIndex]) {
          anggota[editIndex] = payload;
        } else {
          anggota.push(payload);
        }
        return { ...d, kk: { ...d.kk, anggota } };
      }),
    );
    setKkAnggotaModalOpen(false);
    setKkAnggotaEditIdx(null);
    showToast(editIndex !== null ? 'Data anggota keluarga diperbarui' : 'Anggota keluarga ditambahkan ke KK');
  };

  const handleDeleteKkAnggota = (idx: number) => {
    if (!currentProfilDosen) return;
    setDosenList((prev) =>
      prev.map((d) =>
        d.id === currentProfilDosen.id && d.kk
          ? { ...d, kk: { ...d.kk, anggota: d.kk.anggota.filter((_, i) => i !== idx) } }
          : d,
      ),
    );
    showToast('Data anggota keluarga dihapus dari KK', 'warning');
  };

  const handleViewKkAnggotaDetail = (idx: number) => {
    if (!currentProfilDosen?.kk?.anggota[idx]) return;
    const ang = currentProfilDosen.kk.anggota[idx];
    setDetailModal({
      open: true,
      title: 'Detail Anggota Keluarga (Kartu Keluarga)',
      subtitle: `No. KK: ${currentProfilDosen.kk.noKk} • Kepala Keluarga: ${currentProfilDosen.kk.kepalaKeluarga}`,
      rows: [
        { label: 'Nama Lengkap', value: ang.nama },
        { label: 'NIK', value: ang.nik },
        { label: 'Jenis Kelamin', value: ang.jk },
        { label: 'Tempat, Tanggal Lahir', value: `${ang.tempatLahir}, ${ang.tglLahir}` },
        { label: 'Agama', value: ang.agama },
        { label: 'Pendidikan Terakhir', value: ang.pendidikan },
        { label: 'Jenis Pekerjaan', value: ang.pekerjaan },
        { label: 'Status Perkawinan', value: ang.statusKawin },
        { label: 'Hubungan Keluarga', value: ang.hubungan },
        { label: 'Nama Ayah / Ibu', value: `${ang.ayah || '-'} / ${ang.ibu || '-'}` },
      ],
      onEdit: () => {
        setKkAnggotaEditIdx(idx);
        setKkAnggotaModalOpen(true);
      },
    });
  };

  // CSV Export & Reset
  const exportDosenCSV = () => {
    if (dosenList.length === 0) {
      showToast('Tidak ada data dosen untuk diekspor', 'warning');
      return;
    }
    const headers = [
      'NIDN',
      'NIP',
      'Nama Lengkap',
      'Kelompok Keahlian',
      'Program Studi',
      'Jabatan Fungsional',
      'Status',
      'Email',
      'Bidang Keahlian',
      'ID SINTA',
      'Jumlah Publikasi',
      'Jumlah Penelitian',
    ];
    const rows = dosenList.map((d) => [
      `"${d.nidn}"`,
      `"${d.nip || '-'}"`,
      `"${d.nama.replace(/"/g, '""')}"`,
      `"${d.fakultas}"`,
      `"${d.prodi}"`,
      `"${d.jabatan}"`,
      `"${d.status}"`,
      `"${d.email}"`,
      `"${d.keahlian.replace(/"/g, '""')}"`,
      `"${d.sintaId || '-'}"`,
      d.publikasi.length,
      d.penelitian.length,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `Data_Dosen_SIMDOS_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('File CSV berhasil diunduh');
  };

  const openResetModal = () => {
    setConfirmState({
      open: true,
      title: 'Reset Data ke Awal?',
      message:
        'Semua perubahan data dosen, riwayat akademik, bukti pengajaran, dan jadwal yang Anda simpan akan dikembalikan ke data contoh awal.',
      onConfirm: () => {
        const freshDosen = DEFAULT_DOSEN.map((d, idx) => normalizeDosen(JSON.parse(JSON.stringify(d)), idx));
        setDosenList(freshDosen);
        setJadwalList(JSON.parse(JSON.stringify(DEFAULT_JADWAL)));
        setConfirmState((s) => ({ ...s, open: false }));
        showToast('Data berhasil dikembalikan ke pengaturan awal');
      },
    });
  };

  const pageMeta: Record<MainTab, [string, string]> = {
    dashboard: ['Dashboard Akademik', 'Ringkasan sumber daya pendidik, jabatan fungsional, dan produktivitas tridharma'],
    dosen: ['Direktori & Data Dosen', 'Manajemen profil, NIDN/NIP, jabatan fungsional, dan status keaktifan dosen'],
    jadwal: ['Jadwal Mengajar Dosen', 'Distribusi jadwal perkuliahan mingguan, beban SKS, dan ruang kelas'],
    tridharma: ['Rekam Jejak Tridharma', 'Portofolio pengajaran, hibah penelitian, pengabdian, dan publikasi ilmiah'],
    'profil-dosen': ['Profil & Riwayat Dosen', 'Biodata akademik, riwayat pendidikan, kepangkatan, dan portofolio Tridharma'],
  };

  const backLabels: Record<MainTab, string> = {
    dashboard: 'Kembali ke Dashboard',
    dosen: 'Kembali ke Direktori Dosen',
    jadwal: 'Kembali ke Jadwal Mengajar',
    tridharma: 'Kembali ke Rekam Tridharma',
    'profil-dosen': 'Kembali ke Direktori Dosen',
  };

  const renderStatusBadge = (status: string) => {
    if (status === 'Aktif') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Aktif
        </span>
      );
    }
    if (status === 'Tugas Belajar') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Tugas Belajar
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        {status}
      </span>
    );
  };

  const renderJabatanBadge = (jabatan: string) => {
    const styles: Record<string, string> = {
      'Guru Besar': 'bg-amber-50 text-amber-800 border-amber-200 font-bold',
      'Lektor Kepala': 'bg-indigo-50 text-indigo-700 border-indigo-200 font-semibold',
      Lektor: 'bg-blue-50 text-blue-700 border-blue-200 font-medium',
      'Asisten Ahli': 'bg-sky-50 text-sky-700 border-sky-200 font-medium',
      'Tenaga Pengajar': 'bg-slate-100 text-slate-700 border-slate-200',
    };
    return (
      <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs border ${styles[jabatan] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
        {jabatan}
      </span>
    );
  };

  const profilCounts = useMemo(() => {
    if (!currentProfilDosen) return null;
    const activeCoursesCount = jadwalList.filter((j) => j.dosenId === currentProfilDosen.id).length;
    return {
      pendidikan:
        currentProfilDosen.pendidikan.length +
        currentProfilDosen.pendidikanNonFormal.length +
        currentProfilDosen.sertifikasiDosen.length,
      jabatan:
        currentProfilDosen.riwayatPengangkatan.length +
        currentProfilDosen.riwayatPangkat.length +
        currentProfilDosen.riwayatJabatan.length,
      pengajaran:
        activeCoursesCount +
        currentProfilDosen.riwayatPengajaran.length +
        currentProfilDosen.riwayatBimbingan.length +
        currentProfilDosen.riwayatPenguji.length +
        currentProfilDosen.riwayatPerwalian.length +
        currentProfilDosen.riwayatBukuAjar.length,
      penelitian: currentProfilDosen.penelitian.length,
      pengabdian: currentProfilDosen.pengabdian.length,
      penunjang: currentProfilDosen.penunjang.length + currentProfilDosen.kegiatanIlmiah.length,
      publikasi: currentProfilDosen.publikasi.length,
      penghargaan: currentProfilDosen.penghargaan.length + currentProfilDosen.riwayatPelatihan.length,
      karir: currentProfilDosen.layananKarir.length,
    };
  }, [currentProfilDosen, jadwalList]);

  const profilNavItems: Array<{
    id: ProfilSectionId;
    label: string;
    icon: React.ReactNode;
    count?: number;
  }> = [
    { id: 'sec-profil', label: 'Profil', icon: <UserCircle className="w-4 h-4" /> },
    { id: 'sec-pendidikan', label: 'Pendidikan', icon: <GraduationCap className="w-4 h-4" />, count: profilCounts?.pendidikan },
    { id: 'sec-jabatan', label: 'Jabatan & Pangkat', icon: <Award className="w-4 h-4" />, count: profilCounts?.jabatan },
    { id: 'sec-mengajar', label: 'Pengajaran', icon: <BookOpen className="w-4 h-4" />, count: profilCounts?.pengajaran },
    { id: 'sec-penelitian', label: 'Penelitian', icon: <FlaskConical className="w-4 h-4" />, count: profilCounts?.penelitian },
    { id: 'sec-pengabdian', label: 'Pengabdian', icon: <HandHeart className="w-4 h-4" />, count: profilCounts?.pengabdian },
    { id: 'sec-penunjang', label: 'Penunjang', icon: <Briefcase className="w-4 h-4" />, count: profilCounts?.penunjang },
    { id: 'sec-publikasi', label: 'Publikasi', icon: <FileText className="w-4 h-4" />, count: profilCounts?.publikasi },
    { id: 'sec-penghargaan', label: 'Penghargaan', icon: <Medal className="w-4 h-4" />, count: profilCounts?.penghargaan },
    { id: 'sec-layanan-karir', label: 'Layanan Karir', icon: <TrendingUp className="w-4 h-4" />, count: profilCounts?.karir },
  ];

  const jabatanOrder = ['Guru Besar', 'Lektor Kepala', 'Lektor', 'Asisten Ahli', 'Tenaga Pengajar'];
  const jabatanColors = ['bg-amber-500', 'bg-indigo-600', 'bg-blue-500', 'bg-sky-500', 'bg-slate-400'];
  const kkColors = ['bg-emerald-600', 'bg-indigo-600', 'bg-blue-600', 'bg-purple-600', 'bg-teal-600'];

  return (
    <>
      {/* Toast Notifications */}
      <div id="toast-container" className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none no-print">
        {toasts.map((t) => {
          const cls =
            t.type === 'warning'
              ? 'bg-amber-900 text-amber-50 border-amber-500'
              : t.type === 'error'
                ? 'bg-rose-900 text-rose-50 border-rose-500'
                : 'bg-slate-900 text-white border-indigo-500';
          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border-l-4 text-xs sm:text-sm font-medium fade-in ${cls}`}
            >
              {t.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-indigo-400" />
              ) : (
                <Info className="w-4 h-4 shrink-0 text-amber-300" />
              )}
              <span>{t.message}</span>
            </div>
          );
        })}
      </div>

      {/* Main Layout */}
      <div id="main-wrapper" className="flex h-screen overflow-hidden">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-30 lg:hidden no-print"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-68 bg-academic-950 text-slate-300 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:w-64 shrink-0 border-r border-slate-800 no-print ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between h-16 px-6 bg-slate-950/60 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg tracking-tight block leading-none">SIMDOS</span>
                <span className="text-[11px] text-indigo-300 font-medium tracking-wider uppercase">Portal Akademik</span>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-5 px-3 space-y-1">
            {activeTab !== 'profil-dosen' ? (
              <div className="space-y-1">
                <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Menu Utama</p>
                {(
                  [
                    ['dashboard', 'Dashboard & Statistik', <LayoutDashboard key="i" className="w-4 h-4" />],
                    ['dosen', 'Direktori & Data Dosen', <Users key="i" className="w-4 h-4" />],
                    ['jadwal', 'Jadwal Mengajar', <CalendarClock key="i" className="w-4 h-4" />],
                    ['tridharma', 'Rekam Jejak Tridharma', <BookOpenCheck key="i" className="w-4 h-4" />],
                  ] as Array<[MainTab, string, React.ReactNode]>
                ).map(([tabKey, label, icon]) => (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => switchMainTab(tabKey)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      activeTab === tabKey
                        ? 'bg-indigo-600/20 text-white border border-indigo-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    <span className={activeTab === tabKey ? 'text-indigo-400' : ''}>{icon}</span>
                    <span>{label}</span>
                  </button>
                ))}

                <div className="pt-6 pb-2">
                  <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Utilitas Data</p>
                  <button
                    type="button"
                    onClick={exportDosenCSV}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-emerald-300 hover:bg-slate-800/70 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Ekspor Data CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={openResetModal}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-amber-300 hover:bg-slate-800/70 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-amber-400" />
                    <span>Reset Data Awal</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 fade-in">
                <button
                  type="button"
                  onClick={() => switchMainTab(prevTab || 'dosen')}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-800 transition-all mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="truncate">{backLabels[prevTab || 'dosen']}</span>
                </button>

                {currentProfilDosen && (
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/90 mb-4 flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg bg-gradient-to-br ${getAvatarColor(currentProfilDosen.id)} text-white flex items-center justify-center font-display font-bold text-xs shrink-0 shadow-xs`}
                    >
                      {getInitials(currentProfilDosen.nama)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{currentProfilDosen.nama}</p>
                      <p className="text-[11px] font-mono text-slate-400 truncate">NIDN: {currentProfilDosen.nidn}</p>
                    </div>
                  </div>
                )}

                <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Riwayat Akademik Dosen
                </p>

                {profilNavItems.map((item) => {
                  const isActive = activeProfilSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectProfilSection(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600/20 text-white border border-indigo-500/30'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={isActive ? 'text-indigo-400' : ''}>{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                      {item.count !== undefined && (
                        <span
                          className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${
                            isActive ? 'bg-white/10 text-indigo-200' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-indigo-400 font-bold text-xs border border-slate-700">
                UN
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-slate-200 truncate">Universitas Nusantara</p>
                <p className="text-[11px] text-slate-400 truncate">Semester Ganjil 2026/2027</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between shrink-0 z-20 no-print">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-display font-bold text-lg sm:text-xl text-slate-900">{pageMeta[activeTab][0]}</h1>
                <p className="text-xs text-slate-500 hidden sm:block">{pageMeta[activeTab][1]}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  setEditingDosenId(null);
                  setDosenModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs sm:text-sm font-medium rounded-xl shadow-xs shadow-indigo-600/20 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Tambah Dosen</span>
              </button>
            </div>
          </header>

          <main ref={mainScrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* TAB 1: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <section className="space-y-6 fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Dosen</span>
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                          <Users className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900">{stats.total}</span>
                        <span className="text-xs text-slate-500">Pendidik</span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Dosen Aktif</span>
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <UserCheck className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900">{stats.aktif}</span>
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                          {stats.persenAktif}%
                        </span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Guru Besar</span>
                        <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                          <Award className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900">{stats.guruBesar}</span>
                        <span className="text-xs text-slate-500">Profesor</span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Publikasi Ilmiah</span>
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                          <FileText className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                          {stats.totalPublikasi}
                        </span>
                        <span className="text-xs text-indigo-600 font-medium">SINTA/Scopus</span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs sm:col-span-2 lg:col-span-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Jadwal Minggu Ini</span>
                        <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                          <Calendar className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                          {stats.totalJadwal}
                        </span>
                        <span className="text-xs text-slate-500">{stats.totalSks} SKS</span>
                      </div>
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h3 className="font-display font-bold text-base text-slate-900">Distribusi Jabatan Fungsional</h3>
                          <p className="text-xs text-slate-500">Komposisi jenjang karir akademik dosen saat ini</p>
                        </div>
                        <span className="p-2 bg-slate-50 rounded-lg text-slate-500">
                          <BarChart3 className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="space-y-4">
                        {jabatanOrder.map((jab, idx) => {
                          const count = dosenList.filter((d) => d.jabatan === jab).length;
                          const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                          return (
                            <div key={jab}>
                              <div className="flex justify-between text-xs font-medium mb-1.5">
                                <span className="text-slate-700">{jab}</span>
                                <span className="text-slate-500">
                                  <strong className="text-slate-900">{count}</strong> dosen ({pct}%)
                                </span>
                              </div>
                              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className={`${jabatanColors[idx]} h-full rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h3 className="font-display font-bold text-base text-slate-900">
                            Sebaran Dosen per Kelompok Keahlian
                          </h3>
                          <p className="text-xs text-slate-500">Jumlah tenaga pengajar aktif &amp; tugas belajar tiap kelompok keahlian</p>
                        </div>
                        <span className="p-2 bg-slate-50 rounded-lg text-slate-500">
                          <Building2 className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="space-y-4">
                        {DAFTAR_KK.map((kk, idx) => {
                          const count = dosenList.filter((d) => d.fakultas === kk).length;
                          const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                          return (
                            <div key={kk}>
                              <div className="flex justify-between text-xs font-medium mb-1.5">
                                <span className="text-slate-700 truncate pr-2">
                                  {idx + 1}. {kk}
                                </span>
                                <span className="text-slate-500 shrink-0">
                                  <strong className="text-slate-900">{count}</strong> dosen ({pct}%)
                                </span>
                              </div>
                              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className={`${kkColors[idx]} h-full rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Sorotan Dosen & Agenda */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-slate-900">
                          Sorotan Dosen &amp; Produktivitas Publikasi
                        </h3>
                        <button
                          type="button"
                          onClick={() => switchMainTab('dosen')}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Lihat Semua &rarr;
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                              <th className="py-3 px-5">Nama Dosen</th>
                              <th className="py-3 px-4">Jabatan</th>
                              <th className="py-3 px-4">Publikasi</th>
                              <th className="py-3 px-4 text-right">Aksi</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-sm">
                            {dosenList.slice(0, 4).map((d) => (
                              <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                                <td className="py-3 px-5">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className={`w-8 h-8 rounded-lg bg-gradient-to-br ${getAvatarColor(d.id)} text-white flex items-center justify-center font-bold text-xs shrink-0`}
                                    >
                                      {getInitials(d.nama)}
                                    </div>
                                    <div className="min-w-0">
                                      <button
                                        type="button"
                                        onClick={() => openProfilDosen(d.id, 'dashboard')}
                                        className="font-semibold text-slate-800 hover:text-indigo-600 text-xs sm:text-sm truncate block text-left cursor-pointer"
                                      >
                                        {d.nama}
                                      </button>
                                      <p className="text-[11px] text-slate-500 truncate">{d.prodi}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{renderJabatanBadge(d.jabatan)}</td>
                                <td className="py-3 px-4">
                                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                                    {d.publikasi.length} Karya
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                  <div className="inline-flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => openProfilDosen(d.id, 'dashboard')}
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg cursor-pointer"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                      <span>Detail</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingDosenId(d.id);
                                        setDosenModalOpen(true);
                                      }}
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-lg cursor-pointer"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                      <span>Edit</span>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col">
                      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-slate-900">Agenda Mengajar Terdekat</h3>
                        <button
                          type="button"
                          onClick={() => switchMainTab('jadwal')}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Jadwal &rarr;
                        </button>
                      </div>
                      <div className="p-4 space-y-3 flex-1 overflow-y-auto max-h-80">
                        {jadwalList.length === 0 ? (
                          <p className="text-xs text-slate-400 text-center py-6">Belum ada jadwal perkuliahan.</p>
                        ) : (
                          jadwalList.slice(0, 4).map((j) => {
                            const dosen = dosenList.find((d) => d.id === j.dosenId);
                            return (
                              <div key={j.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-indigo-200 transition-colors">
                                <div className="flex items-center justify-between text-[11px] font-semibold text-indigo-600 mb-1">
                                  <span>
                                    {j.hari}, {j.jam}
                                  </span>
                                  <span className="px-2 py-0.5 bg-white rounded border border-slate-200 text-slate-600">
                                    {j.ruang}
                                  </span>
                                </div>
                                <p className="font-semibold text-xs text-slate-800 line-clamp-1">{j.matkul}</p>
                                <p className="text-[11px] text-slate-500 mt-0.5 truncate">{dosen?.nama || 'Dosen Tidak Ditemukan'}</p>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* TAB 2: DIREKTORI DOSEN */}
              {activeTab === 'dosen' && (
                <section className="space-y-5 fade-in">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-5 relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchText}
                          onChange={(e) => setSearchText(e.target.value)}
                          placeholder="Cari nama, NIDN/NIP, atau bidang keahlian..."
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <select
                          value={filterFakultas}
                          onChange={(e) => setFilterFakultas(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700"
                        >
                          <option value="">Semua Kelompok Keahlian</option>
                          {DAFTAR_KK.map((kk, i) => (
                            <option key={kk} value={kk}>
                              {i + 1}. {kk}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <select
                          value={filterJabatan}
                          onChange={(e) => setFilterJabatan(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700"
                        >
                          <option value="">Semua Jabatan</option>
                          {jabatanOrder.map((j) => (
                            <option key={j} value={j}>
                              {j}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <select
                          value={filterStatus}
                          onChange={(e) => setFilterStatus(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700"
                        >
                          <option value="">Semua Status</option>
                          <option value="Aktif">Aktif</option>
                          <option value="Tugas Belajar">Tugas Belajar</option>
                          <option value="Cuti Akademik">Cuti Akademik</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                      <span>
                        Menampilkan <strong className="text-slate-800">{filteredDosen.length}</strong> data dosen
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSearchText('');
                            setFilterFakultas('');
                            setFilterJabatan('');
                            setFilterStatus('');
                          }}
                          className="text-slate-500 hover:text-indigo-600 font-medium flex items-center gap-1 cursor-pointer"
                        >
                          <FilterX className="w-3.5 h-3.5" /> Reset Filter
                        </button>
                        <button
                          type="button"
                          onClick={exportDosenCSV}
                          className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" /> Ekspor CSV
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-900 text-slate-200 text-[11px] font-semibold uppercase tracking-wider">
                            <th className="py-3.5 px-5">Dosen &amp; NIDN/NIP</th>
                            <th className="py-3.5 px-4">Kelompok Keahlian &amp; Prodi</th>
                            <th className="py-3.5 px-4">Jabatan Fungsional</th>
                            <th className="py-3.5 px-4">Bidang Keahlian</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {filteredDosen.map((d) => (
                            <tr key={d.id} className="hover:bg-slate-50/90 transition-colors">
                              <td className="py-3.5 px-5">
                                <div className="flex items-center gap-3.5">
                                  <div
                                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getAvatarColor(d.id)} text-white flex items-center justify-center font-display font-bold text-sm shadow-xs shrink-0`}
                                  >
                                    {getInitials(d.nama)}
                                  </div>
                                  <div>
                                    <button
                                      type="button"
                                      onClick={() => openProfilDosen(d.id, 'dosen')}
                                      className="font-semibold text-slate-900 hover:text-indigo-600 text-left transition-colors leading-snug cursor-pointer"
                                    >
                                      {d.nama}
                                    </button>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                                      <span className="font-mono bg-slate-100 px-1.5 rounded text-slate-600">NIDN: {d.nidn}</span>
                                      <span className="hidden sm:inline">&bull; {d.email}</span>
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <p className="font-medium text-slate-800 text-xs sm:text-sm">{d.prodi}</p>
                                <p className="text-xs text-slate-500">{d.fakultas}</p>
                              </td>
                              <td className="py-3.5 px-4">{renderJabatanBadge(d.jabatan)}</td>
                              <td className="py-3.5 px-4">
                                <span
                                  className="text-xs text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg inline-block max-w-[200px] truncate"
                                  title={d.keahlian}
                                >
                                  {d.keahlian}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">{renderStatusBadge(d.status)}</td>
                              <td className="py-3.5 px-5 text-right">
                                <div className="inline-flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => openProfilDosen(d.id, 'dosen')}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>Detail</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingDosenId(d.id);
                                      setDosenModalOpen(true);
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteDosen(d.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {filteredDosen.length === 0 && (
                      <div className="py-12 px-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                          <SearchX className="w-6 h-6" />
                        </div>
                        <h4 className="font-semibold text-slate-800">Data dosen tidak ditemukan</h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Coba ubah kata kunci pencarian atau atur ulang filter.
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* TAB 3: JADWAL MENGAJAR */}
              {activeTab === 'jadwal' && (
                <section className="space-y-5 fade-in">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display font-bold text-lg text-slate-900">Jadwal Perkuliahan Semester Ganjil</h2>
                      <p className="text-xs text-slate-500">
                        Pengaturan distribusi mata kuliah, ruang kelas, beban SKS, serta bukti SK Dekan &amp; Kuesioner
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        value={filterHari}
                        onChange={(e) => setFilterHari(e.target.value)}
                        className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700"
                      >
                        <option value="">Semua Hari</option>
                        {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingJadwalId(null);
                          setJadwalModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-xs cursor-pointer"
                      >
                        <CalendarPlus className="w-4 h-4" />
                        <span>Tambah Jadwal</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-900 text-slate-200 text-[11px] font-semibold uppercase tracking-wider">
                            <th className="py-3.5 px-5">Hari &amp; Jam</th>
                            <th className="py-3.5 px-4">Mata Kuliah</th>
                            <th className="py-3.5 px-4 text-center">SKS</th>
                            <th className="py-3.5 px-4">Kelas &amp; Ruangan</th>
                            <th className="py-3.5 px-4">Dosen Pengampu</th>
                            <th className="py-3.5 px-5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {filteredJadwal.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="py-10 text-center text-sm text-slate-400">
                                Tidak ada jadwal perkuliahan untuk filter ini.
                              </td>
                            </tr>
                          ) : (
                            filteredJadwal.map((j) => {
                              const dosen = dosenList.find((d) => d.id === j.dosenId);
                              return (
                                <tr key={j.id} className="hover:bg-slate-50/90 transition-colors">
                                  <td className="py-3.5 px-5">
                                    <span className="font-bold text-slate-800 block">{j.hari}</span>
                                    <span className="text-xs text-indigo-600 font-mono">{j.jam}</span>
                                  </td>
                                  <td className="py-3.5 px-4 font-semibold text-slate-800">{j.matkul}</td>
                                  <td className="py-3.5 px-4 text-center">
                                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-xs">
                                      {j.sks}
                                    </span>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span className="text-xs font-semibold text-slate-700 block">Kelas {j.kelas}</span>
                                    <span className="text-xs text-slate-500">{j.ruang}</span>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    {dosen ? (
                                      <button
                                        type="button"
                                        onClick={() => openProfilDosen(dosen.id, 'jadwal')}
                                        className="flex items-center gap-2.5 text-left group cursor-pointer"
                                      >
                                        <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-[11px] shrink-0">
                                          {getInitials(dosen.nama)}
                                        </div>
                                        <span className="text-xs sm:text-sm font-medium text-slate-700 group-hover:text-indigo-600">
                                          {dosen.nama}
                                        </span>
                                      </button>
                                    ) : (
                                      <span className="text-xs text-slate-400 italic">Dosen Dihapus</span>
                                    )}
                                  </td>
                                  <td className="py-3.5 px-5 text-right">
                                    <div className="inline-flex items-center justify-end gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => handleViewJadwalDetail(j.id)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                        <span>Detail</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingJadwalId(j.id);
                                          setJadwalModalOpen(true);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg cursor-pointer"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                        <span>Edit</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteJadwal(j.id)}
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
                </section>
              )}

              {/* TAB 4: REKAM JEJAK TRIDHARMA */}
              {activeTab === 'tridharma' && (
                <section className="space-y-5 fade-in">
                  <div className="bg-gradient-to-r from-academic-900 to-indigo-900 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/15 text-indigo-200 text-xs font-semibold mb-2">
                        Kinerja Akademik Terpadu
                      </span>
                      <h2 className="font-display font-bold text-xl sm:text-2xl">Rekam Jejak Tridharma Perguruan Tinggi</h2>
                      <p className="text-sm text-indigo-100/80 mt-1 max-w-2xl">
                        Dokumentasi terpusat pengajaran, hibah penelitian, pengabdian kepada masyarakat, serta indeks publikasi bereputasi.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTridharmaModalOpen(true)}
                      className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 bg-white text-indigo-950 hover:bg-indigo-50 font-semibold text-sm rounded-xl shadow-sm cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4 text-indigo-600" />
                      <span>Catat Karya / Hibah</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {dosenList.map((d) => {
                      const mkCount = jadwalList.filter((j) => j.dosenId === d.id).length + d.riwayatPengajaran.length;
                      return (
                        <div
                          key={d.id}
                          className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${getAvatarColor(d.id)} text-white flex items-center justify-center font-display font-bold text-sm shrink-0`}
                                >
                                  {getInitials(d.nama)}
                                </div>
                                <div>
                                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{d.nama}</h3>
                                  <p className="text-xs text-slate-500">
                                    {d.jabatan} &bull; SINTA ID: {d.sintaId || '-'}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                <span className="font-display font-bold text-base text-slate-800 block">{mkCount}</span>
                                <span className="text-[10px] text-slate-500">Matkul</span>
                              </div>
                              <div className="bg-indigo-50/70 p-2 rounded-xl border border-indigo-100">
                                <span className="font-display font-bold text-base text-indigo-700 block">
                                  {d.penelitian.length}
                                </span>
                                <span className="text-[10px] text-indigo-600">Penelitian</span>
                              </div>
                              <div className="bg-emerald-50/70 p-2 rounded-xl border border-emerald-100">
                                <span className="font-display font-bold text-base text-emerald-700 block">
                                  {d.pengabdian.length}
                                </span>
                                <span className="text-[10px] text-emerald-600">Pengabdian</span>
                              </div>
                              <div className="bg-amber-50/70 p-2 rounded-xl border border-amber-100">
                                <span className="font-display font-bold text-base text-amber-700 block">
                                  {d.publikasi.length}
                                </span>
                                <span className="text-[10px] text-amber-700">Publikasi</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                              <div>
                                <span className="font-semibold text-slate-500 block text-[11px] uppercase">
                                  Publikasi Terkini:
                                </span>
                                <p className="text-slate-700 line-clamp-1 font-medium">
                                  {d.publikasi[0]?.judul || 'Belum ada publikasi terbaru'}
                                </p>
                              </div>
                              <div>
                                <span className="font-semibold text-slate-500 block text-[11px] uppercase">
                                  Penelitian Terbaru:
                                </span>
                                <p className="text-slate-700 line-clamp-1 font-medium">
                                  {d.penelitian[0]?.judul || 'Belum ada penelitian tercatat'}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                            <button
                              type="button"
                              onClick={() => openProfilDosen(d.id, 'tridharma')}
                              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>Buka Profil &amp; 7 Riwayat Lengkap</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* TAB 5: PROFIL & RIWAYAT DOSEN */}
              {activeTab === 'profil-dosen' && currentProfilDosen && (
                <ProfilDosenView
                  dosen={currentProfilDosen}
                  dosenList={dosenList}
                  jadwalList={jadwalList}
                  activeSection={activeProfilSection}
                  onSwitchDosen={(id) => openProfilDosen(id)}
                  onEditProfil={(id) => {
                    setEditingDosenId(id);
                    setDosenModalOpen(true);
                  }}
                  onOpenCvPreview={() => {
                    setCvPreviewOpen(true);
                    showToast('Pratinjau Form Riwayat Hidup (I–XIX) siap dicetak / disimpan ke PDF');
                  }}
                  onOpenKtpModal={() => setKtpModalOpen(true)}
                  onOpenKkHeaderModal={() => setKkHeaderModalOpen(true)}
                  onOpenKkAnggotaModal={(idx) => {
                    setKkAnggotaEditIdx(idx !== undefined ? idx : null);
                    setKkAnggotaModalOpen(true);
                  }}
                  onViewKkAnggotaDetail={handleViewKkAnggotaDetail}
                  onDeleteKkAnggota={handleDeleteKkAnggota}
                  onOpenRiwayatModal={(type, idx) => {
                    setRiwayatModalType(type);
                    setRiwayatEditIndex(idx !== undefined ? idx : null);
                    setRiwayatModalOpen(true);
                  }}
                  onViewRiwayatDetail={handleViewRiwayatDetail}
                  onDeleteRiwayatItem={handleDeleteRiwayatItem}
                  onViewJadwalDetail={handleViewJadwalDetail}
                  onEditJadwal={(id) => {
                    setEditingJadwalId(id);
                    setJadwalModalOpen(true);
                  }}
                  onDeleteJadwal={handleDeleteJadwal}
                  onPreviewDoc={(doc, title) => setDocViewer({ open: true, title, doc })}
                />
              )}
            </div>
          </main>
        </div>
      </div>

      {/* MODALS */}
      <DosenModal
        open={dosenModalOpen}
        editingDosen={dosenList.find((d) => d.id === editingDosenId) || null}
        onClose={() => {
          setDosenModalOpen(false);
          setEditingDosenId(null);
        }}
        onSave={handleSaveDosen}
      />

      <JadwalModal
        open={jadwalModalOpen}
        editingJadwal={jadwalList.find((j) => j.id === editingJadwalId) || null}
        dosenList={dosenList}
        onClose={() => {
          setJadwalModalOpen(false);
          setEditingJadwalId(null);
        }}
        onSave={handleSaveJadwal}
        onPreviewDoc={(doc, title) => setDocViewer({ open: true, title, doc })}
        onToast={showToast}
      />

      <TridharmaGlobalModal
        open={tridharmaModalOpen}
        dosenList={dosenList}
        onClose={() => setTridharmaModalOpen(false)}
        onSave={handleSaveTridharmaGlobal}
      />

      <RiwayatModal
        open={riwayatModalOpen}
        type={riwayatModalType}
        editIndex={riwayatEditIndex}
        dosen={currentProfilDosen}
        onClose={() => {
          setRiwayatModalOpen(false);
          setRiwayatModalType(null);
          setRiwayatEditIndex(null);
        }}
        onSave={handleSaveRiwayat}
        onPreviewDoc={(doc, title) => setDocViewer({ open: true, title, doc })}
        onToast={showToast}
      />

      <KtpModal
        open={ktpModalOpen}
        ktp={currentProfilDosen?.ktp}
        onClose={() => setKtpModalOpen(false)}
        onSave={handleSaveKtp}
      />

      <KkHeaderModal
        open={kkHeaderModalOpen}
        kk={currentProfilDosen?.kk}
        onClose={() => setKkHeaderModalOpen(false)}
        onSave={handleSaveKkHeader}
      />

      <KkAnggotaModal
        open={kkAnggotaModalOpen}
        editingAnggota={
          kkAnggotaEditIdx !== null && currentProfilDosen?.kk ? currentProfilDosen.kk.anggota[kkAnggotaEditIdx] || null : null
        }
        editIndex={kkAnggotaEditIdx}
        onClose={() => {
          setKkAnggotaModalOpen(false);
          setKkAnggotaEditIdx(null);
        }}
        onSave={handleSaveKkAnggota}
      />

      <DetailItemModal
        state={detailModal}
        onClose={() => setDetailModal((prev) => ({ ...prev, open: false }))}
      />

      <ConfirmModal
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        onCancel={() => setConfirmState((s) => ({ ...s, open: false }))}
        onConfirm={confirmState.onConfirm}
      />

      <CvPreviewModal
        open={cvPreviewOpen}
        dosen={currentProfilDosen}
        jadwalList={jadwalList}
        onClose={() => setCvPreviewOpen(false)}
        onPreviewDoc={(doc, title) => setDocViewer({ open: true, title, doc })}
        onToast={showToast}
      />

      <DocumentViewerModal
        open={docViewer.open}
        title={docViewer.title}
        doc={docViewer.doc}
        onClose={() => setDocViewer({ open: false, title: '', doc: null })}
      />
    </>
  );
}
