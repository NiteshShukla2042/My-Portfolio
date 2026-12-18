import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

export function FocusedLayout({ children }) {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container-narrow site-header__inner">
          <Link to="/booking" className="text-label-lg back-link">
            <Icon name="arrow_back" />
            <span>Edit Booking</span>
          </Link>
          <Link to="/" className="site-brand">
            <span className="site-brand__dot" aria-hidden="true" />
            <span className="text-title-lg site-brand__text">MyPortfolio</span>
          </Link>
        </div>
      </header>
      <main className="page-main">{children}</main>
    </div>
  );
}
