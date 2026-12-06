import { navItems, profile } from "../data/portfolio";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p style={{ margin: 0 }}>
          Designed and built by {profile.name} with React, TypeScript, and a personal design system.
        </p>
        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="#top">Back to top ↑</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default SiteFooter;
