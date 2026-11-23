import React from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  Star,
  ExternalLink,
  GitCommit,
  FolderGit2,
  Terminal
} from "lucide-react";
import { GithubIcon } from "../components/common/SocialIcons";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";
import { githubData } from "../data/github";

export default function GithubActivity() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weeks = 20;

  const getCommitIntensity = (w, d) => {
    const val = (w * 3 + d * 7 + (w % 4) * 2) % 10;
    if (val === 0 || (d === 0 && w % 3 !== 0)) return 0;
    if (val < 4) return 1;
    if (val < 7) return 2;
    return 3;
  };

  const intensityClasses = {
    0: "bg-slate-900 border-slate-800/60",
    1: "bg-emerald-950/60 border-emerald-900/60",
    2: "bg-emerald-700/60 border-emerald-600/60",
    3: "bg-emerald-400 border-emerald-300"
  };

  return (
    <section id="github" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-slate-800/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Open Source & Activity"
          title="Development Activity & Repositories"
          subtitle="Clean codebase management, structured repositories, and continuous code commits on GitHub."
        />

        {/* Profile Activity Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-white shadow-inner">
                <GithubIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">
                    @{githubData.username}
                  </h3>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    Active Committer
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-lg">
                  {githubData.bio}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              icon={ExternalLink}
              href={githubData.profileUrl}
              target="_blank"
            >
              View GitHub Profile
            </Button>
          </div>

          {/* Activity Matrix visualization */}
          <div className="mb-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono text-slate-400 font-semibold flex items-center gap-1.5">
                <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
                Commit Stream Visualizer
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-slate-800" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-950 border border-emerald-900" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700 border border-emerald-600" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 border border-emerald-300" />
                <span>More</span>
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 overflow-x-auto scrollbar-none">
              <div className="inline-flex gap-1.5">
                {Array.from({ length: weeks }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {Array.from({ length: 7 }).map((_, dIdx) => {
                      const intensity = getCommitIntensity(wIdx, dIdx);
                      return (
                        <div
                          key={dIdx}
                          className={`w-3.5 h-3.5 rounded-sm border transition-colors ${intensityClasses[intensity]}`}
                          title={`Week ${wIdx + 1}, Day ${days[dIdx]}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Languages breakdown bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>Stack Distribution</span>
              <span>Primary: JavaScript & React Ecosystem</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden flex bg-slate-950 border border-slate-800">
              {githubData.stats.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-slate-400">
              {githubData.stats.languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span>
                    {lang.name} ({lang.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {githubData.featuredRepos.map((repo, idx) => (
            <div
              key={repo.name}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700/80 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-sky-400" />
                    <h4 className="text-base font-bold text-white hover:text-sky-300 transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                    Public
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950 border border-slate-800 text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    {repo.language}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-slate-500" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitBranch className="w-3.5 h-3.5 text-slate-500" />
                    {repo.forks}
                  </span>
                </div>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <span>Explore</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
