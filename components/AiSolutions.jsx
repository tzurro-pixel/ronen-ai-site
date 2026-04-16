import Reveal from "./Reveal";

export default function AiSolutions({ content }) {
  return (
    <section id="ai-solutions-overview" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal as="h2" className="text-2xl font-bold text-[#102a3a] sm:text-3xl">
        {content.title}
      </Reveal>

      <div className="mt-8">
        {content.items.map((item, index) => (
          <Reveal
            as="section"
            id={item.id}
            key={item.id}
            delay={index * 70}
            className={`px-5 py-10 sm:px-8 sm:py-12 ${
              index % 2 === 0 ? "bg-[#f8fbfd]" : "bg-white"
            } border-t border-[#d9e2e8] ${index === content.items.length - 1 ? "border-b" : ""}`}
          >
            <div className="max-w-4xl">
              <h3 className="text-xl font-semibold text-[#102a3a] sm:text-2xl">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-[#4f6677] sm:text-lg">{item.description}</p>
            </div>
            <a
              href="#contact-form"
              className="cta-button motion-button mt-6 inline-flex items-center justify-center rounded-full bg-[#3AAFA9] px-6 py-3 font-semibold text-white shadow-sm hover:bg-[#2f9792] hover:shadow-lg"
            >
              {item.ctaLabel}
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
