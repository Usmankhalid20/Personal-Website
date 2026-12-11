import { site } from '@/content/site';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { ArrowLink } from '@/components/primitives/ArrowLink';
import { ContactForm } from './ContactForm';

const direct = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'Phone', value: site.phone.display, href: site.phone.href },
  ...site.socials.map((s) => ({ label: s.label, value: s.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: s.href })),
];

export default function ContactSection() {
  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      title="Have something to build?"
      intro="Tell me what it is and who it's for. I reply to every message by email."
    >
      <div className="section-grid">
        <Reveal className="lg:col-span-6">
          <ContactForm />
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <h3 className="type-label text-muted">Or reach me directly</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {direct.map((d) => (
              <li key={d.label} className="flex items-baseline justify-between gap-4 py-4">
                <span className="type-label text-muted">{d.label}</span>
                <ArrowLink href={d.href} className="text-right text-[0.9375rem]">
                  {d.value}
                </ArrowLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] text-muted">{site.availability}.</p>
        </Reveal>
      </div>
    </Section>
  );
}
