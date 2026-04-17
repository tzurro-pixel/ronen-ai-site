export default function SectionIntro({ title, subtitle, className = "" }) {
  return (
    <header className={`space-y-5 text-right ${className}`.trim()}>
      <div className="mr-0 ml-auto flex w-full max-w-3xl flex-col gap-3.5">
        <span
          aria-hidden
          className="mr-0 ml-auto h-1 w-14 rounded-full bg-gradient-to-l from-[#3AAFA9] to-[#5b8def] opacity-90 shadow-[0_0_20px_-2px_rgba(91,141,239,0.35)]"
        />
        <h2 className="w-full text-right text-2xl font-bold leading-snug tracking-tight text-[#102a3a] sm:text-3xl lg:text-[2rem]">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="mr-0 ml-auto w-full max-w-2xl text-right text-base leading-relaxed text-[#4f6677] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
