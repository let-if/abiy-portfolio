import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { contactSchema } from '../validators/index.js';

// public
export const submitContact = asyncHandler(async (req, res) => {
  const { website, ...data } = contactSchema.parse(req.body);
  if (website) return res.status(201).json({ ok: true }); // honeypot: pretend success
  await prisma.message.create({ data });
  res.status(201).json({ ok: true });
});

// admin
export const listMessages = asyncHandler(async (req, res) => {
  const where = req.query.unread === 'true' ? { read: false } : {};
  res.json(await prisma.message.findMany({ where, orderBy: { createdAt: 'desc' } }));
});

export const setRead = asyncHandler(async (req, res) => {
  const read = req.body?.read !== false;
  res.json(await prisma.message.update({ where: { id: req.params.id }, data: { read } }));
});

export const deleteMessage = asyncHandler(async (req, res) => {
  await prisma.message.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
