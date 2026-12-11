import { site } from '@/content/site';
import { skills } from '@/content/skills';
import { education } from '@/content/experience';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { SkillGroup } from './SkillGroup';

export default function AboutSection() {
  return (
    <Section id="about" index="04" label="About" title="One developer, the whole stack">
      <div className="section-grid">
        <div className="lg:col-span-6">
          <Reveal as="p" className="type-lead text-ink">
            {site.summary}
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-5 text-muted">
            <p>
              I started at Tech Solution Pro as an intern and was promoted to Junior MERN Stack Developer within a
              month, then spent the year building an e-commerce platform split into microservices — the parts where an
              order has to stay correct as it moves between services.
            </p>
            <p>
              On my own time the work turned spatial. ViewSpace began as a question — could an agency get a
              walkable 3D tour from ordinary 360° photos? — and became a platform with a processing queue, object
              storage and a dollhouse view. That&apos;s the work I most want more of: products where the interface has
              to feel like a real place, and the system underneath has to keep up.
            </p>
            <p>
              I&apos;m based in {site.location.area}, {site.location.city}, and work with clients remotely ({site.timezone}).
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <h3 className="type-label text-muted">Education</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.title} className="py-4">
                <p className="text-ink">{e.title}</p>
                <p className="mt-1 text-[0.875rem] text-muted">
                  {e.school} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="section-grid mt-20 lg:mt-28">
        <h3 className="type-label text-muted lg:col-span-3 lg:pt-7">Skills & tools</h3>
        <ul className="border-b border-line lg:col-span-9">
          {skills.map((group, i) => (
            <SkillGroup key={group.id} group={group} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
