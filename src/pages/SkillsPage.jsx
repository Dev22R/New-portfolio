import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import SkillCard from "../components/ui/SkillCard";
import Button from "../components/common/Button";
import { skillCategories } from "../data/skills";

export default function SkillsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterTabs = [
    { id: "all", label: "ALL DISCIPLINES" },
    { id: "frontend", label: "FRONTEND" },
    { id: "backend", label: "BACKEND & APIS" },
    { id: "database", label: "DATABASES" },
    { id: "realtime", label: "REAL-TIME" },
    { id: "tools", label: "DEV TOOLS" },
    { id: "devops", label: "DEVOPS & CLOUD" }
  ];

  const filteredCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter);

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="02"
        badge="SKILLS MATRIX"
        title="Engineered Across the Entire Stack"
        subtitle="A comprehensive overview of core technologies, architectural competencies, and developer tools applied in production."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        {/* Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center mb-10 overflow-x-auto pb-2 scrollbar-none border-b border-[var(--border-secondary)] pb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? "bg-[var(--text-primary)] text-[var(--text-inverse)] border-[var(--border-primary)] font-bold"
                      : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-secondary)] hover:border-[var(--border-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories Grid — STRICTLY 2 CARDS PER ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, index) => (
              <SkillCard
                key={category.id}
                category={category}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] text-[var(--text-primary)] flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)]">
          <div>
            <span className="font-mono text-xs text-[var(--accent-primary)] font-bold uppercase tracking-wider block mb-1">
              [ ARCHITECTURE // BLUEPRINTS ]
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-1">
              Want to see how these skills translate into architecture?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans">
              Explore 10 deep-dive engineering capabilities across REST APIs, Auth, Databases, and CI/CD.
            </p>
          </div>
          <Button
            variant="lime"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            to="/expertise"
          >
            ENGINEERING EXPERTISE
          </Button>
        </div>
      </div>
    </div>
  );
}
