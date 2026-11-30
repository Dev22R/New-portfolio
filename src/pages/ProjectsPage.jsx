import React from "react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import ProjectCard from "../components/ui/ProjectCard";
import { projectsData } from "../data/portfolio";

export default function ProjectsPage() {
  return (
    <>
      <SeoHead
        title="Projects — Devendra Mukati"
        description="Full stack MERN projects built by Devendra Mukati, including Gharzo Reality, AgriEbook Hub, and CampusCloud360."
        path="/projects"
      />

      <Section animate={false} className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl mb-10 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Portfolio
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
              Projects
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Full stack applications built with React, Node.js, Express, and MongoDB—featuring multi-panel architectures, role-based access, and real-time features.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
