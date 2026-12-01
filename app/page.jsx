import HomeHero from '../src/features/home/Home';
import Work from '../src/features/projects/Work';
import About from '../src/features/about/About';
import ExperienceSection from '../src/features/experience/ExperienceSection';
import Contact from '../src/features/contact/Contact';

export default function Page() {
  return (
    <main>
      <HomeHero />
      <Work />
      <About />
      <ExperienceSection />
      <Contact />
    </main>
  );
}
