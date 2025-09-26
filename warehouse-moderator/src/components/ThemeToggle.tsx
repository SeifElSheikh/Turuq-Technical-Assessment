// src/components/ThemeToggle.tsx
"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  // Initialize from localStorage or system preference (runs once)
  useEffect(() => {
    const saved = localStorage.getItem("theme"); // "dark" | "light" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;

    const b = document.body;
    b.classList.remove("light", "dark");
    b.classList.add(isDark ? "dark" : "light");
    setDark(isDark);
  }, []);

  // Apply on change
  useEffect(() => {
    if (dark === null) return;
    const b = document.body;
    b.classList.remove("light", "dark");
    b.classList.add(dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Avoid rendering the switch until we know the current mode (prevents flicker)
  if (dark === null) return null;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={() => setDark(!dark)}
      className={[
        "relative inline-flex h-8 w-16 items-center rounded-full transition-colors",
        dark ? "bg-gray-600" : "bg-gray-300",
        "shadow-inner cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:ring-offset-2",
      ].join(" ")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      <span className="absolute left-1 text-base select-none">🌙</span>
      <span className="absolute right-1 text-base select-none">☀️</span>
      <span
        className={[
          "pointer-events-none inline-block h-7 w-7 rounded-full bg-white shadow transition-transform",
          dark ? "translate-x-8" : "translate-x-1",
        ].join(" ")}
      />
    </button>
  );
}
