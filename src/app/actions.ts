"use server"

import { checkMessage, type Message } from "@/lib/message"

export type SendResult =
  | "sent"
  /** Refused by the mail service or by our own checks: certainly not delivered */
  | "refused"
  /** No clear answer (timeout, dropped connection, 5xx): it may have been delivered */
  | "unknown"

/**
 * Sends the contact form through Resend. Needs RESEND_API_KEY and CONTACT_EMAIL
 * (where messages arrive); CONTACT_FROM is a sender on a domain verified there.
 * `id` stays the same when the same message is tried again, so Resend drops
 * the duplicate.
 */
export async function sendMessage(id: string, message: Message, trap: string): Promise<SendResult> {
  const { RESEND_API_KEY: key, CONTACT_EMAIL: to, CONTACT_FROM: from } = process.env
  // Bots fill the hidden field: let them think it worked
  if (trap) return "sent"
  if (!key || !to) return "refused"
  if (typeof id !== "string" || !/^[\w-]{8,64}$/.test(id)) return "refused"
  if (Object.values(message ?? {}).some((v) => typeof v !== "string")) return "refused"
  if (Object.keys(checkMessage(message)).length) return "refused"

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": id,
      },
      body: JSON.stringify({
        from: from ?? "Portfolio <onboarding@resend.dev>",
        to,
        reply_to: message.email.trim(),
        subject: `Portfolio: message from ${message.name.trim().replace(/\s+/g, " ")}`,
        text: `${message.text.trim()}\n\n${message.name.trim()}\n${message.email.trim()}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (res.ok) return "sent"
    return res.status >= 500 ? "unknown" : "refused"
  } catch {
    return "unknown"
  }
}
