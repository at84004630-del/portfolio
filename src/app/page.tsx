"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { TimelineSection } from "@/components/TimelineSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";
import { ResumeModal } from "@/components/ResumeModal";

export default function Home() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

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
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="flex-1">
          <HeroSection
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenProject={setActiveProject}
          />
          <ProjectsSection onOpenProject={setActiveProject} />
          <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
          <TimelineSection />
          <ContactSection />
        </main>

        <Footer onOpenResume={() => setIsResumeOpen(true)} />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrev={() => handleStepProject(-1)}
          onNext={() => handleStepProject(1)}
          hasMultiple={PORTFOLIO_DATA.projects.length > 1}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
