import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { fadeIn } from "../../animations/variants";

export default function PageHeader({
  index = "INDEX",
  badge,
  title,
  subtitle,
  backTo,
  backLabel = "Return"
}) {
  return (
    <div className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 border-b border-[var(--border-secondary)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {backTo && (
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors mb-6 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>[ {backLabel} ]</span>
          </Link>
        )}

        <motion.div
          variants={fadeIn("up", 0.05)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs font-bold bg-[var(--text-primary)] text-[var(--bg-primary)] px-2 py-0.5">
              SEC // {index}
            </span>
            {badge && (
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                — {badge}
              </span>
            )}
            <span className="hidden sm:inline font-mono text-xs text-[var(--text-muted)]">
              | SYS.ARCH.V2
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4 leading-[1.1]">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed font-sans">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
