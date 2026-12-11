import type { Education, Role } from './types';

/** Rendered newest first (by `start`). Entries with `draft: true` are hidden. */
export const roles: Role[] = [
  {
    // CONFIRM(usman): earlier portfolio copy listed this role (Jul 2026 – Present). Set draft: false once confirmed.
    id: 'asksunnah-ai',
    title: 'MERN Stack Developer',
    company: 'AskSunnah AI',
    period: 'Jul 2026 – Present',
    start: '2026-07',
    type: 'Full-time',
    summary: 'Full-stack features for an AI product.',
    highlights: [],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    draft: true,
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
    // CONFIRM(usman): dates for this engagement
    id: 'array-design',
    title: 'WordPress Developer',
    company: 'Array Design And Development',
    period: 'Freelance',
    start: '2025-01',
    type: 'Freelance',
    summary:
      'Designed and built a responsive WordPress site with custom layouts and project showcases for a design and development studio.',
    highlights: [
      'Customised pages, navigation and content to match the brand identity',
      'Built project showcase layouts the team can extend',
      'Optimised for desktop, tablet and mobile',
    ],
    stack: ['WordPress', 'CSS3', 'Responsive design'],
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
