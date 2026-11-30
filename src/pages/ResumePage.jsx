import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import {
  personalData,
  skillCategories,
  experienceData,
  projectsData,
  educationData
} from "../data/portfolio";

/**
 * View-only Resume screen at /resume.
 * Download, print, and text-copy shortcuts are disabled so visitors can view
 * the resume on screen without downloading a copy.
 */
export default function ResumePage() {
  return (
    <>
      <SeoHead
        title="Resume — Devendra Mukati"
        description="View-only resume of Devendra Mukati, MERN Stack Developer in Indore, Madhya Pradesh, India."
        path="/resume"
      />

      <div
        className="py-10 sm:py-14 select-none resume-protected"
        onContextMenu={(e) => e.preventDefault()}
      >
        <Container narrow>
          {/* Top navigation bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <Button to="/contact" variant="primary" size="sm" icon={Mail}>
              Contact Me
            </Button>
          </div>

          {/* Single-Column View-Only Resume Document */}
          <article className="bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6 sm:p-10 shadow-[var(--shadow-card)] space-y-7">
            {/* Header */}
            <header className="border-b border-[var(--border-subtle)] pb-5">
              <h1 className="font-display text-3xl font-bold tracking-tight">
                {personalData.name}
              </h1>
              <p className="text-base font-medium text-[var(--accent)] mt-1">
                {personalData.role}
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-2 flex flex-wrap gap-x-3 gap-y-1">
                <span>{personalData.location}</span>
                <span>·</span>
                <span>{personalData.contact.phone}</span>
                <span>·</span>
                <span>{personalData.contact.email}</span>
                <span>·</span>
                <a
                  href={personalData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  github.com/Dev22R
                </a>
                <span>·</span>
                <a
                  href={personalData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  LinkedIn
                </a>
              </p>
            </header>

            {/* Summary */}
            <section className="space-y-2">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Summary
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {personalData.bio.join(" ")}
              </p>
            </section>

            {/* Skills */}
            <section className="space-y-2.5">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Skills
              </h2>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                {skillCategories.map((cat) => (
                  <li key={cat.id}>
                    <strong className="text-[var(--text-primary)]">{cat.title}:</strong>{" "}
                    {cat.skills.join(", ")}
                  </li>
                ))}
              </ul>
            </section>

            {/* Experience */}
            <section className="space-y-4">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Experience
              </h2>
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      {exp.position} | {exp.organization}
                    </h3>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">{exp.location}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{exp.description}</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-secondary)]">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Projects */}
            <section className="space-y-4">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Projects
              </h2>
              {projectsData.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      {project.title} — {project.category}
                    </h3>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {project.technologies.join(", ")}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-secondary)]">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-[var(--text-muted)]">
                    <strong>Live:</strong> {project.portals.map((p) => p.url).join(" | ")}
                  </p>
                </div>
              ))}
            </section>

            {/* Education */}
            <section className="space-y-3">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Education
              </h2>
              {educationData.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      {edu.degree} | {edu.institution}
                    </h3>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {edu.startYear} – {edu.endYear}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{edu.grade}</p>
                </div>
              ))}
            </section>

            {/* Achievements & Spoken Languages */}
            <section className="space-y-2">
              <h2 className="font-display text-base font-bold uppercase tracking-wider border-b border-[var(--border-subtle)] pb-1">
                Achievements &amp; Languages
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-secondary)]">
                {personalData.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p className="text-sm text-[var(--text-secondary)] pt-1">
                <strong className="text-[var(--text-primary)]">Spoken Languages:</strong>{" "}
                {personalData.languages.map((l) => `${l.name} (${l.level})`).join(" | ")}
              </p>
            </section>
          </article>
        </Container>
      </div>
    </>
  );
}
