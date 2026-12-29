export type Message = { name: string; email: string; text: string }
export type MessageErrors = Partial<Record<keyof Message, string>>

/** Limits and wording shared by the form and the server action */
export function checkMessage({ name = "", email = "", text = "" }: Message): MessageErrors {
  const errors: MessageErrors = {}
  const mail = email.trim()

  if (!name.trim()) errors.name = "Add your name, so I know who to answer."
  else if (name.length > 120) errors.name = "Shorten your name to 120 characters."

  if (!mail) errors.email = "Add your email, so I can answer."
  else if (!mail.includes("@")) errors.email = "This address has no @. Type it like name@example.com."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) || mail.length > 254)
    errors.email = "This address looks incomplete. Type it like name@example.com."

  if (!text.trim()) errors.text = "Add a line or two about the project."
  else if (text.length > 5000) errors.text = "Shorten this to 5,000 characters. We can talk about the rest."

  return errors
}
