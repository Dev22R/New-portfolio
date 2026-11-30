import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Image as ImageIcon } from "lucide-react";
import { GithubIcon } from "../common/SocialIcons";
import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";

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
        {/* Screenshot or clean placeholder frame */}
        <div className="mb-5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] aspect-[16/9] flex items-center justify-center">
          {project.screenshot ? (
            <img
              src={project.screenshot}
              alt={`${project.title} interface preview`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
              <ImageIcon className="w-6 h-6 text-[var(--text-muted)]" aria-hidden="true" />
              <span className="font-mono text-xs text-[var(--text-muted)]">
                [ADD: Project Screenshot — {project.title}]
              </span>
            </div>
          )}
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

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              variant="outline"
              size="sm"
              icon={ArrowUpRight}
              iconPosition="right"
            >
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
