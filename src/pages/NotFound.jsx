import React from "react";
import { Link } from "react-router-dom";
import { Home as HomeIcon, ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-8 text-center space-y-6 shadow-[var(--shadow-offset)]">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--text-primary)] text-[var(--text-inverse)] font-mono text-2xl font-bold">
          404
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-[var(--accent-primary)] font-bold block uppercase tracking-widest">
            [ ERROR // ROUTE_NOT_FOUND ]
          </span>
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Page Does Not Exist
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
            The page or route you are looking for has been moved or does not exist in the architecture registry.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="cobalt"
            size="md"
            icon={HomeIcon}
            to="/"
          >
            RETURN HOME
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={ArrowLeft}
            to="/projects"
          >
            EXPLORE ARCHIVE
          </Button>
        </div>
      </div>
    </div>
  );
}
