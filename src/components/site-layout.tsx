import Link from 'next/link';
import Image from 'next/image';
import { navigation, site } from '@/lib/content';
import { NavMenu } from './nav-menu';
export function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`wordmark supplied-logo ${dark ? 'supplied-logo-dark' : ''}`}
    >
      <Image
        src={`/brand/purple-spider-${dark ? 'dark' : 'light'}.jpeg`}
        alt="PurpleSpider Company Limited"
        width={595}
        height={240}
        sizes={dark ? '300px' : '210px'}
        priority={!dark}
      />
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
          <Wordmark dark />
          <p>
            Powering fleets.
            <br />
            Energising estates.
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
      <div className="footer-bottom">
        <p>
          Purple Spider Conglomerate • Purple Spider Company Limited, Nigeria
        </p>
        <p>© {new Date().getUTCFullYear()} Purple Spider Company Limited</p>
      </div>
    </footer>
  );
}
