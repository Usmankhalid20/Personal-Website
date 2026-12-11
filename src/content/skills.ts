import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    note: 'TypeScript by default; Python where the AI tooling is.',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Interfaces that stay fast and predictable as they grow.',
    items: ['React', 'Next.js', 'Redux Toolkit', 'Zustand', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: '3d',
    label: '3D & WebGL',
    note: 'Panoramas, walkthroughs and product scenes in the browser.',
    items: ['Three.js', 'React Three Fiber', 'drei'],
  },
  {
    id: 'backend',
    label: 'Backend',
    note: 'APIs and services, with auth and validation in the middle.',
    items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'JWT & cookie auth', 'Middleware', 'Redis', 'BullMQ'],
  },
  {
    id: 'databases',
    label: 'Databases',
    note: 'Documents where data is flexible, relations where it isn’t.',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'devops',
    label: 'DevOps & cloud',
    note: 'From a laptop to production through a pipeline.',
    items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD', 'AWS EC2', 'S3', 'IAM', 'EBS', 'Load Balancer', 'Cloudflare R2'],
  },
  {
    id: 'tools',
    label: 'Tools',
    note: 'The everyday kit.',
    items: ['Postman', 'MongoDB Compass', 'VS Code', 'npm', 'pnpm', 'Vite', 'Cloudinary'],
  },
];
