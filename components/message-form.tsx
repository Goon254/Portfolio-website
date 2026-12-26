"use client";

import { useState } from "react";

type Props = {
  kind: "contact" | "setup";
  about?: string;
  topics?: [string, string][];
  order?: string;
  replyTime: string;
};

export function MessageForm({ kind, about = "", topics = [], order = "", replyTime }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const reply = await fetch("/api/message", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, kind, order }),
      });
      if (reply.ok) return setState("sent");
      setError(((await reply.json()) as { error?: string }).error ?? "Your message was not sent.");
    } catch {
      setError("Your message was not sent. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "sent")
    return <div className="notice" role="status"><strong>Message sent.</strong> We reply within {replyTime}.</div>;

  const setup = kind === "setup";
  return (
    <form className="form" onSubmit={send}>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={100} /></div>
      <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="business">Business name</label><input id="business" name="business" autoComplete="organization" maxLength={150} /></div>
      <div className="field">
        <label htmlFor="website">Website <span className="hint">if you have one</span></label>
        <input id="website" name="website" inputMode="url" autoCapitalize="none" maxLength={300} />
      </div>
      {topics.length > 0 && (
        <div className="field">
          <label htmlFor="about">What do you need?</label>
          <select id="about" name="about" defaultValue={about}>
            <option value="">I’m not sure yet</option>
            {topics.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor="message">{setup ? "About your business" : "Message"}</label>
        {setup && <span className="hint" id="message-hint">What you sell, where you serve customers, and up to three competitors.</span>}
        <textarea id="message" name="message" required minLength={5} maxLength={4000} aria-describedby={setup ? "message-hint" : undefined} />
      </div>
      <div className="trap" aria-hidden="true"><label>Fax<input name="company_fax" tabIndex={-1} autoComplete="off" /></label></div>
      {error && <div className="notice bad" role="alert"><strong>Not sent.</strong> {error}</div>}
      <div><button className="button" disabled={state === "sending"}>{state === "sending" ? "Sending" : setup ? "Send details" : "Send message"}</button></div>
    </form>
  );
}
