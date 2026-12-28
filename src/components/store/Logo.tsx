import Image from "next/image";

/**
 * The SSG Global Resources logo, light version for the navy header and footer.
 * Traced to SVG from the letterhead; the full-colour original (dark type) is
 * public/images/brand/ssg-logo.svg. Red stays in the logo only, never in the UI.
 */
export function Logo({ name, priority = false }: { name: string; priority?: boolean }) {
  return (
    <Image
      src="/images/brand/ssg-logo-light.svg"
      alt={name}
      width={481}
      height={191}
      priority={priority}
      className="s-logo"
    />
  );
}
