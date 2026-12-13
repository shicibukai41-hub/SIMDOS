import React, { useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Eye, FileText, Link2, Loader2, Trash2, Upload } from 'lucide-react';
import { BuktiDokumen } from '../types/simdos';
import { hasDocumentProof, resolveClickableHref, uploadDocumentFile } from '../utils/documentUtils';

interface DocumentEvidenceInputProps {
  title: string;
  subtitle: string;
  labelPlaceholder: string;
  urlPlaceholder: string;
  accentColor: 'indigo' | 'emerald';
  value?: BuktiDokumen;
  onChange: (next: BuktiDokumen | undefined) => void;
  onPreview?: (doc: BuktiDokumen, title: string) => void;
  onToast?: (msg: string, type?: 'success' | 'warning' | 'error') => void;
}

export const DocumentEvidenceInput: React.FC<DocumentEvidenceInputProps> = ({
  title,
  subtitle,
  labelPlaceholder,
  urlPlaceholder,
  accentColor,
  value,
  onChange,
  onPreview,
  onToast,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const doc = value || {};
  const hasFile = Boolean(doc.fileName);
  const hasProof = hasDocumentProof(doc);
  const clickableHref = resolveClickableHref(doc);

  const badgeBg =
    accentColor === 'indigo'
      ? 'bg-indigo-50 border-indigo-200/80 text-indigo-800'
      : 'bg-emerald-50 border-emerald-200/80 text-emerald-800';

  const uploadBtnCls =
    accentColor === 'indigo'
      ? 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200';

  const handleFieldChange = (field: 'label' | 'url', nextVal: string) => {
    const updated: BuktiDokumen = {
      ...doc,
      [field]: nextVal,
    };
    if (field === 'url' && nextVal.trim() !== (doc.url || '').trim()) {
      // If user manually enters a new external URL, clear old uploaded file metadata
      if (!nextVal.startsWith('/api/files/')) {
        updated.fileName = undefined;
        updated.size = undefined;
        updated.mimeType = undefined;
        updated.dataUrl = undefined;
      }
    }
    const isEmpty = !updated.label?.trim() && !updated.url?.trim() && !updated.fileName && !updated.dataUrl;
    onChange(isEmpty ? undefined : updated);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      onToast?.('Ukuran dokumen maksimal 15 MB', 'error');
      e.target.value = '';
      return;
    }

    setUploading(true);
    try {
      const uploaded = await uploadDocumentFile(file);
      onChange({
        label: doc.label?.trim() || uploaded.fileName,
        url: uploaded.url,
        fileName: uploaded.fileName,
        mimeType: uploaded.mimeType,
        size: uploaded.size,
        dataUrl: uploaded.dataUrl,
      });
      onToast?.(`Dokumen "${uploaded.fileName}" (${uploaded.size}) berhasil diunggah`);
    } catch {
      onToast?.('Gagal mengunggah dokumen', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleClear = () => {
    onChange(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${badgeBg}`}>
            <FileText className="w-3 h-3 shrink-0" />
            <span>{title}</span>
          </span>
          <span className="text-[11px] text-slate-500 truncate">{subtitle}</span>
        </div>
        {hasProof && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
            title="Hapus bukti dokumen ini"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Kosongkan</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
        <div className="sm:col-span-5">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Nomor / Nama Dokumen</label>
          <input
            type="text"
            value={doc.label || ''}
            onChange={(e) => handleFieldChange('label', e.target.value)}
            placeholder={labelPlaceholder}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="sm:col-span-5">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Link / URL Dokumen <span className="font-normal text-slate-400">(Drive / Web)</span>
          </label>
          <div className="relative">
            <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={doc.url || ''}
              onChange={(e) => handleFieldChange('url', e.target.value)}
              placeholder={urlPlaceholder}
              className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="sm:col-span-2 flex flex-col justify-end">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1 sm:text-center">Atau Upload</label>
          <label
            className={`w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 border rounded-xl text-xs font-semibold cursor-pointer transition-colors ${uploadBtnCls} ${
              uploading ? 'opacity-60 pointer-events-none' : ''
            }`}
          >
            {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" /> : <Upload className="w-3.5 h-3.5 shrink-0" />}
            <span className="truncate">{uploading ? 'Unggah...' : 'Upload'}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {hasProof && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200/80 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-slate-700 font-medium truncate">
              {hasFile
                ? `File terunggah: ${doc.fileName}${doc.size ? ` (${doc.size})` : ''}`
                : clickableHref
                  ? `Tautan aktif siap diklik di CV PDF`
                  : `Label dokumen tersimpan (tambahkan link/file agar bisa diklik di PDF)`}
            </span>
          </div>
          {clickableHref && (
            <div className="flex items-center gap-1.5 shrink-0">
              {onPreview && (
                <button
                  type="button"
                  onClick={() => onPreview(doc, title)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  <span>Lihat</span>
                </button>
              )}
              <a
                href={clickableHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-semibold transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Buka Link</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
