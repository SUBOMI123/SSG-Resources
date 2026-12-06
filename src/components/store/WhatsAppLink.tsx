import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * A button that opens WhatsApp with a prepared message. Renders nothing when the
 * business number isn't set, so a missing setting hides the button instead of breaking the page.
 */
export function WhatsAppLink({
  href,
  className = "s-btn",
  children,
}: {
  href: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      <WhatsAppIcon />
      {children}
    </a>
  );
}
