import React from "react";
import { Terminal } from "lucide-react";

export default function ProjectTechStack({ project }) {
  if (!project || !project.technologies) return null;

  return (
    <section className="space-y-8">
      {/* Section Subheading */}
      <div className="border-b border-[var(--border-secondary)] pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
          [ 05 // DEPENDENCY REGISTRY ]
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          Technologies &amp; Toolchain Used
        </h2>
      </div>

      <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-4">
        <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Technologies utilized in this platform are verified through the production codebase and reflect the actual technical stack applied in engineering the application.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3.5 py-1.5 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] font-semibold hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
