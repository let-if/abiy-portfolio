import { createCrud } from './crud.factory.js';
import * as v from '../validators/index.js';
import { slugify, uniqueProjectSlug } from '../utils/slugify.js';

export const socialLinks = createCrud({ model: 'socialLink', schema: v.socialLinkSchema });
export const stats = createCrud({ model: 'stat', schema: v.statSchema });
export const skills = createCrud({ model: 'skill', schema: v.skillSchema });
export const experiences = createCrud({
  model: 'experience',
  schema: v.experienceSchema,
  orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
});
export const education = createCrud({
  model: 'education',
  schema: v.educationSchema,
  orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
});
export const achievements = createCrud({ model: 'achievement', schema: v.achievementSchema });
export const certifications = createCrud({ model: 'certification', schema: v.certificationSchema });
export const publications = createCrud({ model: 'publication', schema: v.publicationSchema });

export const projects = createCrud({
  model: 'project',
  schema: v.projectSchema,
  async prepare(data, { id }) {
    if (data.slug || (!id && data.title)) {
      data.slug = await uniqueProjectSlug(slugify(data.slug || data.title), id);
    }
    return data;
  },
});
