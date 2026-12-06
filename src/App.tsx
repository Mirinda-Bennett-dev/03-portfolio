import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Work from "./sections/Work";

function App() {
  return (
    <div id="top" style={{ fontFamily: "var(--font-main)", minHeight: "100vh" }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" className="container">
        <Hero />
        <Work />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
