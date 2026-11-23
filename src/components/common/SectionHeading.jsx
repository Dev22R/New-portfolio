import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../../animations/variants";

export default function SectionHeading({
  index = "01",
  badge,
  title,
  subtitle,
  align = "left",
  className = ""
}) {
  return (
    <motion.div
      variants={fadeIn("up", 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`flex flex-col ${
        align === "center" ? "text-center items-center" : "text-left items-start"
      } mb-12 sm:mb-16 border-b border-[var(--border-secondary)] pb-8 ${className}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
          [{index}]
        </span>
        <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
          // {badge || "SECTION"}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
