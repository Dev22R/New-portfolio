import React from "react";
import { Layers, ArrowRight, Server, Database, ShieldCheck, Cpu } from "lucide-react";

export default function ProjectArchitecture({ project }) {
  if (!project || !project.architecture) return null;

  const { architecture, systemPipeline, panels } = project;

  return (
    <section className="space-y-8">
      {/* Section Subheading */}
      <div className="border-b border-[var(--border-secondary)] pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
          [ 02 // ARCHITECTURAL BLUEPRINT ]
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          Platform Architecture &amp; Data Flow
        </h2>
      </div>

      {/* Visual Multi-Panel Relationship Diagram */}
      <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-6">
        <div>
          <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block mb-1">
            TOPOLOGY // MULTI-PANEL COORDINATION
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            How Dedicated Portals Connect to Unified Backend Services
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans mt-1">
            {architecture.overview}
          </p>
        </div>

        {/* Visual Architecture Diagram Box */}
        <div className="p-4 sm:p-6 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] font-mono text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Panel Sources */}
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block mb-2">
                [ 1. INDEPENDENT PANELS ]
              </span>
              {panels?.map((panel) => (
                <div
                  key={panel.id}
                  className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] flex items-center justify-between"
                >
                  <span className="font-bold text-[var(--text-primary)]">{panel.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                    {panel.badge}
                  </span>
                </div>
              ))}
            </div>

            {/* Arrow Gateway */}
            <div className="lg:col-span-4 p-4 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] text-center space-y-2">
              <span className="text-[10px] uppercase font-bold text-[var(--accent-primary)] block">
                [ 2. UNIFIED API GATEWAY ]
              </span>
              <div className="text-xs font-bold text-[var(--text-primary)]">
                Node.js &amp; Express.js REST API
              </div>
              <div className="text-[11px] text-[var(--text-muted)] border-t border-[var(--border-secondary)] pt-2 space-y-1">
                <div>• JWT Token Verification</div>
                <div>• RBAC / Scoped Route Guards</div>
                <div>• Rate-Limiting &amp; Sanitization</div>
              </div>
            </div>

            {/* Shared Database */}
            <div className="lg:col-span-4 p-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
              <span className="text-[10px] uppercase font-bold text-[var(--highlight-lime-text)] bg-[var(--highlight-lime)] px-1.5 py-0.5">
                3. DATA PERSISTENCE
              </span>
              <div className="text-xs font-bold text-[var(--text-primary)]">
                MongoDB Atlas Cluster
              </div>
              <div className="text-[11px] text-[var(--text-muted)] border-t border-[var(--border-secondary)] pt-2 space-y-1">
                <div>• Compound Shards &amp; Indices</div>
                <div>• Isolated Department/Role Stores</div>
                <div>• Sub-100ms Query Latency</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tier Specification Breakdown */}
        {architecture.layers && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[var(--border-secondary)]">
            {architecture.layers.map((layer, idx) => (
              <div
                key={idx}
                className="p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-2"
              >
                <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-1.5">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    LAYER 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--accent-primary)] font-bold">
                    {layer.layer}
                  </span>
                </div>
                <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                  {layer.details}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
