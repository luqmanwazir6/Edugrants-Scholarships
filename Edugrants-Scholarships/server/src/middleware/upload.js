import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';

const isServerless = Boolean(process.env.VERCEL);

let storage;
if (isServerless) {
  storage = multer.memoryStorage();
} else {
  const uploadDir = path.resolve(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase() || '.bin';
      const safeBase = path
        .basename(file.originalname || 'file', ext)
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .slice(0, 40);
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}-${safeBase}${ext}`);
    },
  });
}

const allowedMimePrefixes = ['image/', 'application/pdf'];

export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = allowedMimePrefixes.some((p) => (file.mimetype || '').startsWith(p));
    if (!ok) {
      cb(new Error('Only JPG, PNG, WEBP images and PDF files are allowed.'));
      return;
    }
    cb(null, true);
  },
});
