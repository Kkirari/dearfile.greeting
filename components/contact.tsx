"use client";

import { useLang } from "./lang-provider";
import { CONTACT_EMAIL, LINE_OA_ID, LINE_OA_URL } from "@/lib/copy";
import { LineIcon, MailIcon, ArrowIcon } from "./icons";
import { Reveal } from "./reveal";

export function Contact() {
  const { tr } = useLang();

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <Reveal>
            <p className="t-eyebrow text-accent-deep">{tr.contact.eyebrow}</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-3 t-title text-ink">{tr.contact.title}</h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 t-body text-ink-soft">{tr.contact.body}</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal delay={1}>
            <ContactCard
              href={LINE_OA_URL}
              label={tr.contact.lineLabel}
              sub={tr.contact.lineSub}
              value={LINE_OA_ID}
              icon={<LineIcon className="h-6 w-6" />}
              accent="line"
            />
          </Reveal>
          <Reveal delay={2}>
            <ContactCard
              href={`mailto:${CONTACT_EMAIL}`}
              label={tr.contact.emailLabel}
              sub={tr.contact.emailSub}
              value={CONTACT_EMAIL}
              icon={<MailIcon className="h-6 w-6" />}
              accent="mail"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  href,
  label,
  sub,
  value,
  icon,
  accent,
}: {
  href: string;
  label: string;
  sub: string;
  value: string;
  icon: React.ReactNode;
  accent: "line" | "mail";
}) {
  const tone =
    accent === "line"
      ? { bg: "bg-accent-soft", fg: "text-accent-deep", ring: "ring-accent/25" }
      : { bg: "bg-[#f6efe3]", fg: "text-postage", ring: "ring-postage/25" };

  return (
    <a
      href={href}
      target={accent === "line" ? "_blank" : undefined}
      rel={accent === "line" ? "noopener noreferrer" : undefined}
      className="group relative block overflow-hidden rounded-3xl border border-line bg-card p-7 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[18px] stitch opacity-60" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${tone.bg} ${tone.fg} ${tone.ring}`}>
            {icon}
          </span>
          <div>
            <p className="t-strong text-ink">{label}</p>
            <p className="t-caption font-bold text-muted">{sub}</p>
          </div>
        </div>
        <ArrowIcon className="h-5 w-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
      </div>

      <p className="relative mt-7 font-display text-[26px] font-medium leading-tight tracking-tight text-ink-soft sm:text-[30px]">
        {value}
      </p>
    </a>
  );
}
