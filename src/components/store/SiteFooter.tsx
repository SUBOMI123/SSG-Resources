import Link from "next/link";

import { getWhatsAppDisplayNumber, isWhatsAppConfigured, site } from "@/content/site";

export function SiteFooter({ categories }: { categories: { slug: string; name: string }[] }) {
  const address = [site.streetAddress, site.city, site.state].filter(Boolean).join(", ");

  return (
    <footer className="s-footer">
      <div className="s-wrap">
        <div className="s-footer-grid">
          <div>
            <Link href="/" className="s-wordmark">
              <strong>{site.name}</strong>
              <span>Construction materials</span>
            </Link>
            <dl className="s-footer-facts">
              {isWhatsAppConfigured() ? (
                <>
                  <dt className="s-visually-hidden">WhatsApp</dt>
                  <dd>WhatsApp {getWhatsAppDisplayNumber()}</dd>
                </>
              ) : null}
              {site.phone ? (
                <>
                  <dt className="s-visually-hidden">Phone</dt>
                  <dd>Phone {site.phone}</dd>
                </>
              ) : null}
              {address ? (
                <>
                  <dt className="s-visually-hidden">Address</dt>
                  <dd>{address}</dd>
                </>
              ) : null}
              {site.openingHours.length ? (
                <>
                  <dt className="s-visually-hidden">Opening hours</dt>
                  {site.openingHours.map((hours) => (
                    <dd key={hours}>{hours}</dd>
                  ))}
                </>
              ) : null}
            </dl>
          </div>

          <nav aria-label="Products">
            <h2>Products</h2>
            <ul>
              <li>
                <Link href="/products">All products</Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/categories/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help">
            <h2>Help</h2>
            <ul>
              <li>
                <Link href="/delivery">Delivery and payment</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/cart">Your order</Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="s-footer-base">
          © {new Date().getFullYear()} {site.name}. Prices are in Naira. Payment and delivery are confirmed on WhatsApp.
        </p>
      </div>
    </footer>
  );
}
