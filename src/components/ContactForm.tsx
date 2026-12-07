"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { dict: Dictionary["contact"]; email: string };
type Status = "idle" | "sending" | "sent" | "error";

// Access key de Web3Forms (https://web3forms.com). Es pública: está pensada para usarse en el navegador.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const fieldClass =
  "mt-2 w-full rounded-md border border-line bg-surface px-4 py-3 text-bone placeholder:text-muted focus:border-brass focus:outline-none";

export default function ContactForm({ dict, email }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", accessKey);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="subject" value="Nuevo mensaje desde el portfolio" />
      <input type="hidden" name="from_name" value="Portfolio" />
      {/* Trampa antispam de Web3Forms: las personas no la ven, los bots la completan. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {!accessKey && (
        <p className="rounded-md border border-brass/40 bg-brass-soft px-4 py-3 text-sm">
          {dict.notConfigured}{" "}
          <a href={`mailto:${email}`} className="font-semibold text-brass underline">
            {email}
          </a>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-muted">{dict.name}</span>
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block">
          <span className="text-sm text-muted">{dict.email}</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm text-muted">{dict.message}</span>
        <textarea name="message" required rows={5} className={`${fieldClass} resize-y`} />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!accessKey || status === "sending"}
          className="rounded-md bg-brass px-5 py-3 font-semibold text-ground transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "sending" ? dict.sending : dict.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && <span className="text-brass">{dict.sent}</span>}
          {status === "error" && <span className="text-red-300">{dict.error}</span>}
        </p>
      </div>
    </form>
  );
}
