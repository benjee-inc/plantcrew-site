import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="not-found">
      <div className="wrap">
        <p className="eyebrow" style={{ color: "#8a6a12" }}>
          404
        </p>
        <h1 className="page-title">That page is not here.</h1>
        <p className="section-lead">
          Materials, ordering, and the quote form are on the home page.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-dark btn-lg" href="/">
            Back to the home page
          </Link>
          <Link className="btn btn-accent btn-lg" href="/quote/">
            Get a same-day quote
          </Link>
        </div>
      </div>
    </main>
  );
}
