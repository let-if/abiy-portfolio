import { z } from 'zod';

const str = z.string().trim();
const optStr = z.preprocess((v) => (v === '' ? null : v), str.nullable().optional());
const optDate = z.preprocess(
  (v) => (v === '' || v === null ? null : v),
  z.coerce.date().nullable().optional()
);
const order = z.coerce.number().int().optional();
const visible = z.boolean().optional();
const strArray = z.array(str).default([]);

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export const profileSchema = z
  .object({
    fullName: str.min(1),
    headline: optStr,
    title: optStr,
    bio: optStr,
    about: optStr,
    avatarUrl: optStr,
    resumeUrl: optStr,
    email: optStr,
    phone: optStr,
    location: optStr,
    university: optStr,
    department: optStr,
    majors: strArray,
    availability: optStr,
  })
  .partial();

export const sectionSchema = z
  .object({ title: str.min(1), subtitle: optStr, visible, order })
  .partial();

export const socialLinkSchema = z.object({
  platform: str.min(1), url: str.min(1), icon: optStr, order, visible,
});

export const statSchema = z.object({ label: str.min(1), value: str.min(1), order, visible });

export const skillSchema = z.object({
  name: str.min(1),
  category: str.min(1),
  level: z.coerce.number().int().min(0).max(100).default(70),
  icon: optStr, order, visible,
});

export const projectSchema = z.object({
  title: str.min(1),
  slug: optStr,
  summary: str.min(1),
  description: optStr,
  category: optStr,
  coverImage: optStr,
  images: strArray,
  techStack: strArray,
  githubUrl: optStr,
  liveUrl: optStr,
  status: z.enum(['COMPLETED', 'IN_PROGRESS', 'PLANNED']).default('COMPLETED'),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  startDate: optDate,
  endDate: optDate,
  order,
});

export const experienceSchema = z.object({
  organization: str.min(1),
  role: str.min(1),
  type: z.enum(['INTERNSHIP', 'JOB', 'RESEARCH', 'VOLUNTEER', 'LEADERSHIP']).default('INTERNSHIP'),
  location: optStr,
  description: optStr,
  startDate: z.coerce.date(),
  endDate: optDate,
  current: z.boolean().default(false),
  order, visible,
});

export const educationSchema = z.object({
  institution: str.min(1),
  degree: str.min(1),
  field: optStr,
  description: optStr,
  gpa: optStr,
  startDate: z.coerce.date(),
  endDate: optDate,
  current: z.boolean().default(false),
  order, visible,
});

export const achievementSchema = z.object({
  title: str.min(1), issuer: optStr, description: optStr,
  date: optDate, imageUrl: optStr, url: optStr, order, visible,
});

export const certificationSchema = z.object({
  name: str.min(1), issuer: str.min(1),
  issueDate: optDate, expiryDate: optDate,
  credentialUrl: optStr, imageUrl: optStr, order, visible,
});

export const publicationSchema = z.object({
  title: str.min(1), venue: optStr, authors: optStr, abstract: optStr,
  year: z.preprocess((v) => (v === '' ? null : v), z.coerce.number().int().nullable().optional()),
  url: optStr, order, visible,
});

export const contactSchema = z.object({
  name: str.min(1).max(100),
  email: z.string().email(),
  subject: optStr,
  body: str.min(5).max(5000),
  website: z.string().optional(), // honeypot
});

export const reorderSchema = z.object({ ids: z.array(z.string()).min(1) });
