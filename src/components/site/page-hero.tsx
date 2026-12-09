import { ArrowDown } from "lucide-react"
import type { ReactNode } from "react"
import { Eyebrow, Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

/** "Scroll to …" cue at the bottom of every first section. */
export function ScrollCue({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group flex flex-col items-center gap-2 self-center rounded-xl text-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowDown aria-hidden className="size-8 animate-bounce text-fg" strokeWidth={1.5} />
      <span className="text-[13px] text-dim transition-colors group-hover:text-fg">{label}</span>
    </a>
  )
}

/**
 * First section of every page — same structure everywhere:
 * title at the top, description on the right, scroll cue at the bottom
 * (on phones the title and description are grouped in the middle).
 * Fills the screen under the nav.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  extra,
  top,
  visual,
  scrollTo,
  scrollLabel = "Scroll to explore",
  className,
  descriptionClassName,
  scrollCueClassName,
}: {
  eyebrow?: string
  title: ReactNode
  /** Optional: case studies leave it out */
  description?: ReactNode
  /** Optional content under the description (a link, chips…) */
  extra?: ReactNode
  /** Optional row above the title (e.g. a back link) */
  top?: ReactNode
  /** Optional full-width visual between the title and the description */
  visual?: ReactNode
  scrollTo: string
  scrollLabel?: string
  className?: string
  /** Extra classes for the description block (e.g. hide it where `visual` shows it) */
  descriptionClassName?: string
  /** Extra classes for the scroll cue (e.g. hide it on phones) */
  scrollCueClassName?: string
}) {
  return (
    <Section
      className={cn(
        "flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-between gap-10 pt-10 pb-10 md:pt-16 lg:pt-20",
        className
      )}
    >
      {/* Phones: title + description stay together, left-aligned and centred
          vertically. From md up the wrapper dissolves (`contents`) and the
          pieces spread out over the screen as before. */}
      <div className="flex flex-1 flex-col justify-center gap-6 md:contents">
        <div className="flex flex-col gap-8 md:gap-12">
          {top}
          <div className="flex flex-col gap-5 md:gap-7">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {title}
          </div>
        </div>
        {visual}
        {description || extra ? (
          <Reveal delay={0.5} className={cn("flex justify-start md:justify-end", descriptionClassName)}>
            <div className="flex max-w-[560px] flex-col gap-4 text-[15px] leading-[1.5] text-dim md:text-[18px]">
              {description}
              {extra}
            </div>
          </Reveal>
        ) : null}
      </div>
      <div className={cn("flex justify-center", scrollCueClassName)}>
        <ScrollCue href={`#${scrollTo}`} label={scrollLabel} />
      </div>
    </Section>
  )
}
