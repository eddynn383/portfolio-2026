import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/*
 * One marker for every list and card on the site: a small tinted circle with
 * the item's number (ordered) or a dot (unordered). Takes the page's --accent.
 */

const sizes = {
  xs: "size-[18px] text-[9px]",
  sm: "size-6 text-[11px]",
  md: "size-8 text-[13px]",
}

export function Marker({ n, size = "sm", className }: { n?: number; size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--accent,#ffffff)_18%,transparent)] font-mono font-medium text-fg ring-1 ring-[color-mix(in_srgb,var(--accent,#ffffff)_50%,transparent)]",
        sizes[size],
        className
      )}
    >
      {n === undefined ? (
        <span className="size-1.5 rounded-full bg-[var(--accent,#ffffff)]" />
      ) : (
        String(n).padStart(2, "0")
      )}
    </span>
  )
}

/** Text list with markers — `ordered` numbers the items */
export function List({
  items,
  ordered = false,
  className,
}: {
  items: { key: string; content: ReactNode }[]
  ordered?: boolean
  className?: string
}) {
  const Tag = ordered ? "ol" : "ul"
  return (
    <Tag className={cn("flex flex-col gap-4 md:gap-5", className)}>
      {items.map((it, i) => (
        <li key={it.key} className="flex gap-3.5">
          <Marker n={ordered ? i + 1 : undefined} className="mt-[0.2em]" />
          <span className="min-w-0">{it.content}</span>
        </li>
      ))}
    </Tag>
  )
}
