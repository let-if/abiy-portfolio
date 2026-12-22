import { prisma } from '../config/db.js';

export function slugify(text = '') {
  return (
    String(text)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'project'
  );
}

export async function uniqueProjectSlug(base, ignoreId) {
  let slug = base;
  let n = 1;
  while (true) {
    const found = await prisma.project.findUnique({ where: { slug } });
    if (!found || found.id === ignoreId) return slug;
    slug = `${base}-${++n}`;
  }
}
