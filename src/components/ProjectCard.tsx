import Card from "./Card";

type ProjectCardProps = {
  title: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
};

function ProjectCard({ title, description, liveUrl, repoUrl }: ProjectCardProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)", minWidth: "280px" }}>
      <Card title={title} text={description} />
      <div style={{ display: "flex", gap: "var(--space-lg)", padding: "0 var(--space-lg)" }}>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--color-primary)", fontWeight: 600, textDecoration: "none", fontSize: "14px" }}
        >
          🚀 Live Demo
        </a>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--color-text-muted)", fontWeight: 600, textDecoration: "none", fontSize: "14px" }}
        >
          View Code
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;