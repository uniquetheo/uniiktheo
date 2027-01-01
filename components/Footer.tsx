import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="py-12" style={{ backgroundColor: "#0B0F14" }}>
      <div
        className="container mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm"
        style={{ color: "#D5DAE1" }}
      >
        <p>Theophilus Mercifield. Accra, Ghana, working with clients anywhere.</p>
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/portfolio" className="hover:underline">
            Portfolio
          </Link>
          <a href={site.cv} className="hover:underline">
            CV (PDF)
          </a>
          <a href={site.github} className="hover:underline">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
