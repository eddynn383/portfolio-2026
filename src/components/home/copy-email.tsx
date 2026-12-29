"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"
import { roundButton } from "@/components/site/primitives"
import { cn } from "@/lib/utils"

/** The address as a link, with a button that copies it and says so */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const icon = "absolute size-[18px] transition-[scale,opacity] duration-200"
  return (
    <div className="flex items-center gap-3 lg:self-start">
      <a
        href={`mailto:${email}`}
        className="rounded py-2 text-[20px] leading-[1.3] font-medium tracking-[-0.015em] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring md:text-[22px]"
      >
        {email}
      </a>
      <button
        type="button"
        aria-label="Copy email address"
        onClick={() => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})}
        className={cn(roundButton, "relative")}
      >
        <Copy aria-hidden className={cn(icon, copied && "scale-50 opacity-0")} />
        <Check aria-hidden className={cn(icon, !copied && "scale-50 opacity-0")} />
      </button>
      <span role="status" className="text-[15px] text-dim">
        {copied ? "Copied" : ""}
      </span>
    </div>
  )
}
