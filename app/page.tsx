import Hero from '@/features/hero/Hero';
import ServicesSection from '@/features/services/ServicesSection';
import ProcessSection from '@/features/process/ProcessSection';
import WorkSection from '@/features/work/WorkSection';
import AboutSection from '@/features/about/AboutSection';
import ExperienceSection from '@/features/experience/ExperienceSection';
import ProofSection from '@/features/proof/ProofSection';
import ContactSection from '@/features/contact/ContactSection';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <AboutSection />
      <ExperienceSection />
      <ProofSection />
      <ContactSection />
    </main>
  );
}
