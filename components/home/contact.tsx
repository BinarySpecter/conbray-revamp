"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle,
  Clock,
  Copy,
  EnvelopeSimple,
  PaperPlaneTilt,
  Phone,
} from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { BUDGETS, CATEGORIES, SITE } from "@/lib/content";
import { Reveal } from "@/components/reveal";

type FormState = {
  name: string;
  brand: string;
  email: string;
  phone: string;
  budget: string;
  category: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY_FORM: FormState = {
  name: "",
  brand: "",
  email: "",
  phone: "",
  budget: "",
  category: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please add your name.";
  if (!values.brand.trim()) errors.brand = "Please add your brand or company.";
  if (!values.email.trim()) {
    errors.email = "Please add your work email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "That email doesn't look right. Check it once more.";
  }
  if (values.phone.trim()) {
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = "Please add a valid phone number, or leave this empty.";
    }
  }
  if (!values.message.trim()) {
    errors.message = "Tell us a little about the campaign.";
  } else if (values.message.trim().length < 12) {
    errors.message = "A sentence or two helps us come back with a sharper shortlist.";
  }
  return errors;
}

function buildEmailBody(values: FormState) {
  return [
    "Hi Conbray team,",
    "",
    "Here's the campaign brief:",
    "",
    `Name: ${values.name.trim()}`,
    `Brand / company: ${values.brand.trim()}`,
    `Work email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || "Not shared"}`,
    `Budget range: ${values.budget.trim() || "Not specified"}`,
    `Category: ${values.category.trim() || "Not specified"}`,
    "",
    "About the campaign:",
    values.message.trim(),
    "",
    "Sent from conbray.com",
  ].join("\n");
}

