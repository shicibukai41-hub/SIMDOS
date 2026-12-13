import React, { useEffect, useState } from 'react';
import { ExternalLink, Eye, FileSpreadsheet, Printer, X } from 'lucide-react';
import { BuktiDokumen, Dosen, Jadwal } from '../types/simdos';
import { getDocumentDisplayLabel, hasDocumentProof, resolveClickableHref } from '../utils/documentUtils';

interface CvPreviewModalProps {
  open: boolean;
  dosen: Dosen | null;
  jadwalList: Jadwal[];
  onClose: () => void;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error') => void;
}

function suggestTargetJabatan(jabatanSaatIni: string): string {
  const j = (jabatanSaatIni || '').toLowerCase();
  if (j.includes('asisten')) return 'Lektor';
  if (j.includes('lektor kepala')) return 'Guru Besar / Profesor';
  if (j.includes('lektor')) return 'Lektor Kepala';
  return 'Guru Besar / Profesor';
}

function splitNegara(ptStr: string): string {
  const lower = String(ptStr || '').toLowerCase();
  if (lower.includes('belanda') || lower.includes('netherlands')) return 'Belanda';
  if (lower.includes('jepang') || lower.includes('japan')) return 'Jepang';
  if (lower.includes('inggris') || lower.includes('uk') || lower.includes('united kingdom')) return 'Inggris';
  if (lower.includes('amerika') || lower.includes('usa') || lower.includes('united states')) return 'Amerika Serikat';
  if (lower.includes('jerman') || lower.includes('germany')) return 'Jerman';
  if (lower.includes('australia')) return 'Australia';
  if (lower.includes('singapura') || lower.includes('singapore')) return 'Singapura';
  return 'Indonesia';
}

function inferGelar(jenjang: string): string {
  const j = String(jenjang || '').toUpperCase();
  if (j.includes('S3') || j.includes('DR')) return 'Dr.';
  if (j.includes('S2')) return 'M.Si. / M.Sc.';
  if (j.includes('SP')) return 'Sp.';
  if (j.includes('S1')) return 'S.Si. / S.Farm. / S.T.';
  return '-';
}

function splitPangkatGol(pangkatStr: string): { pangkat: string; golongan: string } {
  const s = String(pangkatStr || '');
  const match = s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (match) return { pangkat: match[1].trim(), golongan: match[2].trim() };
  return { pangkat: s || '-', golongan: '-' };
}

function splitNamaNim(mhsStr: string): { nama: string; nim: string } {
  const s = String(mhsStr || '');
  const match = s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (match) return { nama: match[1].trim(), nim: match[2].trim() };
  return { nama: s || '-', nim: '-' };
}

function detectJenjang(text: string): 'S1' | 'S2' | 'S3' {
  const t = String(text || '').toLowerCase();
  if (t.includes('[s3]') || t.includes('doktor') || t.includes('s3')) return 'S3';
  if (t.includes('[s2]') || t.includes('magister') || t.includes('s2') || t.includes('master')) return 'S2';
  return 'S1';
}

function BoldApplicantName({ text, applicantName }: { text: string; applicantName: string }) {
  if (!text) return <>-</>;
  const coreName = applicantName
    .replace(/^(Prof\.|Dr\.|Ir\.|dr\.|Apt\.|H\.|Hj\.)\s*/gi, '')
    .replace(/^(Prof\.|Dr\.|Ir\.|dr\.|Apt\.|H\.|Hj\.)\s*/gi, '')
    .replace(/^(Prof\.|Dr\.|Ir\.|dr\.|Apt\.|H\.|Hj\.)\s*/gi, '')
    .split(',')[0]
    .trim();

  const targets = [applicantName.trim(), ...(coreName.length >= 4 && coreName !== applicantName.trim() ? [coreName] : [])];
  for (const target of targets) {
    const idx = text.toLowerCase().indexOf(target.toLowerCase());
    if (idx !== -1) {
      return (
        <>
          {text.slice(0, idx)}
          <strong>{text.slice(idx, idx + target.length)}</strong>
          {text.slice(idx + target.length)}
        </>
      );
    }
  }
  return <>{text}</>;
}

interface AjarCvRow {
  matkul: string;
  prodi: string;
  semester: string;
  sks: number;
  fallbackBukti: string;
  buktiSkDekan?: BuktiDokumen;
  buktiKuesioner?: BuktiDokumen;
}

function ProofCell({
  row,
  onPreviewDoc,
}: {
  row: AjarCvRow;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
}) {
  const hasSk = hasDocumentProof(row.buktiSkDekan);
  const hasKues = hasDocumentProof(row.buktiKuesioner);

  if (!hasSk && !hasKues) {
    return <span>{row.fallbackBukti}</span>;
  }

  const renderSingleProof = (prefix: string, doc?: BuktiDokumen) => {
    if (!hasDocumentProof(doc)) {
      return (
        <div style={{ color: '#475569' }}>
          <span>{prefix}: </span>
          <span>-</span>
        </div>
      );
    }
    const href = resolveClickableHref(doc);
    const label = getDocumentDisplayLabel(doc, prefix);
    return (
      <div style={{ marginBottom: '2px' }}>
        <span style={{ fontWeight: 600 }}>{prefix}: </span>
        {href ? (
          <>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-doc-link"
              title={`Klik untuk membuka ${prefix}: ${href}`}
            >
              {label}
            </a>
            <button
              type="button"
              onClick={() => doc && onPreviewDoc(doc, `${prefix} — ${row.matkul}`)}
              className="no-print inline-flex items-center gap-0.5 ml-1.5 px-1.5 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold align-middle cursor-pointer"
              title={`Pratinjau ${prefix}`}
            >
              <Eye className="w-2.5 h-2.5" />
              <span>Lihat</span>
            </button>
          </>
        ) : (
          <span>{label}</span>
        )}
      </div>
    );
  };

  return (
    <div>
      {renderSingleProof('SK Dekan', row.buktiSkDekan)}
      {renderSingleProof('Kuesioner', row.buktiKuesioner)}
    </div>
  );
}

interface CvDocumentBodyProps {
  dosen: Dosen;
  jadwalList: Jadwal[];
  targetJabatan: string;
  onPreviewDoc: (doc: BuktiDokumen, title: string) => void;
}

