import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function ProjectCard({ project, ctaLabel, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="motion-card project-card group relative overflow-hidden rounded-2xl border border-[#d6e0ea] bg-white hover:border-[#c5d3e3]"
    >
      {project.image ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dbe4ed]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-[380ms] ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading="lazy"
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 48vw, 32vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,42,0.04),rgba(11,31,42,0.16))] transition-opacity duration-300 group-hover:opacity-90"
          />
          {project.tag ? (
            <span className="absolute end-3 top-3 inline-flex items-center rounded-full bg-[linear-gradient(135deg,rgba(91,141,239,0.9),rgba(58,175,169,0.9))] px-3 py-1 text-xs font-medium tracking-wide text-white shadow-[0_8px_18px_-10px_rgba(11,31,42,0.45)]">
              {project.tag}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="space-y-3 p-6 sm:p-7">
        <h3 className="text-right text-xl font-semibold leading-snug text-[#102a3a]">{project.title}</h3>
        <p className="project-card-desc text-right leading-relaxed text-[#4f6677]">{project.shortDescription}</p>
        {project.result ? (
          <p className="text-right text-sm font-semibold text-[#245b72]">{project.result}</p>
        ) : null}
        <Link
          href={`/projects/${project.slug}`}
          className="motion-link inline-flex items-center font-semibold text-[#3AAFA9] transition-colors hover:text-[#2f9792]"
        >
          {ctaLabel}
        </Link>
      </div>
    </Reveal>
  );
}
