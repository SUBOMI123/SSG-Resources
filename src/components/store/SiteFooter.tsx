import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { getWhatsAppDisplayNumber, isWhatsAppConfigured, site } from "@/content/site";

import { Logo } from "./Logo";

export function SiteFooter({ categories }: { categories: { slug: string; name: string }[] }) {
  const address = [site.streetAddress, site.city, site.state].filter(Boolean).join(", ");

  return (
    <footer className="s-footer">
      <div className="s-wrap">
        <div className="s-footer-cta">
          <h2 className="s-display s-display-lg">
            Pricing a job?
            <br />
            <span className="s-signal-text">Send us the quantities.</span>
          </h2>
          <Link href="/quote" className="s-btn s-btn-signal s-btn-lg">
            Request a trade quote
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <div className="s-footer-grid">
          <div className="s-footer-brand">
            <Logo name={site.name} />
            <p>Bitumen membranes, mineral-finish roofing rolls, primers and coatings, supplied by the pallet to contractors, developers and building-material stores in Nigeria.</p>
            <dl className="s-footer-facts">
              {isWhatsAppConfigured() ? (
                <div>
                  <dt>WhatsApp</dt>
                  <dd>{getWhatsAppDisplayNumber()}</dd>
                </div>
              ) : null}
              {site.phone ? (
                <div>
                  <dt>Phone</dt>
                  <dd>{site.phone}</dd>
                </div>
              ) : null}
              {site.email ? (
                <div>
                  <dt>Email</dt>
                  <dd>{site.email}</dd>
                </div>
              ) : null}
              {address ? (
                <div>
                  <dt>Warehouse</dt>
                  <dd>{address}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          <nav aria-label="Products">
            <h2>Products</h2>
            <ul>
              <li>
                <Link href="/products">Full catalogue</Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/categories/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2>Trade</h2>
            <ul>
              <li>
                <Link href="/solutions">Solutions</Link>
              </li>
              <li>
                <Link href="/trade">Open a trade account</Link>
              </li>
              <li>
                <Link href="/quote">Request a quote</Link>
              </li>
              <li>
                <Link href="/delivery">Delivery & payment</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="s-footer-base">
          <span>
            © {new Date().getFullYear()} {site.name}.
          </span>
          {site.suppliers.length ? (
            <span>
              Product names and photos belong to their manufacturers.
            </span>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
