import { site } from '@/content/site';
import { skills } from '@/content/skills';
import type { Project } from '@/content/types';

const personRef = { '@id': `${site.url}/#person` };

/** JSON-LD for the site owner, rendered once in the root layout. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    ...personRef,
    name: site.name,
    jobTitle: site.role,
    description: site.summary,
    url: site.url,
    image: site.portrait.src ? `${site.url}${site.portrait.src}` : undefined,
    email: `mailto:${site.email}`,
    telephone: site.phone.href.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Virtual University of Pakistan' },
    knowsAbout: [
      'Full-stack web development',
      'MERN stack',
      'Virtual tour development',
      '3D web development',
      ...skills.flatMap((g) => g.items),
    ],
    sameAs: site.socials.map((s) => s.href),
  };
}

/** JSON-LD for a case-study route. */
export function projectJsonLd(project: Project) {
  const url = `${site.url}/work/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': url,
    url,
    name: project.title,
    headline: `${project.title} — ${project.tagline}`,
    description: project.description,
    genre: project.category,
    keywords: project.stack.join(', '),
    image: project.cover.src ? `${site.url}${project.cover.src}` : undefined,
    creator: personRef,
    author: personRef,
    ...(project.links.live ? { sameAs: project.links.live } : {}),
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
