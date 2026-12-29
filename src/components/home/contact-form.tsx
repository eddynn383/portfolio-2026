"use client"

import { CircleAlert } from "lucide-react"
import { type CSSProperties, type FormEvent, useRef, useState } from "react"
import { sendMessage } from "@/app/actions"
import { CaretLabel, DisplayHeading, GlassCard, PillLink, pillClass } from "@/components/site/primitives"
import { checkMessage, type Message, type MessageErrors } from "@/lib/message"
import { cn } from "@/lib/utils"

type Status = "idle" | "sending" | "sent" | "refused" | "unknown" | "mail-app"

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email" },
  { name: "text", label: "What are you building?" },
] as const

/** A check drawn square by square, like the pictograms on the Hobbies page */
function PixelCheck() {
  const cells = [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [7, 0]]
  return (
    <svg aria-hidden viewBox="0 0 8 6" className="h-9 w-12" fill="#f5f5f5">
      {cells.map(([x, y], i) => (
        <rect
          key={x}
          x={x + 0.06}
          y={y + 0.06}
          width={0.88}
          height={0.88}
          className="px-cell"
          style={{ "--d": `${i * 45}ms` } as CSSProperties}
        />
      ))}
    </svg>
  )
}

/**
 * Contact form. Errors show when you press Send, then clear as you fix them;
 * the text stays in place whatever happens. Without a mail service configured
 * (`canSend`) it opens the visitor's own email app with the message filled in.
 */
export function ContactForm({ email, canSend }: { email: string; canSend: boolean }) {
  const [message, setMessage] = useState<Message>({ name: "", email: "", text: "" })
  const [errors, setErrors] = useState<MessageErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  /** Same message, same id: trying again can't create a second one */
  const id = useRef<string | null>(null)

  const change = (name: keyof Message, value: string) => {
    const next = { ...message, [name]: value }
    id.current = null
    setMessage(next)
    // Only fields that already show an error are checked while typing
    if (errors[name]) setErrors({ ...errors, [name]: checkMessage(next)[name] })
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === "sending") return
    const found = checkMessage(message)
    setErrors(found)
    const first = fields.find((f) => found[f.name])
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus()
      return
    }

    if (!canSend) {
      const subject = encodeURIComponent(`Project from ${message.name.trim()}`)
      const body = encodeURIComponent(`${message.text.trim()}\n\n${message.name.trim()}\n${message.email.trim()}`)
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
      setStatus("mail-app")
      return
    }

    const trap = String(new FormData(e.currentTarget).get("company") ?? "")
    id.current ??= crypto.randomUUID()
    setStatus("sending")
    let result: Status
    try {
      result = await sendMessage(id.current, message, trap)
    } catch {
      result = "unknown"
    }
    setStatus(result)
    if (result === "sent") requestAnimationFrame(() => done.current?.focus())
  }

  const notice =
    status === "unknown"
      ? {
          title: "I can’t tell if this arrived.",
          text: "The connection dropped. Your text is still here, so try again. Sending twice won’t create a second message.",
        }
      : status === "refused"
        ? { title: "This didn’t send.", text: `Your text is still here. Try again, or write to ${email}.` }
        : status === "mail-app"
          ? {
              title: "Finish in your email app.",
              text: `It should have opened with your message filled in. If it didn’t, write to ${email}.`,
            }
          : null

  return (
    <GlassCard tilt={false} className="rounded-[24px] p-5 md:p-8">
      {status === "sent" ? (
        <div ref={done} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 outline-none">
          <PixelCheck />
          <DisplayHeading as="h3" size="sm" serif={`${message.name.trim().split(/\s+/)[0]}.`} className="break-words">
            Got it,
          </DisplayHeading>
          <p className="max-w-full text-[17px] leading-[1.5] break-words text-dim">I’ll answer at {message.email.trim()}.</p>
          <PillLink href="/work" variant="ghost">
            See the work
          </PillLink>
        </div>
      ) : (
        <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-5">
          <div aria-live="polite" className="contents">
            {notice ? (
              <div className="flex flex-col rounded-[12px] border border-[#6b6b6b] px-4 py-3.5 text-[15px] leading-[22px]">
                <p className="font-medium text-fg">{notice.title}</p>
                <p className="text-dim">{notice.text}</p>
              </div>
            ) : null}
          </div>

          {fields.map((f) => {
            const error = errors[f.name]
            const props = {
              id: `contact-${f.name}`,
              name: f.name,
              value: message[f.name],
              readOnly: status === "sending",
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `contact-${f.name}-error` : undefined,
              onChange: (e: { target: { value: string } }) => change(f.name, e.target.value),
              className: cn(
                "w-full rounded-[12px] border bg-[#0c0c0c] px-3.5 text-[16px] text-fg transition-colors outline-none focus-visible:border-fg focus-visible:ring-2 focus-visible:ring-ring",
                f.name === "text" ? "min-h-31 resize-y py-2.5 leading-[1.5]" : "h-11",
                error ? "border-[#ff8a80] ring-1 ring-[#ff8a80]" : "border-[#6b6b6b] hover:border-[#8a8a8a]"
              ),
            }
            return (
              <div key={f.name} className="flex flex-col gap-2">
                <label htmlFor={props.id} className="text-[15px] leading-[22px] font-medium text-fg">
                  {f.label}
                </label>
                {f.name === "text" ? (
                  <textarea {...props} />
                ) : (
                  <input {...props} type={f.name === "email" ? "email" : "text"} autoComplete={f.autoComplete} />
                )}
                {error ? (
                  <p id={`contact-${f.name}-error`} className="flex animate-in gap-2 text-[15px] leading-[22px] text-[#ff9d95] duration-200 fade-in slide-in-from-top-1">
                    <CircleAlert aria-hidden className="mt-0.5 size-[18px] shrink-0" />
                    {error}
                  </p>
                ) : null}
              </div>
            )
          })}

          {/* Hidden from people; bots fill it in */}
          <div aria-hidden className="absolute -left-[9999px]">
            <label>
              Company
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <button
            type="submit"
            aria-disabled={status === "sending"}
            className={pillClass("primary", "L", "w-full aria-disabled:opacity-70 md:w-fit")}
          >
            {status === "sending" ? (
              <>
                Sending
                <span aria-hidden className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="size-1.5 animate-[caret-blink_0.9s_steps(1)_infinite] bg-current"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </span>
              </>
            ) : status === "unknown" || status === "refused" ? (
              "Try again"
            ) : (
              <CaretLabel>Send message</CaretLabel>
            )}
          </button>
        </form>
      )}
    </GlassCard>
  )
}
