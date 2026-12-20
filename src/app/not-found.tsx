import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="not-found">
      <div className="wrap">
        <h1 className="page-title">That page is not here</h1>
        <p className="section-lead">
          Materials, cutting details and the quote form are on the home page.
        </p>
        <div className="final-actions">
          <Link className="btn btn-outline btn-lg" href="/">
            Back to the home page
          </Link>
          <Link className="btn btn-green btn-lg" href="/quote/">
            Get a quote
          </Link>
        </div>
      </div>
    </main>
  );
}
