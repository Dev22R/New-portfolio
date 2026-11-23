import React from "react";
import PageHeader from "../components/common/PageHeader";
import ExpertiseCard from "../components/ui/ExpertiseCard";
import Button from "../components/common/Button";
import { ArrowRight } from "lucide-react";
import { expertiseCards } from "../data/expertise";

export default function ExpertisePage() {
  return (
    <div className="w-full pb-24">
      <PageHeader
        index="05"
        badge="ENGINEERING CAPABILITIES"
        title="Beyond Just the Frontend"
        subtitle="Demonstrated technical depth across backend architecture, data pipelines, security protocols, and production deployment."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {expertiseCards.map((item, index) => (
            <ExpertiseCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block mb-1">
              [ SYSTEMS INQUIRY ]
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1">
              Have a complex full-stack problem to solve?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] font-sans">
              Let's connect to discuss architecture, scalability, and engineering delivery.
            </p>
          </div>
          <Button
            variant="cobalt"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            to="/contact"
          >
            DISCUSS ARCHITECTURE
          </Button>
        </div>
      </div>
    </div>
  );
}
