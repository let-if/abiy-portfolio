import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sectionSchema, reorderSchema } from '../validators/index.js';

export const listSections = asyncHandler(async (_req, res) => {
  res.json(await prisma.section.findMany({ orderBy: { order: 'asc' } }));
});

export const updateSection = asyncHandler(async (req, res) => {
  const data = sectionSchema.parse(req.body);
  res.json(await prisma.section.update({ where: { id: Number(req.params.id) }, data }));
});

// body: { ids: ["1","3","2"] } in the new order
export const reorderSections = asyncHandler(async (req, res) => {
  const { ids } = reorderSchema.parse(req.body);
  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.section.update({ where: { id: Number(id) }, data: { order: index } })
    )
  );
  res.json({ ok: true });
});
