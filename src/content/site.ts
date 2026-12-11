import type { Site } from './types';

export const site: Site = {
  name: 'Usman Khalid',
  role: 'Full-stack web developer',
  headline: 'Full-stack & 3D web developer — MERN, Next.js, Three.js',
  statement:
    'I build web products that have to feel like real places — 360° property tours, 3D walkthroughs — and the MERN and Next.js systems underneath that keep them fast, secure and shippable.',
  summary:
    'Full-stack developer with two years of freelance work, a year in-house at Tech Solution Pro, and now a remote partnership with AskSunnah AI. I build tailored web applications end to end — responsive interfaces, REST APIs, authentication, microservice back ends and AI-integrated products — and I deploy what I build.',
  location: { area: 'Soan Garden', city: 'Islamabad', country: 'Pakistan', countryCode: 'PK', coordinates: '33.68° N, 73.05° E' },
  timezone: 'PKT · UTC+5',
  url: 'https://usmankhalid.vercel.app',
  email: 'cadetusman2205@gmail.com',
  phone: { display: '+92 310 928 2191', href: 'tel:+923109282191' },
  availability: 'Taking on freelance projects',
  now: 'Full-stack developer at AskSunnah AI (remote), and freelancing',
  portrait: {
    label: 'headshot.jpg',
    kind: 'image',
    src: '/img/profileImage.jpeg',
    alt: 'Usman Khalid, full-stack web developer, portrait',
    width: 853,
    height: 1280,
  },
  // Newest first; keep in step with experience.ts.
  highlights: [
    { value: 'Now', label: 'Full-stack developer, AskSunnah AI (remote)' },
    { value: '2025–26', label: 'Intern to junior MERN developer in one month, Tech Solution Pro' },
    { value: '2 yrs', label: 'Freelance full-stack development for clients, since 2025' },
  ],
  heroPortrait: {
    // ASSET: hero-portrait.webp — background-removed, neutral black and white.
    label: 'hero-portrait.webp',
    kind: 'image',
    src: '/img/hero/hero-portrait.webp',
    alt: 'Usman Khalid in a dark suit and clear glasses, looking to the side',
    width: 1600,
    height: 1600,
  },
  resume: { href: '/resume/junior full stack.pdf', filename: 'Usman_Khalid_CV.pdf' },
  socials: [
    { label: 'GitHub', href: 'https://github.com/Usmankhalid20' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/usman-khalid-9a2bb72b7/' },
    { label: 'Behance', href: 'https://www.behance.net/Usman2205' },
  ],
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};
