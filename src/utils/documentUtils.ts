import { BuktiDokumen } from '../types/simdos';

export function normalizeExternalUrl(raw?: string): string {
  const val = (raw || '').trim();
  if (!val) return '';
  if (val.startsWith('/') || val.startsWith('http://') || val.startsWith('https://') || val.startsWith('data:') || val.startsWith('blob:')) {
    return val;
  }
  return `https://${val}`;
}

/**
 * Returns an absolute HTTP/HTTPS URL whenever possible so that browsers printing
 * to PDF preserve the hyperlink as a genuine clickable PDF annotation.
 */
export function resolveClickableHref(doc?: BuktiDokumen): string {
  if (!doc) return '';
  const raw = (doc.url || '').trim();
  if (raw) {
    if (raw.startsWith('/')) {
      return `${window.location.origin}${raw}`;
    }
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      return raw;
    }
    if (raw.startsWith('data:') || raw.startsWith('blob:')) {
      return raw;
    }
    return `https://${raw}`;
  }
  if (doc.dataUrl) {
    return doc.dataUrl;
  }
  return '';
}

export function hasDocumentProof(doc?: BuktiDokumen): boolean {
  if (!doc) return false;
  return Boolean((doc.url && doc.url.trim()) || (doc.fileName && doc.fileName.trim()) || (doc.label && doc.label.trim()) || doc.dataUrl);
}

export function getDocumentDisplayLabel(doc: BuktiDokumen | undefined, fallbackPrefix: string): string {
  if (!doc) return '';
  if (doc.label && doc.label.trim()) return doc.label.trim();
  if (doc.fileName && doc.fileName.trim()) return doc.fileName.trim();
  if (doc.url && doc.url.trim()) {
    try {
      const parsed = new URL(normalizeExternalUrl(doc.url));
      return `${fallbackPrefix} (${parsed.hostname})`;
    } catch {
      return doc.url.trim();
    }
  }
  return fallbackPrefix;
}

export function formatFileSize(bytes: number): string {
  const kb = bytes / 1024;
  return kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(kb))} KB`;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

export async function uploadDocumentFile(file: File): Promise<{
  url: string;
  fileName: string;
  mimeType: string;
  size: string;
  dataUrl?: string;
}> {
  const dataUrl = await readFileAsDataUrl(file);
  const size = formatFileSize(file.size);

  try {
    const resp = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileName: file.name,
        mimeType: file.type || 'application/octet-stream',
        dataBase64: dataUrl,
      }),
    });

    if (resp.ok) {
      const result = (await resp.json()) as {
        url: string;
        fileName: string;
        mimeType: string;
        size: string;
      };
      return {
        url: result.url,
        fileName: result.fileName,
        mimeType: result.mimeType,
        size: result.size,
        // Keep dataUrl for small files (< 350KB) as extra offline preview fallback
        dataUrl: file.size < 350 * 1024 ? dataUrl : undefined,
      };
    }
  } catch {
    // Fallback to client-side dataUrl if server upload fails
  }

  return {
    url: '',
    fileName: file.name,
    mimeType: file.type || 'application/octet-stream',
    size,
    dataUrl,
  };
}
