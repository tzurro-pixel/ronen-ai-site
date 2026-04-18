import Link from "next/link";
import Reveal from "./Reveal";

export default function Footer({ content }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#1d2a45] bg-[#0d1528] shadow-[0_-20px_48px_-28px_rgba(0,0,0,0.35)]">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          {content.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="motion-link text-[#c8d7e2] hover:text-[var(--accent-soft)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-[#9fb5c3]">
          {content.rights} {year}
        </p>
      </Reveal>
    </footer>
  );
}
