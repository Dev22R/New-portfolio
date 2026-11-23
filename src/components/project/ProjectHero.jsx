import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  Layers,
  Terminal,
  Activity
} from "lucide-react";
import { GithubIcon } from "../common/SocialIcons";
import Button from "../common/Button";

export default function ProjectHero({ project, index = "01" }) {
  if (!project) return null;

  return (
    <div className="relative border-b border-[var(--border-secondary)] pt-20 pb-12 sm:pt-28 sm:pb-16 bg-[var(--bg-primary)] overflow-hidden">
      {/* Editorial Coordinate Ticker */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border-secondary)] py-2 font-mono text-xs text-[var(--text-muted)]">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:text-[var(--text-primary)] font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>[ RETURN TO ARCHIVE ]</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)]" />
            <span className="font-semibold text-[var(--text-primary)]">SYSTEM SPEC:</span>
            <span>{project.architectureBadge || "PRODUCTION"}</span>
          </div>
          <span className="hidden md:inline font-bold text-[var(--accent-primary)]">
            // PLATFORM CASE STUDY // SPEC-{index}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          {/* Main Title & Badges */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-0.5 bg-[var(--text-primary)] text-[var(--text-inverse)] font-bold">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 bg-[var(--bg-card)] text-[var(--accent-primary)] border border-[var(--border-secondary)] font-semibold">
                {project.platformType}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.05]">
              {project.title}
            </h1>

            <p className="font-sans text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {project.tagline || project.shortDescription}
            </p>
          </div>

          {/* Quick Meta Ledger */}
          <div className="lg:col-span-4 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-5 sm:p-6 shadow-[var(--shadow-offset)] space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2">
              <span className="text-[var(--text-muted)]">ENGINEER ROLE:</span>
              <span className="font-bold text-[var(--text-primary)]">{project.role}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2">
              <span className="text-[var(--text-muted)]">SCOPE:</span>
              <span className="font-semibold text-[var(--text-primary)]">{project.client || "Production Platform"}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2">
              <span className="text-[var(--text-muted)]">PANELS BUILT:</span>
              <span className="font-bold text-[var(--accent-primary)]">{project.panels?.length || 0} Dedicated Portals</span>
            </div>

            {/* Panel Quick Links */}
            <div className="pt-2 flex flex-wrap gap-2">
              {project.liveUrl && (
                <Button
                  variant="primary"
                  size="sm"
                  icon={ExternalLink}
                  iconPosition="right"
                  href={project.liveUrl}
                  target="_blank"
                  className="w-full justify-between"
                >
                  LAUNCH PLATFORM
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
