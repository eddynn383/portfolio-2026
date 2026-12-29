import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"
import { TiltSurface } from "@/components/site/tilt-surface"
import { cn } from "@/lib/utils"

export const headingSizes = {
  /* Page titles: "Always learning." 160/180 */
  hero: "text-[clamp(60px,11.1vw,160px)] leading-[0.97] tracking-[-0.05em] glow-lg",
  /* Section titles "From tourism to AI." 88/92 */
  lg: "text-[clamp(42px,6.1vw,88px)] leading-[1.045] tracking-[-0.04em]",
  /* Card titles "On my desk right now." 44/50 */
  sm: "text-[clamp(32px,3.06vw,44px)] leading-[1.1] tracking-[-0.03em]",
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
  stack,
}: {
  as?: "h1" | "h2" | "h3" | "p"
  size?: keyof typeof headingSizes
  serif?: ReactNode
  children?: ReactNode
  className?: string
  serifClassName?: string
  /** The serif part always starts its own line */
  stack?: boolean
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
      {children && serif ? " " : null}
      {serif ? (
        <span
          className={cn(
            "font-display-serif text-[1.12em] tracking-[-0.02em]",
            stack && "block",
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

export const pillVariants = {
  // A glint crosses the button
  primary:
    "border-transparent bg-fg text-[#0a0a0a] before:-translate-x-full before:skew-x-[-20deg] before:bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.16),transparent)] hover:shadow-[0_0_28px_rgba(255,255,255,0.35)] hover:before:translate-x-full before:duration-0 hover:before:duration-700",
  // White rises from the bottom edge
  ghost:
    "border-chip-border bg-chip text-fg before:translate-y-[102%] before:bg-fg before:duration-[400ms] hover:border-fg hover:text-[#0a0a0a] hover:bg-fg hover:[transition:color_300ms,border-color_300ms,scale_200ms,background-color_0s_360ms] hover:before:translate-y-0",
} as const

/** Control heights used site-wide: S 28, M 36, L 44 */
export const pillSizes = {
  S: "h-7 px-3 text-[13px]",
  M: "h-9 px-4 text-[14px]",
  L: "h-11 px-5 text-[16px]",
} as const

export function pillClass(
  variant: keyof typeof pillVariants = "primary",
  size: keyof typeof pillSizes = "L",
  className?: string
) {
  return cn(
    "group/pill relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full border font-medium transition-[color,border-color,box-shadow,scale] duration-300 outline-none before:absolute before:inset-0 before:-z-10 before:transition-transform before:ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96] active:duration-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink [&_svg]:size-4",
    pillVariants[variant],
    pillSizes[size],
    className
  )
}

/** The square caret of the logo, blinking at the end of a button's label on hover */
export function CaretLabel({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:-translate-x-[5px]">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute right-[9px] size-[7px] scale-0 bg-current transition-[scale] duration-300 group-hover/pill:scale-100 group-hover/pill:animate-[caret-blink_1s_steps(1)_0.4s_infinite]"
      />
    </>
  )
}

/* Rounded call-to-action link */
export function PillLink({
  href,
  variant = "primary",
  size = "L",
  className,
  children,
  external,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: string
  variant?: keyof typeof pillVariants
  size?: keyof typeof pillSizes
  external?: boolean
}) {
  const cls = pillClass(variant, size, className)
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

/** Closing section of a page: a statement on the left, what to do next on the right */
export function Closing({ title, serif, children }: { title: string; serif: string; children: ReactNode }) {
  return (
    <Section className="flex flex-col gap-7 pt-28 pb-18 md:pt-40 md:pb-32 lg:flex-row lg:items-end lg:justify-between lg:pt-50 lg:pb-40">
      <DisplayHeading serif={serif} stack>
        {title}
      </DisplayHeading>
      <div className="flex flex-col gap-3 sm:flex-row lg:pb-4">{children}</div>
    </Section>
  )
}

/** Round icon button (arrows of the carousels, + / − of the accordion) */
export const roundButton =
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-chip-border bg-chip cursor-pointer text-fg transition-[color,background-color,border-color,scale] outline-none hover:border-fg hover:bg-fg hover:text-[#0a0a0a] active:scale-90 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"

/** Dot of a path or timeline. `on` = the latest step. */
export function PathDot({ on, className }: { on?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block size-[18px] shrink-0 rounded-full",
        on ? "bg-fg shadow-[0_0_20px_rgba(255,255,255,0.8)]" : "border border-white/45 bg-ink",
        className
      )}
    />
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
