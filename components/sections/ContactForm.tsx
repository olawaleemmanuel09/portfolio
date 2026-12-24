"use client";

import { useRef, useState } from "react";
import { timeframes, type EnquiryContext } from "@/lib/enquiry";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ needs, context }: { needs: string[]; context?: EnquiryContext }) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const sending = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;

    // Read the form BEFORE touching state. React flushes updates from a submit
    // synchronously, which clears the event's currentTarget, and FormData built
    // after that point comes back empty.
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;

    if (!payload.name?.trim() || !payload.email?.trim() || !payload.message?.trim()) {
      setMessage("Name, email and message are all required.");
      setState("error");
      return;
    }

    sending.current = true;
    setState("sending");

    // AbortSignal.timeout is absent in older Safari versions. Use the
    // widely supported AbortController so older phones can submit normally.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMessage(data.error ?? "That did not send. Try again, or email me directly.");
        setState("error");
        return;
      }

      setState("sent");
    } catch {
      setMessage("That did not send. Try again, or email me directly.");
      setState("error");
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  if (state === "sent") {
    return (
      <div className="border-t border-ink pt-8" data-hero="1" role="status">
        <p className="t-display-sm">Message received.</p>
        <p className="t-body mt-4 text-muted">
          Thank you for sharing the details.
        </p>
      </div>
    );
  }

  return (
    <form method="post" action="/api/contact" onSubmit={onSubmit} className="grid gap-7" data-hero="1" aria-busy={state === "sending"}>
      {context && <><p className="t-small text-muted">Regarding: {context.label}</p><input type="hidden" name="source" value={context.path} /></>}
      <Field name="name" label="Name" required />
      <Field name="email" label="Email" type="email" required />
      <Field name="company" label="Company" />

      <div className="grid gap-2">
        <label htmlFor="need" className="t-small text-muted">
          What do you need help with? (optional)
        </label>
        <select
          id="need"
          name="need"
          className="t-body border-b border-rule bg-transparent py-2 outline-none transition-colors focus:border-[var(--color-accent)]"
          defaultValue={context?.need ?? ""}
        >
          <option value="">Choose a topic</option>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <label htmlFor="timeframe" className="t-small text-muted">When would you like to start? (optional)</label>
        <select id="timeframe" name="timeframe" defaultValue="" className="t-body border-b border-rule bg-transparent py-2 outline-none transition-colors focus:border-[var(--color-accent)]">
          <option value="">Choose a timeframe</option>
          {timeframes.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="t-small text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          placeholder={context?.need ? "What is the current workflow, and what would you like to improve?" : "Tell me about your project, workflow or role."}
          className="t-body resize-none border-b border-rule bg-transparent py-2 outline-none transition-colors focus:border-[var(--color-accent)]"
        />
      </div>

      <p className="t-small text-muted">Your contact details and message are emailed to Olawale so he can reply. The service or portfolio page you came from is included when available. Please leave out confidential client information.</p>

      <noscript><p className="t-small text-muted">This form requires JavaScript. Please use <a className="underline" href="mailto:olawaleemmanuel100@gmail.com">direct email</a> instead.</p></noscript>

      {/* spam trap, never shown to a person */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="grid gap-4 pt-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="group relative w-full overflow-hidden border border-ink px-7 py-3 disabled:opacity-50 sm:w-fit"
        >
          <span className="t-small relative z-10 transition-colors duration-[400ms] group-hover:text-paper">
            {state === "sending" ? "Sending" : "Send enquiry"}
          </span>
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--color-accent)] transition-transform duration-[400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-y-100" />
        </button>

        <p className="t-small text-muted">Prefer email? <a className="underline underline-offset-4" href="mailto:olawaleemmanuel100@gmail.com">Email me directly</a>.</p>

        {state === "error" && (
          <p className="t-small text-live" role="alert">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="t-small text-muted">
        {label}{!required && " (optional)"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={name === "email" ? 200 : name === "company" ? 160 : 120}
        autoComplete={name === "company" ? "organization" : name}
        className="t-body border-b border-rule bg-transparent py-2 outline-none transition-colors focus:border-[var(--color-accent)]"
      />
    </div>
  );
}
