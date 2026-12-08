import type { ReactNode } from "react"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

/* Shared building blocks for case-study pages (Figma "Story — Project Details") */

export function Figure({
  n,
  caption,
  tag,
  children,
  className,
}: {
  n: string
  caption: string
  tag?: string
  children: ReactNode
  className?: string
}) {
  return (
    <Reveal>
      <figure className="flex flex-col gap-3.5">
        <div
          className={cn(
            "panel relative overflow-hidden rounded-[20px] md:rounded-[28px]",
            className
          )}
        >
          {children}
        </div>
        <figcaption className="flex items-center justify-end gap-3 pl-6 text-[12px] text-dim md:text-[13px]">
          <span className="min-w-0 text-right">
            <span className="mr-2.5">{n}</span>
            {caption}
          </span>
          {tag ? (
            <span className="rounded-[6px] bg-white/6 px-2 py-1 text-[10px] font-medium tracking-[0.08em] uppercase">
              {tag}
            </span>
          ) : null}
        </figcaption>
      </figure>
    </Reveal>
  )
}

export function ChapterHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
      <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
        {eyebrow}
      </p>
      <h2 className="glow-sm text-[clamp(32px,3.4vw,48px)] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-fg">
        {title}
      </h2>
    </Reveal>
  )
}

export function SubHead({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <Reveal>
      <div id={id} className="flex scroll-mt-28 flex-col gap-4 md:gap-6">
        <h3 className="text-[24px] leading-[1.25] font-medium tracking-[-0.01em] text-fg md:text-[26px]">
          {title}
        </h3>
        <div className="flex flex-col gap-2 text-[16px] leading-[1.65] text-dim md:text-[18px]">
          {children}
        </div>
      </div>
    </Reveal>
  )
}

export function SplitRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="flex flex-col gap-5 md:flex-row md:gap-16">
        <h3 className="text-[24px] leading-[1.25] font-medium tracking-[-0.01em] text-fg md:w-[220px] md:shrink-0 md:text-[26px] lg:w-[300px]">
          {title}
        </h3>
        <div className="flex min-w-0 flex-1 flex-col gap-4 text-[17px] leading-[1.6] text-dim md:gap-[22px] md:text-[19px]">
          {children}
        </div>
      </div>
    </Reveal>
  )
}

