import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  ArrowUpRight
} from "lucide-react";
import { GithubIcon } from "../components/common/SocialIcons";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import { projectsData } from "../data/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "ALL SYSTEMS" },
    { id: "Full Stack Web Application", label: "WEB APPS" },
    { id: "Booking Management Platform", label: "BOOKINGS" },
    { id: "Real Estate Application", label: "REAL ESTATE" },
    { id: "Real-Time Communication", label: "REAL-TIME & WEBRTC" }
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="04"
        badge="PRODUCTION SYSTEMS"
        title="Engineered Products & Applications"
        subtitle="Real-world full stack platforms demonstrating architecture, state management, database schema design, and seamless integrations."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center mb-10 overflow-x-auto pb-2 scrollbar-none border-b border-[var(--border-secondary)] pb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? "bg-[var(--text-primary)] text-[var(--text-inverse)] border-[var(--border-primary)] font-bold"
                      : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-secondary)] hover:border-[var(--border-primary)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 flex flex-col justify-between shadow-[var(--shadow-offset)] group"
              >
                <div>
                  {/* Top meta tags */}
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-3 mb-4">
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      CASE // 0{index + 1}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider bg-[var(--bg-secondary)] text-[var(--text-primary)] px-2 py-0.5 border border-[var(--border-secondary)]">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
                    <Link to={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-secondary)] mb-5 leading-relaxed font-sans">
                    {project.description}
                  </p>

                  {/* Problem Solved Callout */}
                  <div className="mb-6 p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-xs font-mono text-[var(--text-secondary)] leading-relaxed">
                    <span className="text-[var(--accent-primary)] font-bold block mb-1">
                      OBJECTIVE // PROBLEM SOLVED:
                    </span>
                    {project.problemSolved}
                  </div>

                  {/* Key Features Bullet points */}
                  <div className="mb-6 space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold block mb-2">
                      [ KEY CAPABILITIES ]
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[var(--text-secondary)]">
                      {project.features.slice(0, 4).map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2">
                          <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack chips */}
                  <div className="mb-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-2">
                      BUILT WITH:
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-5 border-t border-[var(--border-secondary)] flex flex-wrap items-center justify-between gap-3">
                  <Button
                    variant="primary"
                    size="sm"
                    icon={ArrowRight}
                    iconPosition="right"
                    to={`/projects/${project.slug}`}
                  >
                    CASE STUDY
                  </Button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && project.githubUrl !== "#" ? (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={GithubIcon}
                        href={project.githubUrl}
                        target="_blank"
                      >
                        CODE
                      </Button>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-muted)] px-2.5 py-1.5 border border-[var(--border-secondary)] bg-[var(--bg-card-subtle)]">
                        REPO ON REQUEST
                      </span>
                    )}

                    {project.liveUrl && project.liveUrl !== "#" ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={ExternalLink}
                        href={project.liveUrl}
                        target="_blank"
                      >
                        LIVE DEMO
                      </Button>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-muted)] px-2.5 py-1.5 border border-[var(--border-secondary)] bg-[var(--bg-card-subtle)]">
                        CLIENT INTERNAL
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
