import { profile } from "../data/portfolio";

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <header className="section__header">
        <h2 id="contact-title" className="section__title">Let's Work Together</h2>
        <p className="section__intro">
          I am open to junior front-end and UI engineering roles. If you are building something
          thoughtful, I would love to help.
        </p>
      </header>
      <div className="btn-row">
        <a href={`mailto:${profile.email}`} className="btn btn--primary">Email me</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
          GitHub profile ↗
        </a>
      </div>
    </section>
  );
}

export default Contact;
