import type { Project } from "../data/portfolio";
import Badge from "./Badge";

const caseStudyLabels: { key: keyof Project["caseStudy"]; label: string }[] = [
  { key: "goal", label: "The goal" },
  { key: "built", label: "What I built" },
  { key: "decision", label: "Key decision" },
  { key: "next", label: "What I’d improve next" },
];

function ProjectChapter({ project }: { project: Project }) {
  const { id, number, chapter, title, summary, image, stack, caseStudy, liveUrl, repoUrl } = project;
  const headingId = `${id}-title`;

  return (
    <article className="chapter" aria-labelledby={headingId}>
      <div className="chapter__media">
        <img
          src={image.src}
          alt={image.alt}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="chapter__image"
        />
      </div>

      <div className="chapter__body">
        <p className="chapter__eyebrow">
          <span className="chapter__number">{number}</span>
          <span>{chapter}</span>
        </p>
        <h3 id={headingId} className="chapter__title">{title}</h3>
        <p className="chapter__summary">{summary}</p>

        <dl className="case-study">
          {caseStudyLabels.map(({ key, label }) => (
            <div key={key} className="case-study__item">
              <dt>{label}</dt>
              <dd>{caseStudy[key]}</dd>
            </div>
          ))}
        </dl>

        <ul className="tag-list" aria-label={`${title} tech stack`}>
          {stack.map((tech) => (
            <li key={tech}>
              <Badge label={tech} tone="violet" />
            </li>
          ))}
        </ul>

        <div className="chapter__links">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="pill-link">
            Live demo ↗<span className="sr-only"> for {title} (opens in new tab)</span>
          </a>
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="pill-link pill-link--secondary">
            View code ↗<span className="sr-only"> for {title} (opens in new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectChapter;
