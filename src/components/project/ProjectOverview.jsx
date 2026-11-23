import React from "react";
import { ShieldCheck, Target, Activity } from "lucide-react";

export default function ProjectOverview({ project }) {
  if (!project) return null;

  return (
    <section className="space-y-8">
      {/* Section Subheading */}
      <div className="border-b border-[var(--border-secondary)] pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
          [ 01 // OVERVIEW &amp; SPECIFICATIONS ]
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          Platform Overview &amp; Systems Context
        </h2>
      </div>

      {/* Main Narrative Card */}
      <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-4">
        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {project.overview}
        </p>

        {/* System Metrics Grid */}
        {project.systemMetrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--border-secondary)]">
            {project.systemMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-3 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] font-mono"
              >
                <span className="text-[10px] uppercase text-[var(--text-muted)] block mb-1">
                  {metric.label}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[var(--accent-primary)] block truncate">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Highlights Checkpoints */}
      {project.architectureHighlights && (
        <div className="p-6 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold block">
            [ VERIFIED PLATFORM CAPABILITIES ]
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[var(--text-secondary)] font-sans">
            {project.architectureHighlights.map((hl, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-[var(--accent-primary)] font-bold mt-0.5">▪</span>
                <span className="leading-relaxed">{hl}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
