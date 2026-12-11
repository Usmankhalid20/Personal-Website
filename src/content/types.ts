/**
 * Shapes for every content-driven section. Sections render these through one
 * component each, so adding / editing / removing an entry is a data change only.
 */

export type Link = { label: string; href: string };

export type Site = {
  name: string;
  role: string;
  /** Short positioning line used in metadata and the hero. */
  headline: string;
  /** The hero statement: what I build, for whom, what is different. */
  statement: string;
  /** One-paragraph professional summary (About, metadata, JSON-LD). */
  summary: string;
  location: { area: string; city: string; country: string; countryCode: string; coordinates: string };
  timezone: string;
  url: string;
  email: string;
  phone: { display: string; href: string };
  availability: string;
  /** What the hero says I'm doing right now. */
  now: string;
  portrait: Asset;
  /** Background-removed portrait for the desktop hero, on plain black. */
  heroPortrait: Asset;
  /** Three short facts beside the hero portrait. */
  highlights: Fact[];
  resume: { href: string; filename: string };
  socials: Link[];
  nav: Link[];
};

/**
 * A screenshot, video or photo. With `src` it renders; without it, a labelled
 * placeholder of the same size reserves the space until the file is supplied.
 */
export type Asset = {
  /** File name to drop into /public — shown on the placeholder. */
  label: string;
  kind: 'image' | 'video';
  src?: string;
  /** Video poster frame. */
  poster?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Service = {
  id: string;
  title: string;
  /** What it is — one or two concrete sentences. */
  summary: string;
  /** Who it is for. */
  audience: string;
  included: string[];
  stack: string[];
};

export type ProcessStep = {
  id: string;
  title: string;
  summary: string;
  /** What the client has in hand when the step ends. */
  output: string;
};

export type Decision = { title: string; body: string };

export type Project = {
  slug: string;
  title: string;
  /** One line under the title. */
  tagline: string;
  client: string;
  /** e.g. "2026" or "2025 – 2026". */
  period: string;
  category: string;
  role: string;
  stack: string[];
  problem: string;
  /** What I built, in concrete pieces. */
  built: string[];
  decisions: Decision[];
  outcome: string;
  links: { live?: string; code?: string };
  cover: Asset;
  gallery: Asset[];
  /** SEO description for the case-study route. */
  description: string;
};

/** Smaller builds listed as an index under the case studies. */
export type ProjectNote = {
  title: string;
  summary: string;
  stack: string[];
  href: string;
};

export type Role = {
  id: string;
  title: string;
  company: string;
  location?: string;
  /** Display string, e.g. "Aug 2025 – Jul 2026". */
  period: string;
  /** ISO start date (YYYY-MM) — used for ordering. */
  start: string;
  type: 'Full-time' | 'Freelance' | 'Contract' | 'Remote partnership';
  summary: string;
  highlights: string[];
  stack: string[];
  /** Not rendered until confirmed. */
  draft?: boolean;
};

export type Education = { title: string; school: string; period: string };

export type SkillGroup = { id: string; label: string; note: string; items: string[] };

export type Fact = { value: string; label: string };

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  /** Optional: the project it refers to. */
  project?: string;
};

export type Client = {
  name: string;
  /** Optional logo in /public; the name renders as a wordmark until it exists. */
  logo?: { src: string; width: number; height: number };
  href?: string;
};
