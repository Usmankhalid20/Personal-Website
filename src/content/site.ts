import type { Site } from './types';

export const site: Site = {
  name: 'Usman Khalid',
  role: 'Full-stack web developer',
  headline: 'Full-stack & 3D web developer — MERN, Next.js, Three.js',
  statement:
    'I build web products that have to feel like real places — 360° property tours, 3D walkthroughs — and the MERN and Next.js systems underneath that keep them fast, secure and shippable.',
  summary:
    'Full-stack developer with over a year of professional experience, now freelancing — building tailored web applications for clients. I work across responsive interfaces, REST APIs, authentication, microservice back ends and AI-integrated products, and I deploy what I build.',
  location: { area: 'Soan Garden', city: 'Islamabad', country: 'Pakistan', countryCode: 'PK' },
  timezone: 'PKT · UTC+5',
  url: 'https://usmankhalid.vercel.app',
  email: 'cadetusman2205@gmail.com',
  phone: { display: '+92 310 928 2191', href: 'tel:+923109282191' },
  availability: 'Taking on freelance projects',
  // CONFIRM(usman): résumé says freelance now; earlier copy said AskSunnah AI. Update once confirmed.
  now: 'Freelancing — building tailored web apps for clients',
  portrait: {
    label: 'headshot.jpg',
    kind: 'image',
    src: '/img/profileImage.jpeg',
    alt: 'Usman Khalid, full-stack web developer, portrait',
    width: 853,
    height: 1280,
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
