import ProjectChapter from "../components/ProjectChapter";
import { projects, workIntro } from "../data/portfolio";

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <header className="section__header">
        <h2 id="work-title" className="section__title">Featured Work</h2>
        <p className="section__intro">{workIntro}</p>
      </header>
      <div className="chapter-list">
        {projects.map((project) => (
          <ProjectChapter key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Work;
