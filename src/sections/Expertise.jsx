import React from "react";
import SectionHeading from "../components/common/SectionHeading";
import ExpertiseCard from "../components/ui/ExpertiseCard";
import { expertiseCards } from "../data/expertise";

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Engineering Capabilities"
          title="Beyond Just the Frontend"
          subtitle="Demonstrated technical depth across backend architecture, data pipelines, security protocols, and production deployment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseCards.map((item, index) => (
            <ExpertiseCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
