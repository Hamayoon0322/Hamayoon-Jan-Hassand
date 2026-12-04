"use client";

import { useState, type FormEvent } from "react";
import { submitContactMessage } from "@/lib/contact";

export function ContactForm() {
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setStatus("");
    const result = await submitContactMessage({
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      topic: String(data.get("topic") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });
    setStatus(result.message);
    setBusy(false);
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit}>
      <p className="callout">This form is a frontend preview only. It will not send or store your message. A secure service and privacy notice must be configured before launch.</p>
      <label className="field-label" htmlFor="contact-name">Name
        <input className="field-control" id="contact-name" name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label className="field-label" htmlFor="contact-email">Email
        <input className="field-control" id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className="field-label" htmlFor="contact-topic">Topic <span className="field-help">Optional</span>
        <input className="field-control" id="contact-topic" name="topic" maxLength={160} />
      </label>
      <label className="field-label" htmlFor="contact-message">Message <span className="field-help" id="contact-message-help">Required · 10–4,000 characters</span>
        <textarea className="field-control" id="contact-message" name="message" aria-describedby="contact-message-help" required minLength={10} maxLength={4000} rows={7} />
      </label>
      <button className="button" type="submit" disabled={busy}>{busy ? "CHECKING…" : "CHECK FORM AVAILABILITY"}</button>
      {status ? <p className="inline-status" role="status">{status}</p> : null}
    </form>
  );
}
