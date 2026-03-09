"use client";

import { useState } from "react";
import { LoadingScreen } from "@/components/cyberpunk/LoadingScreen";
import { Navigation } from "@/components/cyberpunk/Navigation";
import { HeroSection } from "@/components/cyberpunk/HeroSection";
import { KPISection } from "@/components/cyberpunk/KPISection";
import { ProjectsSection } from "@/components/cyberpunk/ProjectsSection";
import { DashboardSection } from "@/components/cyberpunk/DashboardSection";
import { SkillsSection } from "@/components/cyberpunk/SkillsSection";
import { WorkflowSection } from "@/components/cyberpunk/WorkflowSection";
import { TerminalSection } from "@/components/cyberpunk/TerminalSection";
import { ContactSection } from "@/components/cyberpunk/ContactSection";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] scanlines">
      <Navigation />
      <HeroSection />
      <KPISection />
      <ProjectsSection />
      <DashboardSection />
      <SkillsSection />
      <WorkflowSection />
      <TerminalSection />
      <ContactSection />
    </main>
  );
}
