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
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#b9cadb]/95 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-[#c5d3e4]/90 to-transparent"
      />
    </>
  ),
  mist: (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/4 h-[min(28rem,50vw)] w-[min(28rem,50vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,141,239,0.2)_0%,transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-1/4 h-[min(24rem,45vw)] w-[min(24rem,45vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(58,175,169,0.14)_0%,transparent_68%)] blur-2xl"
      />
    </>
  ),
  aurora: (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[42%] w-[min(100%,56rem)] -translate-x-1/2 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(91,141,239,0.16)_0%,transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(58,175,169,0.13)_0%,transparent_70%)] blur-3xl"
      />
    </>
  ),
  cool: (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_100%_18%,rgba(255,255,255,0.62)_0%,transparent_56%),radial-gradient(ellipse_72%_52%_at_0%_82%,rgba(91,141,239,0.12)_0%,transparent_52%)]"
    />
  ),
};

const VARIANT_SECTION = {
  white: "bg-[#f2f6fb]",
  mist: "bg-[linear-gradient(185deg,#eef4fb_0%,#e3ecf6_48%,#d7e3f0_100%)]",
  aurora: "bg-[linear-gradient(168deg,#f0f5fb_0%,#e2ebf5_36%,#d5e0ed_100%)]",
  cool: "bg-[linear-gradient(180deg,#dde5f0_0%,#d3dce8_38%,#c8d4e4_100%)]",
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
