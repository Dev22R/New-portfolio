import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Terminal,
  ShieldCheck,
  Check,
  AlertCircle
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import { projectsData } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div className="w-full pb-24">
      {/* Editorial Page Header */}
      <PageHeader
        index="04"
        badge="PRODUCTION ARCHITECTURES"
        title="Engineered Multi-Panel Platforms"
        subtitle="Real-world production architectures decoupling complex business operations into synchronized public portals, administrative dashboards, and departmental interfaces."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-16">
        {/* Systems Statistics & Philosophy Strip */}
        <div className="p-4 sm:p-5 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset-stone)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--highlight-lime)] border border-[var(--border-primary)]" />
              <span className="font-bold text-[var(--text-primary)]">STATUS:</span>
              <span>3 COMMERCIAL PLATFORMS DEPLOYED</span>
            </div>
            <span className="hidden md:inline text-[var(--border-secondary)]">|</span>
            <div>
              <span className="text-[var(--text-muted)]">CONNECTED PORTALS:</span>{" "}
              <strong className="text-[var(--text-primary)]">10 DEDICATED PANELS</strong>
            </div>
          </div>

          <span className="text-[11px] font-semibold text-[var(--accent-primary)] bg-[var(--bg-secondary)] px-2.5 py-1">
            FULL STACK MERN ARCHITECTURE
          </span>
        </div>

        {/* ========================================================= */}
        {/* THREE FLAGSHIP REAL-WORLD MULTI-PANEL PLATFORMS           */}
        {/* ========================================================= */}
        <div className="space-y-16">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] overflow-hidden"
            >
              {/* Top System Coordinate Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[var(--bg-card-subtle)] border-b-2 border-[var(--border-primary)] font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[var(--accent-primary)]">
                    SYS_ID // 0{index + 1}
                  </span>
                  <span className="text-[var(--text-muted)]">|</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-[var(--highlight-lime)] text-[var(--highlight-lime-text)] border border-[var(--border-primary)]">
                    {project.architectureBadge}
                  </span>
                </div>
              </div>

              {/* Main Asymmetric Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-secondary)]">
                {/* Left 7 Columns: Title, Overview, Contributions & Tech */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Platform Title */}
                    <div className="mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] block mb-1">
                        PLATFORM ARCHITECTURE // {project.platformType}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors">
                        <Link to={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>
                    </div>

                    <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>

                    {/* Role & Core Contributions */}
                    <div className="p-4 sm:p-5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-2 mb-6">
                      <div className="flex items-center justify-between font-mono text-xs border-b border-[var(--border-secondary)] pb-2 mb-2">
                        <span className="text-[var(--text-muted)]">MY ROLE:</span>
                        <strong className="text-[var(--accent-primary)]">{project.role}</strong>
                      </div>
                      <div className="space-y-1.5 font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
                        {project.contributions.slice(0, 3).map((contrib, cIdx) => (
                          <div key={cIdx} className="flex items-start gap-2">
                            <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                            <span className="leading-snug">{contrib}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack Chips */}
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-2">
                        VERIFIED TECHNOLOGIES:
                      </span>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[var(--bg-primary)] border border-[var(--border-secondary)] text-[var(--text-primary)] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Left Bottom Action Bar */}
                  <div className="pt-6 border-t border-[var(--border-secondary)] flex flex-wrap items-center justify-between gap-4">
                    <Button
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                      iconPosition="right"
                      to={`/projects/${project.slug}`}
                    >
                      EXPLORE FULL CASE STUDY
                    </Button>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="font-mono text-xs font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>VIEW {project.panels?.length || 0} PANELS BREAKDOWN</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right 5 Columns: Dedicated Panel Directory & Live Links */}
                <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--bg-card-subtle)]/50 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-3 mb-5">
                      <span className="font-mono text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[var(--accent-primary)]" />
                        PANEL ARCHITECTURE ({project.panels?.length} PORTALS)
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        MERN CLUSTER
                      </span>
                    </div>

                    {/* Panels Directory List */}
                    <div className="space-y-3 mb-6">
                      {project.panels?.map((panel, pIdx) => (
                        <div
                          key={panel.id}
                          className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2 hover:border-[var(--border-primary)] transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                              {panel.name}
                            </span>
                            <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                              {panel.badge}
                            </span>
                          </div>

                          <p className="font-sans text-xs text-[var(--text-secondary)] line-clamp-2">
                            {panel.description}
                          </p>

                          {/* Live URL Pill Link */}
                          <div className="pt-1 flex items-center justify-between font-mono text-[11px]">
                            <a
                              href={panel.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline font-bold"
                            >
                              <span className="truncate max-w-[200px]">{panel.url.replace("https://", "")}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>

                            {panel.isVerified ? (
                              <span className="text-[10px] text-[var(--highlight-lime-text)] bg-[var(--highlight-lime)] px-1.5 py-0.5 font-bold">
                                VERIFIED LIVE
                              </span>
                            ) : (
                              <span className="text-[10px] text-[var(--text-muted)] bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] px-1.5 py-0.5">
                                TARGET DOMAIN
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Multi-tier Flow Diagram Strip */}
                    <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-secondary)] font-mono text-[11px] text-[var(--text-muted)] space-y-1">
                      <div className="flex items-center justify-between text-[var(--text-primary)] font-bold">
                        <span>DATA ROUTING:</span>
                        <span className="text-[var(--accent-primary)]">REST + RBAC</span>
                      </div>
                      <p className="text-[10px] text-[var(--text-muted)] leading-normal">
                        Each portal authenticates through the unified API gateway with scoped role validation.
                      </p>
                    </div>
                  </div>

                  {/* Panel footer note */}
                  <div className="pt-3 border-t border-[var(--border-secondary)] flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                    <span>DEPLOYMENT: PRODUCTION</span>
                    <span className="text-[var(--highlight-lime)] font-bold">● ACTIVE AUDIT</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
