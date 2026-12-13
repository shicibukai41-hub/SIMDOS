import React from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { BuktiDokumen } from '../types/simdos';
import { getDocumentDisplayLabel, resolveClickableHref } from '../utils/documentUtils';

interface DocumentViewerModalProps {
  open: boolean;
  title: string;
  doc: BuktiDokumen | null;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({ open, title, doc, onClose }) => {
  if (!open || !doc) return null;

  const href = resolveClickableHref(doc);
  const label = getDocumentDisplayLabel(doc, title);
  const isLocalServerFile = Boolean(doc.url && doc.url.startsWith('/api/files/'));
  const isDataUrl = Boolean(!doc.url && doc.dataUrl);
  const previewSrc = isLocalServerFile ? href : doc.dataUrl || '';

  const lowerName = (doc.fileName || doc.url || '').toLowerCase();
  const isImage =
    doc.mimeType?.startsWith('image/') ||
    /\.(png|jpg|jpeg|webp|gif)(\?|$)/i.test(lowerName) ||
    previewSrc.startsWith('data:image/');
  const isPdf =
    doc.mimeType === 'application/pdf' ||
    /\.pdf(\?|$)/i.test(lowerName) ||
    previewSrc.startsWith('data:application/pdf');

  const canInlinePreview = Boolean(previewSrc && (isPdf || isImage));

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 backdrop-blur-xs no-print">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden fade-in">
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display font-bold text-sm sm:text-base truncate">{title}</h3>
              <p className="text-xs text-slate-300 truncate">{label}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka Tab Baru</span>
              </a>
            )}
            {(isLocalServerFile || isDataUrl) && (
              <a
                href={href}
                download={doc.fileName || `${title.replace(/\s+/g, '_')}.pdf`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold rounded-xl transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 p-4 flex flex-col items-center justify-center min-h-[380px]">
          {canInlinePreview ? (
            isImage ? (
              <img
                src={previewSrc}
                alt={label}
                className="max-w-full max-h-[72vh] rounded-xl shadow-md border border-slate-200 bg-white"
              />
            ) : (
              <iframe
                src={previewSrc}
                title={label}
                className="w-full h-[72vh] rounded-xl border border-slate-300 bg-white shadow-sm"
              />
            )
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-lg w-full text-center space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-base text-slate-900">{label}</h4>
                {doc.size && <p className="text-xs text-slate-500 mt-0.5">Ukuran berkas: {doc.size}</p>}
                {href && (
                  <p className="text-xs font-mono text-indigo-700 bg-indigo-50/70 px-3 py-2 rounded-xl mt-3 break-all border border-indigo-100">
                    {href}
                  </p>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Klik tombol di bawah untuk membuka tautan dokumen langsung di tab baru atau mengunduh berkas. Tautan ini juga dapat langsung diklik saat CV dicetak ke PDF.
              </p>
              {href && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Buka Dokumen Sekarang</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
