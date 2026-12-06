import Link from "next/link";

export default function StoreNotFound() {
  return (
    <div className="s-wrap">
      <div className="s-empty">
        <h1 className="s-h1">This page isn&apos;t here</h1>
        <p>
          The product may have been renamed or taken off sale. Search for it, or start from the full list of products.
        </p>
        <div className="s-btn-row">
          <Link href="/products" className="s-btn s-btn-lg">
            See all products
          </Link>
          <Link href="/" className="s-btn s-btn-outline s-btn-lg">
            Go to the home page
          </Link>
        </div>
      </div>
    </div>
  );
}
