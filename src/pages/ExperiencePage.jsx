import React from "react";
import { Briefcase, GraduationCap, Award, Code2, Languages } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import {
  personalData,
  experienceData,
  educationData,
  skillCategories
} from "../data/portfolio";

export default function ExperiencePage() {
  return (
    <>
      <SeoHead
        title="Experience & Skills — Devendra Mukati"
        description="Work experience at Acore IT Hub and Webseeder Technology, B.Tech (RGPV), and MERN stack technical skills of Devendra Mukati."
        path="/experience"
      />

      <Section animate={false} className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Background &amp; Stack
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
              Experience &amp; Skills
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Production MERN stack experience, education, and the technologies I use across frontend and backend development.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="mb-14">
            <div className="flex items-center gap-2.5 mb-6">
              <Briefcase className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Work Experience
              </h2>
            </div>

            <div className="space-y-6 border-l-2 border-[var(--border-subtle)] pl-5 sm:pl-7">
              {experienceData.map((item) => (
                <Card key={item.id} className="p-6 relative">
                  <span
                    className="absolute -left-[29px] sm:-left-[37px] top-7 w-3 h-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {item.position}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.startDate} – {item.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--accent)] mb-3">
                    {item.organization} · {item.location}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">
                    {item.description}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)] mb-4">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Technical Skills by Category */}
          <div className="mb-14">
            <div className="flex items-center gap-2.5 mb-6">
              <Code2 className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Technical Skills
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillCategories.map((cat) => (
                <Card key={cat.id} className="p-6">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mb-4">
                    {cat.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <Badge key={skill} variant="neutral">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Education, Achievements & Languages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <GraduationCap className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Education
                  </h2>
                </div>
                <div className="space-y-4">
                  {educationData.map((edu) => (
                    <Card key={edu.id} className="p-6 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {edu.startYear} – {edu.endYear}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--accent)] font-medium">
                        {edu.institution}
                      </p>
                      <p className="text-sm font-mono text-[var(--text-secondary)]">
                        {edu.grade}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Languages className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Spoken Languages
                  </h2>
                </div>
                <Card className="p-6">
                  <ul className="space-y-2 text-sm">
                    {personalData.languages.map((lang) => (
                      <li key={lang.name} className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[var(--text-primary)]">{lang.name}</span>
                        <span className="text-[var(--text-muted)]">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Award className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Achievements
                </h2>
              </div>
              <Card className="p-6">
                <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {personalData.achievements.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
