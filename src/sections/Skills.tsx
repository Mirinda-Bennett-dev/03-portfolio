import Badge from "../components/Badge";
import { skillGroups } from "../data/portfolio";

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <header className="section__header">
        <h2 id="skills-title" className="section__title">What I Work With</h2>
      </header>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="skill-group__label">{group.label}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge label={item} tone={group.tone} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
