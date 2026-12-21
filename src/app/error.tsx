'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page-hero">
      <h1>Something interrupted this page.</h1>
      <p>
        We could not load this page. Please try again. If you were sending an
        enquiry, check whether a reference appeared before submitting again.
      </p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
