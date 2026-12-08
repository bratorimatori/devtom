import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import Footer from "@/components/Footer";

/* The consultancy pages stay tracker-free. Only /lab carries Vercel Web
   Analytics (cookieless, no personal data), because measuring traffic and
   signups per source is the whole point of an experiment page. */
export default function LabLayout({ children }: LayoutProps<"/lab">) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-4xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
          <Link
            href="/lab"
            className="font-mono text-sm tracking-[0.2em] uppercase transition-colors hover:text-accent"
          >
            Dev<span className="text-accent">Tom</span> Lab
          </Link>
          <Link
            href="/"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            devtom.co
          </Link>
        </nav>
      </header>
      <main className="flex-1 px-6 py-16 sm:px-10 md:py-24">{children}</main>
      <Footer />
      <Analytics />
    </>
  );
}
