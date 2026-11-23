import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Terminal,
  Activity,
  Layers,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { GithubIcon } from "../common/SocialIcons";
import Button from "../common/Button";

export default function FeaturedSystemsSection({ projects }) {
  // Gracefully handle if projects array is empty or partial
  if (!projects || projects.length === 0) return null;

  const primarySystem = projects[0];
  const secondarySystem = projects.length > 1 ? projects[1] : null;

  return (
    <section className="relative py-20 lg:py-28 border-b border-[var(--border-secondary)] bg-[var(--bg-primary)] overflow-hidden">
      {/* Editorial Blueprint Subtle Coordinates */}
      <div className="absolute top-4 left-6 hidden lg:block font-mono text-[10px] text-[var(--text-muted)] tracking-widest select-none opacity-40">
        SYS.ARCH // SPEC-2026 // GRID 12-COL
      </div>
      <div className="absolute top-4 right-6 hidden lg:block font-mono text-[10px] text-[var(--text-muted)] tracking-widest select-none opacity-40">
        LATENCY.TGT &lt; 100MS // PRODUCTION
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* SECTION 1: EDITORIAL HEADER & ARCHITECTURAL LEDGER       */}
        {/* ========================================================= */}
        <div className="border-b border-[var(--border-secondary)] pb-10 mb-14">
          {/* Top Metadata Ticker */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[var(--text-muted)] mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)] animate-pulse" />
              <span className="font-bold text-[var(--accent-primary)]">
                [ 02 // PRODUCTION SYSTEMS REGISTRY ]
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="hidden sm:inline">ARCHITECTURE: ATOMIC &amp; MODULAR</span>
              <span className="hidden sm:inline text-[var(--border-secondary)]">|</span>
              <span className="font-semibold text-[var(--text-primary)]">
                STANDARDS: STRICT REST + EVENT BUS
              </span>
            </div>
          </div>

          {/* Asymmetric Header Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.05]">
                Production Systems &amp; <br />
                <span className="text-[var(--accent-primary)]">Architectural Engineering</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans max-w-2xl leading-relaxed">
                Full-stack web applications engineered for transactional reliability, strict state isolation, and seamless end-to-end data pipelines.
              </p>
            </div>

            {/* Quick Ledger Box */}
            <div className="lg:col-span-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] p-4 sm:p-5 shadow-[var(--shadow-offset-stone)]">
              <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2 mb-3 font-mono text-[11px]">
                <span className="text-[var(--text-muted)] uppercase">PORTFOLIO DOCKET</span>
                <span className="font-bold text-[var(--accent-primary)]">03 MULTI-PANEL PLATFORMS</span>
              </div>
              <p className="font-mono text-xs text-[var(--text-secondary)] mb-4 leading-normal">
                Audited codebase, verified database indexing, and sub-100ms API response envelopes.
              </p>
              <Button
                variant="outline"
                size="sm"
                icon={ArrowRight}
                iconPosition="right"
                to="/projects"
                className="w-full justify-between"
              >
                <span>OPEN COMPLETE ARCHIVE</span>
              </Button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 2: PRIMARY SYSTEM — ASYMMETRIC LEAD DOSSIER       */}
        {/* ========================================================= */}
        {primarySystem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="mb-14 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)]"
          >
            {/* Lead Dossier Top System Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[var(--bg-card-subtle)] border-b-2 border-[var(--border-primary)] font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="font-bold text-[var(--accent-primary)]">
                  SYS_ID // 01
                </span>
                <span className="text-[var(--text-muted)]">|</span>
                <span className="text-[var(--text-primary)] font-semibold">
                  {primarySystem.category || "Full Stack Application"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-[var(--highlight-lime)] text-[var(--highlight-lime-text)] border border-[var(--border-primary)]">
                  {primarySystem.architectureBadge || "PRODUCTION CLUSTER"}
                </span>
              </div>
            </div>

            {/* Split Dossier Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-secondary)]">
              {/* Left Column: Narrative & Technical Problem Solving (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="mb-4">
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors">
                      <Link to={`/projects/${primarySystem.slug}`}>
                        {primarySystem.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] mt-1">
                      CLIENT / SCOPE: {primarySystem.caseStudy?.client || "Education & Agronomy Platform"}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed mb-6">
                    {primarySystem.description}
                  </p>

                  {/* Objective & Problem Statement Block */}
                  <div className="p-4 sm:p-5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-2 mb-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)]">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>PROBLEM DEFINITION &amp; ARCHITECTURAL SOLUTION</span>
                    </div>
                    <p className="text-xs sm:text-sm font-sans text-[var(--text-primary)] leading-relaxed">
                      {primarySystem.problemSolved}
                    </p>
                  </div>

                  {/* Core Architecture Highlights */}
                  {primarySystem.architectureHighlights && (
                    <div className="space-y-2 mb-6">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-bold block">
                        [ KEY ARCHITECTURAL DELIVERABLES ]
                      </span>
                      <div className="space-y-1.5 font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
                        {primarySystem.architectureHighlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5">
                            <span className="text-[var(--accent-primary)] font-bold font-mono">▪</span>
                            <span className="leading-snug">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Registry */}
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-2">
                      CORE STACK &amp; DEPENDENCY ECOSYSTEM:
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {primarySystem.technologies.map((tech) => (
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
                  <div className="flex items-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                      iconPosition="right"
                      to={`/projects/${primarySystem.slug}`}
                    >
                      EXPLORE FULL CASE STUDY
                    </Button>

                    {primarySystem.githubUrl && primarySystem.githubUrl !== "#" ? (
                      <Button
                        variant="outline"
                        size="md"
                        icon={GithubIcon}
                        href={primarySystem.githubUrl}
                        target="_blank"
                      >
                        CODE
                      </Button>
                    ) : (
                      <span className="font-mono text-xs text-[var(--text-muted)] px-3 py-2 border border-[var(--border-secondary)] bg-[var(--bg-card-subtle)]">
                        REPO ON REQUEST
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/projects/${primarySystem.slug}`}
                    className="font-mono text-xs font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>TIER BREAKDOWN</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Spec & System Metrics Panel (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--bg-card-subtle)]/50 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-3 mb-5">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[var(--accent-primary)]" />
                      LIVE ARCHITECTURE SPEC
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      NODE 20 LTS
                    </span>
                  </div>

                  {/* System Metrics Matrix */}
                  {primarySystem.systemMetrics && (
                    <div className="space-y-2.5 mb-6">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                        VERIFIED BENCHMARKS:
                      </span>
                      <div className="grid grid-cols-1 gap-2 font-mono">
                        {primarySystem.systemMetrics.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-3 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex items-center justify-between text-xs"
                          >
                            <span className="text-[var(--text-muted)] font-medium">
                              {metric.label}
                            </span>
                            <span className="font-bold text-[var(--accent-primary)]">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Multi-tier Pipeline Flow */}
                  {primarySystem.systemPipeline && (
                    <div className="space-y-2 mb-6">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                        DISTRIBUTED PIPELINE FLOW:
                      </span>
                      <div className="space-y-1.5 font-mono text-xs">
                        {primarySystem.systemPipeline.map((pipe) => (
                          <div
                            key={pipe.step}
                            className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex items-center justify-between text-[11px]"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[var(--accent-primary)] font-bold">
                                [{pipe.step}]
                              </span>
                              <span className="font-medium text-[var(--text-primary)]">
                                {pipe.name}
                              </span>
                            </div>
                            <span className="text-[var(--text-muted)]">
                              {pipe.tech}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Architecture Outcomes */}
                  <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
                    <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] block">
                      PRODUCTION OUTCOME:
                    </span>
                    <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                      Eliminated connection drops under low-bandwidth rural conditions with heartbeat polling fallbacks and atomic state reconstruction.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-secondary)] flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                  <span>DEPLOYED: LINUX NGINX</span>
                  <span className="text-[var(--highlight-lime)] font-bold">● ACTIVE</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* SECTION 3: SECONDARY SYSTEM — ASYMMETRIC REVERSED DOSSIER */}
        {/* ========================================================= */}
        {secondarySystem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)]"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[var(--bg-card-subtle)] border-b-2 border-[var(--border-primary)] font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="font-bold text-[var(--accent-primary)]">
                  SYS_ID // 02
                </span>
                <span className="text-[var(--text-muted)]">|</span>
                <span className="text-[var(--text-primary)] font-semibold">
                  {secondarySystem.category || "Commercial Booking System"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-secondary)]">
                  {secondarySystem.architectureBadge || "TRANSACTIONAL STATE MACHINE"}
                </span>
              </div>
            </div>

            {/* Split Content: Inverted Weight (5 cols Left, 7 cols Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-secondary)]">
              {/* Left Column: State Machine & Payment Rails Ledger (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--bg-card-subtle)]/50 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-3 mb-5">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[var(--accent-primary)]" />
                      TRANSACTION RECONCILIATION
                    </span>
                    <span className="font-mono text-[10px] text-[var(--highlight-lime)] font-bold">
                      IDEMPOTENT
                    </span>
                  </div>

                  {/* Pipeline Steps */}
                  {secondarySystem.systemPipeline && (
                    <div className="space-y-2 mb-6">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                        ATOMIC LOCK PIPELINE:
                      </span>
                      <div className="space-y-1.5 font-mono text-xs">
                        {secondarySystem.systemPipeline.map((pipe) => (
                          <div
                            key={pipe.step}
                            className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex items-center justify-between text-[11px]"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[var(--accent-primary)] font-bold">
                                [{pipe.step}]
                              </span>
                              <span className="font-medium text-[var(--text-primary)]">
                                {pipe.name}
                              </span>
                            </div>
                            <span className="text-[var(--text-muted)]">
                              {pipe.tech}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Benchmark Metrics */}
                  {secondarySystem.systemMetrics && (
                    <div className="space-y-2 mb-6">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                        BENCHMARKS:
                      </span>
                      <div className="grid grid-cols-1 gap-2 font-mono text-xs">
                        {secondarySystem.systemMetrics.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex items-center justify-between"
                          >
                            <span className="text-[var(--text-muted)] font-medium">
                              {metric.label}
                            </span>
                            <span className="font-bold text-[var(--accent-primary)]">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Assurance Callout */}
                  <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-1.5">
                    <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] block">
                      MUTEX CONCURRENCY CONTROL:
                    </span>
                    <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                      Redis key-reservation prevents concurrent customers from booking the same calendar slots during seasonal peaks.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-secondary)] font-mono text-xs text-[var(--text-muted)] flex items-center justify-between">
                  <span>CRYPTO WEBHOOK HMAC</span>
                  <span className="text-[var(--accent-primary)] font-bold">VALIDATED</span>
                </div>
              </div>

              {/* Right Column: Problem Definition & Architecture (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="mb-4">
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors">
                      <Link to={`/projects/${secondarySystem.slug}`}>
                        {secondarySystem.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] mt-1">
                      CLIENT / SCOPE: {secondarySystem.caseStudy?.client || "Commercial Studio"}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed mb-6">
                    {secondarySystem.description}
                  </p>

                  {/* Problem & Solution Callout */}
                  <div className="p-4 sm:p-5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-2 mb-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)]">
                      <Layers className="w-4 h-4 shrink-0" />
                      <span>PROBLEM DEFINITION &amp; TRANSACTION FLOW</span>
                    </div>
                    <p className="text-xs sm:text-sm font-sans text-[var(--text-primary)] leading-relaxed">
                      {secondarySystem.problemSolved}
                    </p>
                  </div>

                  {/* Architecture Highlights */}
                  {secondarySystem.architectureHighlights && (
                    <div className="space-y-2 mb-6">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-bold block">
                        [ KEY ARCHITECTURAL DELIVERABLES ]
                      </span>
                      <div className="space-y-1.5 font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
                        {secondarySystem.architectureHighlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5">
                            <span className="text-[var(--accent-primary)] font-bold font-mono">▪</span>
                            <span className="leading-snug">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Stack Chips */}
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-2">
                      CORE STACK &amp; DEPENDENCY ECOSYSTEM:
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {secondarySystem.technologies.map((tech) => (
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

                {/* Right Bottom Action Bar */}
                <div className="pt-6 border-t border-[var(--border-secondary)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                      iconPosition="right"
                      to={`/projects/${secondarySystem.slug}`}
                    >
                      EXPLORE FULL CASE STUDY
                    </Button>

                    <Link
                      to={`/projects/${secondarySystem.slug}`}
                      className="font-mono text-xs font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>STATE MACHINE SPEC</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    STATUS: PRODUCTION VERIFIED
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* SECTION 4: ARCHITECTURAL VERIFICATION TICKER             */}
        {/* ========================================================= */}
        <div className="mt-10 p-4 sm:p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)]" />
            <span className="font-bold text-[var(--text-primary)]">
              VERIFICATION NOTE:
            </span>
            <span className="text-[var(--text-muted)]">
              Every production system includes comprehensive REST contracts, database schema models, and interactive case study documents.
            </span>
          </div>

          <Link
            to="/projects"
            className="font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <span>VIEW ALL 3 MULTI-PANEL PLATFORMS</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
