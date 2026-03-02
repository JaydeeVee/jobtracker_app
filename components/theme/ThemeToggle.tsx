"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

import { setTheme, useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const theme = useTheme();
  const [mounted] = useState(() => false);

  const visualTheme = theme;

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme, mounted]);

  function toggle() {
    const next = visualTheme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={visualTheme === "dark"}
      aria-label={`Switch to ${visualTheme === "dark" ? "light" : "dark"} mode`}
      onClick={toggle}
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border border-border bg-card px-1 transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      <span className="sr-only">Toggle theme</span>

      <motion.span
        aria-hidden="true"
        animate={{
          opacity: visualTheme === "dark" ? 0.55 : 1,
          scale: visualTheme === "dark" ? 0.95 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className="pointer-events-none absolute left-2 text-muted"
      >
        <Sun className="h-3.5 w-3.5" />
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{
          opacity: visualTheme === "dark" ? 1 : 0.55,
          scale: visualTheme === "dark" ? 1 : 0.95,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className="pointer-events-none absolute right-2 text-muted"
      >
        <Moon className="h-3.5 w-3.5" />
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{ x: visualTheme === "dark" ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 700, damping: 40 }}
        className="inline-block h-6 w-6 rounded-full bg-background shadow-sm ring-1 ring-border"
      />
    </button>
  );
}

