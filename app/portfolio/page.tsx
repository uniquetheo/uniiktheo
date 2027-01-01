import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Footer } from "@/components/Footer";
import { projects, smallProjects } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Booking platforms, online stores and business tools designed and built by Theophilus Mercifield.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 lg:py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-[#0B0F14]">
            Selected work
          </h1>
          <p className="max-w-2xl text-lg lg:text-xl leading-relaxed text-[#5F6B7A]">
            Systems that take bookings, orders and payments, and the tools the
            teams behind them use every day.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8 space-y-20 lg:space-y-28">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className={`relative block aspect-[16/10] overflow-hidden rounded-2xl border border-gray-200 shadow-lg ${
                  index % 2 ? "lg:order-last" : ""
                }`}
              >
                <Image
                  src={project.imgSrc}
                  alt=""
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </Link>
              <div>
                <p className="text-sm text-[#5F6B7A]">{project.client}</p>
                <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0F14]">
                  {project.name}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[#5F6B7A]">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium text-[#084168]">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 py-2 hover:underline"
                  >
                    Read about {project.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {project.link && (
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 py-2 hover:underline"
                    >
                      Visit the site
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#0B0F14]">
            More projects
          </h2>
          <ul className="mt-8 border-t border-gray-200">
            {smallProjects.map((project) => (
              <li
                key={project.name}
                className="grid md:grid-cols-3 gap-2 md:gap-8 py-6 border-b border-gray-200"
              >
                <h3 className="text-lg font-semibold text-[#0B0F14]">
                  {project.link ? (
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 hover:underline"
                    >
                      {project.name}
                      <ExternalLink
                        className="w-4 h-4 text-[#084168]"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="md:col-span-2 leading-relaxed text-[#5F6B7A]">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-8 text-[#0B0F14]">
            Have something like this in mind?
          </h2>
          <Link
            href="/#contact"
            className="inline-flex px-8 py-4 rounded-xl text-white font-medium bg-[#084168] hover:bg-[#06324f] transition-colors"
          >
            Tell me about it
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
