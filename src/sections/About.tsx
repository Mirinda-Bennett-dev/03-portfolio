import Badge from "../components/Badge";
import { about, profile } from "../data/portfolio";

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <header className="section__header">
        <h2 id="about-title" className="section__title">About Me</h2>
      </header>
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="pill-link about__resume">
            View my résumé (PDF) ↗<span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
        <div className="about__toolkit">
          <h3 className="about__label">Toolkit</h3>
          <ul className="tag-list">
            {about.toolkit.map((item) => (
              <li key={item}>
                <Badge label={item} tone="plain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
