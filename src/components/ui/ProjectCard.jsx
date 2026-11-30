import React, { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";

const ProjectGallery = lazy(() => import("./ProjectGallery"));

function GalleryFallback() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 aspect-[16/10] animate-pulse"
    />
  );
}

/**
 * Responsive project card for Home and Projects pages.
 */
export default function ProjectCard({ project, featured = false }) {
  return (
    <Card
      as="article"
      interactive
      className={`flex flex-col justify-between overflow-hidden p-5 sm:p-6 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div>
        {/* Screenshot Gallery */}
        <div className="mb-5">
          <Suspense fallback={<GalleryFallback />}>
            <ProjectGallery project={project} compact showThumbnails={featured} />
          </Suspense>
        </div>

        {/* Category & Role */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Badge variant="accent">{project.category}</Badge>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.role}
          </span>
        </div>

        {/* Title & Short Description */}
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">
          <Link
            to={`/projects/${project.slug}`}
            className="hover:text-[var(--accent)] transition-colors"
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 6).map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <Button
          to={`/projects/${project.slug}`}
          variant="secondary"
          size="sm"
          icon={ArrowRight}
          iconPosition="right"
        >
          Case Study
        </Button>

        {project.liveUrl && (
          <div className="flex items-center gap-2">
            <Button
              href={project.liveUrl}
              variant="outline"
              size="sm"
              icon={ArrowUpRight}
              iconPosition="right"
            >
              Live Demo
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
