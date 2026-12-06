import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolio";

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <header className="section__header">
        <h2 id="work-title" className="section__title">Featured Work</h2>
        <p className="section__intro">
          A design system and the product built on top of it — each with a live demo and source code.
        </p>
      </header>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Work;
