import React from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../common/SocialIcons";
import { personalData } from "../../data/portfolio";
import Container from "../ui/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 text-[var(--text-secondary)] no-print">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-base font-bold text-[var(--text-primary)]">
              {personalData.name}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {personalData.role} · {personalData.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={personalData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personalData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalData.contact.email}`}
              aria-label="Email Devendra Mukati"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[var(--text-muted)]">
          <p>© {currentYear} {personalData.name}. Built with React & Tailwind CSS.</p>
          <p>{personalData.timezone}</p>
        </div>
      </Container>
    </footer>
  );
}
