import React from "react";
import { ArrowLeft, FolderKanban } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found — Devendra Mukati"
        description="The page you are looking for does not exist."
        path="/404"
      />

      <Section animate={false} className="py-20 sm:py-28">
        <Container narrow className="text-center space-y-5">
          <p className="font-mono text-sm font-bold text-[var(--accent)]">404</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Page Not Found
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-md mx-auto">
            The page you requested does not exist or may have been moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button to="/" variant="primary" icon={ArrowLeft}>
              Back to Home
            </Button>
            <Button to="/projects" variant="outline" icon={FolderKanban}>
              View Projects
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
