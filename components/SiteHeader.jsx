"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function SiteHeader({ content }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(content.items[0]?.href || "");

  const sectionHrefs = useMemo(
    () => content.items.map((item) => item.href).filter((href) => href.startsWith("#")),
    [content.items]
  );

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = sectionHrefs
      .map((href) => document.querySelector(href))
      .filter((section) => section instanceof HTMLElement);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (!visibleEntry?.target?.id) {
          return;
        }

        setActiveHref(`#${visibleEntry.target.id}`);
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname, sectionHrefs]);

  const resolveHref = (href) => {
    if (pathname === "/" || !href.startsWith("#")) {
      return href;
    }

    return `/${href}`;
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        isScrolled
          ? "border-[color:var(--border)] bg-white/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-[color:var(--background)]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/#top"
          className="motion-link text-base font-bold text-[var(--foreground)] sm:text-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          {content.brand}
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="rounded-lg border border-[color:var(--border)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition hover:border-[color:var(--accent-soft)] hover:bg-[rgba(124,58,237,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          aria-label={isMenuOpen ? content.closeButtonLabel : content.menuButtonLabel}
        >
          {isMenuOpen ? content.closeButtonText : content.menuButtonText}
        </button>

        <nav aria-label="ניווט ראשי" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {content.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={resolveHref(item.href)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`motion-link rounded-full px-4 py-2 text-sm font-medium ${
                    pathname === "/" && activeHref === item.href
                      ? "bg-[linear-gradient(135deg,var(--primary),#3b82f6_62%,var(--accent))] text-white shadow-[0_12px_20px_-14px_rgba(37,99,235,0.62)]"
                      : "text-[var(--muted)] hover:bg-[rgba(124,58,237,0.09)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div
        id="site-menu"
        className={`overflow-hidden border-t border-[color:var(--border)] bg-white transition-[max-height,opacity] duration-200 md:hidden ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="ניווט מובייל" className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <ul className="space-y-1">
            {content.items.map((item) => (
              <li key={`mobile-${item.href}`}>
                <Link
                  href={resolveHref(item.href)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    pathname === "/" && activeHref === item.href
                      ? "bg-[linear-gradient(135deg,var(--primary),#3b82f6_62%,var(--accent))] text-white"
                      : "text-[var(--muted)] hover:bg-[rgba(124,58,237,0.09)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
