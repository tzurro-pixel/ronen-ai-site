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
  "motion-button inline-flex items-center justify-center rounded-full bg-[#3AAFA9] px-6 py-3 font-semibold text-white shadow-[0_4px_20px_-6px_rgba(58,175,169,0.5)] transition-[transform,box-shadow,background-color] duration-200 hover:bg-[#2f9792] hover:shadow-[0_10px_28px_-8px_rgba(47,151,146,0.5)] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70";

const inputClass =
  "w-full rounded-xl border border-[#cdd8df] bg-[#f8fbfc] px-4 py-3 text-[#102a3a] placeholder:text-[#7a919f] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#b9cad6] hover:bg-white focus-visible:border-[#3AAFA9]/50 focus-visible:shadow-[0_0_0_3px_rgba(58,175,169,0.12)]";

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
        <SectionIntro title={content.title} subtitle={content.text} />
      </Reveal>

      <Reveal delay={100} className="mt-10 sm:mt-12 lg:mt-14">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#d0dbe6] bg-white p-7 shadow-[0_16px_56px_-24px_rgba(11,31,42,0.14)] sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -end-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(91,141,239,0.12)_0%,transparent_72%)] blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -start-12 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(58,175,169,0.1)_0%,transparent_72%)] blur-2xl"
          />

          <form id="contact-form" onSubmit={onSubmit} className="relative space-y-4" noValidate>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[#335264]">{content.labels.name}</span>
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
              <span className="text-sm font-medium text-[#335264]">{content.labels.email}</span>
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
              <span className="text-sm font-medium text-[#335264]">{content.labels.message}</span>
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
                className={`text-sm ${status === "success" ? "text-[#2f9792]" : "text-rose-500"}`}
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
