import { Check } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/*
 * One marker for every list and card on the site, in the site's own neutral
 * style: a small circle with the item's number, a check (goals) or a dot.
 */

const sizes = {
  xs: "size-[18px] text-[9px]",
  sm: "size-6 text-[11px]",
  md: "size-8 text-[13px]",
}

export function Marker({
  n,
  check = false,
  size = "sm",
  className,
}: {
  n?: number
  check?: boolean
  size?: keyof typeof sizes
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-white/8 font-mono font-medium text-fg ring-1 ring-white/15",
        sizes[size],
        className
      )}
    >
      {check ? (
        <Check className="size-[55%]" strokeWidth={2.5} />
      ) : n === undefined ? (
        <span className="size-1.5 rounded-full bg-fg/70" />
      ) : (
        String(n).padStart(2, "0")
      )}
    </span>
  )
}

/** Text list with markers — `ordered` numbers the items, `check` ticks them (goals, principles) */
export function List({
  items,
  ordered = false,
  check = false,
  className,
}: {
  items: { key: string; content: ReactNode }[]
  ordered?: boolean
  check?: boolean
  className?: string
}) {
  const Tag = ordered ? "ol" : "ul"
  return (
    <Tag className={cn("flex flex-col gap-4 md:gap-5", className)}>
      {items.map((it, i) => (
        <li key={it.key} className="flex gap-3.5">
          <Marker n={ordered ? i + 1 : undefined} check={check} className="mt-[0.2em]" />
          <span className="min-w-0">{it.content}</span>
        </li>
      ))}
    </Tag>
  )
}
