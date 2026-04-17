"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const TYPING_SPEED_MS = 40;

export default function Hero({ content }) {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  const videoRef = useRef(null);
  const quickRepliesWrapRef = useRef(null);
  const quickReplyItemRefs = useRef([]);
  const [hoveredQuickReplyIndex, setHoveredQuickReplyIndex] = useState(null);
  const [quickReplyHighlight, setQuickReplyHighlight] = useState({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const defaultQuickReplyHighlightIndex = useMemo(() => {
    const idx = content.quickReplies.findIndex((r) => r.target === "#ai-fit");
    return idx >= 0 ? idx : 0;
  }, [content.quickReplies]);

  const activeQuickReplyIndex =
    hoveredQuickReplyIndex ?? defaultQuickReplyHighlightIndex;

  const syncQuickReplyHighlight = useCallback(() => {
    const wrap = quickRepliesWrapRef.current;
    const itemEl = quickReplyItemRefs.current[activeQuickReplyIndex];
    if (!wrap || !itemEl) {
      return;
    }

    const wrapRect = wrap.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();

    setQuickReplyHighlight({
      top: itemRect.top - wrapRect.top,
      left: itemRect.left - wrapRect.left,
      width: itemRect.width,
      height: itemRect.height,
      opacity: 1,
    });
  }, [activeQuickReplyIndex]);

  useLayoutEffect(() => {
    syncQuickReplyHighlight();
  }, [syncQuickReplyHighlight, content.quickReplies]);

  useEffect(() => {
    const wrap = quickRepliesWrapRef.current;
    if (!wrap) {
      return;
    }

    const ro = new ResizeObserver(() => {
      syncQuickReplyHighlight();
    });
    ro.observe(wrap);
    window.addEventListener("scroll", syncQuickReplyHighlight, { passive: true });
    window.addEventListener("resize", syncQuickReplyHighlight);

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", syncQuickReplyHighlight);
      window.removeEventListener("resize", syncQuickReplyHighlight);
    };
  }, [syncQuickReplyHighlight]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsHeroVisible(true);
      return;
    }

    const visibilityTimer = window.setTimeout(() => {
      setIsHeroVisible(true);
    }, 40);

    return () => {
      window.clearTimeout(visibilityTimer);
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.3;
    }
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    let reducedMotionTimer;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      reducedMotionTimer = window.setTimeout(() => {
        setTypedMessage(content.messageOne);
      }, 0);

      return () => {
        window.clearTimeout(reducedMotionTimer);
      };
    }

    setTypedMessage("");
    const typeInterval = window.setInterval(() => {
      currentIndex += 1;
      setTypedMessage(content.messageOne.slice(0, currentIndex));

      if (currentIndex >= content.messageOne.length) {
        window.clearInterval(typeInterval);
      }
    }, TYPING_SPEED_MS);

    return () => {
      window.clearInterval(typeInterval);
      window.clearTimeout(reducedMotionTimer);
    };
  }, [content.messageOne]);

  const handleReplyClick = (target) => {
    const section = document.querySelector(target);
    if (!section) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    section.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden text-[#102a3a]"
      aria-labelledby="hero-main-title"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/blue-neui.mp4" type="video/mp4" />
      </video>

      <div className="relative z-[1] mx-auto max-w-7xl px-3 py-14 sm:px-4 sm:py-16 lg:px-5 lg:py-20">
        <div
          className={`mx-auto max-w-4xl rounded-2xl bg-[linear-gradient(140deg,rgba(11,31,42,0.34),rgba(11,31,42,0.2))] px-4 py-4 text-center text-white shadow-[0_10px_30px_rgba(11,31,42,0.16)] backdrop-blur-[2px] sm:px-6 sm:py-5 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isHeroVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <h1 id="hero-main-title" className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <h2 className="mt-3 text-center text-lg font-medium text-white/90 sm:text-2xl">
            {content.subtitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/85 sm:text-lg">
            {content.supportingText}
          </p>
        </div>

        <div
          className={`relative mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-white/55 bg-[linear-gradient(140deg,rgba(255,255,255,0.86),rgba(255,255,255,0.72))] px-4 py-4 shadow-[0_28px_72px_rgba(16,42,58,0.16),0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-[8px] sm:px-5 md:mt-10 md:max-w-[46rem] ${
            isHeroVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          } transition-all duration-700 ease-out md:delay-150 motion-reduce:transition-none`}
        >
          <div className="flex items-center gap-2 border-b border-[#dce8ef] pb-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3AAFA9]" aria-hidden="true" />
            <p id="hero-chat-title" className="text-sm font-medium text-[#4f6677]">
              {content.introLabel} - {content.messageTwo}
            </p>
          </div>

          <div className="mt-4 rounded-2xl rounded-tr-md border border-[#d6e8e7] bg-[#f2fbfa] px-4 py-3">
            <p className="whitespace-pre-line leading-relaxed text-[#173849] sm:text-lg">
              {typedMessage}
              {typedMessage.length < content.messageOne.length ? (
                <span
                  className="mr-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#5f889e] align-middle"
                  aria-hidden="true"
                />
              ) : null}
            </p>
          </div>

          <div
            ref={quickRepliesWrapRef}
            className="relative mt-4"
            onMouseLeave={() => setHoveredQuickReplyIndex(null)}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute z-0 rounded-xl transition-[top,left,width,height,opacity] duration-300 ease-out motion-reduce:transition-none"
              style={{
                top: quickReplyHighlight.top,
                left: quickReplyHighlight.left,
                width: quickReplyHighlight.width,
                height: quickReplyHighlight.height,
                opacity: quickReplyHighlight.opacity,
                backgroundColor: "var(--secondary)",
              }}
            />
            <ul className="relative z-[1] grid gap-2 sm:grid-cols-2" aria-label="אפשרויות ניווט מהיר">
              {content.quickReplies.map((reply, index) => {
                const isActive = index === activeQuickReplyIndex;

                return (
                  <li
                    key={reply.label}
                    ref={(el) => {
                      quickReplyItemRefs.current[index] = el;
                    }}
                    onMouseEnter={() => setHoveredQuickReplyIndex(index)}
                  >
                    <button
                      type="button"
                      onClick={() => handleReplyClick(reply.target)}
                      className={`motion-button relative z-[1] w-full cursor-pointer rounded-xl border px-4 py-2.5 text-right text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3AAFA9] sm:text-base ${
                        isActive
                          ? "border-transparent bg-transparent text-white"
                          : "border-[#c7dce8] bg-white/90 text-[#1f4c5b] hover:border-[#3AAFA9]/60"
                      }`}
                    >
                      {reply.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
