"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PORTFOLIO_DATA, Project, ProjectCategory } from "@/data/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TimelineSection } from "@/components/TimelineSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";
import { CommandPalette } from "@/components/CommandPalette";
import { ResumeModal } from "@/components/ResumeModal";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const activeIndex = activeProject
    ? PORTFOLIO_DATA.projects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const handleStepProject = (dir: -1 | 1) => {
    if (activeIndex === -1) return;
    const total = PORTFOLIO_DATA.projects.length;
    const nextIdx = (activeIndex + dir + total) % total;
    setActiveProject(PORTFOLIO_DATA.projects[nextIdx]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <Navbar
          onOpenCommand={() => setIsCommandOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onSelectCategory={setSelectedCategory}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenCommand={() => setIsCommandOpen(true)}
          />
          <AboutSection
            onSelectCategory={setSelectedCategory}
            onOpenResume={() => setIsResumeOpen(true)}
          />
          <ProjectsSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenProject={setActiveProject}
          />
          <SkillsSection />
          <TimelineSection />
          <ContactSection />
        </main>

        <Footer
          onOpenCommand={() => setIsCommandOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrev={() => handleStepProject(-1)}
          onNext={() => handleStepProject(1)}
          hasMultiple={PORTFOLIO_DATA.projects.length > 1}
        />

        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          onOpenProject={(p) => setActiveProject(p)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
