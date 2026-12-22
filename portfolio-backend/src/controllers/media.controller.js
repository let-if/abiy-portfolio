import fs from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { UPLOAD_DIR } from '../middleware/upload.js';

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded (field name must be "file")');
  const media = await prisma.media.create({
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      size: req.file.size,
    },
  });
  res.status(201).json(media);
});

export const listMedia = asyncHandler(async (_req, res) => {
  res.json(await prisma.media.findMany({ orderBy: { createdAt: 'desc' } }));
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const media = await prisma.media.findUnique({ where: { id: req.params.id } });
  if (!media) throw ApiError.notFound();
  await fs.unlink(path.join(UPLOAD_DIR, media.filename)).catch(() => {});
  await prisma.media.delete({ where: { id: media.id } });
  res.status(204).end();
});
