import React from "react";
import { MapPin, Briefcase, Mail, FileText, User } from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { personalData } from "../data/portfolio";

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About — Devendra Mukati"
        description="Learn about Devendra Mukati, a Full Stack Developer (MERN) based in Indore, India building web applications and REST APIs."
        path="/about"
      />

      <Section animate={false} className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl mb-10 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              About Me
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
              Building practical MERN applications end to end.
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Bio & Goals */}
            <div className="lg:col-span-7 space-y-6">
              <Card className="p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Background
                </h2>
                <div className="space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
                  {personalData.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </Card>

              <Card className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    What I Am Looking For
                  </h2>
                </div>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {personalData.lookingFor}
                </p>
                <div className="pt-3 flex flex-wrap gap-3">
                  <Button to="/contact" variant="primary" size="md" icon={Mail}>
                    Contact Me
                  </Button>
                  <Button
                    to="/resume"
                    variant="outline"
                    size="md"
                    icon={FileText}
                  >
                    View Resume
                  </Button>
                </div>
              </Card>
            </div>

            {/* Profile Photo / Quick Facts */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6">
                <div className="aspect-[4/3] rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-center overflow-hidden mb-5">
                  {personalData.photoUrl ? (
                    <img
                      src={personalData.photoUrl}
                      alt={personalData.photoAlt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-center px-4">
                      <div className="w-16 h-16 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center">
                        <User className="w-7 h-7 text-[var(--text-muted)]" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        [ADD: Profile Photo]
                      </span>
                    </div>
                  )}
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                    <dt className="text-[var(--text-muted)]">Role</dt>
                    <dd className="font-medium text-[var(--text-primary)]">{personalData.role}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                    <dt className="text-[var(--text-muted)] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)]">{personalData.location}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <dt className="text-[var(--text-muted)]">Availability</dt>
                    <dd>
                      <Badge variant="status">Open to Opportunities</Badge>
                    </dd>
                  </div>
                </dl>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
