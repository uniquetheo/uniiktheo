import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Footer } from "@/components/Footer";
import { getProject, projects } from "@/lib/portfolio-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.description,
      images: [{ url: project.imgSrc, alt: project.imgAlt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const facts = [
    { term: "Client", detail: project.client },
    { term: "Status", detail: project.status },
    { term: "Built with", detail: project.technologies.join(", ") },
  ];

  return (
    <div className="min-h-screen bg-white">
      <article className="container mx-auto max-w-5xl px-6 lg:px-8 py-10 lg:py-16">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 py-2 font-medium text-[#084168] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All work
        </Link>

        <h1 className="mt-6 text-4xl lg:text-6xl font-bold tracking-tight text-[#0B0F14]">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg lg:text-xl leading-relaxed text-[#5F6B7A]">
          {project.description}
        </p>
        {project.link && (
          <a
            href={project.link}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium bg-[#084168] hover:bg-[#06324f] transition-colors"
          >
            Visit the site
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        )}

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
          <Image
            src={project.imgSrc}
            alt={project.imgAlt}
            fill
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="mt-10 grid sm:grid-cols-3 gap-6 border-b border-gray-200 pb-10">
          {facts.map(({ term, detail }) => (
            <div key={term}>
              <dt className="text-sm text-[#5F6B7A]">{term}</dt>
              <dd className="mt-1 font-medium text-[#0B0F14]">{detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-8 text-lg leading-relaxed text-[#5F6B7A]">
            <section>
              <h2 className="text-2xl font-bold text-[#0B0F14]">The problem</h2>
              <p className="mt-3">{project.problem}</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-[#0B0F14]">What I built</h2>
              <p className="mt-3">{project.solution}</p>
            </section>
          </div>
          <section>
            <h2 className="text-2xl font-bold text-[#0B0F14]">What it does</h2>
            <ul className="mt-4 space-y-4">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-lg text-[#0B0F14]">
                  <Check
                    className="w-5 h-5 mt-1 flex-shrink-0 text-[#084168]"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-16 rounded-2xl bg-gray-50 p-8 lg:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-xl font-bold text-[#0B0F14]">
            Need something similar for your business?
          </p>
          <Link
            href="/#contact"
            className="inline-flex justify-center px-6 py-3 rounded-xl text-white font-medium bg-[#084168] hover:bg-[#06324f] transition-colors"
          >
            Tell me about it
          </Link>
        </div>
      </article>
      <Footer />
    </div>
  );
}
