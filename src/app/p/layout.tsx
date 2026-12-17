import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";

/* Preview sites are proposals sent to one business owner each. They are never
   indexed, so no customer can find one in search and take it for the firm's
   own site. Vercel Web Analytics shows whether the owner opened the link. */
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

export default function PreviewLayout({ children }: LayoutProps<"/p">) {
  return (
    <div lang="sr-Latn" className="flex min-h-full flex-1 flex-col">
      {children}
      <Analytics />
    </div>
  );
}
