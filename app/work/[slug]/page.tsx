import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/content/projects';
import { CaseStudy } from '@/features/work/CaseStudy';
import { jsonLdScript, projectJsonLd } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} case study`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: 'article', url: `/work/${project.slug}`, title, description: project.description },
    twitter: { card: 'summary_large_image', title, description: project.description },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  return (
    <main id="main" className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(projectJsonLd(project))} />
      <nav aria-label="Breadcrumb" className="shell type-label pt-10 text-muted">
        <ol className="flex gap-2">
          <li>
            <Link href="/#work" className="link-underline hover:text-ink">
              Work
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {project.title}
          </li>
        </ol>
      </nav>
      <CaseStudy project={project} next={next} />
    </main>
  );
}
