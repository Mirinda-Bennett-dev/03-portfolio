import { profile } from "../data/portfolio";

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <header className="section__header">
        <h2 id="contact-title" className="section__title">Let's Work Together</h2>
        <p className="section__intro">
          If you are building something thoughtful, I would love to help. Reach out by email, or
          connect with me on LinkedIn.
        </p>
      </header>
      <div className="btn-row">
        <a href={`mailto:${profile.email}`} className="btn btn--primary">Email me</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
          LinkedIn ↗<span className="sr-only"> (opens in new tab)</span>
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
          GitHub ↗<span className="sr-only"> (opens in new tab)</span>
        </a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
          Résumé (PDF) ↗<span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
