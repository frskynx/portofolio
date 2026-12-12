import { Link, NavLink } from 'react-router-dom';
import { destinationDomain, trackEvent } from '../lib/analytics';

export function SiteNav() {
  return (
    <header className="site-nav">
      <Link className="wordmark" to="/" aria-label="Fariski, home">
        <span className="wordmark-name">Fariski</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Index</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
      </nav>
      <div className="nav-tools">
        <a
          className="nav-contact"
          href="mailto:fariski.nurrohman@hotmail.com"
          onClick={() => trackEvent('external_link_clicked', { link_type: 'contact', destination_domain: destinationDomain('mailto:fariski.nurrohman@hotmail.com') })}
        >
          Work with me <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
