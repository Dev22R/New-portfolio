import React from "react";
import SectionHeading from "../components/common/SectionHeading";
import ExperienceTimeline from "../components/ui/ExperienceTimeline";
import { experienceData } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Work Experience"
          title="Professional Journey & Engineering Delivery"
          subtitle="Real-world responsibilities building, scaling, and maintaining modern web applications across full development lifecycles."
        />

        <ExperienceTimeline experiences={experienceData} />
      </div>
    </section>
  );
}
