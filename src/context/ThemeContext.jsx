import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext({
  theme: "light",
  mode: "system",
  setMode: () => {},
  toggleTheme: () => {}
});

const STORAGE_KEY = "portfolio_theme";

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        return saved;
      }
    } catch (e) {
      // ignore localStorage errors
    }
    return "system";
  });

  const [resolvedTheme, setResolvedTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
      if (typeof window !== "undefined" && window.matchMedia) {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
    } catch (e) {}
    return "light";
  });

  // Calculate resolved theme whenever mode changes or system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const computeTheme = (selectedMode) => {
      if (selectedMode === "dark") return "dark";
      if (selectedMode === "light") return "light";
      return mediaQuery.matches ? "dark" : "light";
    };

    const newResolved = computeTheme(mode);
    setResolvedTheme(newResolved);

    // Apply attributes to DOM
    document.documentElement.setAttribute("data-theme", newResolved);
    if (newResolved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Update meta theme-color for mobile browser address bar
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", newResolved === "dark" ? "#07090e" : "#F4F2EC");
    }

    const handleChange = (e) => {
      if (mode === "system") {
        const updated = e.matches ? "dark" : "light";
        setResolvedTheme(updated);
        document.documentElement.setAttribute("data-theme", updated);
        if (updated === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        if (metaThemeColor) {
          metaThemeColor.setAttribute("content", updated === "dark" ? "#07090e" : "#F4F2EC");
        }
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [mode]);

  const setMode = (newMode) => {
    setModeState(newMode);
    try {
      localStorage.setItem(STORAGE_KEY, newMode);
    } catch (e) {}
  };

  const toggleTheme = () => {
    // Quick toggle between light and dark
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setMode(next);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: resolvedTheme,
        mode,
        setMode,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
