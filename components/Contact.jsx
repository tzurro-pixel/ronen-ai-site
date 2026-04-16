"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const initialValues = {
  name: "",
  email: "",
  message: "",
};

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
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="rounded-3xl border border-[#d9e2e8] bg-white p-7 text-[#102a3a] shadow-sm sm:p-10">
        <h2 className="text-2xl font-bold sm:text-3xl">{content.title}</h2>
        <p className="mt-3 max-w-3xl text-lg text-[#4f6677]">{content.text}</p>

        <form id="contact-form" onSubmit={onSubmit} className="mt-7 space-y-4" noValidate>
          <label className="block space-y-2">
            <span className="text-sm font-medium text-[#335264]">{content.labels.name}</span>
            <input
              className="w-full rounded-xl border border-[#cdd8df] bg-[#f8fbfc] px-4 py-3 text-[#102a3a] placeholder:text-[#7a919f]"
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
              className="w-full rounded-xl border border-[#cdd8df] bg-[#f8fbfc] px-4 py-3 text-[#102a3a] placeholder:text-[#7a919f]"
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
              className="min-h-32 w-full rounded-xl border border-[#cdd8df] bg-[#f8fbfc] px-4 py-3 text-[#102a3a] placeholder:text-[#7a919f]"
              name="message"
              value={values.message}
              onChange={onInputChange}
              placeholder={content.placeholders.message}
            />
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="motion-button inline-flex items-center justify-center rounded-full bg-[#3AAFA9] px-6 py-3 font-semibold text-white shadow-sm hover:bg-[#2f9792] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
          >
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
      </Reveal>
    </section>
  );
}
