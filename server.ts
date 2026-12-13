import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const UPLOAD_DIR = path.resolve(__dirname, 'data', 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.txt',
]);

const MIME_BY_EXT: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.txt': 'text/plain; charset=utf-8',
};

function sanitizeFileName(raw: string): string {
  const base = path.basename(raw || 'dokumen.pdf');
  const ext = path.extname(base).toLowerCase();
  const stem = base.slice(0, base.length - ext.length).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80) || 'dokumen';
  const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.pdf';
  return `${stem}${safeExt}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '20mb' }));

  // Upload document endpoint (returns a real clickable URL for CV PDF hyperlinks)
  app.post('/api/upload', (req, res) => {
    try {
      const { fileName, mimeType, dataBase64 } = req.body as {
        fileName?: string;
        mimeType?: string;
        dataBase64?: string;
      };

      if (!fileName || !dataBase64 || typeof dataBase64 !== 'string') {
        res.status(400).json({ error: 'Nama file dan isi dokumen wajib disediakan.' });
        return;
      }

      const safeName = sanitizeFileName(fileName);
      const ext = path.extname(safeName).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        res.status(400).json({ error: 'Format file tidak didukung. Gunakan PDF, gambar, Word, atau Excel.' });
        return;
      }

      const cleanBase64 = dataBase64.includes(',') ? dataBase64.split(',')[1] : dataBase64;
      const buffer = Buffer.from(cleanBase64, 'base64');

      if (buffer.length === 0 || buffer.length > 15 * 1024 * 1024) {
        res.status(400).json({ error: 'Ukuran file maksimal 15 MB.' });
        return;
      }

      const id = crypto.randomBytes(8).toString('hex');
      const storedPath = path.join(UPLOAD_DIR, `${id}__${safeName}`);
      fs.writeFileSync(storedPath, buffer);

      const metaPath = path.join(UPLOAD_DIR, `${id}.meta.json`);
      const resolvedMime = MIME_BY_EXT[ext] || (typeof mimeType === 'string' && mimeType ? mimeType : 'application/octet-stream');
      fs.writeFileSync(
        metaPath,
        JSON.stringify({ id, fileName: safeName, mimeType: resolvedMime, sizeBytes: buffer.length }),
      );

      const sizeKB = buffer.length / 1024;
      const sizeStr = sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(sizeKB))} KB`;

      res.json({
        id,
        fileName: safeName,
        mimeType: resolvedMime,
        size: sizeStr,
        url: `/api/files/${id}/${encodeURIComponent(safeName)}`,
      });
    } catch (err) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'Gagal menyimpan dokumen di server.' });
    }
  });

  // Serve uploaded document inline so clicking link in PDF opens directly in browser
  app.get('/api/files/:id/:filename', (req, res) => {
    const { id, filename } = req.params;
    if (!/^[a-f0-9]{16}$/.test(id)) {
      res.status(400).send('ID dokumen tidak valid.');
      return;
    }

    const safeName = sanitizeFileName(filename);
    const storedPath = path.join(UPLOAD_DIR, `${id}__${safeName}`);

    if (!fs.existsSync(storedPath)) {
      res.status(404).send('Dokumen tidak ditemukan atau sudah tidak tersedia di server.');
      return;
    }

    const ext = path.extname(safeName).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `inline; filename="${safeName}"`);
    res.sendFile(storedPath);
  });

  // Serve Vite middleware in development or static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SIMDOS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
