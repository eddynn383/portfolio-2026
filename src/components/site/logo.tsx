import Link from "next/link"
import { cn } from "@/lib/utils"

/**
 * Personal logo — "BEN" with the caret (Figma 45:791, Logo explorations III · D).
 * B and N in Inter Medium, the E in Instrument Serif Italic (slightly larger),
 * followed by the square caret from the site's typewriter titles.
 * `height` is the height of the mark box; everything scales from it.
 * The caret blinks while the logo is hovered.
 */
export function Logo({
  height = 72,
  className,
  href = "/",
  label = "Eduard Nicolae Boboc, home",
}: {
  height?: number
  className?: string
  href?: string | null
  /** What the link says to screen readers */
  label?: string
}) {
  const fontSize = height * 0.7

  const mark = (
    <span
      aria-hidden
      className={cn("group/logo relative flex shrink-0 items-center", className)}
      style={{ height }}
    >
      {/* Soft ink patch so the background grid doesn't cut through the letters */}
      <span
        className="absolute -inset-x-[0.2em] -inset-y-[0.05em] rounded-[0.3em] bg-ink blur-[3px]"
        style={{ fontSize }}
      />
      <span
        className="relative inline-flex items-baseline leading-none font-medium whitespace-nowrap text-fg"
        style={{
          fontSize,
          letterSpacing: "-0.04em",
          textShadow: "0 0 0.25em rgba(255,255,255,0.35)",
        }}
      >
        <span style={{ letterSpacing: "0.03em" }}>B</span>
        <span className="font-display-serif" style={{ fontSize: "1.18em", letterSpacing: "0.02em" }}>
          E
        </span>
        <span>N</span>
        <span
          className="ml-[0.08em] inline-block size-[0.4em] bg-fg shadow-[0_0_0.3em_rgba(255,255,255,0.6)] motion-safe:group-hover/logo:animate-[caret-blink_1s_steps(1)_infinite]"
        />
      </span>
    </span>
  )

  if (href === null) return mark
  return (
    <Link
      href={href}
      aria-label={label}
      className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {mark}
    </Link>
  )
}
