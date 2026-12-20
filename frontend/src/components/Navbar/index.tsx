import { Link } from 'react-router';
import { legalApp } from '../../data/legal';
import { navLinks } from '../../data/portfolio';
import Logo from '../Logo';
import AccentPicker from './components/AccentPicker';
import DownloadCvButton from './components/DownloadCvButton';
import PublisherLogo from './components/PublisherLogo';

interface NavbarProps {
  /** Only the Casq89 Publisher logo (linking to Publisher at /) and the accent picker: no menu nor CV button. */
  minimal?: boolean;
}

function Navbar({ minimal = false }: NavbarProps) {
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border-[1.5px] border-edge bg-surface py-2.5 pr-3 pl-5 shadow-layer-md"
    >
      <Link
        to={minimal ? '/' : '/portfolio'}
        aria-label={minimal ? `${legalApp}, home` : 'casq89, back to home'}
        className="py-2"
      >
        {minimal ? (
          <PublisherLogo className="h-8 w-auto max-w-full text-fg" />
        ) : (
          <Logo className="h-8 w-auto text-fg" />
        )}
      </Link>

      {!minimal && (
        <ul className="flex flex-wrap gap-x-6 font-mono text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link to={link.href} className="block py-2.5 text-muted transition-colors hover:text-fg">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-2">
        {!minimal && <DownloadCvButton />}
        <AccentPicker />
      </div>
    </nav>
  );
}

export default Navbar;
