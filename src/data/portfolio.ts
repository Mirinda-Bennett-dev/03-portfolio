// Single source of truth for all portfolio content.
// Update text, links, and projects here — the sections render from this file.

export type Project = {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
};

export type NavItem = { id: string; label: string };

export const profile = {
  name: "Mirinda Bennett",
  // Hero headline: the highlighted part is shown in the accent color.
  headline: "Hi, I’m Mirinda. I\u00a0create", // non-breaking space keeps "I create" together
  headlineHighlight: "UI building blocks.",
  role: "UI Engineer & Front-End Developer",
  pitch:
    "I design and build reusable component systems — and the products that use them. React, TypeScript, and a deep love for clean, consistent interfaces.",
  availability: "Open to junior front-end & UI engineering roles",
  email: "mindym.8787@gmail.com",
  github: "https://github.com/Mirinda-Bennett-dev",
};

// Order here is the order of the page and the navigation.
export const navItems: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    id: "design-system",
    title: "Design System",
    summary:
      "A living library of reusable UI components built with design tokens, dark mode, and clean component APIs.",
    highlights: ["Token-driven theming", "Light & dark mode", "Reusable component APIs"],
    stack: ["React", "TypeScript", "Design Tokens"],
    liveUrl: "https://01-design-system.vercel.app",
    repoUrl: "https://github.com/Mirinda-Bennett-dev/01-design-system",
  },
  {
    id: "dashboard",
    title: "Bennett Analytics Dashboard",
    summary:
      "A professional dashboard built entirely on my own design system — navbar, stat cards, team table, and invite form.",
    highlights: ["Built on my design system", "Stat cards & team table", "Invite form"],
    stack: ["React", "TypeScript", "Design System"],
    liveUrl: "https://02-dashboard-nine.vercel.app/",
    repoUrl: "https://github.com/Mirinda-Bennett-dev/02-dashboard",
  },
];

export const skillGroups: { label: string; tone: "violet" | "lime" | "plain"; items: string[] }[] = [
  { label: "Languages & Frameworks", tone: "violet", items: ["React", "TypeScript", "Responsive Layouts"] },
  { label: "Design Systems", tone: "lime", items: ["Design Tokens", "Dark Mode"] },
  { label: "Tooling", tone: "plain", items: ["Vite", "Git & GitHub"] },
];
