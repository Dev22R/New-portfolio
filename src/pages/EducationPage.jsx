import React from "react";
import PageHeader from "../components/common/PageHeader";
import EducationTimeline from "../components/ui/EducationTimeline";
import Button from "../components/common/Button";
import { ArrowRight } from "lucide-react";
import { educationData } from "../data/education";

export default function EducationPage() {
  return (
    <div className="w-full pb-24">
      <PageHeader
        index="06"
        badge="ACADEMIA"
        title="Academic Foundation & CS Theory"
        subtitle="Theoretical computer science principles, software engineering methodologies, and problem-solving fundamentals."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <EducationTimeline educationList={educationData} />

        <div className="mt-16 p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block mb-1">
              [ CONTINUOUS PROGRESSION ]
            </span>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
              Continuous Learning & Engineering Growth
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] font-sans">
              Applying foundational computer science to modern distributed systems and cloud applications.
            </p>
          </div>
          <Button
            variant="cobalt"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            to="/skills"
          >
            TECHNICAL MATRIX
          </Button>
        </div>
      </div>
    </div>
  );
}
