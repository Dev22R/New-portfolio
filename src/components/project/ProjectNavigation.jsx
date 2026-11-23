import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";

export default function ProjectNavigation({ prevProject, nextProject }) {
  return (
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
        <Link
          to="/projects"
          className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors font-bold"
        >
          <Layers className="w-4 h-4" />
          <span>ALL PLATFORMS</span>
        </Link>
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
          <span>RETURN TO ARCHIVE</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
