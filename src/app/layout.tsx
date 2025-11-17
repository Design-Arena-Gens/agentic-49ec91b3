"use client";

import "@/app/styles/globals.css";
import { ReactNode, useEffect, useState } from "react";

type Theme = "light" | "dark";

const themePreferenceKey = "agentic-theme";

function useTheme(): [Theme, (nextTheme: Theme) => void] {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem(themePreferenceKey);
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    window.localStorage.setItem(themePreferenceKey, theme);
  }, [theme]);

  return [theme, setTheme];
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useTheme();

  return (
    <html lang="en">
      <body>
        <header className="app-header">
          <div className="brand">Agentic Welcome</div>
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
        </header>
        <main className="app-main">{children}</main>
        <footer className="app-footer">
          <span role="img" aria-label="robot">
            🤖
          </span>{" "}
          Crafted autonomously.
        </footer>
      </body>
    </html>
  );
}
