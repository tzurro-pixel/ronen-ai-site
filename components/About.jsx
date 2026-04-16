import Image from "next/image";
import Reveal from "./Reveal";

export default function About({ content }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-10 md:flex-row-reverse md:items-center md:justify-between">
        <Reveal className="max-w-2xl text-right">
          <h2 className="text-2xl font-bold text-[#102a3a] sm:text-3xl">{content.title}</h2>
          <p className="mt-4 leading-relaxed text-[#4f6677] sm:text-lg">{content.summary}</p>
          <ul className="mt-5 space-y-2 text-[#355466]">
            {content.highlights.map((item) => (
              <li key={item} className="flex items-start justify-start gap-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-[#3AAFA9]" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-sm sm:max-w-md md:mx-0 md:w-[43%]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(58,175,169,0.2)_0%,rgba(145,174,202,0.16)_44%,transparent_74%)] blur-3xl"
          />
          <div className="relative h-[390px] overflow-hidden sm:h-[430px]">
            <Image
              src={content.profile.imageSrc}
              alt={content.profile.imageAlt}
              fill
              className="object-contain object-center"
              sizes="(max-width: 768px) 80vw, 420px"
            />
          </div>
          <div className="mt-3 text-center">
            <p className="text-base font-semibold text-[#173849]">{content.profile.name}</p>
            <p className="mt-1 text-sm text-[#4f6677]">{content.profile.role}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