function buildMailto(values: FormState) {
  const category = values.category ? ` (${values.category})` : "";
  const subject = `Campaign brief: ${values.brand.trim()}${category}`;
  const body = buildEmailBody(values);
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const FIELD_IDS: (keyof FormState)[] = [
  "name",
  "brand",
  "email",
  "phone",
  "budget",
  "category",
  "message",
];

export function ContactSection() {
  const [values, setValues] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [mode, setMode] = useState<"form" | "ready">("form");
  const [mailto, setMailto] = useState("");
  const [copied, setCopied] = useState<"idle" | "copied" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const readyHeadingRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (mode !== "ready") return;
    cardRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    readyHeadingRef.current?.focus({ preventScroll: true });
  }, [mode, reduce]);

  const update = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = FIELD_IDS.find((field) => nextErrors[field]);
    if (firstError) {
      const element = formRef.current?.querySelector<HTMLElement>(`#contact-${firstError}`);
      element?.focus();
      return;
    }

    const nextMailto = buildMailto(values);
    setMailto(nextMailto);
    setCopied("idle");
    setMode("ready");
    // Hand off to the visitor's mail app with everything pre-filled.
    window.setTimeout(() => {
      window.location.href = nextMailto;
    }, 180);
  };

  const handleCopy = async () => {
    const subject = `Campaign brief: ${values.brand.trim()}${values.category ? ` (${values.category})` : ""}`;
    const body = `To: ${SITE.email}\nSubject: ${subject}\n\n${buildEmailBody(values)}`;
    try {
      await navigator.clipboard.writeText(body);
      setCopied("copied");
    } catch {
      setCopied("error");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad scroll-mt-4 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-[70rem]">
          <h2 id="contact-heading" className="section-title">
            Enough talk. Send us your <span className="text-signal">next brief.</span>
          </h2>
          <p className="mt-5 max-w-[44rem] text-pretty text-[1.02rem] leading-relaxed text-ink/65 md:text-[1.1rem]">
            Let us show you how we work. Tell us about the campaign and we&apos;ll come back with a
            creator shortlist and a plan. Or skip the form and contact us directly.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Direct contact rail */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="space-y-8">
                <div>
                  <p className="label text-ink/65">Email us</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group mt-2 inline-flex items-start gap-2 break-words font-display text-[clamp(1.28rem,1.95vw,1.86rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.04em] text-ink transition-colors hover:text-signal-deep"
                  >
                    {SITE.email}
                    <ArrowUpRight
                      size={22}
                      weight="bold"
                      aria-hidden="true"
                      className="mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>

                <div className="border-t border-ink/15 pt-8">
                  <p className="label text-ink/65">Call us</p>
                  <a
                    href={SITE.phoneHref}
                    className="group mt-2 inline-flex items-start gap-2 font-display text-[clamp(1.45rem,2.3vw,2.2rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.04em] text-ink transition-colors hover:text-signal-deep"
                  >
                    {SITE.phoneDisplay}
                    <ArrowUpRight
                      size={22}
                      weight="bold"
                      aria-hidden="true"
                      className="mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>

                <div className="flex items-start gap-3 rounded-[20px] border border-ink/12 bg-paper-soft p-4">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-signal/15 text-signal-deep">
                    <Clock size={17} weight="bold" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-bold text-ink">We reply within one business day.</p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-ink/60">
                      Prefer to skip the form? Email or call us directly and we&apos;ll pick it up
                      from there.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden border-t border-ink/15 pt-6 lg:block">
                <p className="label-sm text-ink/65">Conbray campaign desk</p>
                <div className="mt-3 flex max-w-[22rem] flex-col gap-2">
                  <p className="w-fit rounded-2xl rounded-bl-sm bg-ink px-3.5 py-2 text-[0.86rem] font-semibold text-paper">
                    Need creators for a launch.
                  </p>
                  <p className="w-fit self-end rounded-2xl rounded-br-sm bg-signal px-3.5 py-2 text-[0.86rem] font-semibold text-ink">
                    Vetted shortlist. We run the rest.
                  </p>
                  <p className="w-fit rounded-2xl rounded-bl-sm bg-ink px-3.5 py-2 text-[0.86rem] font-semibold text-paper">
                    Send it.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Brief form / ready panel */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div ref={cardRef} className="rounded-[28px] border border-ink/12 bg-paper-soft p-5 shadow-[0_30px_70px_-52px_rgba(17,17,16,0.55)] sm:p-7 lg:p-8">
              {mode === "form" ? (
                <>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <h3 className="font-display text-[1.75rem] font-extrabold uppercase leading-none tracking-[-0.045em] text-ink">
                      Tell us about the campaign
                    </h3>
                    <span className="hidden rounded-full border border-ink/15 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink/65 sm:inline-block">
                      Takes 2 minutes
                    </span>
                  </div>

                  <form ref={formRef} noValidate onSubmit={handleSubmit} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Full name <span className="text-signal-deep">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(event) => update("name", event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className="field-input"
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className="mt-1.5 text-[0.8rem] font-semibold text-[#9f230e]">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-brand" className="field-label">
                        Brand / company <span className="text-signal-deep">*</span>
                      </label>
                      <input
                        id="contact-brand"
                        name="brand"
                        type="text"
                        autoComplete="organization"
                        placeholder="Brand or company name"
                        value={values.brand}
                        onChange={(event) => update("brand", event.target.value)}
                        aria-invalid={Boolean(errors.brand)}
                        aria-describedby={errors.brand ? "contact-brand-error" : undefined}
                        className="field-input"
                      />
                      {errors.brand ? (
                        <p id="contact-brand-error" className="mt-1.5 text-[0.8rem] font-semibold text-[#9f230e]">
                          {errors.brand}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="field-label">
                        Work email <span className="text-signal-deep">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@brand.com"
                        value={values.email}
                        onChange={(event) => update("email", event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className="field-input"
                      />
                      {errors.email ? (
                        <p id="contact-email-error" className="mt-1.5 text-[0.8rem] font-semibold text-[#9f230e]">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="field-label">
                        Phone <span className="font-sans normal-case tracking-normal text-ink/65">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91"
                        value={values.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                        className="field-input"
                      />
                      {errors.phone ? (
                        <p id="contact-phone-error" className="mt-1.5 text-[0.8rem] font-semibold text-[#9f230e]">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="field-label">
                        Budget range <span className="font-sans normal-case tracking-normal text-ink/65">(optional)</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={values.budget}
                        onChange={(event) => update("budget", event.target.value)}
                        className={`field-input ${values.budget ? "" : "text-ink/65"}`}
                      >
                        <option value="" disabled>
                          Select a range
                        </option>
                        {BUDGETS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-category" className="field-label">
                        Category <span className="font-sans normal-case tracking-normal text-ink/65">(optional)</span>
                      </label>
                      <select
                        id="contact-category"
                        name="category"
                        value={values.category}
                        onChange={(event) => update("category", event.target.value)}
                        className={`field-input ${values.category ? "" : "text-ink/65"}`}
                      >
                        <option value="" disabled>
                          Select a category
                        </option>
                        {CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className="field-label">
                        Tell us about the campaign <span className="text-signal-deep">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Goals, timeline, what you're launching, creators you already have in mind..."
                        value={values.message}
                        onChange={(event) => update("message", event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        className="field-input min-h-[124px] resize-y"
                      />
                      {errors.message ? (
                        <p id="contact-message-error" className="mt-1.5 text-[0.8rem] font-semibold text-[#9f230e]">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <button type="submit" className="btn btn-primary w-full sm:w-auto">
                        Send brief
                        <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                      </button>
                      <p className="max-w-[19rem] text-[0.78rem] leading-snug text-ink/65">
                        We only use these details to reply about your campaign. No lists, no spam.
                        Read our{" "}
                        <Link href="/privacy" className="font-semibold text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex min-h-[470px] flex-col justify-center py-4" role="status" aria-live="polite">
                  <span className="flex size-14 items-center justify-center rounded-full bg-signal text-ink">
                    <CheckCircle size={30} weight="fill" aria-hidden="true" />
                  </span>
                  <h3
                    ref={readyHeadingRef}
                    tabIndex={-1}
                    className="mt-6 scroll-mt-28 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em] text-ink outline-none"
                  >
                    One last step: hit send.
                  </h3>
                  <p className="mt-4 max-w-[30rem] text-[1rem] leading-relaxed text-ink/65">
                    We&apos;ve opened a pre-filled email draft to{" "}
                    <span className="font-semibold text-ink">{SITE.email}</span>. Send it from your
                    mail app and we&apos;ll reply within one business day.
                  </p>

                  <div className="mt-6 max-w-[34rem] rounded-[18px] border border-ink/12 bg-paper p-4">
                    <p className="label-sm text-ink/65">Your brief</p>
                    <p className="mt-2 text-[0.92rem] font-bold text-ink">
                      {values.brand} <span className="text-ink/65">·</span>{" "}
                      {values.category || "Category not specified"}{" "}
                      <span className="text-ink/65">·</span>{" "}
                      {values.budget || "Budget not specified"}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[0.86rem] leading-relaxed text-ink/60">
                      {values.message}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a href={mailto} className="btn btn-primary">
                      Open email draft
                      <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                    </a>
                    <button type="button" onClick={handleCopy} className="btn btn-outline">
                      {copied === "copied" ? (
                        <>
                          Copied
                          <Check size={16} weight="bold" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Copy brief
                          <Copy size={16} weight="bold" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("form")}
                      className="inline-flex items-center gap-1.5 px-2 py-2 text-[0.88rem] font-bold text-ink/65 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                    >
                      <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                      Edit brief
                    </button>
                  </div>

                  {copied === "error" ? (
                    <p className="mt-3 text-[0.82rem] font-semibold text-[#9f230e]">
                      Clipboard access was blocked. Select and copy the text from the draft, or use
                      the email link above.
                    </p>
                  ) : null}

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/12 pt-5 text-[0.86rem] text-ink/60">
                    <span>Draft didn&apos;t open?</span>
                    <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 font-bold text-ink underline decoration-signal decoration-2 underline-offset-4">
                      <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
                      {SITE.email}
                    </a>
                    <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 font-bold text-ink underline decoration-signal decoration-2 underline-offset-4">
                      <Phone size={15} weight="bold" aria-hidden="true" />
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
