import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Header, Footer } from '@/components/site-layout';
import { site } from '@/lib/content';
import './globals.css';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const organisation = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: site.company,
    ...(process.env.SITE_URL ? { url: process.env.SITE_URL } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
  };
  return (
    <html lang="en-NG">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisation).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
