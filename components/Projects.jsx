import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";
import SectionLayout from "./SectionLayout";

export default function Projects({ content, projects }) {
  return (
    <SectionLayout id="projects" variant="mist" padding="default">
      <div className="mb-11 sm:mb-14 lg:mb-16">
        <Reveal>
          <SectionIntro title={content.title} subtitle={content.subtitle} accent="purple" />
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            ctaLabel={content.cardCta}
            delay={index * 90}
          />
        ))}
      </div>
    </SectionLayout>
  );
}
