import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { legalApp, type LegalDocument } from '../../data/legal';
import { privacy } from '../../data/privacy';
import { terms } from '../../data/terms';
import { localize, t, type Localized } from '../../i18n';
import { isPortfolioPath } from '../../lib/routes';
import Footer from '../Footer';
import Navbar from '../Navbar';

// The tab of a legal document names the app and the document: TikTok's review asks for both in its title.
const legalDocuments: Record<string, Localized<LegalDocument>> = { '/terms': terms, '/privacy': privacy };

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  // Outside the portfolio the navbar is minimal, without its menu.
  const isPortfolio = isPortfolioPath(pathname);
  const legalDocument = legalDocuments[pathname.replace(/(.)\/$/, '$1')];
  const title = isPortfolio
    ? t('Portfolio · Full stack developer')
    : legalDocument
      ? localize<LegalDocument>(legalDocument).title
      : legalApp;

  // index.html ships with the Publisher title and favicon, the ones for `/`.
  useEffect(() => {
    document.title = title;
    document
      .querySelector('link[rel="icon"]')
      ?.setAttribute('href', isPortfolio ? '/favicon-portfolio.svg' : '/favicon.svg');
  }, [isPortfolio, title]);

  // On every navigation, jump to the #section in the URL, or to the top of the new screen.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="mx-auto w-full max-w-6xl px-6 pt-6">
        <Navbar minimal={!isPortfolio} />
      </div>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
