import { Link } from 'react-router-dom';
import { PROFILE } from '../services/catalog';

const HOME_FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
];

const DEFAULT_FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Footer({ variant = 'default' }) {
  const isHome = variant === 'home';
  const links = isHome ? HOME_FOOTER_LINKS : DEFAULT_FOOTER_LINKS;

  if (isHome) {
    return (
      <footer className="site-footer">
        <div className="container-main site-footer__inner">
          <div className="site-footer__row">
            <div className="site-footer__brand">
              <span className="text-title-md text-on-surface">MyPortfolio</span>
              <p className="text-body-md text-on-surface-variant">
                Freelance Web Development &amp; IT Services
              </p>
            </div>

            <nav aria-label="Footer" className="site-footer__nav">
              {links.map((item) => (
                <Link key={item.to} to={item.to} className="text-label-lg muted-link">
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <p className="text-label-md site-footer__copyright">
              © 2026 MyPortfolio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container-main site-footer__inner">
        <div className="site-footer__row">
          <div className="site-footer__brand">
            <span className="text-title-md text-on-surface">MyPortfolio</span>
            <p className="text-body-md text-on-surface-variant">
              Freelance Web Development &amp; IT Services
            </p>
          </div>

          <nav aria-label="Footer" className="site-footer__nav">
            {links.map((item) => (
              <Link key={item.to} to={item.to} className="text-label-lg muted-link">
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="site-footer__socials">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label-lg site-footer__social-link"
            >
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label-lg site-footer__social-link"
            >
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-label-lg site-footer__social-link"
            >
              <span>Email</span>
            </a>
          </div>
        </div>

        <p className="text-label-md site-footer__copyright">
          © 2026 MyPortfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
