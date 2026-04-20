const ACCENT_LINE_CLASS = {
  blue: "from-[#3b82f6] to-[#2563eb] shadow-[0_0_20px_-4px_rgba(37,99,235,0.45)]",
  purple: "from-[var(--accent)] to-[var(--accent-soft)] shadow-[0_0_20px_-4px_rgba(124,58,237,0.42)]",
  blend: "from-[var(--accent)] to-[var(--primary)] shadow-[0_0_24px_-4px_rgba(124,58,237,0.45)]",
};

export default function SectionIntro({
  title,
  subtitle,
  className = "",
  accent = "blend",
  tone = "default",
}) {
  const accentClass = ACCENT_LINE_CLASS[accent] ?? ACCENT_LINE_CLASS.blend;
  const titleTone =
    tone === "onDark" ? "text-white" : "text-[var(--foreground)]";
  const subtitleTone = tone === "onDark" ? "text-white/85" : "text-[var(--muted)]";

  return (
    <header className={`space-y-5 text-right ${className}`.trim()}>
      <div className="mr-0 ml-auto flex w-full max-w-3xl flex-col gap-3.5">
        <span
          aria-hidden
          className={`mr-0 ml-auto h-1 w-14 rounded-full bg-gradient-to-l opacity-95 ${accentClass}`}
        />
        <h2
          className={`w-full text-right text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-[2rem] ${titleTone}`}
        >
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p
          className={`mr-0 ml-auto w-full max-w-2xl text-right text-base leading-relaxed sm:text-lg ${subtitleTone}`}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
