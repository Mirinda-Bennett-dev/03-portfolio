import Badge from "./components/Badge";
import ProjectCard from "./components/ProjectCard";
import ThemeToggle from "./components/ThemeToggle";

const primaryLink = {
  padding: "12px 24px",
  borderRadius: "8px",
  backgroundColor: "var(--color-primary)",
  color: "#ffffff",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "16px",
};

const secondaryLink = {
  padding: "12px 24px",
  borderRadius: "8px",
  border: "2px solid var(--color-primary)",
  color: "var(--color-primary)",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "16px",
};

function App() {
  return (
    <div style={{ fontFamily: "var(--font-main)", minHeight: "100vh" }}>
      <header
        style={{
          backgroundColor: "var(--color-surface)",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "12px var(--space-lg)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontWeight: 700 }}>Mirinda Bennett</span>
          <ThemeToggle />
        </div>
      </header>

      <main style={{ maxWidth: "960px", margin: "0 auto", padding: "var(--space-lg)" }}>
        <section style={{ padding: "64px 0", textAlign: "center" }}>
          <h1 style={{ fontSize: "48px", margin: "0 0 16px 0" }}>Mirinda Bennett</h1>
          <p style={{ fontSize: "20px", color: "var(--color-text-muted)", margin: "0 0 24px 0" }}>
            UI Engineer & Front-End Developer
          </p>
          <p
            style={{
              maxWidth: "560px",
              margin: "0 auto 32px auto",
              lineHeight: 1.7,
              color: "var(--color-text-muted)",
            }}
          >
            I design and build reusable component systems — and the products that use them.
            React, TypeScript, and a deep love for clean, consistent interfaces.
          </p>
          <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://01-design-system.vercel.app" target="_blank" rel="noopener noreferrer" style={primaryLink}>
              View My Design System
            </a>
            <a href="https://02-dashboard-nine.vercel.app/" target="_blank" rel="noopener noreferrer" style={secondaryLink}>
              View My Dashboard
            </a>
          </div>
        </section>

        <section style={{ paddingBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", margin: "0 0 var(--space-lg) 0", textAlign: "center" }}>Featured Work</h2>
          <div style={{ display: "flex", gap: "var(--space-lg)", flexWrap: "wrap", justifyContent: "center" }}>
            <ProjectCard
              title="Design System"
              description="A living library of reusable UI components built with design tokens, dark mode, and clean component APIs."
              liveUrl="https://01-design-system.vercel.app"
              repoUrl="https://github.com/Mirinda-Bennett-dev/01-design-system"
            />
            <ProjectCard
              title="Bennett Analytics Dashboard"
              description="A professional dashboard built entirely on my own design system — navbar, stat cards, team table, and invite form."
              liveUrl="https://02-dashboard-nine.vercel.app/"
              repoUrl="https://github.com/Mirinda-Bennett-dev/02-dashboard"
            />
          </div>
        </section>

        <section style={{ paddingBottom: "64px", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", margin: "0 0 var(--space-lg) 0" }}>What I Work With</h2>
          <div style={{ display: "flex", gap: "var(--space-sm)", justifyContent: "center", flexWrap: "wrap" }}>
            <Badge label="React" tone="blue" />
            <Badge label="TypeScript" tone="blue" />
            <Badge label="Vite" tone="amber" />
            <Badge label="Design Tokens" tone="green" />
            <Badge label="Dark Mode" tone="green" />
            <Badge label="Git & GitHub" tone="amber" />
            <Badge label="Responsive Layouts" tone="blue" />
          </div>
        </section>

        <section style={{ paddingBottom: "64px", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", margin: "0 0 var(--space-md) 0" }}>Let's Work Together</h2>
          <p
            style={{
              maxWidth: "480px",
              margin: "0 auto var(--space-lg) auto",
              lineHeight: 1.7,
              color: "var(--color-text-muted)",
            }}
          >
            I am open to junior front-end and UI engineering roles. If you are building something
            thoughtful, I would love to help.
          </p>
          <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:mindym.8787@gmail.com" style={primaryLink}>
              Email Me
            </a>
            <a href="https://github.com/Mirinda-Bennett-dev" target="_blank" rel="noopener noreferrer" style={secondaryLink}>
              GitHub Profile
            </a>
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: "1px solid rgba(148, 163, 184, 0.25)",
          padding: "var(--space-lg) 0",
          textAlign: "center",
          color: "var(--color-text-muted)",
          fontSize: "14px",
        }}
      >
        Designed and built by Mirinda Bennett with React, TypeScript, and a personal design system.
      </footer>
    </div>
  );
}

export default App;