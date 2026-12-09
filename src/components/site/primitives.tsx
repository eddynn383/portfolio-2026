import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"
import { TiltSurface } from "@/components/site/tilt-surface"
import { cn } from "@/lib/utils"

/* Small uppercase label above sections — "01 — Studies" */
export function Eyebrow({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-[12px] font-medium uppercase tracking-[0.08em] text-dim md:text-[13px]",
        className
      )}
      {...props}
    />
  )
}

export const headingSizes = {
  /* Page titles: "Always learning." 160/180 */
  hero: "text-[clamp(52px,11.1vw,160px)] leading-[0.95] tracking-[-0.05em] glow-lg",
  /* "The path so far." / "A bit more about me." 104/116 */
  xl: "text-[clamp(46px,7.2vw,104px)] leading-[1.02] tracking-[-0.04em] glow",
  /* CTA headings 96/108 */
  cta: "text-[clamp(42px,6.66vw,96px)] leading-none tracking-[-0.04em] glow",
  /* Section titles "Where it all started." 88/98 */
  lg: "text-[clamp(40px,6.1vw,88px)] leading-[1.05] tracking-[-0.04em] glow-sm",
  /* "Skills that fall into place." 72/80 */
  md: "text-[clamp(36px,5vw,72px)] leading-[1.05] tracking-[-0.03em] glow-sm",
  /* Card titles "On my desk right now." 44/50 */
  sm: "text-[clamp(30px,3.06vw,44px)] leading-[1.1] tracking-[-0.03em]",
} as const

/**
 * Display heading: Inter Medium + an Instrument Serif Italic tail,
 * the signature typographic move of the design.
 */
export function DisplayHeading({
  as: Tag = "h2",
  size = "lg",
  serif,
  children,
  className,
  serifClassName,
  breakBeforeSerif,
}: {
  as?: "h1" | "h2" | "h3" | "p"
  size?: keyof typeof headingSizes
  serif?: ReactNode
  children?: ReactNode
  className?: string
  serifClassName?: string
  breakBeforeSerif?: boolean
}) {
  return (
    <Tag
      className={cn(
        "font-medium text-fg text-balance",
        headingSizes[size],
        className
      )}
    >
      {children}
      {children && serif && !breakBeforeSerif ? " " : null}
      {breakBeforeSerif ? <br /> : null}
      {serif ? (
        <span
          className={cn(
            "font-display-serif text-[1.12em] tracking-[-0.02em]",
            serifClassName
          )}
        >
          {serif}
        </span>
      ) : null}
    </Tag>
  )
}

/* Opaque reeded glass surface — tilts toward the cursor, corners light up */
export function GlassCard({
  className,
  children,
  sheen = true,
  as = "div",
  tilt = true,
}: {
  className?: string
  children?: ReactNode
  sheen?: boolean
  as?: "div" | "article"
  tilt?: boolean
}) {
  return (
    <TiltSurface as={as} tilt={tilt} className={cn("glass group/glass", className)}>
      <span aria-hidden className="reeded pointer-events-none absolute inset-0 -z-10" />
      {sheen ? <span aria-hidden className="sheen pointer-events-none absolute inset-0 -z-10" /> : null}
      {children}
    </TiltSurface>
  )
}

/* Pill chip */
export function Chip({
  className,
  variant = "glass",
  ...props
}: ComponentProps<"span"> & { variant?: "glass" | "tag" | "solid" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full font-medium text-fg",
        variant === "glass" &&
          "border border-white/14 bg-white/5 px-4 py-[9px] text-[14px] backdrop-blur-[6px]",
        variant === "tag" &&
          "border border-[#2e2e2e] bg-[rgba(46,46,46,0.5)] px-3.5 py-[7px] text-[13px] backdrop-blur-[2px]",
        variant === "solid" && "bg-fg px-4 py-[9px] text-[14px] text-[#0a0a0a]",
        className
      )}
      {...props}
    />
  )
}

const pillVariants = {
  primary: "bg-fg text-[#0a0a0a] hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.35)]",
  ghost:
    "border border-white/12 bg-[rgba(46,46,46,0.5)] text-fg backdrop-blur-[2px] hover:bg-white/12",
} as const

/* Large rounded call-to-action link */
export function PillLink({
  href,
  variant = "primary",
  className,
  children,
  external,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: string
  variant?: keyof typeof pillVariants
  external?: boolean
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 whitespace-pre rounded-full px-7 py-4 text-[16px] font-medium transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring md:px-[30px] md:py-[18px] md:text-[17px]",
    pillVariants[variant],
    className
  )
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...props}>
      {children}
    </Link>
  )
}

/* Page gutter + section rhythm */
export function Section({
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={cn("relative px-5 md:px-10", className)}
      {...props}
    />
  )
}
