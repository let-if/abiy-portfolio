import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { profileSchema } from '../validators/index.js';

export const getProfile = asyncHandler(async (_req, res) => {
  res.json(await prisma.profile.findUnique({ where: { id: 1 } }));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const data = profileSchema.parse(req.body);
  const profile = await prisma.profile.upsert({
    where: { id: 1 },
    update: data,
    create: { fullName: 'Your Name', ...data, id: 1 },
  });
  res.json(profile);
});
