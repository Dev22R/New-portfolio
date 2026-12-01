import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { LinkedinIcon } from "../components/common/SocialIcons";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import ProjectCard from "../components/ui/ProjectCard";
import { personalData, projectsData, skillCategories, siteConfig } from "../data/portfolio";
import { fetchPortfolioStatus } from "../store/slices/statusSlice";

export default function Home() {
  const dispatch = useDispatch();
  const { currentCompany, currentRole, openToWork, openToWorkText, fetched, loading } =
    useSelector((state) => state.status);

  useEffect(() => {
    if (!fetched && !loading && siteConfig.apiUrl) {
      dispatch(fetchPortfolioStatus());
    }
  }, [dispatch, fetched, loading]);

  const roleSummary =
    currentRole && currentCompany
      ? `${currentRole} @ ${currentCompany}`
      : currentRole || currentCompany || "";

  const statusText = openToWork
    ? currentRole && currentCompany && !openToWorkText.includes(currentCompany)
      ? `${currentRole} @ ${currentCompany} · ${openToWorkText}`
      : openToWorkText || personalData.status
    : roleSummary;

  return (
    <>
      <SeoHead
        title="Devendra Mukati — Full Stack Developer (MERN)"
        description="Full Stack Developer (MERN) in Indore, India building web applications, REST APIs, and role-based dashboards with MongoDB, Express, React, and Node.js."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-grid-subtle">
        <div className="pointer-events-none absolute inset-0 bg-grain" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl"
          aria-hidden="true"
        />

        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            {/* Status & Location */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
              {openToWork ? (
                <div className="inline-flex items-start sm:items-center gap-2.5 px-3.5 py-2 rounded-xl sm:rounded-full border border-[var(--status-border)] bg-[var(--status-bg)] text-[var(--status-fg)] shadow-sm max-w-full">
                  <span
                    className="relative flex h-2.5 w-2.5 shrink-0 mt-1 sm:mt-0"
                    aria-hidden="true"
                  >
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-60" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-current" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium leading-snug break-words">
                    {statusText}
                  </span>
                </div>
              ) : roleSummary ? (
                <div className="inline-flex items-start sm:items-center gap-2 px-3.5 py-2 rounded-xl sm:rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-sm max-w-full">
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--accent)] shrink-0 mt-1.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[13px] font-medium leading-snug break-words">
                    {roleSummary}
                  </span>
                </div>
              ) : null}

              <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{personalData.location}</span>
              </div>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <p className="font-mono text-sm font-medium text-[var(--accent)]">
                {personalData.role}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
                {personalData.name}
              </h1>
              <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {personalData.valueProposition}
              </p>
            </div>

            {/* 2 Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                to="/projects"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
              >
                View Projects
              </Button>
              <Button
                to="/resume"
                variant="outline"
                size="lg"
                icon={FileText}
              >
                View Resume
              </Button>
            </div>

            {/* Core Stack Strip */}
            <div className="pt-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {personalData.coreStack.map((tech) => (
                  <Badge key={tech} variant="neutral">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--border-subtle)]">
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors min-h-[44px]"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalData.contact.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors min-h-[44px]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{personalData.contact.email}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <Section className="border-b border-[var(--border-subtle)]">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
                Selected Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Projects I Have Built
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Technical Skills Overview */}
      <Section className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/35">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
                Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Skills &amp; Technologies
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              <span>Experience &amp; full stack</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skillCategories.map((category) => (
              <Card key={category.id} className="p-6">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1.5">
                  {category.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] mb-4">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact CTA */}
      <Section>
        <Container narrow className="text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Looking for a Full Stack MERN Developer?
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-xl mx-auto">
            {personalData.lookingFor}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              icon={Mail}
            >
              Get in Touch
            </Button>
            <Button
              to="/resume"
              variant="secondary"
              size="lg"
              icon={FileText}
            >
              View Resume
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
