import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { legalApp } from '../../data/legal';
import Footer from '../Footer';
import Navbar from '../Navbar';

// The portfolio lives under /portfolio. Every other screen belongs to the separate Publisher app
// and gets a minimal navbar, without the portfolio menu.
const isPortfolioPath = (pathname: string) => /^\/portfolio(\/|$)/.test(pathname);

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const isPortfolio = isPortfolioPath(pathname);

  // index.html ships with the Publisher title and favicon, the ones for `/`.
  useEffect(() => {
    document.title = isPortfolio ? 'Portfolio · Full stack developer' : legalApp;
    document
      .querySelector('link[rel="icon"]')
      ?.setAttribute('href', isPortfolio ? '/favicon-portfolio.svg' : '/favicon.svg');
  }, [isPortfolio]);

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
