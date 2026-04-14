import Reveal from "./Reveal";

export default function About({ content }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="motion-card max-w-4xl rounded-3xl border border-[#d9e2e8] bg-white p-7 shadow-sm sm:p-10">
        <h2 className="text-2xl font-bold text-[#102a3a] sm:text-3xl">{content.title}</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#4f6677]">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
