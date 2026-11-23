import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Layers } from "lucide-react";
import { projectsData } from "../data/projects";
import ProjectHero from "../components/project/ProjectHero";
import ProjectOverview from "../components/project/ProjectOverview";
import ProjectArchitecture from "../components/project/ProjectArchitecture";
import ProjectPanelCard from "../components/project/ProjectPanelCard";
import ProjectContributions from "../components/project/ProjectContributions";
import ProjectTechStack from "../components/project/ProjectTechStack";
import ProjectChallenges from "../components/project/ProjectChallenges";
import ProjectNavigation from "../components/project/ProjectNavigation";
import Button from "../components/common/Button";

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const currentIndex = projectsData.findIndex(
    (p) => p.slug === slug || p.id === slug
  );
  const project = projectsData[currentIndex];

  if (!project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-8 text-center space-y-6 shadow-[var(--shadow-offset)]">
          <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block uppercase tracking-widest">
            [ 404 // CASE STUDY NOT FOUND ]
          </span>
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Platform Dossier Missing
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
            The platform case study you requested could not be located in the architecture registry.
          </p>
          <Button variant="primary" to="/projects" icon={ArrowLeft} className="w-full justify-center">
            RETURN TO ALL PLATFORMS
          </Button>
        </div>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  return (
    <div className="w-full pb-24">
      {/* 1. Project Hero */}
      <ProjectHero project={project} index={`0${currentIndex + 1}`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-16">
        {/* 2. Platform Overview */}
        <ProjectOverview project={project} />

        {/* 3. Platform Architecture Diagram & Topology */}
        <ProjectArchitecture project={project} />

        {/* 4. Dedicated Multi-Panel Breakdown */}
        {project.panels && project.panels.length > 0 && (
          <section className="space-y-8">
            <div className="border-b border-[var(--border-secondary)] pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
                    [ 03 // MULTI-PANEL BREAKDOWN ]
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    Dedicated Application Portals ({project.panels.length} Panels)
                  </h2>
                </div>
                <span className="hidden sm:inline font-mono text-xs text-[var(--text-muted)] border border-[var(--border-secondary)] px-2.5 py-1 bg-[var(--bg-card)]">
                  INDEPENDENT CLIENT WEB APPS
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] mt-2">
                Detailed breakdown of each functional panel engineered for this ecosystem, with live platform links and verified roles.
              </p>
            </div>

            <div className={`grid grid-cols-1 ${project.panels.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"} gap-6`}>
              {project.panels.map((panel, pIdx) => (
                <ProjectPanelCard
                  key={panel.id}
                  panel={panel}
                  index={pIdx + 1}
                />
              ))}
            </div>
          </section>
        )}

        {/* 5. Role & Technical Contributions */}
        <ProjectContributions project={project} />

        {/* 6. Technical Stack */}
        <ProjectTechStack project={project} />

        {/* 7. Engineering Challenges & Solutions */}
        <ProjectChallenges project={project} />

        {/* 8. Navigation */}
        <ProjectNavigation prevProject={prevProject} nextProject={nextProject} />
      </div>
    </div>
  );
}
