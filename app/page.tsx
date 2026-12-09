import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Skills } from "@/components/sections/Skills";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { AiQuickAsk } from "@/components/ui/AiQuickAsk";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      {/* Hero is above the fold — animates on mount, not on scroll. */}
      <Hero />

      {/* AI Quick-Ask terminal — directly below Hero, no Reveal wrapper
          so it's visible immediately without scrolling on larger screens. */}
      <AiQuickAsk />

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
