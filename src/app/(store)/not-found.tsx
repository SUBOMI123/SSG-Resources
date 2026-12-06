import Link from "next/link";

export default function StoreNotFound() {
  return (
    <section className="s-page-hero s-404">
      <div className="s-wrap s-page-hero-content">
        <p className="s-eyebrow">404</p>
        <h1 className="s-display s-display-xl">
          This page <span className="s-signal-text">isn&apos;t here.</span>
        </h1>
        <p className="s-page-lead">The product may have been renamed or taken off the list. Start from the catalogue.</p>
        <div className="s-btn-row">
          <Link href="/products" className="s-btn s-btn-signal s-btn-lg">
            See the catalogue
          </Link>
          <Link href="/" className="s-btn s-btn-ghost s-btn-lg">
            Home page
          </Link>
        </div>
      </div>
    </section>
  );
}
