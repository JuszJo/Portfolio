import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import { getProjectBySlug, projects } from "@/data/projects";

const siteUrl = "https://juwok.com";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const pageUrl = `${siteUrl}/projects/${project.slug}`;

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      url: pageUrl,
      type: "article",
      title: project.seoTitle,
      description: project.seoDescription,
      siteName: "Joshua Ubani-Wokoma",
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.seoDescription,
      images: [project.image.src],
      creator: "@jo_codes",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        <article className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px] py-[1rem]">
          <div className="mx-auto max-w-[48rem] text-left">
            <Link
              href="/#projects-section"
              className="inline-flex items-center gap-[0.5rem] text-[0.9rem] text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <ArrowLeft size={16} stroke="var(--secondary)" />
              Back to Projects
            </Link>

            <header className="mt-[2rem]">
              <p className="font-mono text-[0.9rem] tracking-wide text-secondary leading-[normal]">
                Case Study
              </p>
              <h1 className="mt-[0.5rem] text-white font-medium tracking-tight text-4xl leading-[1.1] max-[700px]:text-[2.25rem]">
                {project.title}
              </h1>

              <div className="mt-[1rem] flex flex-wrap gap-[1rem]">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[0.85rem] text-text-opacity-2"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-[1.25rem] flex flex-wrap items-center gap-[0.75rem] font-mono text-sm">
                <a
                  href={project.site}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {project.links.appStore ? "App Store" : "Live site"}
                  <ArrowUpRight size={14} className="text-secondary" />
                </a>
                {project.links.playStore && (
                  <>
                    <span aria-hidden="true" className="text-text-opacity-2">
                      ·
                    </span>
                    <a
                      href={project.links.playStore}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      Google Play
                      <ArrowUpRight size={14} className="text-secondary" />
                    </a>
                  </>
                )}
                {project.links.github && (
                  <>
                    <span aria-hidden="true" className="text-text-opacity-2">
                      ·
                    </span>
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      Source code
                      <ArrowUpRight size={14} className="text-secondary" />
                    </a>
                  </>
                )}
              </div>
            </header>

            <div className="mt-[2.5rem] w-full aspect-[4/3] rounded-[8px] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                priority
                sizes="(max-width: 850px) 90vw, 768px"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-[2.5rem] text-base text-text-opacity leading-[2] max-[800px]:text-[1rem]">
              {project.description}
            </p>

            <div className="mt-[3rem] flex flex-col gap-[2.5rem]">
              {project.caseStudy.problem && project.caseStudy.problem.length > 0 && (
                <section>
                  <h2 className="text-white font-medium tracking-tight text-[1.5rem] leading-[normal]">
                    The Problem
                  </h2>
                  <div className="mt-[0.75rem] flex flex-col gap-4">
                    {project.caseStudy.problem.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base text-text-opacity leading-[2] max-[800px]:text-[1rem]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <h2 className="text-white font-medium tracking-tight text-[1.5rem] leading-[normal]">
                  My Role
                </h2>
                <div className="mt-[0.75rem] flex flex-col gap-4">
                  {project.caseStudy.role.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base text-text-opacity leading-[2] max-[800px]:text-[1rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-white font-medium tracking-tight text-[1.5rem] leading-[normal]">
                  Key Technical Decisions
                </h2>
                <ul className="mt-[0.75rem] flex flex-col gap-[0.75rem] list-disc pl-[1.25rem]">
                  {project.caseStudy.technicalDecisions.map((decision, index) => (
                    <li
                      key={index}
                      className="text-base text-text-opacity leading-[2] max-[800px]:text-[1rem]"
                    >
                      {decision}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-white font-medium tracking-tight text-[1.5rem] leading-[normal]">
                  Outcome
                </h2>
                <div className="mt-[0.75rem] flex flex-col gap-4">
                  {project.caseStudy.outcome.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base text-text-opacity leading-[2] max-[800px]:text-[1rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>
      </main>

      <footer className="pt-[0.25rem] pb-[0.75rem] bg-tertiary text-center">
        <div>
          <p className="text-[0.75rem] text-text-opacity-2">
            Designed and Built by Joshua Ubani-Wokoma
          </p>
        </div>
      </footer>
    </div>
  );
}
