import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Skills } from "@/components/sections/Skills";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      {/* Hero is above the fold, so it animates on mount instead of on scroll. */}
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <ExperienceTimeline />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <CaseStudies />
      </Reveal>
      <Reveal>
        <Certifications />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  );
}
