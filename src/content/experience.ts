import type { Education, Role } from './types';

/** Rendered newest first (by `start`). Entries with `draft: true` are hidden. */
export const roles: Role[] = [
  {
    id: 'asksunnah-ai',
    title: 'Full-stack Developer',
    company: 'AskSunnah AI',
    location: 'Remote',
    period: 'Jul 2026 – Present',
    start: '2026-07',
    type: 'Remote partnership',
    summary:
      'Working remotely, in partnership with the AskSunnah AI team, on full-stack features for their AI product.',
    highlights: [],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    id: 'tech-solution-pro',
    title: 'MERN Stack Developer',
    company: 'Tech Solution Pro',
    location: 'Pakistan',
    period: 'Aug 2025 – Jul 2026',
    start: '2025-08',
    type: 'Full-time',
    summary:
      'Joined as an intern and was promoted to Junior MERN Stack Developer within a month. Worked on an e-commerce platform built as microservices, across both the customer and admin portals.',
    highlights: [
      'Built the core commerce modules — products, cart, checkout, orders and reviews',
      'Handled transactions and order validation across microservices',
      'Built admin tools and reusable, responsive React components, with Redux Toolkit for complex state',
      'Modelled data in MongoDB / Mongoose — CRUD, error handling and data transformation',
      'Consumed and integrated the platform’s REST APIs',
    ],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
  },
  {
    // CONFIRM(usman): exact start month — 2.5+ years of freelancing puts it around mid-2024.
    id: 'freelance',
    title: 'Full-stack Developer',
    company: 'Freelance',
    period: '2024 – Present',
    start: '2024-06',
    type: 'Freelance',
    summary:
      'Two and a half years building tailored web applications for clients — interface, API, data and deployment — alongside my in-house roles.',
    highlights: [
      'Full-stack web apps on MERN and Next.js, scoped and delivered end to end',
      'Array Design And Development: a responsive site with custom layouts and project showcases, matched to their brand',
      'Responsive builds tested across desktop, tablet and mobile',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'WordPress'],
  },
];

export const education: Education[] = [
  { title: 'BS Software Engineering', school: 'Virtual University of Pakistan', period: '2021 – 2025' },
  {
    title: 'Design & Web Development Certificate',
    school: 'Sina Institute of Networks and Aesthetics',
    period: 'Jan – Mar 2025',
  },
  { title: 'Intermediate (ICS)', school: 'Allama Iqbal Model Science College', period: '2021 – 2023' },
];

/** Roles that should appear on the site, newest first. */
export const publishedRoles = roles.filter((r) => !r.draft).sort((a, b) => b.start.localeCompare(a.start));
