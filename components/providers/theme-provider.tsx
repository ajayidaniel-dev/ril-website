"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

type Theme = "light";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useMemo(
    () => ({
      theme: "light" as Theme,
      toggle: () => {
        // Dark mode is intentionally disabled for this project.
      },
    }),
    [],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeToggle(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeToggle must be used within ThemeProvider");
  }
  return ctx;
}
