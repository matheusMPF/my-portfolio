import {
  AboutSection,
  CaseStudySection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="flex-1" id="conteudo">
      <HeroSection />
      <CaseStudySection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
