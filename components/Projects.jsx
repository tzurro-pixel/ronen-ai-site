import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects({ content, projects }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal as="h2" className="text-2xl font-bold text-[#102a3a] sm:text-3xl">
        {content.title}
      </Reveal>
      <Reveal as="p" delay={80} className="mt-3 max-w-3xl text-lg text-[#4f6677]">
        {content.subtitle}
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            ctaLabel={content.cardCta}
            delay={index * 70}
          />
        ))}
      </div>
    </section>
  );
}
