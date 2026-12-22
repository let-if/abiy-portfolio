// import multer from 'multer';
// import path from 'node:path';
// import fs from 'node:fs';
// import crypto from 'node:crypto';
// import { ApiError } from '../utils/ApiError.js';

// export const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');
// fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// const ALLOWED = new Set([
//   'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf',
// ]);

// const storage = multer.diskStorage({
//   destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
//   filename: (_req, file, cb) => {
//     const ext = path.extname(file.originalname).toLowerCase();
//     cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`);
//   },
// });

// export const upload = multer({
//   storage,
//   limits: { fileSize: 10 * 1024 * 1024 },
//   fileFilter: (_req, file, cb) =>
//     ALLOWED.has(file.mimetype) ? cb(null, true) : cb(ApiError.badRequest('Unsupported file type')),
// });

import multer from 'multer';
import path from 'node:path';
import { ApiError } from '../utils/ApiError.js';

// Keep this path for serving any old local uploads.
export const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

const ALLOWED = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  'application/pdf',
]);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    ALLOWED.has(file.mimetype)
      ? cb(null, true)
      : cb(ApiError.badRequest('Unsupported file type')),
});
