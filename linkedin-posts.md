# LinkedIn Posts — drafted from the portfolio

Five posts, each built from what's actually in the portfolio. They're written to be posted about a week apart, in this order. Each has a suggested image from `src/assets/projects/`.

---

## Post 1 — The launch (portfolio overview)

**Image:** `portfolio.jpg`

I built three projects around one idea: build the system first, then build with it.

01 — A design system. Buttons, cards, inputs, badges and a theme toggle, all running on design tokens with light and dark mode.

02 — An analytics dashboard made from that design system. If the components didn't hold up in a real product, I wanted to find out.

03 — My portfolio, made from the same pieces again.

Each project reuses the work from the one before it. That's the part I enjoy most about front-end work: making something once, making it well, and then using it everywhere.

Each project has a short case study covering the goal, what I built, one decision I'd defend, and what I'd do next.

👉 https://03-portfolio-three.vercel.app/

I'm open to front-end and UI work, remote or local. If your team or product needs consistent, accessible interfaces, I'd love to talk.

#FrontendDevelopment #React #TypeScript #DesignSystems #UIEngineering

---

## Post 2 — "Same labels, new paint" (design system)

**Image:** `design-system.jpg`

How do you add dark mode without rewriting every component?

When I built my design system, I made one rule: components never pick their own colors. They only use tokens like `--color-surface`, `--color-text` and `--color-accent`.

Dark mode then becomes simple. Same labels, new paint.

The token names stay the same and only their values change. A button doesn't know or care which theme it's in, so there's no theme logic inside any component.

That one decision paid off twice:
✅ Adding dark mode took one block of CSS, not a refactor
✅ My dashboard and portfolio got both themes for free, because they're built from the same tokens

If you're starting a new project, set up the tokens before you write the first component. Your future self will thank you.

Live demo: https://01-design-system.vercel.app
Code: https://github.com/Mirinda-Bennett-dev/01-design-system

#DesignSystems #CSS #DarkMode #FrontendDevelopment #React

---

## Post 3 — Don't let color do all the work (dashboard)

**Image:** `dashboard.jpg`

A red number on a dashboard means "bad," right?

Not if you can't see red.

About 1 in 12 men has some form of color vision deficiency. Screen readers don't announce colors either. So when I built my analytics dashboard, I set one rule: **meaning never relies on color alone.**

In practice that meant:
➡️ Every trend figure has an arrow (↑ ↓) and a written "Good" or "Watch" label, not just a green or red number
➡️ Every team member's status is written out in the badge, not shown as a colored dot
➡️ The color is still there. It's just backing up the message instead of carrying it

It's a small change, but the dashboard now works for more people, and it's clearer for everyone else too.

The dashboard is built on my own design system, so these patterns are reusable in the next product as well.

Live demo: https://02-dashboard-nine.vercel.app/

#Accessibility #A11y #UXDesign #FrontendDevelopment #DataVisualization

---

## Post 4 — From the factory floor to front-end (career story)

**Image:** a professional photo of you, or `portfolio.jpg`

I spent 15+ years in manufacturing leadership, quality control and running my own business before I wrote my first line of React.

People sometimes ask whether that time was a detour. I'd say it was my training.

In quality control you learn that consistency isn't an accident. You get it from standards, from reusable processes, and from catching problems before they ship.

That's also a good description of a design system.

Today I'm a UI engineer and front-end developer. I have a graphic design degree and I'm finishing a B.S. in Computer Science. I build design tokens and reusable components first, then the real products that use them.

The tools changed. Holding a high bar for detail didn't.

If you're making a career change too, don't hide your earlier experience. It's probably the thing that makes you different.

🔗 https://03-portfolio-three.vercel.app/

#CareerChange #WomenInTech #FrontendDevelopment #UIEngineering #DesignSystems

---

## Post 5 — An accessibility checklist you can steal (value post)

**Image:** `portfolio.jpg`, or a screenshot of the site with keyboard focus visible

Four accessibility checks I built into my portfolio from day one. They're cheap to do early and painful to add later:

1️⃣ **AA color contrast in both themes.** Dark mode needs its own check. A color that passes on white can fail on charcoal.

2️⃣ **44px touch targets.** Buttons and links are big enough to tap on a phone without zooming.

3️⃣ **Visible keyboard focus.** Tab through your site. If you can't tell where you are, neither can keyboard users.

4️⃣ **Reduced-motion support.** Animations turn off for people who've asked their device to limit motion.

I also ran automated testing to catch what I missed, because I always miss something.

None of this changed how the site looks. It just means more people can use it.

Try it on mine 👉 https://03-portfolio-three.vercel.app/
What's on your accessibility checklist? 👇

#Accessibility #WebDevelopment #FrontendDevelopment #A11y #UX

---

## Posting tips

- **Put the link in the first comment.** Many people find that LinkedIn shows posts with outside links to fewer people. Write "link in the comments 👇" in the post and add the URL as your first comment.
- **Post Tuesday to Thursday, in the morning** in your time zone. Answer comments in the first hour or two.
- **Pin Post 1 to your profile's Featured section**, along with your portfolio link and résumé.
- **Tag thoughtfully.** If a teacher, mentor or community helped you, tagging them on Post 4 can widen its reach.
- **Clients vs. employers:** your site currently says "Open to junior front-end & UI roles." If you also want freelance clients, consider updating your LinkedIn headline and the site's availability line to say something like "Open to front-end roles & freelance UI projects," so both audiences know you're available.
