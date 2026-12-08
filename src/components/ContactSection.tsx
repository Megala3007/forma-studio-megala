"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
} from "lucide-react";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = "Please enter your name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!trimmedMessage) {
    errors.message = "Please tell us a bit about your project.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  function handleFieldChange(field: keyof FormValues, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
    setValues({ name: "", email: "", message: "" });
  }

  function handleReset() {
    setSubmittedData(null);
    setErrors({});
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-ink/10 bg-warm-cream py-16 text-ink transition-colors duration-300 sm:py-24 lg:py-28 dark:bg-warm-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-stone">
                03 / Start a Project
              </p>
              <h2 className="font-display text-[clamp(1.6rem,1.15rem+1.7vw,2.5rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-ink">
                Let&apos;s Build Something Unforgettable.
              </h2>
              <p className="mt-4 max-w-md text-[0.95rem] leading-[1.65] text-stone sm:mt-5 sm:text-base">
                Taking on select brand, web, and strategy engagements for Q1
                and Q2. Share your timeline and goals—our directors will respond
                personally.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-ink/12 pt-7 sm:mt-10 sm:space-y-5 sm:pt-8">
              <div className="flex items-center gap-3.5 text-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-obsidian text-lime">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                    Direct Inquiries
                  </p>
                  <a
                    href="mailto:hello@forma.studio"
                    className="font-semibold text-ink transition-colors hover:underline"
                  >
                    hello@forma.studio
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/8 text-ink">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                    Studios
                  </p>
                  <p className="font-medium text-ink">
                    Zürich · New York · Worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/8 text-ink">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                    Response Time
                  </p>
                  <p className="font-medium text-ink">Within 1 business day</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-ink/12 bg-white p-5 shadow-sm transition-colors sm:rounded-3xl sm:p-8 lg:p-10 dark:bg-warm-cream">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start py-4 sm:py-6"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-lime">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <span className="mt-5 rounded-full bg-lime px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian">
                    Inquiry Received
                  </span>
                  <h3 className="mt-4 font-display text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)] font-bold tracking-tight text-ink">
                    Thank you, {submittedData.name}.
                  </h3>
                  <p className="mt-3 max-w-lg text-[0.95rem] leading-[1.65] text-stone sm:text-base">
                    We&apos;ve received your brief and sent a confirmation note
                    to{" "}
                    <span className="font-semibold text-ink">
                      {submittedData.email}
                    </span>
                    . One of our studio partners will follow up within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-obsidian/85 sm:w-auto"
                  >
                    Send Another Message
                    <ArrowUpRight className="h-4 w-4 text-lime" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5 sm:space-y-6"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink"
                      >
                        Name <span className="text-stone">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Rivera"
                        value={values.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={`min-h-[48px] w-full rounded-xl border bg-warm-cream/60 px-4 py-3 text-base text-ink placeholder:text-stone/60 focus:outline-none focus:ring-2 sm:text-sm dark:bg-warm-white ${
                          errors.name
                            ? "border-red-600 focus:ring-red-600/20"
                            : "border-ink/15 focus:border-ink focus:ring-lime/60"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink"
                      >
                        Email <span className="text-stone">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        className={`min-h-[48px] w-full rounded-xl border bg-warm-cream/60 px-4 py-3 text-base text-ink placeholder:text-stone/60 focus:outline-none focus:ring-2 sm:text-sm dark:bg-warm-white ${
                          errors.email
                            ? "border-red-600 focus:ring-red-600/20"
                            : "border-ink/15 focus:border-ink focus:ring-lime/60"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink"
                    >
                      Project Details <span className="text-stone">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your brand, product scope, timeline, or goals..."
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange("message", e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={`min-h-[132px] w-full resize-y rounded-xl border bg-warm-cream/60 px-4 py-3.5 text-base text-ink placeholder:text-stone/60 focus:outline-none focus:ring-2 sm:text-sm dark:bg-warm-white ${
                        errors.message
                          ? "border-red-600 focus:ring-red-600/20"
                          : "border-ink/15 focus:border-ink focus:ring-lime/60"
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-stone">
                      Protected by strict studio NDA upon request.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-warm-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-lime hover:text-obsidian sm:w-auto"
                    >
                      Send Inquiry
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
