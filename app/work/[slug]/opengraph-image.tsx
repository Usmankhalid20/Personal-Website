import { projects, getProject } from '@/content/projects';
import { ogSize, renderOg } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Case study by Usman Khalid';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!;
  return renderOg({
    eyebrow: `Case study · ${project.category}`,
    title: project.title,
    subtitle: project.tagline,
  });
}
