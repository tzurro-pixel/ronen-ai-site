import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import content from "@/data/content";
import projects from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return {
      title: content.projects.notFoundTitle,
      description: content.projects.notFoundText,
    };
  }

  return {
    title: `${project.title} | ${content.seo.siteName}`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: project.image ? [{ url: project.image, alt: project.title }] : [],
    },
  };
}

export default function ProjectPage({ params }) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <Link
          href="/#projects"
          className="motion-link text-sm font-semibold text-[#3AAFA9] hover:text-[#2f9792]"
        >
          {content.projects.backToProjects}
        </Link>
      </Reveal>

      <Reveal
        as="article"
        delay={70}
        className="mt-5 space-y-8 rounded-3xl border border-[#d9e2e8] bg-white p-6 shadow-sm sm:p-8"
      >
        <header className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight text-[#102a3a] sm:text-4xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#4f6677]">{project.shortDescription}</p>
        </header>

        {project.image ? (
          <div className="relative h-60 w-full overflow-hidden rounded-2xl bg-[#e3eaef] sm:h-72">
            <Image src={project.image} alt={project.title} fill className="object-cover" priority />
          </div>
        ) : null}

        <section className="space-y-5">
          <Reveal as="div" delay={130}>
            <h2 className="text-right text-xl font-semibold text-[#102a3a]">
              {content.projects.detailSections.challenge}
            </h2>
            <p className="mt-2 leading-relaxed text-[#4f6677]">{project.challenge}</p>
          </Reveal>

          <Reveal as="div" delay={180}>
            <h2 className="text-right text-xl font-semibold text-[#102a3a]">
              {content.projects.detailSections.solution}
            </h2>
            <p className="mt-2 leading-relaxed text-[#4f6677]">{project.solution}</p>
          </Reveal>

          <Reveal as="div" delay={230}>
            <h2 className="text-right text-xl font-semibold text-[#102a3a]">
              {content.projects.detailSections.impact}
            </h2>
            <p className="mt-2 leading-relaxed text-[#4f6677]">{project.impact}</p>
          </Reveal>
        </section>
      </Reveal>
    </main>
  );
}
