import React, { Suspense, lazy } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { projectsData } from "../data/portfolio";

const ProjectGallery = lazy(() => import("../components/ui/ProjectGallery"));

function GalleryFallback() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 aspect-[16/10] animate-pulse"
    />
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Project Not Found — Devendra Mukati"
          description="The requested project could not be found."
          path={`/projects/${slug || ""}`}
        />
        <Section animate={false} className="py-20">
          <Container narrow className="text-center space-y-4">
            <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              Project Not Found
            </h1>
            <p className="text-[var(--text-secondary)]">
              That project does not exist or may have moved.
            </p>
            <Button to="/projects" variant="primary" icon={ArrowLeft}>
              Back to Projects
            </Button>
          </Container>
        </Section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={`${project.title} — Devendra Mukati`}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
      />

      <Section animate={false} className="py-12 sm:py-16">
        <Container narrow>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          {/* Header */}
          <div className="space-y-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{project.category}</Badge>
              <Badge variant="neutral">{project.role}</Badge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {project.duration}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {project.shortDescription}
            </p>

            {project.liveUrl && (
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  href={project.liveUrl}
                  variant="primary"
                  size="md"
                  icon={ArrowUpRight}
                  iconPosition="right"
                >
                  Live Demo
                </Button>
              </div>
            )}
          </div>

          {/* Screenshot Gallery */}
          <div className="mb-10">
            <Suspense fallback={<GalleryFallback />}>
              <ProjectGallery project={project} showThumbnails />
            </Suspense>
          </div>

          {/* Problem / Solution / Result */}
          <div className="space-y-6 mb-10">
            <Card className="p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Problem
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </Card>

            <Card className="p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Solution
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.solution}
              </p>
            </Card>

            <Card className="p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Result
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.result}
              </p>
            </Card>
          </div>

          {/* Features & Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
            <Card className="md:col-span-7 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Key Features
              </h2>
              <ul className="space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="md:col-span-5 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="neutral">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Connected Portals */}
          {project.portals?.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Platform Portals
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.portals.map((portal) => (
                  <Card key={portal.name} className="p-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                          {portal.name}
                        </h3>
                        <Badge variant={portal.status === "Live" ? "status" : "neutral"}>
                          {portal.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {portal.description}
                      </p>
                    </div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline break-all"
                    >
                      <span>{portal.url}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
