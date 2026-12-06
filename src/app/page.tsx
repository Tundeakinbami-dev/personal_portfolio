import * as React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { CadSection } from "@/components/sections/cad-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { TrainingSection } from "@/components/sections/training-section";
import { EducationSection } from "@/components/sections/education-section";
import { InsightsSection } from "@/components/sections/insights-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ArchitectureSection />
      <CadSection />
      <ExperienceSection />
      <TrainingSection />
      <EducationSection />
      <InsightsSection />
      <ContactSection />
    </>
  );
}
