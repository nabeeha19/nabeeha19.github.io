"use client";

import { useEffect, useState } from "react";
import { applyTheme, currentTheme } from "./theme";

// Day and night. The head script in layout.jsx sets data-theme before first
// paint (from a saved choice, else the system setting). This button switches
// to the other one and saves it; the colours crossfade.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => applyTheme(dark ? "light" : "dark", { save: true })}
      aria-pressed={theme ? dark : undefined}
      aria-label="Night sky"
      title={dark ? "Switch to day" : "Switch to night"}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <g className="theme-toggle-sun">
          <circle cx="12" cy="12" r="4.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.6" x2="12" y2="5" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
        <path className="theme-toggle-moon" d="M15.6 3.8a8.4 8.4 0 1 0 4.6 12.6A7 7 0 0 1 15.6 3.8z" />
      </svg>
    </button>
  );
}
