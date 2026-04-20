import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";

const AI_SOLUTIONS_BG = "/images/web-images/Gemini_Generated_Image_dtxkq4dtxkq4dtxk.png";

const ctaButtonClass =
  "cta-button cta-gradient-btn motion-button inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold active:translate-y-px";

const signalChips = [
  { label: "אתגר עסקי", tone: "chip-soft-purple" },
  { label: "פתרון AI", tone: "chip-soft-blue" },
  { label: "תועלת מדידה", tone: "chip-soft-cyan" },
];

export default function AiSolutions({ content }) {
  return (
    <section
      id="ai-solutions-overview"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-[5.25rem]"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${AI_SOLUTIONS_BG})` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/45 to-slate-950/65"
      />

      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-4xl sm:mb-14">
          <Reveal>
            <SectionIntro title={content.title} accent="blend" tone="onDark" />
          </Reveal>
        </div>

        <div className="space-y-7 lg:space-y-9">
        {content.items.map((item, index) => (
          <Reveal
            as="section"
            id={item.id}
            key={item.id}
            delay={index * 75}
            className={`relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white px-6 py-8 shadow-[0_16px_36px_-22px_rgba(37,99,235,0.24)] backdrop-blur-sm sm:px-9 sm:py-10 ${
              index % 2 === 0 ? "lg:me-0 lg:ms-4" : "lg:me-4 lg:ms-0"
            }`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute start-0 top-0 h-[3px] w-full bg-gradient-to-l from-transparent via-[var(--primary)]/60 to-transparent sm:h-0.5"
            />
            <div className="relative max-w-4xl space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-[rgba(37,99,235,0.1)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                  מקרה {index + 1}
                </span>
                <div className="hidden sm:flex flex-wrap items-center justify-end gap-2">
                  {signalChips.map((chip) => (
                    <span
                      key={`${item.id}-${chip.label}`}
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${chip.tone}`}
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                {item.title}
              </h3>
              <div
                className={`rounded-xl border p-5 sm:p-6 ${
                  index % 2 === 0
                    ? "border-[#dce7f6] bg-[linear-gradient(160deg,#f8fbff,#f3f7ff)]"
                    : "border-[#e2e6f8] bg-[linear-gradient(160deg,#fafaff,#f5f3ff)]"
                }`}
              >
                <p className="leading-relaxed text-[var(--muted)] sm:text-lg">{item.description}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2 sm:hidden">
                {signalChips.map((chip) => (
                  <span
                    key={`${item.id}-mobile-${chip.label}`}
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${chip.tone}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
              <a href="#contact-form" className={ctaButtonClass}>
                {item.ctaLabel}
              </a>
            </div>
          </Reveal>
        ))}
        </div>
      </div>
    </section>
  );
}
