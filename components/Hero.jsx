"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const TYPING_SPEED_MS = 24;
const SECOND_MESSAGE_DELAY_MS = 200;
const REPLIES_DELAY_MS = 220;

export default function Hero({ content }) {
  const [typedMessage, setTypedMessage] = useState("");
  const [showSecondMessage, setShowSecondMessage] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);

  const messageOne = useMemo(() => content.messageOne, [content.messageOne]);

  useEffect(() => {
    let currentIndex = 0;
    let secondMessageTimer;
    let quickRepliesTimer;
    let reducedMotionTimer;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      reducedMotionTimer = window.setTimeout(() => {
        setTypedMessage(messageOne);
        setShowSecondMessage(true);
        setShowQuickReplies(true);
      }, 0);

      return () => {
        window.clearTimeout(reducedMotionTimer);
      };
    }

    const typeInterval = window.setInterval(() => {
      currentIndex += 1;
      setTypedMessage(messageOne.slice(0, currentIndex));

      if (currentIndex >= messageOne.length) {
        window.clearInterval(typeInterval);

        secondMessageTimer = window.setTimeout(() => {
          setShowSecondMessage(true);

          quickRepliesTimer = window.setTimeout(() => {
            setShowQuickReplies(true);
          }, REPLIES_DELAY_MS);
        }, SECOND_MESSAGE_DELAY_MS);
      }
    }, TYPING_SPEED_MS);

    return () => {
      window.clearInterval(typeInterval);
      window.clearTimeout(secondMessageTimer);
      window.clearTimeout(quickRepliesTimer);
      window.clearTimeout(reducedMotionTimer);
    };
  }, [messageOne]);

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
      className="bg-[radial-gradient(circle_at_65%_30%,rgba(58,175,169,0.18),transparent_60%),linear-gradient(135deg,#F8FAFC_0%,#EDF4F7_60%,#E8F3F6_100%)] text-[#102a3a]"
      aria-labelledby="hero-main-title"
    >
      <div className="mx-auto max-w-7xl px-3 py-14 sm:px-4 sm:py-16 lg:px-5 lg:py-[4.5rem]">
        <div className="mx-auto mb-7 max-w-5xl space-y-3 text-center">
          <h1 id="hero-main-title" className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <h2 className="text-lg font-medium text-[#4f6677] sm:text-2xl">{content.subtitle}</h2>
        </div>

        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-start md:gap-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-8 left-[24%] right-[24%] hidden rounded-full bg-gradient-to-r from-[#3AAFA9]/12 via-[#5B8DEF]/10 to-[#3AAFA9]/12 blur-2xl md:block"
          />

          <div className="relative z-10 w-full rounded-3xl border border-[#d4e0e6] bg-white p-3 shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:p-4 md:w-[55%]">
            <div className="flex items-center gap-2 border-b border-[#e3ebf0] pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3AAFA9]" aria-hidden="true" />
              <p id="hero-chat-title" className="text-sm font-medium text-[#4f6677]">
                {content.introLabel}
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <div className="max-w-3xl rounded-2xl rounded-tr-md border border-[#d6e8e7] bg-[#f2fbfa] px-4 py-3">
                <p className="whitespace-pre-line leading-relaxed text-[#173849] sm:text-lg">
                  {typedMessage}
                  {typedMessage.length < messageOne.length ? (
                    <span
                      className="mr-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#5f889e] align-middle"
                      aria-hidden="true"
                    />
                  ) : null}
                </p>
              </div>

              <div
                className={`max-w-xl rounded-2xl rounded-tr-md border border-[#d8e2e8] bg-[#f8fbfd] px-4 py-3 transition-all duration-300 ${
                  showSecondMessage
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-1 opacity-0"
                }`}
              >
                <p className="leading-relaxed text-[#3f5d70] sm:text-lg">{content.messageTwo}</p>
              </div>
            </div>

            <ul
              className={`mt-5 grid gap-2 sm:grid-cols-2 transition-all duration-300 ${
                showQuickReplies
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1 opacity-0"
              }`}
              aria-label="אפשרויות ניווט מהיר"
            >
              {content.quickReplies.map((reply) => (
                <li key={reply.label}>
                  <button
                    type="button"
                    onClick={() => handleReplyClick(reply.target)}
                  className="motion-button w-full rounded-xl border border-[#b9d8d6] bg-[#f5fbfb] px-4 py-3 text-right text-sm font-medium text-[#1f4c5b] hover:border-[#3AAFA9] hover:bg-[#eaf7f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3AAFA9] sm:text-base"
                  >
                    {reply.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 w-full max-w-xs self-start sm:max-w-sm md:-mr-4 md:mt-0 md:w-[40%] md:max-w-[300px]">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-[#3AAFA9]/28 via-[#5B8DEF]/18 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-[#d4e0e6] bg-white/85 p-2 shadow-[0_10px_30px_rgba(58,175,169,0.25)]">
              <div className="relative h-[350px] overflow-hidden rounded-xl sm:h-[395px] md:h-[370px]">
                <Image
                  src={content.profile.imageSrc}
                  alt={content.profile.imageAlt}
                  fill
                  priority
                  className="object-cover object-[center_24%]"
                  sizes="(max-width: 1279px) 80vw, 420px"
                />
              </div>
            </div>

            <div className="absolute bottom-4 right-4 rounded-xl border border-[#d7e8e7] bg-white/92 px-4 py-3 backdrop-blur">
              <p className="text-base font-semibold text-[#173849]">{content.profile.name}</p>
              <p className="mt-1 text-sm text-[#4f6677]">{content.profile.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
