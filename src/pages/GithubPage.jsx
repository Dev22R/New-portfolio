import React from "react";
import {
  ExternalLink,
  GitCommit,
  FolderGit2,
  Star,
  GitBranch
} from "lucide-react";
import { GithubIcon } from "../components/common/SocialIcons";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import { githubData } from "../data/github";

export default function GithubPage() {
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
    0: "bg-[var(--bg-card)] border-[var(--border-secondary)]",
    1: "bg-[var(--border-secondary)] border-[var(--border-primary)]/30",
    2: "bg-[var(--accent-primary)]/40 border-[var(--accent-primary)]",
    3: "bg-[var(--accent-primary)] border-[var(--border-primary)]"
  };

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="07"
        badge="OPEN SOURCE"
        title="GitHub Activity & Repositories"
        subtitle="Clean codebase management, structured repositories, and continuous code commits on GitHub."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Profile Activity Banner */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-[var(--border-secondary)]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[var(--text-primary)] text-[var(--text-inverse)] flex items-center justify-center font-bold">
                <GithubIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    @{githubData.username}
                  </h3>
                  <span className="font-mono text-[10px] bg-[var(--highlight-lime)] text-[var(--highlight-lime-text)] px-2 py-0.5 border border-[var(--border-primary)] font-semibold">
                    ACTIVE
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 font-sans max-w-lg">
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
              OPEN GITHUB
            </Button>
          </div>

          {/* Activity Matrix visualization */}
          <div className="mb-6">
            <div className="flex items-center justify-between gap-2 mb-3 font-mono text-xs">
              <span className="text-[var(--text-primary)] font-bold flex items-center gap-1.5">
                <GitCommit className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                COMMIT FREQUENCY MAP
              </span>
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <span>LESS</span>
                <span className="w-3 h-3 rounded-none bg-[var(--bg-card)] border border-[var(--border-secondary)]" />
                <span className="w-3 h-3 rounded-none bg-[var(--border-secondary)] border border-[var(--border-primary)]/30" />
                <span className="w-3 h-3 rounded-none bg-[var(--accent-primary)]/40 border border-[var(--accent-primary)]" />
                <span className="w-3 h-3 rounded-none bg-[var(--accent-primary)] border border-[var(--border-primary)]" />
                <span>MORE</span>
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] overflow-x-auto scrollbar-none">
              <div className="inline-flex gap-1.5">
                {Array.from({ length: weeks }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {Array.from({ length: 7 }).map((_, dIdx) => {
                      const intensity = getCommitIntensity(wIdx, dIdx);
                      return (
                        <div
                          key={dIdx}
                          className={`w-3.5 h-3.5 border transition-colors ${intensityClasses[intensity]}`}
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
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] mb-2">
              <span className="font-bold text-[var(--text-primary)]">PRIMARY STACK DISTRIBUTION:</span>
              <span>JAVASCRIPT // REACT // NODE</span>
            </div>
            <div className="h-3 overflow-hidden flex border border-[var(--border-primary)]">
              {githubData.stats.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color === "#38bdf8" ? "var(--accent-primary)" : lang.color
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-[var(--text-primary)]">
              {githubData.stats.languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 border border-[var(--border-primary)]"
                    style={{ backgroundColor: lang.color === "#38bdf8" ? "var(--accent-primary)" : lang.color }}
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
          {githubData.featuredRepos.map((repo) => (
            <div
              key={repo.name}
              className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 shadow-[var(--shadow-offset)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-secondary)] pb-2 mb-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-[var(--accent-primary)]" />
                    <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {repo.name}
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] px-1.5 py-0.5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                    PUBLIC
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4 font-sans">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4 font-mono text-[11px]">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-[var(--text-primary)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-secondary)] flex items-center justify-between text-xs font-mono text-[var(--text-primary)]">
                <div className="flex items-center gap-4">
                  <span>{repo.language}</span>
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <Star className="w-3.5 h-3.5" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <GitBranch className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] flex items-center gap-1"
                >
                  <span>SOURCE [→]</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
