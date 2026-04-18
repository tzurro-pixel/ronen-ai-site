"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";
import SectionLayout from "./SectionLayout";

const initialValues = {
  name: "",
  email: "",
  message: "",
};

const submitButtonClass =
  "cta-gradient-btn motion-button inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70";

const inputClass =
  "w-full rounded-xl border border-[color:var(--border)] bg-[#f8fbff] px-4 py-3 text-[var(--foreground)] placeholder:text-[#7a8aa1] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#c7d3e4] hover:bg-white focus-visible:border-[color:var(--accent-soft)] focus-visible:shadow-[0_0_0_3px_rgba(124,58,237,0.14)]";

export default function Contact({ content }) {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState("idle");
  const [helperMessage, setHelperMessage] = useState("");

  const onInputChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("idle");
    setHelperMessage("");

    if (!values.name || !values.email || !values.message) {
      setStatus("error");
      setHelperMessage(content.validation.required);
      return;
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
    if (!isValidEmail) {
      setStatus("error");
      setHelperMessage(content.validation.invalidEmail);
      return;
    }

    setStatus("loading");

    try {
      await new Promise((resolve) => {
        setTimeout(resolve, 700);
      });

      if (typeof window !== "undefined" && !window.navigator.onLine) {
        throw new Error("offline");
      }

      setStatus("success");
      setHelperMessage(content.successMessage);
      setValues(initialValues);
    } catch {
      setStatus("error");
      setHelperMessage(content.errorMessage);
    }
  };

  return (
    <SectionLayout id="contact" variant="white" padding="relaxed">
      <Reveal>
        <SectionIntro title={content.title} subtitle={content.text} accent="blue" />
      </Reveal>

      <Reveal delay={100} className="mt-10 sm:mt-12 lg:mt-14">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[color:var(--border)] bg-white p-7 shadow-[0_16px_56px_-24px_rgba(37,99,235,0.22)] sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -end-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.2)_0%,transparent_72%)] blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -start-12 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,transparent_72%)] blur-2xl"
          />

          <form id="contact-form" onSubmit={onSubmit} className="relative space-y-4" noValidate>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--muted)]">{content.labels.name}</span>
              <input
                className={inputClass}
                name="name"
                value={values.name}
                onChange={onInputChange}
                placeholder={content.placeholders.name}
                autoComplete="name"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--muted)]">{content.labels.email}</span>
              <input
                className={inputClass}
                type="email"
                name="email"
                value={values.email}
                onChange={onInputChange}
                placeholder={content.placeholders.email}
                autoComplete="email"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--muted)]">{content.labels.message}</span>
              <textarea
                className={`${inputClass} min-h-32`}
                name="message"
                value={values.message}
                onChange={onInputChange}
                placeholder={content.placeholders.message}
              />
            </label>

            <button type="submit" disabled={status === "loading"} className={submitButtonClass}>
              {content.submitLabel}
            </button>

            {helperMessage ? (
              <p
                aria-live="polite"
                className={`text-sm ${status === "success" ? "text-[var(--accent)]" : "text-rose-500"}`}
              >
                {helperMessage}
              </p>
            ) : null}
          </form>
        </div>
      </Reveal>
    </SectionLayout>
  );
}
