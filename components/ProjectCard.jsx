import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

const tagToneClass = {
  "AI Chat": "chip-soft-purple",
  Workflow: "chip-soft-blue",
  אוטומציה: "chip-soft-cyan",
};

export default function ProjectCard({ project, ctaLabel, delay = 0 }) {
  const toneClass = tagToneClass[project.tag] ?? "chip-soft-blue";

  return (
    <Reveal
      as="article"
      delay={delay}
      className="motion-card project-card group relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white hover:border-[color:var(--accent-soft)]"
    >
      {project.image ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dfe8f5]">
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
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05),rgba(37,99,235,0.12),rgba(124,58,237,0.16))] transition-opacity duration-300 group-hover:opacity-90"
          />
          {project.tag ? (
            <span
              className={`absolute end-3 top-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide shadow-[0_8px_16px_-11px_rgba(15,23,42,0.3)] ${toneClass}`}
            >
              {project.tag}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="space-y-3 p-6 sm:p-7">
        <h3 className="text-right text-xl font-semibold leading-snug text-[var(--foreground)]">{project.title}</h3>
        <p className="project-card-desc text-right leading-relaxed text-[var(--muted)]">{project.shortDescription}</p>
        {project.result ? (
          <p className="inline-flex rounded-full bg-[rgba(37,99,235,0.08)] px-3 py-1 text-right text-sm font-semibold text-[var(--primary)]">
            {project.result}
          </p>
        ) : null}
        <Link
          href={`/projects/${project.slug}`}
          className="motion-link accent-link inline-flex items-center pt-1 font-semibold"
        >
          {ctaLabel}
        </Link>
      </div>
    </Reveal>
  );
}
