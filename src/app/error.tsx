'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page-hero">
      <h1>Something interrupted this page.</h1>
      <p>Please try again. No enquiry is confirmed without a reference.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
