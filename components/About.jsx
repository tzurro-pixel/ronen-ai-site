import Image from "next/image";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";
import SectionLayout from "./SectionLayout";

export default function About({ content }) {
  return (
    <SectionLayout id="about" variant="aurora" padding="relaxed">
      <div className="flex flex-col gap-12 md:flex-row-reverse md:items-center md:justify-between md:gap-16 lg:gap-20">
        <Reveal className="max-w-2xl space-y-6 text-right md:max-w-[min(36rem,52%)] md:pt-1">
          <SectionIntro title={content.title} accent="blue" />
          <p className="leading-relaxed text-[var(--muted)] sm:text-lg">{content.summary}</p>
          <ul className="space-y-3 text-[var(--muted)] sm:space-y-3.5">
            {content.highlights.map((item) => (
              <li key={item} className="flex items-start justify-start gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-sm sm:max-w-md md:mx-0 md:w-[min(44%,22rem)] lg:w-[min(40%,24rem)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.24)_0%,rgba(167,139,250,0.22)_44%,transparent_74%)] blur-3xl"
          />
          <div className="relative mx-auto aspect-square w-[18.5rem] overflow-hidden rounded-full border border-white/80 shadow-[0_16px_40px_-20px_rgba(16,42,58,0.35)] sm:w-[21rem]">
            <Image
              src={content.profile.imageSrc}
              alt={content.profile.imageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 296px, 336px"
            />
          </div>
          <p className="mt-4 text-center text-sm text-[var(--muted)] sm:text-base">
            <span className="font-semibold text-[var(--foreground)]">{content.profile.name}</span>
            <span className="mx-2 text-[var(--accent-soft)]" aria-hidden="true">
              •
            </span>
            <span>{content.profile.role}</span>
          </p>
        </Reveal>
      </div>
    </SectionLayout>
  );
}
