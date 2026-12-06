import { profile } from "../data/portfolio";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="hero__status">{profile.availability}</p>
      <h1 id="hero-title" className="hero__title">{profile.name}</h1>
      <p className="hero__role">{profile.role}</p>
      <p className="hero__pitch">{profile.pitch}</p>
      <div className="btn-row">
        <a href="#work" className="btn btn--primary">See my work</a>
        <a href="#contact" className="btn btn--secondary">Get in touch</a>
      </div>
    </section>
  );
}

export default Hero;
