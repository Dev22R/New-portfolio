import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Server,
  ShieldCheck,
  Sparkles,
  Layers
} from "lucide-react";
import { GithubIcon } from "../components/common/SocialIcons";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import { projectsData } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const currentIndex = projectsData.findIndex((p) => p.slug === slug || p.id === slug);
  const project = projectsData[currentIndex];

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block mb-2">[ 404 // NOT FOUND ]</span>
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Case Study Missing</h1>
        <p className="text-[var(--text-muted)] mb-8 font-sans">The project case study you requested could not be located.</p>
        <Button variant="primary" to="/projects" icon={ArrowLeft}>
          RETURN TO ARCHIVE
        </Button>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  return (
    <div className="w-full pb-24">
      {/* Editorial Page Header */}
      <PageHeader
        index={`0${currentIndex + 1}`}
        badge={project.category}
        title={project.title}
        subtitle={project.description}
        backTo="/projects"
        backLabel="ALL ARCHIVED PROJECTS"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-12">
        {/* Action Header Banner */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1 font-mono text-xs">
            <span className="text-[var(--accent-primary)] font-bold block">
              SYSTEM STATUS: PRODUCTION ARCHITECTURE
            </span>
            <p className="text-[var(--text-primary)]">
              ROLE: <strong className="font-bold">{project.caseStudy?.role || "Full Stack Engineer"}</strong>
            </p>
            {project.caseStudy?.duration && (
              <p className="text-[var(--text-muted)]">TIMELINE: {project.caseStudy.duration}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {project.liveUrl && project.liveUrl !== "#" ? (
              <Button
                variant="cobalt"
                size="md"
                icon={ExternalLink}
                iconPosition="right"
                href={project.liveUrl}
                target="_blank"
                className="flex-1 md:flex-initial"
              >
                LAUNCH APPLICATION
              </Button>
            ) : (
              <span className="font-mono text-xs text-[var(--text-muted)] px-3.5 py-2.5 border border-[var(--border-secondary)] bg-[var(--bg-card-subtle)]">
                CLIENT INTERNAL
              </span>
            )}

            {project.githubUrl && project.githubUrl !== "#" ? (
              <Button
                variant="outline"
                size="md"
                icon={GithubIcon}
                href={project.githubUrl}
                target="_blank"
                className="flex-1 md:flex-initial"
              >
                VIEW REPO
              </Button>
            ) : (
              <span className="font-mono text-xs text-[var(--text-muted)] px-3.5 py-2.5 border border-[var(--border-secondary)] bg-[var(--bg-card-subtle)]">
                REPO ON REQUEST
              </span>
            )}
          </div>
        </div>

        {/* Problem Solved Callout */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card-subtle)] border-2 border-[var(--border-primary)] space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] font-bold block">
            [ PROBLEM DEFINITION & OBJECTIVES ]
          </span>
          <p className="font-sans text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
            {project.problemSolved}
          </p>
        </div>

        {/* Multi-Tier Architecture */}
        {project.caseStudy?.architecture && (
          <div className="space-y-4">
            <div className="border-b border-[var(--border-secondary)] pb-3">
              <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
                [ BLUEPRINT // TIER SPECIFICATION ]
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Multi-Tier System Architecture
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {project.caseStudy.architecture.map((layer, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-1.5">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                      LAYER 0{idx + 1} // {layer.layer}
                    </span>
                    <span className="text-[var(--accent-primary)] text-xs font-mono">SPEC</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                    {layer.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Features & Deliverables */}
        <div className="space-y-4">
          <div className="border-b border-[var(--border-secondary)] pb-3">
            <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
              [ CAPABILITIES // DELIVERABLES ]
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Production Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {project.features.map((feat, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-3 p-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] text-xs sm:text-sm text-[var(--text-secondary)] font-sans"
              >
                <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                <span className="leading-relaxed">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Contribution */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] font-bold block">
            [ PERSONAL ENGINEERING CONTRIBUTIONS ]
          </span>
          <p className="font-sans text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
            {project.myContribution}
          </p>
        </div>

        {/* Challenges & Outcomes */}
        {project.caseStudy && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.caseStudy.keyChallenges && (
              <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold block border-b border-[var(--border-secondary)] pb-2">
                  [ TECHNICAL CHALLENGES OVERCOME ]
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] font-sans">
                  {project.caseStudy.keyChallenges.map((ch, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                      <span className="leading-relaxed">{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.caseStudy.outcomes && (
              <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block border-b border-[var(--border-secondary)] pb-2">
                  [ VERIFIED OUTCOMES & METRICS ]
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] font-sans">
                  {project.caseStudy.outcomes.map((out, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                      <span className="leading-relaxed">{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Technologies Breakdown */}
        <div className="space-y-3 pt-4 border-t border-[var(--border-secondary)]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
            STACK & DEPENDENCY REGISTRY:
          </span>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-[var(--bg-card)] border border-[var(--border-primary)] text-[var(--text-primary)] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Previous & Next Project Navigation */}
        <div className="pt-10 border-t-2 border-[var(--border-primary)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs uppercase">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors group font-bold"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>PREV: {prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors group font-bold"
            >
              <span>NEXT: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <Link
              to="/projects"
              className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors font-bold"
            >
              <span>RETURN TO ALL PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
