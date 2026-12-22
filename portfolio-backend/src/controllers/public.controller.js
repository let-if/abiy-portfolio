import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const ord = [{ order: 'asc' }, { createdAt: 'desc' }];
const dated = [{ order: 'asc' }, { startDate: 'desc' }];
const vis = { visible: true };

// One call returns everything the front page needs
export const getPortfolio = asyncHandler(async (_req, res) => {
  const [
    profile, sections, socialLinks, stats, skills, projects, experiences,
    education, achievements, certifications, publications, settings,
  ] = await Promise.all([
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.section.findMany({ orderBy: { order: 'asc' } }),
    prisma.socialLink.findMany({ where: vis, orderBy: ord }),
    prisma.stat.findMany({ where: vis, orderBy: ord }),
    prisma.skill.findMany({ where: vis, orderBy: ord }),
    prisma.project.findMany({ where: { published: true }, orderBy: ord }),
    prisma.experience.findMany({ where: vis, orderBy: dated }),
    prisma.education.findMany({ where: vis, orderBy: dated }),
    prisma.achievement.findMany({ where: vis, orderBy: ord }),
    prisma.certification.findMany({ where: vis, orderBy: ord }),
    prisma.publication.findMany({ where: vis, orderBy: ord }),
    prisma.setting.findMany(),
  ]);

  res.json({
    profile,
    sections, // includes `visible` so the front end can skip hidden ones
    socialLinks, stats, skills, projects, experiences, education,
    achievements, certifications, publications,
    settings: Object.fromEntries(settings.map((s) => [s.key, s.value])),
  });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await prisma.project.findFirst({
    where: { slug: req.params.slug, published: true },
  });
  if (!project) throw ApiError.notFound('Project not found');
  res.json(project);
});
