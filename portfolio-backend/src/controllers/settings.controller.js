import { z } from 'zod';
import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSettings = asyncHandler(async (_req, res) => {
  const rows = await prisma.setting.findMany();
  res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
});

export const setSetting = asyncHandler(async (req, res) => {
  const { value } = z.object({ value: z.any() }).parse(req.body);
  const row = await prisma.setting.upsert({
    where: { key: req.params.key },
    update: { value },
    create: { key: req.params.key, value },
  });
  res.json(row);
});

export const deleteSetting = asyncHandler(async (req, res) => {
  await prisma.setting.delete({ where: { key: req.params.key } });
  res.status(204).end();
});
