import Image from "next/image";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";
import SectionLayout from "./SectionLayout";

const serviceIcons = [
  {
    src: "/images/svg/settings-2.svg",
    alt: "אייקון תהליכים ואוטומציה תפעולית",
  },
  {
    src: "/images/svg/bot.svg",
    alt: "אייקון AI וצ'אטבוטים",
  },
  {
    src: "/images/svg/chart-no-axes-combined.svg",
    alt: "אייקון שיפור ביצועים עסקיים",
  },
];

export default function Services({ content }) {
  return (
    <SectionLayout id="services" variant="white" padding="default" withTechGrid>
      <div className="mb-11 sm:mb-14">
        <Reveal>
          <SectionIntro title={content.title} accent="blue" />
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-3 md:gap-7">
        {content.items.map((service, index) => (
          <Reveal
            as="article"
            key={service.title}
            delay={index * 85}
            className="motion-card group relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white p-6 backdrop-blur-[2px] sm:p-7 hover:border-[color:var(--accent-soft)]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_72%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="service-icon-badge mx-auto mb-5">
              <Image
                src={serviceIcons[index]?.src ?? serviceIcons[0].src}
                alt={serviceIcons[index]?.alt ?? ""}
                width={30}
                height={30}
                className="service-icon service-icon-float h-9 w-9 sm:h-11 sm:w-11"
              />
            </div>
            <h3 className="relative text-xl font-semibold text-[var(--foreground)]">{service.title}</h3>
            <p className="relative mt-3 leading-relaxed text-[var(--muted)]">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </SectionLayout>
  );
}
