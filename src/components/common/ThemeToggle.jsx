import React from "react";
import { Sun, Moon, Laptop } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle({ className = "", compact = false }) {
  const { mode, theme, setMode } = useTheme();

  const options = [
    { id: "light", label: "Light", icon: Sun },
    { id: "system", label: "System", icon: Laptop },
    { id: "dark", label: "Dark", icon: Moon }
  ];

  return (
    <div
      role="group"
      aria-label="Theme mode switcher"
      className={`inline-flex items-center p-1 rounded-none border border-[var(--border-secondary)] bg-[var(--bg-card)] transition-colors ${className}`}
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = mode === opt.id;

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setMode(opt.id)}
            aria-label={`Switch to ${opt.label} theme`}
            aria-pressed={isActive}
            title={`${opt.label} theme (${isActive ? "active" : "inactive"})`}
            className={`p-1.5 sm:px-2 sm:py-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider transition-all duration-150 cursor-pointer select-none ${
              isActive
                ? "bg-[var(--text-primary)] text-[var(--bg-primary)] font-bold shadow-[1px_1px_0px_var(--border-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-stone)]/30"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {!compact && <span className="hidden sm:inline">{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
