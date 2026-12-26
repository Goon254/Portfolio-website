import { site } from "./site";

type Mail = { subject: string; text: string; replyTo?: string; /** Stops the same event being emailed twice. */ key?: string };

export const emailReady = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM && process.env.OWNER_EMAIL);

/** Sends a message to the owner through Resend. */
export async function emailOwner(mail: Mail): Promise<void> {
  if (!emailReady()) throw new Error("Email is not set up");
  const reply = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "content-type": "application/json",
      ...(mail.key ? { "idempotency-key": mail.key } : {}),
    },
    body: JSON.stringify({
      from: `${site.name} <${process.env.EMAIL_FROM}>`,
      to: [process.env.OWNER_EMAIL],
      subject: mail.subject.replace(/[\r\n]+/g, " ").slice(0, 180),
      text: mail.text,
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!reply.ok) throw new Error(`Email failed with status ${reply.status}`);
}
