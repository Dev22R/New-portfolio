import React from "react";
import SectionHeading from "../components/common/SectionHeading";
import EducationTimeline from "../components/ui/EducationTimeline";
import { educationData } from "../data/education";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 overflow-hidden bg-slate-950/40">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Education & Fundamentals"
          title="Academic Foundation"
          subtitle="Theoretical computer science principles, software engineering methodologies, and problem-solving fundamentals."
        />

        <EducationTimeline educationList={educationData} />
      </div>
    </section>
  );
}
