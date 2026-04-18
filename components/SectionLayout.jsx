const PADDING = {
  default: "py-16 sm:py-20 lg:py-[5.25rem]",
  relaxed: "py-20 sm:py-24 lg:py-32",
  compact: "py-14 sm:py-16",
};

const VARIANT_DECO = {
  white: (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#d7e3f2] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-[#dbe6f3] to-transparent"
      />
    </>
  ),
  mist: (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/4 h-[min(28rem,50vw)] w-[min(28rem,50vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18)_0%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-1/4 h-[min(24rem,45vw)] w-[min(24rem,45vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.09)_0%,transparent_72%)] blur-2xl"
      />
    </>
  ),
  aurora: (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[42%] w-[min(100%,56rem)] -translate-x-1/2 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(37,99,235,0.16)_0%,transparent_74%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.1)_0%,transparent_72%)] blur-3xl"
      />
    </>
  ),
  cool: (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_100%_18%,rgba(255,255,255,0.62)_0%,transparent_56%),radial-gradient(ellipse_72%_52%_at_0%_82%,rgba(37,99,235,0.12)_0%,transparent_56%)]"
    />
  ),
};

const VARIANT_SECTION = {
  white: "bg-white",
  mist: "bg-[linear-gradient(185deg,#f4f8ff_0%,#edf4ff_52%,#e7f0ff_100%)]",
  aurora: "bg-[linear-gradient(168deg,#f8fbff_0%,#f2f7ff_36%,#edf4ff_100%)]",
  cool: "bg-[linear-gradient(180deg,#eef4ff_0%,#e9f1ff_40%,#e2ebff_100%)]",
};

/**
 * Full-bleed section shell: background, depth layers, constrained inner column.
 */
export default function SectionLayout({
  id,
  variant = "white",
  padding = "default",
  withTechGrid = false,
  className = "",
  innerClassName = "",
  children,
}) {
  const deco = VARIANT_DECO[variant] ?? VARIANT_DECO.white;
  const skin = VARIANT_SECTION[variant] ?? VARIANT_SECTION.white;
  const pad = PADDING[padding] ?? PADDING.default;

  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden ${skin} ${pad} ${className}`.trim()}
    >
      {deco}
      {withTechGrid ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 section-tech-grid opacity-[0.48]"
        />
      ) : null}
      <div
        className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${innerClassName}`.trim()}
      >
        {children}
      </div>
    </section>
  );
}
