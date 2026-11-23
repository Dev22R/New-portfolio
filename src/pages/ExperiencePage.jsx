import React from "react";
import { useOutletContext } from "react-router-dom";
import { FileDown, ArrowRight } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import ExperienceTimeline from "../components/ui/ExperienceTimeline";
import Button from "../components/common/Button";
import { experienceData } from "../data/experience";

export default function ExperiencePage() {
  const { onOpenResume } = useOutletContext();

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="03"
        badge="CHRONOLOGY"
        title="Professional Journey & Engineering Delivery"
        subtitle="Real-world responsibilities building, scaling, and maintaining modern web applications across full development lifecycles."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <ExperienceTimeline experiences={experienceData} />

        {/* Actions Footer */}
        <div className="mt-16 p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
              [ VERIFICATION // RECORDS ]
            </span>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
              Looking for complete employment history?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] font-sans">
              Download or view my complete formatted curriculum vitae.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              variant="cobalt"
              size="sm"
              icon={FileDown}
              onClick={onOpenResume}
              className="flex-1 sm:flex-initial"
            >
              DOWNLOAD CV
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              to="/projects"
              className="flex-1 sm:flex-initial"
            >
              EXPLORE WORK
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
