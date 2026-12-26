import { z } from "zod";
import { findItem } from "@/lib/catalog";
import { emailOwner, emailReady } from "@/lib/email";
import { use, visitor } from "@/lib/limits";

const text = (max: number) => z.string().trim().max(max).default("");
const Message = z.object({
  kind: z.enum(["contact", "setup"]),
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.email("Enter an email address we can reply to.").max(200),
  business: text(150),
  website: text(300),
  about: text(40),
  message: z.string().trim().min(5, "Tell us a little more in your message.").max(4000),
  order: text(100),
  company_fax: text(200), // hidden from people; only bots fill it in
});

export async function POST(request: Request) {
  const parsed = Message.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the form and try again." }, { status: 400 });
  const m = parsed.data;
  if (m.company_fax) return Response.json({ ok: true });
  if (!emailReady()) return Response.json({ error: "This form isn’t connected yet, so your message was not sent." }, { status: 503 });
  if ((await use(`message:${visitor(request)}`, 3600)) > 6)
    return Response.json({ error: "Too many messages from this connection. Try again in an hour." }, { status: 429 });

  const item = findItem(m.about);
  try {
    await emailOwner({
      subject: m.kind === "setup" ? `Setup details from ${m.business || m.name}` : `Website message from ${m.name}${item ? `: ${item.name}` : ""}`,
      replyTo: m.email,
      text: [
        `Name: ${m.name}`,
        `Email: ${m.email}`,
        `Business: ${m.business || "Not given"}`,
        `Website: ${m.website || "Not given"}`,
        item ? `About: ${item.name}` : "",
        m.order ? `Order: ${m.order}` : "",
        "",
        m.message,
      ].filter((line, i) => line || i === 6).join("\n"),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Message failed", error);
    return Response.json({ error: "Your message was not sent. Try again in a minute." }, { status: 502 });
  }
}
