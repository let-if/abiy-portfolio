import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { reorderSchema } from '../validators/index.js';

/**
 * Generic CRUD controller for a Prisma model with string (cuid) ids.
 * - schema:  zod schema used for create (partial() is used for update)
 * - prepare: optional async hook (data, { id }) => data
 */
export function createCrud({
  model,
  schema,
  orderBy = [{ order: 'asc' }, { createdAt: 'desc' }],
  hasOrder = true,
  prepare,
}) {
  const db = () => prisma[model];

  return {
    list: asyncHandler(async (_req, res) => {
      res.json(await db().findMany({ orderBy }));
    }),

    get: asyncHandler(async (req, res) => {
      const item = await db().findUnique({ where: { id: req.params.id } });
      if (!item) throw ApiError.notFound();
      res.json(item);
    }),

    create: asyncHandler(async (req, res) => {
      let data = schema.parse(req.body);
      if (hasOrder && data.order === undefined) data.order = await db().count();
      if (prepare) data = await prepare(data, {});
      res.status(201).json(await db().create({ data }));
    }),

    update: asyncHandler(async (req, res) => {
      let data = schema.partial().parse(req.body);
      if (prepare) data = await prepare(data, { id: req.params.id });
      res.json(await db().update({ where: { id: req.params.id }, data }));
    }),

    remove: asyncHandler(async (req, res) => {
      await db().delete({ where: { id: req.params.id } });
      res.status(204).end();
    }),

    reorder: asyncHandler(async (req, res) => {
      const { ids } = reorderSchema.parse(req.body);
      await prisma.$transaction(
        ids.map((id, index) => db().update({ where: { id }, data: { order: index } }))
      );
      res.json({ ok: true });
    }),
  };
}
