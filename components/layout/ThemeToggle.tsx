"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = { light: "dark", dark: "system", system: "light" } as const;
  const icon = { light: <Sun size={18} />, dark: <Moon size={18} />, system: <Monitor size={18} /> };

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(next[theme])}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted"
    >
      {icon[theme]}
    </button>
  );
}
