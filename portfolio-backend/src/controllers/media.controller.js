// import fs from 'node:fs/promises';
// import path from 'node:path';
// import { prisma } from '../config/db.js';
// import { asyncHandler } from '../utils/asyncHandler.js';
// import { ApiError } from '../utils/ApiError.js';
// import { UPLOAD_DIR } from '../middleware/upload.js';

// export const uploadFile = asyncHandler(async (req, res) => {
//   if (!req.file) throw ApiError.badRequest('No file uploaded (field name must be "file")');
//   const media = await prisma.media.create({
//     data: {
//       filename: req.file.filename,
//       originalName: req.file.originalname,
//       url: `/uploads/${req.file.filename}`,
//       mimeType: req.file.mimetype,
//       size: req.file.size,
//     },
//   });
//   res.status(201).json(media);
// });

// export const listMedia = asyncHandler(async (_req, res) => {
//   res.json(await prisma.media.findMany({ orderBy: { createdAt: 'desc' } }));
// });

// export const deleteMedia = asyncHandler(async (req, res) => {
//   const media = await prisma.media.findUnique({ where: { id: req.params.id } });
//   if (!media) throw ApiError.notFound();
//   await fs.unlink(path.join(UPLOAD_DIR, media.filename)).catch(() => {});
//   await prisma.media.delete({ where: { id: media.id } });
//   res.status(204).end();
// });

import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { prisma } from '../config/db.js';
import cloudinary from '../config/cloudinary.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { UPLOAD_DIR } from '../middleware/upload.js';

function uploadToCloudinary(file) {
  return new Promise((resolve, reject) => {
    const resourceType =
      file.mimetype === 'application/pdf' ? 'raw' : 'image';

    // const publicId = `portfolio/${randomUUID()}`;
const publicId = randomUUID();
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'abiy-portfolio',
        public_id: publicId,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
}

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw ApiError.badRequest(
      'No file uploaded (field name must be "file")'
    );
  }

  const result = await uploadToCloudinary(req.file);

  try {
    const media = await prisma.media.create({
      data: {
        filename: result.public_id,
        originalName: req.file.originalname,
        url: result.secure_url,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
    });

    res.status(201).json(media);
  } catch (error) {
    // Avoid leaving an unreferenced Cloudinary file if DB saving fails.
    await cloudinary.uploader.destroy(result.public_id, {
      resource_type: result.resource_type,
    }).catch(() => {});

    throw error;
  }
});

export const listMedia = asyncHandler(async (_req, res) => {
  res.json(
    await prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
    })
  );
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const media = await prisma.media.findUnique({
    where: { id: req.params.id },
  });

  if (!media) throw ApiError.notFound();

  if (media.url?.startsWith('https://res.cloudinary.com/')) {
    // New Cloudinary files
    const resourceType =
      media.mimeType === 'application/pdf' ? 'raw' : 'image';

    await cloudinary.uploader.destroy(media.filename, {
      resource_type: resourceType,
    });
  } else {
    // Older files stored on local disk
    await fs.unlink(path.join(UPLOAD_DIR, media.filename)).catch(() => {});
  }

  await prisma.media.delete({
    where: { id: media.id },
  });

  res.status(204).end();
});
