import { useState } from "react";

const STORAGE_KEY = "theme";

function getInitialDark() {
  // index.html applies the saved/system theme before first paint; mirror it here.
  return document.documentElement.getAttribute("data-theme") === "dark";
}

function ThemeToggle() {
  const [dark, setDark] = useState(getInitialDark);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Storage unavailable (private mode) — the toggle still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "999px",
        border: "1px solid var(--border-subtle)",
        backgroundColor: "transparent",
        color: "var(--color-text)",
        cursor: "pointer",
        fontSize: "16px",
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
    </button>
  );
}

export default ThemeToggle;
