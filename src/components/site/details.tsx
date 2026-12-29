import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"
import { SplitRow } from "@/components/case-study/blocks"
import { Crumb } from "@/components/case-study/hero-bits"
import { DisplayHeading, Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import type { Image as Picture } from "@/content/types"
import { cn } from "@/lib/utils"

/* The details page of a study or a hobby: one template, empty parts left out */

/** Longer names get a smaller size, so they stay on one or two lines */
const titleSize = (t: string) =>
  t.length <= 14
    ? "text-[clamp(64px,13.9vw,200px)] leading-[0.92]"
    : t.length <= 24
      ? "text-[clamp(52px,9.4vw,136px)] leading-[0.95]"
      : "text-[clamp(44px,7vw,100px)] leading-[1]"

export function DetailsHero({
  href,
  parent,
  title,
  lead,
  beside,
}: {
  href: string
  parent: string
  title: string
  lead?: string
  /** The lead goes next to the title instead of under it */
  beside?: boolean
}) {
  return (
    <Section className="pt-4 md:pt-6">
      <Crumb href={href} parent={parent} here={title} />
      <div
        className={cn(
          "mt-6 flex flex-col gap-4 lg:mt-5",
          beside ? "lg:flex-row lg:items-end lg:justify-between lg:gap-10" : "md:gap-7"
        )}
      >
        <h1 className={cn("glow-lg font-display-serif tracking-[-0.03em] text-balance text-fg", titleSize(title))}>
          {title}
        </h1>
        {lead ? (
          <p
            className={cn(
              "text-[21px] leading-[1.42] tracking-[-0.01em] md:text-[26px] xl:text-[30px]",
              beside && "lg:w-[35%] lg:shrink-0 lg:pb-4"
            )}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </Section>
  )
}

export function Facts({ items }: { items: { title: string; text: string }[] }) {
  if (!items.length) return null
  return (
    <Section className="pt-10 md:pt-18">
      <dl className="grid gap-[18px] text-[16px] leading-[1.5] md:grid-cols-2 md:gap-x-5 md:gap-y-8 md:text-[17px] lg:grid-cols-4">
        {items.map((m) => (
          <div key={m.title} className="flex flex-col gap-1 md:pr-8">
            <dt className="font-medium">{m.title}</dt>
            <dd className="text-dim">{m.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** Title on the left, text on the right; a blank line starts a new paragraph */
export function TextRows({ rows }: { rows: { title: string; text?: string; children?: ReactNode }[] }) {
  const shown = rows.filter((r) => r.text || r.children)
  if (!shown.length) return null
  return (
    <Section className="flex flex-col gap-12 pt-16 md:gap-16 md:pt-24">
      {shown.map((r) => (
        <SplitRow key={r.title} title={r.title}>
          {r.text?.split(/\n{2,}/).map((t, i) => (
            <p key={i} className="max-w-[720px] whitespace-pre-line">
              {t}
            </p>
          ))}
          {r.children}
        </SplitRow>
      ))}
    </Section>
  )
}

export function OutLink({ href }: { href: string }) {
  const out = href.startsWith("http")
  return (
    <p>
      <a
        href={href}
        target={out ? "_blank" : undefined}
        rel={out ? "noreferrer" : undefined}
        className="rounded break-words text-fg underline decoration-white/30 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-2 focus-visible:ring-ring"
      >
        {href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}{" "}
        {out ? <ArrowUpRight aria-hidden className="inline-block size-[1em] align-[-0.125em]" /> : null}
      </a>
    </p>
  )
}

export function Pictures({ images }: { images: Picture[] }) {
  if (!images.length) return null
  return (
    <Section className="pt-16 md:pt-24">
      <ul className={cn("grid gap-3 md:gap-5", images.length > 1 && "md:grid-cols-2")}>
        {images.map((p) => (
          <li key={p.src}>
            <Reveal>
              <div className="relative aspect-video overflow-hidden rounded-[20px] bg-[#242424] md:rounded-[24px]">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={images.length > 1 ? "(min-width: 768px) 680px, 100vw" : "(min-width: 1440px) 1360px, 100vw"}
                  className="object-cover"
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Next({ serif, children }: { serif: string; children?: ReactNode }) {
  if (!children) return <div className="h-28" />
  return (
    <Section className="flex flex-col gap-7 pt-28 pb-18 md:pt-40 md:pb-32 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <DisplayHeading serif={serif} stack>
        Next
      </DisplayHeading>
      <div className="lg:w-[53%] lg:max-w-[720px]">{children}</div>
    </Section>
  )
}
