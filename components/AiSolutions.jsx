import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";
import SectionLayout from "./SectionLayout";

const ctaButtonClass =
  "cta-button motion-button mt-7 inline-flex items-center justify-center rounded-full bg-[#3AAFA9] px-6 py-3 font-semibold text-white shadow-[0_4px_20px_-6px_rgba(58,175,169,0.55)] transition-[transform,box-shadow,background-color] duration-200 hover:bg-[#2f9792] hover:shadow-[0_10px_28px_-8px_rgba(47,151,146,0.55)] active:translate-y-px active:shadow-md";

export default function AiSolutions({ content }) {
  return (
    <SectionLayout id="ai-solutions-overview" variant="cool" padding="default" withTechGrid>
      <div className="mb-10 max-w-4xl sm:mb-14">
        <Reveal>
          <SectionIntro title={content.title} />
        </Reveal>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {content.items.map((item, index) => (
          <Reveal
            as="section"
            id={item.id}
            key={item.id}
            delay={index * 75}
            className={`relative overflow-hidden rounded-2xl border border-white/80 bg-white/90 px-6 py-9 shadow-[0_8px_36px_-16px_rgba(11,31,42,0.1)] backdrop-blur-sm sm:px-9 sm:py-11 ${
              index % 2 === 0 ? "lg:me-0 lg:ms-4" : "lg:me-4 lg:ms-0"
            }`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute start-0 top-0 h-[3px] w-full bg-gradient-to-l from-transparent via-[#3AAFA9]/25 to-transparent sm:h-0.5"
            />
            <div className="relative max-w-4xl">
              <h3 className="text-xl font-semibold tracking-tight text-[#102a3a] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-4 leading-relaxed text-[#4f6677] sm:mt-5 sm:text-lg">{item.description}</p>
            </div>
            <a href="#contact-form" className={ctaButtonClass}>
              {item.ctaLabel}
            </a>
          </Reveal>
        ))}
      </div>
    </SectionLayout>
  );
}
