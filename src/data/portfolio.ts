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

// shortLabel (optional) replaces label on narrow phones so the header fits.
export type NavItem = { id: string; label: string; shortLabel?: string };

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
  // Public résumé (no phone numbers). Replace the file in /public to update it.
  resume: "/Mirinda-Bennett-Resume.pdf",
};

// Order here is the order of the page and the navigation.
export const navItems: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "playground", label: "Playground", shortLabel: "Play" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const workIntro =
  "Three projects, one idea: build the system, then build with it. Each chapter reuses the pieces from the one before.";

// Playground intro: the linked words point back to the design system chapter.
export const playgroundIntro = {
  before: "This is the ",
  link: { text: "design system from Chapter 01", href: "#design-system" },
  after: ", live. Change any setting: the components stay the same, and only the design tokens change.",
};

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
      alt: "Design system demo page in the Component Kit style, showing a row of labeled color token swatches, primary and secondary buttons, and the start of a cards section.",
    },
    stack: ["React", "TypeScript", "Vite", "Design Tokens"],
    caseStudy: {
      goal: "Give every future project a consistent starting point instead of styling from scratch each time.",
      built:
        "Button, Card, Input, Badge and Theme Toggle components on a token-based theming system, documented and deployed on Vercel.",
      decision:
        "Colors, spacing and type live in CSS custom properties. Dark mode reuses the same token names with new values — “same labels, new paint” — so no component needs its own theme logic.",
      next: "Bring the stat card and data table I built for the dashboard back into the system, so the next product can reuse them too.",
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
      alt: "Bennett Analytics dashboard in the Component Kit style, showing stat cards for active users, revenue and bounce rate with arrow and Good or Watch labels, and a team members table with status badges.",
    },
    stack: ["React", "TypeScript", "My Design System"],
    caseStudy: {
      goal: "Prove the design system holds up in a real product, not just a component gallery.",
      built:
        "A dashboard with a navbar, stat cards, a team table and an invite form, reusing my design system’s components and tokens. It redeploys on Vercel with every push.",
      decision:
        "Meaning never relies on color alone. Trend figures pair an arrow with a “Good” or “Watch” label, and every team status is written out, so the dashboard works for colorblind visitors and screen readers.",
      next: "Make Reports and Settings real pages, and load the figures from live data instead of sample numbers.",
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
      next: "Publish the design system as an installable package, so one token change updates all three projects at once instead of keeping separate copies.",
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
