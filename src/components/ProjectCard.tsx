import type { Project } from "../data/portfolio";
import Badge from "./Badge";

function ProjectCard({ project }: { project: Project }) {
  const { title, summary, highlights, stack, liveUrl, repoUrl } = project;

  return (
    <article className="project-card">
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__summary">{summary}</p>
      <ul className="project-card__highlights">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ul className="tag-list" aria-label="Tech stack">
        {stack.map((tech) => (
          <li key={tech}>
            <Badge label={tech} tone="violet" />
          </li>
        ))}
      </ul>
      <div className="project-card__links">
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="project-card__link">
          Live demo ↗<span className="sr-only"> for {title} (opens in new tab)</span>
        </a>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__link project-card__link--secondary"
        >
          View code ↗<span className="sr-only"> for {title} (opens in new tab)</span>
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