const CvDocumentBody: React.FC<CvDocumentBodyProps> = ({ dosen, jadwalList, targetJabatan, onPreviewDoc }) => {
  const fakultasSekolah = `Sekolah Farmasi / ${dosen.prodi || dosen.fakultas || '-'}`;
  const kkName = dosen.fakultas || '-';
  const bidangKeahlian = dosen.keahlian || '-';
  const ttl = dosen.ktp?.ttl || '-';

  const pengangkatanArr = dosen.riwayatPengangkatan || [];
  const firstPengangkatan = pengangkatanArr.length > 0 ? pengangkatanArr[pengangkatanArr.length - 1] : null;
  const tglPengangkatanStr = firstPengangkatan?.tmt || '-';

  const serdosArr = dosen.sertifikasiDosen || [];
  const serdosMain = serdosArr.find((s) => /serdos|pendidik profesional/i.test(s.nama || '')) || serdosArr[0] || null;

  const pendFormal = dosen.pendidikan || [];
  const pangkatArr = dosen.riwayatPangkat || [];
  const jabArr = dosen.riwayatJabatan || [];
  const penunjangArr = dosen.penunjang || [];

  // V. Pendidikan dan Pengajaran
  const activeJadwal: AjarCvRow[] = jadwalList
    .filter((j) => j.dosenId === dosen.id)
    .map((j) => ({
      matkul: `${j.kelas ? `[${j.kelas}] ` : ''}${j.matkul}`,
      prodi: dosen.prodi || fakultasSekolah,
      semester: 'Ganjil 2026/2027',
      sks: j.sks,
      fallbackBukti: `SK Dekan Perkuliahan Ganjil 2026/2027 & Kuesioner (${j.ruang || 'Kelas Aktif'})`,
      buktiSkDekan: j.buktiSkDekan,
      buktiKuesioner: j.buktiKuesioner,
    }));

  const histAjar: AjarCvRow[] = (dosen.riwayatPengajaran || []).map((r) => ({
    matkul: r.matkul,
    prodi: r.prodi || fakultasSekolah,
    semester: r.semester || '-',
    sks: r.sks,
    fallbackBukti: `SK Dekan Perkuliahan ${r.semester || ''} & Hasil Kuesioner`,
    buktiSkDekan: r.buktiSkDekan,
    buktiKuesioner: r.buktiKuesioner,
  }));

  const allAjar = [...activeJadwal, ...histAjar];
  const ajarByJenjang: Record<'S1' | 'S2' | 'S3', AjarCvRow[]> = { S1: [], S2: [], S3: [] };
  allAjar.forEach((a) => {
    ajarByJenjang[detectJenjang(`${a.prodi} ${a.matkul}`)].push(a);
  });

  // 5.2 Pembimbingan
  const bimbinganArr = dosen.riwayatBimbingan || [];
  const bimbByJenjang: Record<'S1' | 'S2' | 'S3', typeof bimbinganArr> = { S1: [], S2: [], S3: [] };
  bimbinganArr.forEach((b) => {
    bimbByJenjang[detectJenjang(`${b.judul} ${b.mahasiswa}`)].push(b);
  });

  // 5.3 Penguji
  const pengujiArr = dosen.riwayatPenguji || [];
  const pengujiCount = { S1: 0, S2: 0, S3: 0 };
  pengujiArr.forEach((u) => {
    pengujiCount[detectJenjang(`${u.judul} ${u.mahasiswa}`)]++;
  });

  // VI. Buku
  const bukuArr = dosen.riwayatBukuAjar || [];

  // VII. Publikasi
  const pubArr = dosen.publikasi || [];
  const pub71 = pubArr.filter((p) => /scopus|wos|internasional/i.test(`${p.indeks || ''} ${p.jenisPublikasi || ''}`));
  const pub72 = pubArr.filter((p) => !pub71.includes(p));

  // VIII. Kegiatan Ilmiah
  const ilmiahArr = dosen.kegiatanIlmiah || [];
  const ilmCount = { regional: 0, nasional: 0, internasional: 0 };
  ilmiahArr.forEach((k) => {
    const lv = String(k.tingkat || '').toLowerCase();
    if (lv.includes('internasional')) ilmCount.internasional++;
    else if (lv.includes('nasional')) ilmCount.nasional++;
    else ilmCount.regional++;
  });

  // IX. Penelitian
  const risetArr = dosen.penelitian || [];
  const risetCount = { regional: 0, nasional: 0, internasional: 0, kerjasama: 0 };
  risetArr.forEach((r) => {
    const sk = String(r.skema || '').toLowerCase();
    if (sk.includes('internasional')) risetCount.internasional++;
    else if (sk.includes('kerjasama') || sk.includes('konsorsium')) risetCount.kerjasama++;
    else if (sk.includes('nasional') || sk.includes('kemendikbud') || sk.includes('fundamental') || sk.includes('pdupt'))
      risetCount.nasional++;
    else risetCount.regional++;
  });

  // X. Pengabdian
  const pkmArr = dosen.pengabdian || [];
  const pkmKetua = pkmArr.filter((p) => /ketua/i.test(p.peran || '')).length;
  const pkmAnggota = pkmArr.length - pkmKetua;

  // XII. Pengembangan Institusi
  const devProdi = penunjangArr.filter((p) => /prodi|program studi/i.test(`${p.tingkat || ''} ${p.kegiatan || ''}`));
  const devFak = penunjangArr.filter(
    (p) => !devProdi.includes(p) && /fakultas|sekolah|kk|kelompok keahlian/i.test(`${p.tingkat || ''} ${p.institusi || ''}`),
  );
  const devItb = penunjangArr.filter((p) => !devProdi.includes(p) && !devFak.includes(p));

  // XIII. Perwalian
  const waliArr = dosen.riwayatPerwalian || [];

  // XV. Reviewer
  const reviewerArr = ilmiahArr.filter((k) => /reviewer|mitra bestari|penelaah/i.test(`${k.kegiatan || ''} ${k.peran || ''}`));

  // XVI. Non-Formal & Pelatihan
  const nonFormalCombined = [
    ...(dosen.pendidikanNonFormal || []).map((nf) => ({
      nama: nf.program,
      institusi: nf.penyelenggara,
      negara: splitNegara(nf.penyelenggara),
      tahun: nf.tahun,
      gelar: '-',
      bidang: nf.kompetensi,
    })),
    ...(dosen.riwayatPelatihan || []).map((pl) => ({
      nama: pl.nama,
      institusi: pl.penyelenggara,
      negara: splitNegara(pl.penyelenggara),
      tahun: pl.tahun,
      gelar: '-',
      bidang: pl.peranDurasi || dosen.fakultas,
    })),
  ];

  // XVII. Penghargaan
  const awardArr = dosen.penghargaan || [];

  const bulanIndo = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const now = new Date();
  const tanggalCetak = `${now.getDate()} ${bulanIndo[now.getMonth()]} ${now.getFullYear()}`;

  const renderEmpty = (colSpan: number) => (
    <tr>
      <td colSpan={colSpan} className="cv-rh-center" style={{ color: '#475569' }}>
        -
      </td>
    </tr>
  );

  const renderAjar511 = (list: AjarCvRow[]) =>
    list.length > 0
      ? list.map((a, i) => (
          <tr key={i}>
            <td className="cv-rh-center">{i + 1}</td>
            <td>{a.matkul}</td>
            <td>{a.prodi}</td>
          </tr>
        ))
      : renderEmpty(3);

  const renderAjar512 = (list: AjarCvRow[]) =>
    list.length > 0
      ? list.map((a, i) => (
          <tr key={i}>
            <td className="cv-rh-center">{i + 1}</td>
            <td>{a.matkul}</td>
            <td className="cv-rh-center">{a.semester}</td>
            <td>{a.prodi}</td>
            <td>
              <ProofCell row={a} onPreviewDoc={onPreviewDoc} />
            </td>
          </tr>
        ))
      : renderEmpty(5);

  const renderBimbTable = (list: typeof bimbinganArr) =>
    list.length > 0
      ? list.map((b, i) => {
          const mn = splitNamaNim(b.mahasiswa);
          return (
            <tr key={i}>
              <td className="cv-rh-center">{i + 1}</td>
              <td>{mn.nama}</td>
              <td className="cv-rh-center">{mn.nim}</td>
              <td>{fakultasSekolah}</td>
              <td>Institut Teknologi Bandung</td>
              <td className="cv-rh-center">{b.semester}</td>
              <td className="cv-rh-center">{b.peran}</td>
              <td>SK Dekan Pembimbingan {b.semester}</td>
            </tr>
          );
        })
      : renderEmpty(8);

  const renderPubRows = (list: typeof pubArr) =>
    list.length > 0
      ? list.map((p, i) => {
          const coreName = dosen.nama
            .split(',')[0]
            .replace(/^(Prof\.|Dr\.|Ir\.|dr\.)\s*/gi, '')
            .trim()
            .toLowerCase();
          const peranPengusul =
            p.penulisList && p.penulisList.length > 0
              ? (p.penulisList.find((au) => au.nama.toLowerCase().includes(coreName)) || p.penulisList[0]).peran || 'Penulis Pertama'
              : 'Penulis Pertama / Korespondensi';
          const doiHref = p.doi ? `https://doi.org/${p.doi.replace(/^https?:\/\/doi\.org\//i, '')}` : '';

          return (
            <tr key={i}>
              <td className="cv-rh-center">{i + 1}</td>
              <td>
                {p.penulisList && p.penulisList.length > 0 ? (
                  p.penulisList.map((au, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && '; '}
                      <BoldApplicantName text={au.nama} applicantName={dosen.nama} />
                    </React.Fragment>
                  ))
                ) : (
                  <BoldApplicantName text={p.penulis || dosen.nama} applicantName={dosen.nama} />
                )}
              </td>
              <td>{p.judul}</td>
              <td>
                <strong>{p.jurnal}</strong>
                {p.volume ? `; Vol. ${p.volume.replace(/^Vol\.\s*/i, '')}` : ''}
                {p.nomor ? `; No. ${p.nomor.replace(/^No\.\s*/i, '')}` : ''}
                {p.tanggalTerbit ? `; Terbit: ${p.tanggalTerbit}` : p.tahun ? `; Tahun: ${p.tahun}` : ''}
                {p.penerbit ? `; Penerbit: ${p.penerbit}` : ''}
                {p.issn ? `; ISSN: ${p.issn}` : ''}
                {p.indeks ? `; Indeks: ${p.indeks}` : ''}
                {p.sjr ? `; SJR: ${p.sjr}` : ''}
                {doiHref ? (
                  <>
                    {'; DOI/Link: '}
                    <a href={doiHref} target="_blank" rel="noopener noreferrer" className="cv-doc-link">
                      {doiHref}
                    </a>
                  </>
                ) : null}
              </td>
              <td className="cv-rh-center">{peranPengusul}</td>
              <td>
                {p.dokumenList && p.dokumenList.length > 0
                  ? p.dokumenList.map((dk, dIdx) => {
                      const dkHref = dk.fileUrl
                        ? dk.fileUrl.startsWith('/')
                          ? `${window.location.origin}${dk.fileUrl}`
                          : dk.fileUrl
                        : '';
                      return (
                        <div key={dIdx}>
                          {dk.jenis}:{' '}
                          {dkHref && (dkHref.startsWith('http://') || dkHref.startsWith('https://')) ? (
                            <a href={dkHref} target="_blank" rel="noopener noreferrer" className="cv-doc-link">
                              {dk.namaFile}
                            </a>
                          ) : (
                            dk.namaFile
                          )}
                        </div>
                      );
                    })
                  : p.dokumen || 'Artikel, Informasi Jurnal, Turnitin, Korespondensi'}
              </td>
            </tr>
          );
        })
      : renderEmpty(6);

  const renderDevRows = (list: typeof penunjangArr) =>
    list.length > 0
      ? list.map((p, i) => (
          <tr key={i}>
            <td className="cv-rh-center">{i + 1}</td>
            <td>
              {p.kegiatan} ({p.institusi})
            </td>
            <td className="cv-rh-center">{p.peran}</td>
            <td className="cv-rh-center">{p.tahun}</td>
          </tr>
        ))
      : renderEmpty(4);

  return (
    <>
      <div className="cv-rh-title">RIWAYAT HIDUP</div>
      <p className="cv-rh-intro">
        Dokumen riwayat hidup ini saya susun dengan penuh tanggung jawab, kesungguhan, dan sebenar-benarnya, sebagai bagian dari
        proses dari kenaikan jabatan akademik. Setiap informasi yang saya tulis merupakan cerminan integritas pribadi dan
        profesionalisme sebagai insan akademik.
      </p>

      <div className="cv-rh-bio-wrap">
        <table className="cv-rh-bio-table">
          <tbody>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Nama lengkap dan gelar</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{dosen.nama}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Tempat/tanggal lahir</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{ttl}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">NIP</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{dosen.nip}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Fakultas/Sekolah</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{fakultasSekolah}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Tanggal pengangkatan sebagai dosen tetap ITB</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{tglPengangkatanStr}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Kelompok Keahlian/Keilmuan</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{kkName}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Bidang Keahlian sesuai peta jalan KK</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{bidangKeahlian}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Sertifikat dosen profesional</td>
              <td className="cv-rh-bio-sep" />
              <td />
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet" />
              <td className="cv-rh-bio-label" style={{ paddingLeft: '18px' }}>
                &bull; Nomor
              </td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{serdosMain?.noSertifikat || '-'}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet" />
              <td className="cv-rh-bio-label" style={{ paddingLeft: '18px' }}>
                &bull; Tanggal/tahun
              </td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{serdosMain?.tahun || '-'}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Jabatan Fungsional Saat Ini</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{dosen.jabatan}</td>
            </tr>
            <tr>
              <td className="cv-rh-bio-bullet">&bull;</td>
              <td className="cv-rh-bio-label">Jabatan Fungsional yang Diusulkan</td>
              <td className="cv-rh-bio-sep">:</td>
              <td>{targetJabatan}</td>
            </tr>
          </tbody>
        </table>
        <div className="cv-rh-photo-box">
          <span>
            Pasfoto terakhir berwarna
            <br />
            (4 x 6 cm)
          </span>
        </div>
      </div>

      {/* I */}
      <div className="cv-rh-sec-title">I. RIWAYAT PENDIDIKAN FORMAL</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th style={{ width: '95px' }}>Jenjang Pendidikan</th>
            <th>Nama Perguruan Tinggi</th>
            <th style={{ width: '120px' }}>Negara Perguruan Tinggi</th>
            <th style={{ width: '75px' }}>Tahun Lulus</th>
            <th style={{ width: '95px' }}>Gelar</th>
            <th>Bidang</th>
          </tr>
        </thead>
        <tbody>
          {pendFormal.length > 0
            ? pendFormal.map((p, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td className="cv-rh-center">{p.jenjang}</td>
                  <td>{p.pt}</td>
                  <td className="cv-rh-center">{splitNegara(p.pt)}</td>
                  <td className="cv-rh-center">{p.tahun}</td>
                  <td className="cv-rh-center">{p.gelar || inferGelar(p.jenjang)}</td>
                  <td>{p.prodi}</td>
                </tr>
              ))
            : renderEmpty(7)}
        </tbody>
      </table>

      {/* II */}
      <div className="cv-rh-sec-title">II. RIWAYAT KEPANGKATAN</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Pangkat</th>
            <th style={{ width: '160px' }}>Golongan</th>
            <th style={{ width: '220px' }}>TMT (terhitung mulai tanggal)</th>
          </tr>
        </thead>
        <tbody>
          {pangkatArr.length > 0
            ? pangkatArr.map((p, i) => {
                const pg = splitPangkatGol(p.pangkat);
                return (
                  <tr key={i}>
                    <td className="cv-rh-center">{i + 1}</td>
                    <td>{pg.pangkat}</td>
                    <td className="cv-rh-center">{pg.golongan}</td>
                    <td className="cv-rh-center">{p.tmt}</td>
                  </tr>
                );
              })
            : renderEmpty(4)}
        </tbody>
      </table>

      {/* III */}
      <div className="cv-rh-sec-title">III. RIWAYAT JABATAN AKADEMIK DOSEN</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama Jabatan</th>
            <th style={{ width: '240px' }}>TMT (terhitung mulai tanggal)</th>
          </tr>
        </thead>
        <tbody>
          {jabArr.length > 0
            ? jabArr.map((j, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{j.jabatan}</td>
                  <td className="cv-rh-center">{j.tmt}</td>
                </tr>
              ))
            : renderEmpty(3)}
        </tbody>
      </table>

      {/* IV */}
      <div className="cv-rh-sec-title">
        IV. RIWAYAT KERJA INSTITUSIONAL DI ITB DAN PENUGASAN LUAR ITB{' '}
        <span className="cv-rh-note-italic">(sejak menjadi dosen ITB)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama Jabatan</th>
            <th>Institusi</th>
            <th style={{ width: '100px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>
          {penunjangArr.length > 0
            ? penunjangArr.map((item, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{item.peran ? `${item.peran} — ${item.kegiatan}` : item.kegiatan}</td>
                  <td>{item.institusi}</td>
                  <td className="cv-rh-center">{item.tahun}</td>
                </tr>
              ))
            : renderEmpty(4)}
        </tbody>
      </table>

      {/* V */}
      <div className="cv-rh-sec-title">V. KEGIATAN PENDIDIKAN DAN PENGAJARAN PADA JABATAN AKADEMIK</div>
      <div className="cv-rh-sub-title">5.1 Pendidikan/Pengajaran (disusun urut per semester per tahun)</div>
      <div className="cv-rh-sub2-title">5.1.1. Sejak menjadi dosen</div>
      <div className="cv-rh-sub3-title">5.1.1.1. Jenjang S1</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '260px' }}>Fakultas/Sekolah</th>
          </tr>
        </thead>
        <tbody>{renderAjar511(ajarByJenjang.S1)}</tbody>
      </table>
      <div className="cv-rh-sub3-title">5.1.1.2. Jenjang S2</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '260px' }}>Fakultas/Sekolah</th>
          </tr>
        </thead>
        <tbody>{renderAjar511(ajarByJenjang.S2)}</tbody>
      </table>
      <div className="cv-rh-sub3-title">5.1.1.3. Jenjang S3</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '260px' }}>Fakultas/Sekolah</th>
          </tr>
        </thead>
        <tbody>{renderAjar511(ajarByJenjang.S3)}</tbody>
      </table>

      <div className="cv-rh-sub2-title">5.1.2. Sejak kenaikan jabatan terakhir</div>
      <div className="cv-rh-sub3-title">5.1.2.1. Jenjang S1</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '130px' }}>Semester/Tahun</th>
            <th style={{ width: '190px' }}>Fakultas/Sekolah</th>
            <th>Bukti dokumen (SK Dekan dan hasil kuesioner perkuliahan)</th>
          </tr>
        </thead>
        <tbody>{renderAjar512(ajarByJenjang.S1)}</tbody>
      </table>
      <div className="cv-rh-sub3-title">5.1.2.2. Jenjang S2</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '130px' }}>Semester/Tahun</th>
            <th style={{ width: '190px' }}>Fakultas/Sekolah</th>
            <th>Bukti dokumen (SK Dekan dan hasil kuesioner perkuliahan)</th>
          </tr>
        </thead>
        <tbody>{renderAjar512(ajarByJenjang.S2)}</tbody>
      </table>
      <div className="cv-rh-sub3-title">5.1.2.3. Jenjang S3</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kode dan Nama Mata Kuliah/Praktikum/Studio</th>
            <th style={{ width: '130px' }}>Semester/Tahun</th>
            <th style={{ width: '190px' }}>Fakultas/Sekolah</th>
            <th>Bukti dokumen (SK Dekan dan hasil kuesioner perkuliahan)</th>
          </tr>
        </thead>
        <tbody>{renderAjar512(ajarByJenjang.S3)}</tbody>
      </table>

      {/* 5.2 Pembimbingan */}
      <div className="cv-rh-sub-title">5.2. Pembimbingan (disusun urut per semester per tahun)</div>
      <div className="cv-rh-sub2-title">5.2.1. Sejak menjadi dosen</div>
      <table className="cv-rh-table" style={{ maxWidth: '460px' }}>
        <thead>
          <tr>
            <th style={{ width: '45px' }}>No.</th>
            <th>Jenjang</th>
            <th style={{ width: '160px' }}>Jumlah mahasiswa</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="cv-rh-center">1</td>
            <td className="cv-rh-center">S1</td>
            <td className="cv-rh-center">{bimbByJenjang.S1.length}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">2</td>
            <td className="cv-rh-center">S2</td>
            <td className="cv-rh-center">{bimbByJenjang.S2.length}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">3</td>
            <td className="cv-rh-center">S3</td>
            <td className="cv-rh-center">{bimbByJenjang.S3.length}</td>
          </tr>
        </tbody>
      </table>

      <div className="cv-rh-sub2-title">5.2.2 Sejak kenaikan jabatan terakhir</div>
      <div className="cv-rh-sub3-title">5.2.2.1. Pembimbingan mahasiswa S1 — a. Pembimbingan yang telah selesai</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama Mahasiswa</th>
            <th style={{ width: '90px' }}>NIM</th>
            <th>Fakultas/Sekolah</th>
            <th>Perguruan Tinggi</th>
            <th style={{ width: '105px' }}>Tahun lulus (Sem.)</th>
            <th style={{ width: '125px' }}>Peranan (ketua atau kopembimbing)</th>
            <th>Bukti dokumen (SK Dekan)</th>
          </tr>
        </thead>
        <tbody>{renderBimbTable(bimbByJenjang.S1)}</tbody>
      </table>

      <div className="cv-rh-sub3-title">5.2.2.2. Pembimbingan mahasiswa S2 — a. Pembimbingan yang telah selesai</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama Mahasiswa</th>
            <th style={{ width: '90px' }}>NIM</th>
            <th>Fakultas/Sekolah</th>
            <th>Perguruan Tinggi</th>
            <th style={{ width: '105px' }}>Tahun lulus (Sem.)</th>
            <th style={{ width: '125px' }}>Peranan (ketua atau kopembimbing)</th>
            <th>Bukti dokumen (SK Dekan)</th>
          </tr>
        </thead>
        <tbody>{renderBimbTable(bimbByJenjang.S2)}</tbody>
      </table>

      <div className="cv-rh-sub3-title">5.2.2.3. Pembimbingan mahasiswa S3 — a. Pembimbingan yang telah selesai</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama Mahasiswa</th>
            <th style={{ width: '90px' }}>NIM</th>
            <th>Fakultas/Sekolah</th>
            <th>Perguruan Tinggi</th>
            <th style={{ width: '105px' }}>Tahun lulus (Sem.)</th>
            <th style={{ width: '125px' }}>Peranan (ketua atau kopembimbing)</th>
            <th>Bukti dokumen (SK Dekan)</th>
          </tr>
        </thead>
        <tbody>{renderBimbTable(bimbByJenjang.S3)}</tbody>
      </table>

      {/* 5.3 Penguji */}
      <div className="cv-rh-sub-title">5.3. Penguji mahasiswa</div>
      <div className="cv-rh-sub2-title">5.3.1. Sejak menjadi dosen</div>
      <table className="cv-rh-table" style={{ maxWidth: '460px' }}>
        <thead>
          <tr>
            <th style={{ width: '45px' }}>No.</th>
            <th>Jenjang</th>
            <th style={{ width: '190px' }}>Jumlah mahasiswa yang diuji</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="cv-rh-center">1</td>
            <td className="cv-rh-center">S1</td>
            <td className="cv-rh-center">{pengujiCount.S1}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">2</td>
            <td className="cv-rh-center">S2</td>
            <td className="cv-rh-center">{pengujiCount.S2}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">3</td>
            <td className="cv-rh-center">S3</td>
            <td className="cv-rh-center">{pengujiCount.S3}</td>
          </tr>
        </tbody>
      </table>

      <div className="cv-rh-sub2-title">5.3.2. Sejak kenaikan jabatan terakhir</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th style={{ width: '65px' }}>Jenjang</th>
            <th>Nama Mahasiswa/NIM</th>
            <th>Fakultas/Sekolah</th>
            <th>Perguruan Tinggi</th>
            <th style={{ width: '110px' }}>Tahun lulus (Sem.)</th>
            <th>Bukti dokumen (SK Dekan)</th>
          </tr>
        </thead>
        <tbody>
          {pengujiArr.length > 0
            ? pengujiArr.map((u, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td className="cv-rh-center">{detectJenjang(`${u.judul} ${u.mahasiswa}`)}</td>
                  <td>{u.mahasiswa}</td>
                  <td>{fakultasSekolah}</td>
                  <td>Institut Teknologi Bandung</td>
                  <td className="cv-rh-center">{u.semester}</td>
                  <td>SK Dekan Penguji ({u.peran})</td>
                </tr>
              ))
            : renderEmpty(7)}
        </tbody>
      </table>

      {/* VI */}
      <div className="cv-rh-sec-title">
        VI. DAFTAR BUKU/MATERI AJAR PADA JABATAN AKADEMIK{' '}
        <span className="cv-rh-note-italic">(sejak menjadi dosen) (nama pengusul ditebalkan)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th style={{ width: '210px' }}>Nama Penyusun</th>
            <th>Judul</th>
            <th style={{ width: '140px' }}>Tempat dan tahun publikasi</th>
            <th style={{ width: '200px' }}>Penerbit</th>
          </tr>
        </thead>
        <tbody>
          {bukuArr.length > 0
            ? bukuArr.map((bk, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>
                    {bk.timList && bk.timList.length > 0 ? (
                      bk.timList.map((t, tIdx) => (
                        <React.Fragment key={tIdx}>
                          {tIdx > 0 && '; '}
                          <BoldApplicantName text={t.nama} applicantName={dosen.nama} /> ({t.peran})
                        </React.Fragment>
                      ))
                    ) : (
                      <BoldApplicantName text={dosen.nama} applicantName={dosen.nama} />
                    )}
                  </td>
                  <td>
                    {bk.judul} ({bk.jenis})
                  </td>
                  <td className="cv-rh-center">Bandung, {bk.tahun}</td>
                  <td>{bk.penerbitIsbn}</td>
                </tr>
              ))
            : renderEmpty(5)}
        </tbody>
      </table>

      {/* VII */}
      <div className="cv-rh-sec-title">
        VII. DAFTAR PUBLIKASI <span className="cv-rh-note-italic">(sejak kenaikan jabatan terakhir) (nama pengusul ditebalkan)</span>
      </div>
      <div className="cv-rh-sub-title">
        7.1. Syarat sesuai Keputusan Menteri tentang Pedoman Operasional Kenaikan Jabatan Akademik Dosen yang berlaku
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th style={{ width: '165px' }}>Nama Penulis</th>
            <th style={{ width: '190px' }}>Judul artikel</th>
            <th>Nama jurnal; No. Publikasi; Vol./tahun; ISSN; Tanggal, dan peringkat akreditasi; link</th>
            <th style={{ width: '120px' }}>Peranan (penulis pertama, corresponding author, penulis anggota)</th>
            <th style={{ width: '175px' }}>Bukti dokumen (artikel, informasi jurnal, kinerja jurnal, turnitin, dan bukti korespondensi)</th>
          </tr>
        </thead>
        <tbody>{renderPubRows(pub71)}</tbody>
      </table>

      <div className="cv-rh-sub-title">7.2. Syarat sesuai Peraturan Senat Akademik ITB yang berlaku</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th style={{ width: '165px' }}>Nama Penulis</th>
            <th style={{ width: '190px' }}>Judul artikel</th>
            <th>Nama jurnal; No. Publikasi; Vol./tahun; ISSN; Tanggal, dan peringkat akreditasi; link</th>
            <th style={{ width: '120px' }}>Peranan (penulis pertama, corresponding author, penulis anggota)</th>
            <th style={{ width: '175px' }}>Bukti dokumen (artikel, informasi jurnal, kinerja jurnal, turnitin, dan bukti korespondensi)</th>
          </tr>
        </thead>
        <tbody>{renderPubRows(pub72)}</tbody>
      </table>

      {/* VIII */}
      <div className="cv-rh-sec-title">VIII. KEGIATAN ILMIAH</div>
      <div className="cv-rh-sub-title">8.1. Sejak menjadi dosen</div>
      <table className="cv-rh-table" style={{ maxWidth: '460px' }}>
        <thead>
          <tr>
            <th style={{ width: '45px' }}>No.</th>
            <th>Level kegiatan</th>
            <th style={{ width: '120px' }}>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="cv-rh-center">1</td>
            <td>Regional</td>
            <td className="cv-rh-center">{ilmCount.regional}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">2</td>
            <td>Nasional</td>
            <td className="cv-rh-center">{ilmCount.nasional}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">3</td>
            <td>Internasional</td>
            <td className="cv-rh-center">{ilmCount.internasional}</td>
          </tr>
        </tbody>
      </table>

      <div className="cv-rh-sub-title">8.2. Sejak kenaikan jabatan terakhir</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '115px' }}>Level</th>
            <th style={{ width: '165px' }}>Tempat, tahun</th>
            <th style={{ width: '130px' }}>Peranan</th>
            <th>Bukti dokumen</th>
          </tr>
        </thead>
        <tbody>
          {ilmiahArr.length > 0
            ? ilmiahArr.map((k, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{k.kegiatan}</td>
                  <td className="cv-rh-center">{k.tingkat}</td>
                  <td>
                    {k.institusi}, {k.tahun}
                  </td>
                  <td className="cv-rh-center">{k.peran}</td>
                  <td>Sertifikat / Surat Tugas ({k.tahun})</td>
                </tr>
              ))
            : renderEmpty(6)}
        </tbody>
      </table>

      {/* IX */}
      <div className="cv-rh-sec-title">IX. KEGIATAN HIBAH PENELITIAN</div>
      <div className="cv-rh-sub-title">9.1. Sejak menjadi dosen</div>
      <table className="cv-rh-table" style={{ maxWidth: '520px' }}>
        <thead>
          <tr>
            <th style={{ width: '45px' }}>No.</th>
            <th>Level kegiatan</th>
            <th style={{ width: '120px' }}>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="cv-rh-center">1</td>
            <td>Regional/ITB</td>
            <td className="cv-rh-center">{risetCount.regional}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">2</td>
            <td>Nasional</td>
            <td className="cv-rh-center">{risetCount.nasional}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">3</td>
            <td>Internasional</td>
            <td className="cv-rh-center">{risetCount.internasional}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">4</td>
            <td>Kerjasama dengan lembaga lain</td>
            <td className="cv-rh-center">{risetCount.kerjasama}</td>
          </tr>
        </tbody>
      </table>

      <div className="cv-rh-sub-title">
        9.2. Sejak kenaikan jabatan terakhir <span className="cv-rh-note-italic">(nama pengusul ditebalkan)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th style={{ width: '170px' }}>Tim Peneliti</th>
            <th style={{ width: '100px' }}>Peranan</th>
            <th>Judul Penelitian</th>
            <th style={{ width: '95px' }}>Level</th>
            <th style={{ width: '90px' }}>Tahun</th>
            <th style={{ width: '165px' }}>Bukti dokumen</th>
          </tr>
        </thead>
        <tbody>
          {risetArr.length > 0
            ? risetArr.map((r, i) => {
                const lv = /internasional/i.test(r.skema || '')
                  ? 'Internasional'
                  : /nasional|kemendikbud|pdupt|fundamental/i.test(r.skema || '')
                    ? 'Nasional'
                    : 'Regional/ITB';
                return (
                  <tr key={i}>
                    <td className="cv-rh-center">{i + 1}</td>
                    <td>
                      {r.timList && r.timList.length > 0 ? (
                        r.timList.map((t, tIdx) => (
                          <React.Fragment key={tIdx}>
                            {tIdx > 0 && '; '}
                            <BoldApplicantName text={t.nama} applicantName={dosen.nama} /> ({t.peran})
                          </React.Fragment>
                        ))
                      ) : (
                        <>
                          <BoldApplicantName text={dosen.nama} applicantName={dosen.nama} /> dkk.
                        </>
                      )}
                    </td>
                    <td className="cv-rh-center">{r.peran}</td>
                    <td>
                      {r.judul}
                      <br />
                      <span style={{ fontSize: '8.2pt', color: '#334155' }}>Skema: {r.skema}</span>
                    </td>
                    <td className="cv-rh-center">{lv}</td>
                    <td className="cv-rh-center">{r.tahun}</td>
                    <td>Kontrak / Surat Keterangan Penelitian ({r.tahun})</td>
                  </tr>
                );
              })
            : renderEmpty(7)}
        </tbody>
      </table>

      {/* X */}
      <div className="cv-rh-sec-title">X. KEGIATAN PENGABDIAN KEPADA MASYARAKAT</div>
      <div className="cv-rh-sub-title">10.1. Sejak menjadi dosen</div>
      <table className="cv-rh-table" style={{ maxWidth: '460px' }}>
        <thead>
          <tr>
            <th style={{ width: '45px' }}>No.</th>
            <th>Peran dalam kegiatan</th>
            <th style={{ width: '120px' }}>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="cv-rh-center">1</td>
            <td>Ketua</td>
            <td className="cv-rh-center">{pkmKetua}</td>
          </tr>
          <tr>
            <td className="cv-rh-center">2</td>
            <td>Anggota</td>
            <td className="cv-rh-center">{pkmAnggota}</td>
          </tr>
        </tbody>
      </table>

      <div className="cv-rh-sub-title">
        10.2. Sejak kenaikan jabatan terakhir <span className="cv-rh-note-italic">(nama pengusul ditebalkan)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th style={{ width: '170px' }}>Tim Peneliti</th>
            <th style={{ width: '115px' }}>Peranan</th>
            <th>Nama Kegiatan</th>
            <th style={{ width: '155px' }}>Tempat</th>
            <th style={{ width: '70px' }}>Tahun</th>
            <th style={{ width: '160px' }}>Bukti dokumen</th>
          </tr>
        </thead>
        <tbody>
          {pkmArr.length > 0
            ? pkmArr.map((p, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>
                    {p.timList && p.timList.length > 0 ? (
                      p.timList.map((t, tIdx) => (
                        <React.Fragment key={tIdx}>
                          {tIdx > 0 && '; '}
                          <BoldApplicantName text={t.nama} applicantName={dosen.nama} /> ({t.peran})
                        </React.Fragment>
                      ))
                    ) : (
                      <>
                        <BoldApplicantName text={dosen.nama} applicantName={dosen.nama} /> dkk.
                      </>
                    )}
                  </td>
                  <td className="cv-rh-center">{p.peran}</td>
                  <td>{p.judul}</td>
                  <td>{p.mitra}</td>
                  <td className="cv-rh-center">{p.tahun}</td>
                  <td>Surat Keterangan / Kontrak Pengabdian ({p.tahun})</td>
                </tr>
              ))
            : renderEmpty(7)}
        </tbody>
      </table>

      {/* XI */}
      <div className="cv-rh-sec-title">
        XI. KARYA BERMANFAAT <span className="cv-rh-note-italic">(HAKI, Paten, Prototipe, dan karya sejenis lainnya)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama Tim</th>
            <th>Jenis karya</th>
            <th>Judul karya</th>
            <th>Nama karya</th>
            <th style={{ width: '75px' }}>Tahun</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>{renderEmpty(7)}</tbody>
      </table>

      {/* XII */}
      <div className="cv-rh-sec-title">
        XII. KEGIATAN PENGEMBANGAN INSTITUSI <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <div className="cv-rh-sub-title">12.1 Tingkat Program Studi</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '180px' }}>Peranan</th>
            <th style={{ width: '90px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>{renderDevRows(devProdi)}</tbody>
      </table>
      <div className="cv-rh-sub-title">12.2. Tingkat Fakultas/Sekolah</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '180px' }}>Peranan</th>
            <th style={{ width: '90px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>{renderDevRows(devFak)}</tbody>
      </table>
      <div className="cv-rh-sub-title">12.3. Tingkat ITB</div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '180px' }}>Peranan</th>
            <th style={{ width: '90px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>{renderDevRows(devItb)}</tbody>
      </table>

      {/* XIII */}
      <div className="cv-rh-sec-title">
        XIII. KEGIATAN PEMBIMBINGAN KEMAHASISWAAN <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '150px' }}>Semester/Tahun</th>
            <th style={{ width: '250px' }}>Bukti dokumen</th>
          </tr>
        </thead>
        <tbody>
          {waliArr.length > 0
            ? waliArr.map((w, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>
                    Dosen Wali Mahasiswa {w.prodiAngkatan} ({w.jumlahMhs} Mahasiswa)
                  </td>
                  <td className="cv-rh-center">{w.semester}</td>
                  <td>SK Dekan No. {w.noSk}</td>
                </tr>
              ))
            : renderEmpty(4)}
        </tbody>
      </table>

      {/* XIV */}
      <div className="cv-rh-sec-title">
        XIV. KEGIATAN PEMBIMBINGAN DOSEN MUDA <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama/NIP Dosen muda yang dibimbing</th>
            <th style={{ width: '150px' }}>Semester/Tahun</th>
            <th>Bukti dokumen</th>
          </tr>
        </thead>
        <tbody>{renderEmpty(4)}</tbody>
      </table>

      {/* XV */}
      <div className="cv-rh-sec-title">
        XV. RIWAYAT SEBAGAI REVIEWER <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama kegiatan</th>
            <th style={{ width: '170px' }}>Peran</th>
            <th style={{ width: '210px' }}>Institusi</th>
            <th style={{ width: '85px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>
          {reviewerArr.length > 0
            ? reviewerArr.map((r, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{r.kegiatan}</td>
                  <td className="cv-rh-center">{r.peran}</td>
                  <td>{r.institusi}</td>
                  <td className="cv-rh-center">{r.tahun}</td>
                </tr>
              ))
            : renderEmpty(5)}
        </tbody>
      </table>

      {/* XVI */}
      <div className="cv-rh-sec-title">
        XVI. RIWAYAT PENDIDIKAN NON-FORMAL DAN PELATIHAN <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '36px' }}>No.</th>
            <th>Nama Pendidikan/Pelatihan</th>
            <th>Institusi/Perguruan Tinggi</th>
            <th style={{ width: '120px' }}>Negara</th>
            <th style={{ width: '75px' }}>Tahun Lulus</th>
            <th style={{ width: '70px' }}>Gelar</th>
            <th>Bidang</th>
          </tr>
        </thead>
        <tbody>
          {nonFormalCombined.length > 0
            ? nonFormalCombined.map((item, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.institusi}</td>
                  <td className="cv-rh-center">{item.negara}</td>
                  <td className="cv-rh-center">{item.tahun}</td>
                  <td className="cv-rh-center">{item.gelar}</td>
                  <td>{item.bidang}</td>
                </tr>
              ))
            : renderEmpty(7)}
        </tbody>
      </table>

      {/* XVII */}
      <div className="cv-rh-sec-title">
        XVII. PENGHARGAAN <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Nama Penghargaan</th>
            <th>Pemberi penghargaan</th>
            <th style={{ width: '90px' }}>Tahun</th>
          </tr>
        </thead>
        <tbody>
          {awardArr.length > 0
            ? awardArr.map((a, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>{a.nama}</td>
                  <td>{a.penyelenggara}</td>
                  <td className="cv-rh-center">{a.tahun}</td>
                </tr>
              ))
            : renderEmpty(4)}
        </tbody>
      </table>

      {/* XVIII */}
      <div className="cv-rh-sec-title">
        XVIII. JEJARING KERJASAMA YANG SUDAH DIBANGUN <span className="cv-rh-note-italic">(sejak menjadi dosen)</span>
      </div>
      <table className="cv-rh-table">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>No.</th>
            <th>Kegiatan</th>
            <th style={{ width: '200px' }}>Tempat</th>
            <th style={{ width: '80px' }}>Tahun</th>
            <th style={{ width: '180px' }}>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {pkmArr.length > 0
            ? pkmArr.map((p, i) => (
                <tr key={i}>
                  <td className="cv-rh-center">{i + 1}</td>
                  <td>Kerjasama Pengabdian &amp; Implementasi: {p.judul}</td>
                  <td>{p.mitra}</td>
                  <td className="cv-rh-center">{p.tahun}</td>
                  <td>Peran: {p.peran}</td>
                </tr>
              ))
            : renderEmpty(5)}
        </tbody>
      </table>

      {/* XIX */}
      <div className="cv-rh-sec-title">XIX. PERNYATAAN ETIKA</div>
      <p style={{ margin: '6px 0 18px 0' }}>
        Dengan ini saya menyatakan bahwa saya saat ini tidak sedang terkena sanksi pelanggaran etika.
      </p>

      {/* Blok Tanda Tangan */}
      <div className="cv-rh-sign-block">
        <div className="cv-rh-sign-col">
          <div>Bandung, {tanggalCetak}</div>
          <div>Pengusul,</div>
          <div>&nbsp;</div>
          <div className="cv-rh-sign-space" />
          <div>
            <strong>{dosen.nama}</strong>
          </div>
          <div>NIP. {dosen.nip}</div>
        </div>
        <div className="cv-rh-sign-col">
          <div>Diverifikasi oleh</div>
          <div>Wakil Dekan Bidang Sumberdaya</div>
          <div>Fakultas/Sekolah {fakultasSekolah}</div>
          <div className="cv-rh-sign-space" />
          <div>
            <strong>(..................................................)</strong>
          </div>
          <div>NIP. .............................................</div>
        </div>
      </div>
    </>
  );
};

