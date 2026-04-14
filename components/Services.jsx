import Reveal from "./Reveal";

export default function Services({ content }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal as="h2" className="text-2xl font-bold text-[#102a3a] sm:text-3xl">
        {content.title}
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {content.items.map((service, index) => (
          <Reveal
            as="article"
            key={service.title}
            delay={index * 70}
            className="motion-card rounded-2xl border border-[#d9e2e8] bg-white p-6 shadow-sm hover:shadow-md"
          >
            <h3 className="text-xl font-semibold text-[#102a3a]">{service.title}</h3>
            <p className="mt-3 leading-relaxed text-[#4f6677]">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
