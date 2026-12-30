"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { Reveal } from "./Reveal";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { lang } = usePortfolio();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorDetail, setErrorDetail] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const { contacts } = portfolioData;
  const t = uiStrings.contact;
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (botcheck) {
      setSubmitState("success");
      return;
    }

    if (!web3FormsKey) {
      setErrorDetail(t.form.setupNote[lang]);
      setSubmitState("error");
      return;
    }

    setSubmitState("submitting");
    setErrorDetail("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || "Portfolio Contact Inquiry",
          message: message.trim(),
          botcheck: false,
          from_name: "Portfolio Website - Khoirul Fazri",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitState("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setErrorDetail(data.message || t.form.errorFallback[lang]);
        setSubmitState("error");
      }
    } catch {
      setErrorDetail(t.form.errorFallback[lang]);
      setSubmitState("error");
    }
  };

  const waHref = `https://wa.me/${contacts.whatsappNumber}?text=${encodeURIComponent(
    lang === "id"
      ? "Halo Khoirul, saya melihat portofolio Anda dan ingin berdiskusi."
      : "Hi Khoirul, I came across your portfolio and would like to connect."
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Index Rule */}
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              06 / {t.eyebrow[lang]}
            </span>
            <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
          </div>

          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-white">
              {t.title[lang]}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.subtitle[lang]}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Frosted Glass Direct Channels Ledger */}
          <Reveal className="lg:col-span-5" delay={70}>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.directHeading[lang]}
            </p>

            <div className="glass-panel divide-y divide-zinc-900/10 overflow-hidden rounded-xl dark:divide-white/10">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-3 p-4 sm:px-5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${contacts.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-zinc-950 hover:underline dark:text-white"
                  >
                    {contacts.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="glass-chip inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-800 transition-colors hover:border-zinc-900/35 hover:text-zinc-950 dark:text-zinc-200 dark:hover:border-white/35 dark:hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-zinc-950 dark:text-white" />
                      <span>{t.copied[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{t.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp Row */}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 p-4 transition-colors hover:bg-zinc-950/[0.04] sm:px-5 dark:hover:bg-white/[0.05]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-950 tabular-nums dark:text-white">
                    {contacts.whatsappDisplay}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600 transition-colors group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white">
                  <span>{t.chatWhatsapp[lang]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* LinkedIn Row */}
              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 p-4 transition-colors hover:bg-zinc-950/[0.04] sm:px-5 dark:hover:bg-white/[0.05]"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-950 dark:text-white">
                    {contacts.linkedinDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:group-hover:text-white" />
              </a>

              {/* GitHub Row */}
              <a
                href={contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 p-4 transition-colors hover:bg-zinc-950/[0.04] sm:px-5 dark:hover:bg-white/[0.05]"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-950 dark:text-white">
                    {contacts.githubDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:group-hover:text-white" />
              </a>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.availabilityNote[lang]}
            </p>
          </Reveal>

          {/* Right Column: Frosted Glass Direct Message Form */}
          <Reveal className="lg:col-span-7" delay={140}>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.form.title[lang]}
            </p>

            <form
              onSubmit={handleSubmit}
              className="glass-panel space-y-4 rounded-xl p-5 sm:p-6"
            >
              {/* Anti-Spam Honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    {t.form.nameLabel[lang]}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder[lang]}
                    className="glass-input w-full rounded-lg px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-500 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    {t.form.emailLabel[lang]}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.form.emailPlaceholder[lang]}
                    className="glass-input w-full rounded-lg px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-500 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  {t.form.subjectLabel[lang]}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.form.subjectPlaceholder[lang]}
                  className="glass-input w-full rounded-lg px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-500 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  {t.form.messageLabel[lang]}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.form.messagePlaceholder[lang]}
                  className="glass-input w-full resize-y rounded-lg px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-500 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
              </div>

              {submitState === "success" ? (
                <div
                  role="status"
                  className="glass-chip rounded-lg border-zinc-900/25 px-3.5 py-2.5 text-xs text-zinc-900 dark:border-white/25 dark:text-zinc-100"
                >
                  <p className="font-semibold">{t.form.successTitle[lang]}</p>
                  <p className="mt-0.5 text-zinc-600 dark:text-zinc-300">
                    {t.form.successDesc[lang]}
                  </p>
                </div>
              ) : null}

              {submitState === "error" ? (
                <div
                  role="alert"
                  className="glass-chip rounded-lg border-zinc-900/25 px-3.5 py-2.5 text-xs text-zinc-900 dark:border-white/25 dark:text-zinc-100"
                >
                  <p className="font-semibold">{t.form.errorTitle[lang]}</p>
                  <p className="mt-0.5 text-zinc-600 dark:text-zinc-300">
                    {errorDetail || t.form.errorFallback[lang]}
                  </p>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitState === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {submitState === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.form.sending[lang]}</span>
                  </>
                ) : (
                  <span>{t.form.submit[lang]}</span>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
