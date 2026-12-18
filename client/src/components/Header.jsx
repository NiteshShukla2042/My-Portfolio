import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button } from './Button';
import { Icon } from './Icon';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!drawerOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setDrawerOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    function handleMediaChange(event) {
      if (event.matches) {
        setDrawerOpen(false);
      }
    }

    if (mediaQuery.matches) {
      setDrawerOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [drawerOpen]);

  function closeDrawer() {
    setDrawerOpen(false);
  }

  return (
    <>
      {drawerOpen ? (
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={closeDrawer}
        />
      ) : null}

      <header ref={headerRef} className="site-header">
        <div className="container-main site-header__inner">
          <Link to="/" className="site-brand" onClick={closeDrawer}>
            <span className="site-brand__dot" aria-hidden="true" />
            <span className="text-title-lg site-brand__text">MyPortfolio</span>
          </Link>

          <nav aria-label="Primary" className="site-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-label-lg site-nav__link ${isActive ? 'site-nav__link--active' : ''}`.trim()
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <Button
              to="/services"
              variant="primary"
              size="sm"
              className="site-header__cta"
              onClick={closeDrawer}
            >
              <span className="text-label-lg">Book a Service</span>
            </Button>

            <Button
              id="mobile-menu-toggle"
              variant="icon"
              type="button"
              className="site-header__mobile-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <Icon name={drawerOpen ? 'close' : 'menu'} size="lg" />
            </Button>
          </div>
        </div>

        <div id="mobile-nav-drawer" hidden={!drawerOpen} className="mobile-drawer">
          <nav aria-label="Mobile" className="container-main mobile-drawer__nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeDrawer}
                className={({ isActive }) =>
                  `text-label-lg mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`.trim()
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <Button
              to="/services"
              variant="primary"
              className="mobile-drawer__cta"
              onClick={closeDrawer}
            >
              <span className="text-label-lg">Book a Service</span>
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}
