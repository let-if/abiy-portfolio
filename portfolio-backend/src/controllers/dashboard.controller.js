import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboard = asyncHandler(async (_req, res) => {
  const [projects, skills, experiences, education, achievements, certifications,
    publications, messages, unreadMessages] = await Promise.all([
    prisma.project.count(), prisma.skill.count(), prisma.experience.count(),
    prisma.education.count(), prisma.achievement.count(), prisma.certification.count(),
    prisma.publication.count(), prisma.message.count(),
    prisma.message.count({ where: { read: false } }),
  ]);
  res.json({
    projects, skills, experiences, education, achievements,
    certifications, publications, messages, unreadMessages,
  });
});
