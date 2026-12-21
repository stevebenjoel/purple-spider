import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="page-hero">
      <p className="eyebrow">Page not found</p>
      <h1>Let’s find your way.</h1>
      <p>
        The page you requested may have moved. Find a current project or tell us
        what you are looking for.
      </p>
      <Link className="button" href="/projects">
        Find a project
      </Link>
      <Link className="button" href="/">
        Return home
      </Link>
    </section>
  );
}
