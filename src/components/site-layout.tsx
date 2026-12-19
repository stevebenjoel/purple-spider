import Link from 'next/link';
import { navigation, site } from '@/lib/content';
import { NavMenu } from './nav-menu';
export function Wordmark() {
  return (
    <span className="wordmark">
      <svg aria-hidden="true" viewBox="0 0 44 44" width="40" height="40">
        <path
          d="M22 3 40 13v19L22 42 4 32V13Z M22 3v39M4 13l36 19M40 13 4 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="22" cy="22" r="6" fill="currentColor" />
      </svg>
      <span>
        PURPLE SPIDER<small>CONGLOMERATE</small>
      </span>
    </span>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <Link href="/" aria-label="Purple Spider Conglomerate home">
        <Wordmark />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/energy/fleets">Fleet CNG</Link>
        <Link href="/energy/estates">Estate Energy</Link>
        <NavMenu
          items={[
            '/projects',
            '/energy',
            '/aviation-concierge',
            '/rice-mill',
            '/businesses',
          ].map((href) => ({
            href,
            label:
              href === '/energy'
                ? 'Purple Spider Energy'
                : navigation.find((n) => n.href === href)!.label,
          }))}
        />
        <Link href="/about">About</Link>
        <Link className="button compact" href="/contact">
          Let’s talk
        </Link>
      </nav>
      <NavMenu mobile items={navigation} />
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Wordmark />
          <p>
            Energy. Mobility. Industry.
            <br />
            Connected by purpose.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map((n) => (
            <Link href={n.href} key={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      {site.contact.email && (
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      )}
      {site.contact.phone && (
        <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
      )}
      {site.contact.address && <p>{site.contact.address}</p>}
      <p className="stock-disclosure">
        Photography illustrates our areas of focus. It does not represent
        company-owned facilities, aircraft, vehicles or staff.
      </p>
      <div className="footer-bottom">
        <p>
          Purple Spider Conglomerate • Purple Spider Company Limited, Nigeria
        </p>
        <p>© {new Date().getUTCFullYear()} Purple Spider Company Limited</p>
      </div>
    </footer>
  );
}