export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({
  open,
  dosen,
  jadwalList,
  onClose,
  onPreviewDoc,
  onToast,
}) => {
  const [targetJabatan, setTargetJabatan] = useState('Guru Besar / Profesor');

  useEffect(() => {
    if (open && dosen) {
      setTargetJabatan(suggestTargetJabatan(dosen.jabatan));
    }
  }, [open, dosen]);

  if (!dosen) return null;

  const handlePrint = () => {
    onToast('Membuka dialog cetak PDF (pilih Save as PDF, A4 Landscape — link SK Dekan & Kuesioner tetap bisa diklik)');
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <>
      {open && (
        <div
          id="modal-cv-preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/75 backdrop-blur-xs no-print"
        >
          <div className="bg-white rounded-2xl w-full max-w-[1220px] h-[94vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
            <div className="px-4 sm:px-6 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5 text-indigo-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm sm:text-base truncate">
                    Pratinjau CV — Format Form Riwayat Hidup
                  </h3>
                  <p className="text-[11px] text-slate-300 truncate">
                    Format resmi Kenaikan Jabatan Akademik (Bagian I–XIX &bull; A4 Landscape &bull; Link Bukti Aktif di PDF)
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5">
                  <label htmlFor="cv-target-jabatan" className="text-[11px] text-slate-300 whitespace-nowrap">
                    Diusulkan:
                  </label>
                  <select
                    id="cv-target-jabatan"
                    value={targetJabatan}
                    onChange={(e) => setTargetJabatan(e.target.value)}
                    className="bg-slate-800 text-white text-xs font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="Asisten Ahli">Asisten Ahli</option>
                    <option value="Lektor">Lektor</option>
                    <option value="Lektor Kepala">Lektor Kepala</option>
                    <option value="Guru Besar / Profesor">Guru Besar / Profesor</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>Tutup</span>
                </button>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-2 bg-indigo-50 border-b border-indigo-100 flex items-center gap-2 text-xs text-indigo-800 shrink-0">
              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-indigo-600" />
              <span>
                Tautan <strong>Bukti SK Dekan</strong> dan <strong>Kuesioner</strong> pada Bagian 5.1.2 berwarna biru bergaris
                bawah dan dapat langsung diklik baik di pratinjau ini maupun pada file <strong>PDF</strong> hasil cetak.
              </span>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-200/80 p-3 sm:p-6">
              <div className="max-w-[1100px] mx-auto bg-white shadow-xl border border-slate-300 rounded-sm p-6 sm:p-10">
                <div className="cv-rh-doc">
                  <CvDocumentBody
                    dosen={dosen}
                    jadwalList={jadwalList}
                    targetJabatan={targetJabatan}
                    onPreviewDoc={onPreviewDoc}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kontainer Khusus Cetak PDF Form Riwayat Hidup (Hanya Tampil Saat Print) */}
      <div id="cv-print-container" className="cv-rh-doc">
        <CvDocumentBody dosen={dosen} jadwalList={jadwalList} targetJabatan={targetJabatan} onPreviewDoc={onPreviewDoc} />
      </div>
    </>
  );
};
