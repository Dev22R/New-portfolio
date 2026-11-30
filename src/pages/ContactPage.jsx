import React from "react";
import { Mail, Phone, MapPin, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/common/SocialIcons";
import SeoHead from "../components/common/SeoHead";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ContactForm from "../components/ui/ContactForm";
import { personalData } from "../data/portfolio";

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact — Devendra Mukati"
        description="Contact Devendra Mukati for Full Stack MERN Developer roles, internships, or freelance web application projects."
        path="/contact"
      />

      <Section animate={false} className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl mb-10 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Get in Touch
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
              Contact
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              {personalData.lookingFor}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Direct Channels
                </h2>

                <div className="space-y-4 text-sm">
                  <a
                    href={`mailto:${personalData.contact.email}`}
                    className="flex items-start gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-[var(--text-primary)]">Email</span>
                      <span className="break-all">{personalData.contact.email}</span>
                    </div>
                  </a>

                  <a
                    href={`tel:+91${personalData.contact.phone}`}
                    className="flex items-start gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-[var(--text-primary)]">Phone</span>
                      <span>+91 {personalData.contact.phone}</span>
                    </div>
                  </a>

                  <a
                    href={personalData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <LinkedinIcon className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]">
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="block text-[var(--text-muted)]">Connect professionally</span>
                    </div>
                  </a>

                  <a
                    href={personalData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <GithubIcon className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]">
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="block text-[var(--text-muted)]">@Dev22R</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 text-[var(--text-secondary)]">
                    <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-[var(--text-primary)]">Location</span>
                      <span>
                        {personalData.location} · {personalData.timezone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row gap-3">
                  <Button
                    to="/resume"
                    variant="outline"
                    size="md"
                    icon={FileText}
                    className="w-full justify-center"
                  >
                    View Resume
                  </Button>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
