// Single source of truth for all portfolio content.
// Update text, links, and projects here — the sections render from this file.

import dashboardShot from "../assets/projects/dashboard.jpg";
import designSystemShot from "../assets/projects/design-system.jpg";
import portfolioShot from "../assets/projects/portfolio.jpg";

export type CaseStudy = {
  goal: string;
  built: string;
  decision: string;
  next: string;
};

export type Project = {
  id: string;
  number: string;
  chapter: string;
  title: string;
  summary: string;
  image: { src: string; alt: string };
  stack: string[];
  caseStudy: CaseStudy;
  liveUrl: string;
  repoUrl: string;
};

export type NavItem = { id: string; label: string };

export const profile = {
  name: "Mirinda Bennett",
  // Hero headline: the highlighted part is shown in the accent color.
  headline: "Hi, I’m Mirinda. I create", // non-breaking space keeps "I create" together
  headlineHighlight: "UI building blocks.",
  role: "UI Engineer & Front-End Developer",
  pitch:
    "I design and build reusable component systems — and the products that use them. React, TypeScript, and a deep love for clean, consistent interfaces.",
  availability: "Open to junior front-end & UI roles · remote or local",
  location: "Adel, Georgia",
  email: "mindym.8787@gmail.com",
  github: "https://github.com/Mirinda-Bennett-dev",
  linkedin: "https://www.linkedin.com/in/mirinda-bennett-ab2334289/",
};

// Order here is the order of the page and the navigation.
export const navItems: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const workIntro =
  "Three projects, one idea: build the system, then build with it. Each chapter reuses the pieces from the one before.";

export const projects: Project[] = [
  {
    id: "design-system",
    number: "01",
    chapter: "The foundation",
    title: "Design System",
    summary:
      "A living library of reusable UI components built with design tokens, dark mode, and clean component APIs.",
    image: {
      src: designSystemShot,
      alt: "Design system demo page showing primary and secondary buttons, two cards, labeled email and company inputs, and Stable, Beta and New badges.",
    },
    stack: ["React", "TypeScript", "Vite", "Design Tokens"],
    caseStudy: {
      goal: "Give every future project a consistent starting point instead of styling from scratch each time.",
      built:
        "Button, Card, Input, Badge and Theme Toggle components on a token-based theming system, documented and deployed on Vercel.",
      decision:
        "Colors, spacing and type live in CSS custom properties. Dark mode reuses the same token names with new values — “same labels, new paint” — so no component needs its own theme logic.",
      next: "Publish the system as an installable package, so projects that use it update automatically instead of keeping their own copies.",
    },
    liveUrl: "https://01-design-system.vercel.app",
    repoUrl: "https://github.com/Mirinda-Bennett-dev/01-design-system",
  },
  {
    id: "dashboard",
    number: "02",
    chapter: "Putting it to work",
    title: "Bennett Analytics Dashboard",
    summary:
      "A professional dashboard built on my own design system — navbar, stat cards, team table, and invite form.",
    image: {
      src: dashboardShot,
      alt: "Bennett Analytics dashboard showing three stat cards for active users, revenue and bounce rate, a team members table with status badges, and an invite form.",
    },
    stack: ["React", "TypeScript", "My Design System"],
    caseStudy: {
      goal: "Prove the design system holds up in a real product, not just a component gallery.",
      built:
        "A dashboard with a navbar, stat cards, a team table and an invite form, reusing my design system’s components and tokens. It redeploys on Vercel with every push.",
      decision:
        "New pieces like the stat cards and team table are built on the system’s existing tokens for surfaces, spacing and text, so the product stays consistent with the system.",
      next: "The trend figures show good and bad news with green and red alone. I’d move those colors into tokens and add up and down arrows, so the meaning doesn’t depend on color.",
    },
    liveUrl: "https://02-dashboard-nine.vercel.app/",
    repoUrl: "https://github.com/Mirinda-Bennett-dev/02-dashboard",
  },
  {
    id: "portfolio",
    number: "03",
    chapter: "Proof, again",
    title: "This Portfolio",
    summary:
      "The hub that connects my work — designed so visitors find what matters quickly, in light or dark.",
    image: {
      src: portfolioShot,
      alt: "This portfolio’s home page in its Component Kit style: a floating navigation bar, a lime availability badge and the headline “Hi, I’m Mirinda. I create UI building blocks.”",
    },
    stack: ["React", "TypeScript", "Vite", "Design Tokens", "Accessibility"],
    caseStudy: {
      goal: "Connect my projects in one place and make the most important information easy to find.",
      built:
        "Section navigation that highlights where you are, a token-based light and dark theme that remembers your choice, and the playful Component Kit look.",
      decision:
        "Accessibility built in from the start, not added later: AA color contrast in both themes, 44px touch targets, visible keyboard focus and reduced-motion support, checked with automated testing.",
      next: "Carry the Component Kit tokens back into the design system and dashboard, so all three projects share one look.",
    },
    liveUrl: "https://03-portfolio-three.vercel.app/",
    repoUrl: "https://github.com/Mirinda-Bennett-dev/03-portfolio",
  },
];

export const about = {
  paragraphs: [
    "I’m a UI engineer and front-end developer with a graphic design degree, currently earning my B.S. in Computer Science. I build from the foundation up: design tokens and reusable components first, then real products made from them.",
    "Before code, I spent 15+ years in manufacturing leadership, quality control and running my own business. That’s where I learned to hold a high bar for consistency and detail — which is exactly what a design system is for.",
    "Based in Adel, Georgia, and open to junior front-end and UI engineering roles, remote or local.",
  ],
  toolkit: [
    "TypeScript",
    "JavaScript (ES6+)",
    "React",
    "Vite",
    "HTML & CSS",
    "Design Tokens",
    "Light/Dark Theming",
    "Responsive Layouts",
    "Accessibility",
    "Git & GitHub",
    "Vercel",
  ],
};
