import { services } from '@/content/services';
import { Section } from '@/components/primitives/Section';
import { ServiceCard } from './ServiceCard';

export default function ServicesSection() {
  return (
    <Section
      id="services"
      index="01"
      label="Services"
      title="What you'd hire me for"
      intro="Five kinds of work, each one I've shipped in production. Pick one, or hand me the whole product."
    >
      <div className="border-b border-line">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </Section>
  );
}
