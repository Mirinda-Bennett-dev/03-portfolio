import { navItems, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";

function SiteHeader() {
  const active = useActiveSection(navItems.map((item) => item.id));
  const firstName = profile.name.split(" ")[0].toLowerCase();

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__bar">
          <a href="#top" className="site-header__brand" aria-label={`${profile.name} — back to top`}>
            <span className="site-header__brand-full">{firstName}</span>
            <span className="site-header__brand-short" aria-hidden="true">{firstName[0]}</span>
            <span className="site-header__brand-dot" aria-hidden="true">.</span>
          </a>
          <nav className="site-nav" aria-label="Main">
            <ul className="site-nav__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="site-nav__link"
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    {item.shortLabel ? (
                      <>
                        <span className="site-nav__label-full">{item.label}</span>
                        <span className="site-nav__label-short">{item.shortLabel}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
