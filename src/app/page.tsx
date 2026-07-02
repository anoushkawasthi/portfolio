"use client";

import dynamic from "next/dynamic";
import { useState, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { About } from "@/components/sections/About";
import { Arcade } from "@/components/sections/Arcade";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { KonamiEasterEgg } from "@/components/ui/KonamiEasterEgg";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { SectionRail } from "@/components/ui/SectionRail";
import { Scene } from "@/components/ui/Scene";
import { BootSequence } from "@/components/ui/BootSequence";
import { CommandPaletteProvider } from "@/components/providers/CommandPaletteProvider";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";

const TerminalLauncher = dynamic(
  () =>
    import("@/components/ui/Terminal").then((mod) => mod.TerminalLauncher),
  { ssr: false }
);

function PortfolioContent() {
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const handleOpenProject = useCallback((id: string) => {
    const project = projects.find((p) => p.id === id);
    if (project) {
      setModalProject(project);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <CommandPaletteProvider onOpenProject={handleOpenProject}>
      <Atmosphere />
      <ScrollProgress />
      <Navbar />
      <SectionRail />
      <main>
        <Hero />
        <Manifesto />
        <Scene>
          <About />
        </Scene>
        <Projects
          selectedProject={modalProject}
          onSelectProject={setModalProject}
        />
        <Scene>
          <Experience />
        </Scene>
        <Scene>
          <Contact />
        </Scene>
        <Scene>
          <Arcade />
        </Scene>
      </main>
      <Footer />
      <BackToTop />
      <KonamiEasterEgg />
      <TerminalLauncher onOpenProject={handleOpenProject} />
      <BootSequence />
    </CommandPaletteProvider>
  );
}

export default function Home() {
  return <PortfolioContent />;
}
