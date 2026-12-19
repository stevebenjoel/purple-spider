import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="page-hero">
      <p className="eyebrow">Page not found</p>
      <h1>Let’s find your way.</h1>
      <p>This address does not lead to a page on our website.</p>
      <Link className="button" href="/">
        Return home
      </Link>
    </section>
  );
}
