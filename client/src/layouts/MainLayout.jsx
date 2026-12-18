import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export function MainLayout({ children, footerVariant = 'default' }) {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">{children}</main>
      <Footer variant={footerVariant} />
    </div>
  );
}
