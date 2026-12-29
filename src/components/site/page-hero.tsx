import type { ReactNode } from "react"
import { Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

/**
 * First section of Work, Education and Hobbies: the page title, then one line
 * of context. Phones: fills the screen under the nav, text at the bottom.
 */
export function PageHero({
  title,
  description,
  className,
}: {
  title: ReactNode
  description: ReactNode
  className?: string
}) {
  return (
    <Section
      className={cn(
        "flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-end gap-5 pb-14 md:min-h-0 md:gap-6 md:pt-10 md:pb-0",
        className
      )}
    >
      {title}
      <Reveal
        delay={0.5}
        className="max-w-[560px] text-[16px] leading-[1.5] text-dim md:ml-[calc(50%+40px)] md:text-[17px]"
      >
        {description}
      </Reveal>
    </Section>
  )
}
