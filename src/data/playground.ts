// Options for the Playground section. Each choice is just a set of design-token values:
// the preview's components never change, only the tokens they read.
// Every color pair below was checked for WCAG AA (4.5:1) in both modes.

export type Mode = "light" | "dark";

type Paint = { primary: string; onPrimary: string; soft: string };

export type PaintOption = {
  id: string;
  label: string;
  light: Paint;
  dark: Paint;
};

export type ShapeOption = { id: string; label: string; radiusSm: string; radiusMd: string };
export type ShadowOption = { id: string; label: string; offset: number };

// Neutral colors per mode (mirrors styles/tokens.css).
export const modeColors: Record<Mode, Record<string, string>> = {
  light: {
    "--color-bg": "#fffdf7",
    "--color-surface": "#ffffff",
    "--color-text": "#17131f",
    "--color-text-muted": "#574f66",
    "--color-border": "#17131f",
    "--color-accent": "#c6f432",
    "--color-on-accent": "#17131f",
    "--color-positive": "#15803d",
  },
  dark: {
    "--color-bg": "#15121c",
    "--color-surface": "#221d2e",
    "--color-text": "#f5f3ff",
    "--color-text-muted": "#b8afcb",
    "--color-border": "#f5f3ff",
    "--color-accent": "#c6f432",
    "--color-on-accent": "#17131f",
    "--color-positive": "#4ade80",
  },
};

export const paints: PaintOption[] = [
  {
    id: "violet",
    label: "Violet",
    light: { primary: "#6d28d9", onPrimary: "#ffffff", soft: "#ede6ff" },
    dark: { primary: "#c4b5fd", onPrimary: "#15121c", soft: "#2e2540" },
  },
  {
    id: "ocean",
    label: "Ocean",
    light: { primary: "#0e7490", onPrimary: "#ffffff", soft: "#d5f5fb" },
    dark: { primary: "#67e8f9", onPrimary: "#15121c", soft: "#123a44" },
  },
  {
    id: "tomato",
    label: "Tomato",
    light: { primary: "#c2410c", onPrimary: "#ffffff", soft: "#ffe8d6" },
    dark: { primary: "#fdba74", onPrimary: "#15121c", soft: "#3d2516" },
  },
  {
    id: "forest",
    label: "Forest",
    light: { primary: "#15803d", onPrimary: "#ffffff", soft: "#dcfce7" },
    dark: { primary: "#86efac", onPrimary: "#15121c", soft: "#163a24" },
  },
];

export const shapes: ShapeOption[] = [
  { id: "sharp", label: "Sharp", radiusSm: "2px", radiusMd: "4px" },
  { id: "soft", label: "Soft", radiusSm: "10px", radiusMd: "14px" },
  { id: "round", label: "Round", radiusSm: "18px", radiusMd: "26px" },
];

export const shadows: ShadowOption[] = [
  { id: "none", label: "Flat", offset: 0 },
  { id: "pop", label: "Pop", offset: 3 },
  { id: "deep", label: "Deep", offset: 6 },
];

// The site's own look: what "Reset" returns to.
export const playgroundDefaults = { paint: "violet", shape: "soft", shadow: "pop" };
