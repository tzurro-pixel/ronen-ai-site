import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function ProjectCard({ project, ctaLabel, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="motion-card overflow-hidden rounded-2xl border border-[#d9e2e8] bg-white shadow-sm hover:shadow-md"
    >
      {project.image ? (
        <div className="relative h-44 w-full overflow-hidden bg-[#e3eaef]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <div className="space-y-4 p-6">
        <h3 className="text-xl font-semibold text-[#102a3a]">{project.title}</h3>
        <p className="leading-relaxed text-[#4f6677]">{project.shortDescription}</p>
        <Link
          href={`/projects/${project.slug}`}
          className="motion-link inline-flex items-center font-semibold text-[#3AAFA9] hover:text-[#2f9792]"
        >
          {ctaLabel}
        </Link>
      </div>
    </Reveal>
  );
}
