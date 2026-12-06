import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DocumentsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
