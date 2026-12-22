import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sections = [
  ['hero', 'Home'], ['about', 'About Me'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['experience', 'Experience'], ['education', 'Education'], ['achievements', 'Achievements'],
  ['certifications', 'Certifications'], ['publications', 'Publications'], ['contact', 'Contact'],
];

const skills = [
  ['MATLAB / Simulink', 'Engineering Tools', 85],
  ['PLC Programming', 'Control Systems', 75],
  ['Power System Analysis', 'Power Engineering', 80],
  ['PID & Modern Control', 'Control Systems', 80],
  ['Python', 'Programming', 70],
  ['Computational Physics', 'Applied Physics', 70],
];

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding');

  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: {},
    create: {
      email: email.toLowerCase(),
      name: process.env.ADMIN_NAME || 'Admin',
      passwordHash: await bcrypt.hash(password, 12),
    },
  });

  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullName: 'Your Friend Name',
      headline: 'Electrical Power & Control Engineer',
      title: 'Electrical Power and Control Engineering Student',
      bio: 'Fourth-year engineering student passionate about power systems, control and applied physics.',
      about: 'Write the full about-me text from the admin panel.',
      department: 'Electrical Power and Control Engineering',
      majors: ['Electrical Power and Control Engineering', 'Applied Physics'],
    },
  });

  for (const [i, [key, title]] of sections.entries()) {
    await prisma.section.upsert({ where: { key }, update: {}, create: { key, title, order: i } });
  }

  if ((await prisma.skill.count()) === 0) {
    await prisma.skill.createMany({
      data: skills.map(([name, category, level], order) => ({ name, category, level, order })),
    });
  }

  console.log(`Seed complete. Admin login: ${email}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
