import React from "react";
import { CheckCircle2, Code2 } from "lucide-react";

export default function ProjectContributions({ project }) {
  if (!project) return null;

  return (
    <section className="space-y-8">
      {/* Section Subheading */}
      <div className="border-b border-[var(--border-secondary)] pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
          [ 04 // ENGINEERING RESPONSIBILITY ]
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          My Role &amp; Key Technical Contributions
        </h2>
      </div>

      <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-secondary)] pb-3 font-mono text-xs">
          <div>
            <span className="text-[var(--text-muted)]">TITLE: </span>
            <span className="font-bold text-[var(--text-primary)]">{project.role}</span>
          </div>
          <span className="px-2 py-0.5 bg-[var(--bg-secondary)] text-[var(--accent-primary)] font-semibold w-fit">
            FULL DEVELOPMENT LIFECYCLE
          </span>
        </div>

        {/* Detailed Contributions List */}
        {project.contributions && (
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold block mb-1">
              [ ARCHITECTURAL &amp; CODE IMPLEMENTATIONS ]
            </span>
            <div className="space-y-2.5 font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
              {project.contributions.map((contribution, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-[var(--accent-primary)] font-bold mt-0.5">▪</span>
                  <span className="leading-relaxed">{contribution}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features Checklist */}
        {project.features && (
          <div className="pt-4 border-t border-[var(--border-secondary)] space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-1">
              [ KEY PRODUCTION FEATURES DELIVERED ]
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[var(--text-secondary)]">
              {project.features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-start gap-2 p-2 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                  <span className="leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
