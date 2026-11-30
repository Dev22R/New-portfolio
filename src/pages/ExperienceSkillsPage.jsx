import React from "react";
import { Briefcase, GraduationCap, Award, CheckCircle2 } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import {
  experienceData,
  educationData,
  certificationsData,
  skillCategories
} from "../data/portfolio";

export default function ExperienceSkillsPage() {
  return (
    <>
      <SeoHead
        title="Experience & Skills — Devendra Mukati"
        description="Experience timeline, education, and MERN stack technical skills of Devendra Mukati across Frontend, Backend, Database, and Tools."
        path="/experience"
      />

      <Section animate={false} className="pt-10 sm:pt-14 pb-16">
        <Container>
          <div className="max-w-3xl mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
              Experience &amp; Skills
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              Background, Education &amp; Technical Stack
            </h1>
            <p className="text-base text-[var(--text-secondary)]">
              Practical experience building full-stack MERN applications alongside the tools and technologies I use day to day.
            </p>
          </div>

          {/* Skills Grouped by Category */}
          <div className="mb-16">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-6">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((category) => (
                <Card key={category.id} className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">
                      {category.description}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <Badge variant="neutral">{skill}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="mb-16">
            <div className="flex items-center gap-2.5 mb-6">
              <Briefcase className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Experience
              </h2>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-subtle)] space-y-8">
              {experienceData.map((exp) => (
                <div key={exp.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3.5 w-3.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
                  />
                  <Card className="p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                          {exp.position}
                        </h3>
                        <p className="text-sm font-medium text-[var(--accent)]">
                          {exp.organization}
                        </p>
                      </div>
                      <div className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                        {exp.startDate} – {exp.endDate} · {exp.location}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge variant="neutral" className="text-[11px]">
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Education
                </h2>
              </div>
              {educationData.map((edu) => (
                <Card key={edu.id} className="p-6 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {edu.startYear} – {edu.endYear}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {edu.institution} · {edu.location}
                  </p>
                  {edu.grade && (
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      Score: {edu.grade}
                    </p>
                  )}
                  <div className="pt-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Relevant Coursework
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <li key={course}>
                          <Badge variant="neutral" className="text-[11px]">
                            {course}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Certifications
                </h2>
              </div>
              {certificationsData.map((cert) => (
                <Card key={cert.id} className="p-6 space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {cert.issuer} · <span className="font-mono text-xs">{cert.year}</span>
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
