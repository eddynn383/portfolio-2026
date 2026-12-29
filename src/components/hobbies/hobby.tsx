import { ArrowRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { PixelGlyph } from "@/components/hobbies/pixel-glyph"
import { DetailsHero, Facts, Next, OutLink, Pictures, TextRows } from "@/components/site/details"
import { GlassCard, PillLink, Section } from "@/components/site/primitives"
import { SwapIcon } from "@/components/site/swap-icon"
import { type HobbyData, hobbyHasDetails } from "@/content/types"
import { cn } from "@/lib/utils"

const cardTitle = "font-display-serif tracking-[-0.02em] text-fg"
const body = "text-[16px] leading-[1.5] text-dim md:text-[17px]"

const Arrow = () => (
  <ArrowRight
    aria-hidden
    strokeWidth={1.5}
    className="ml-2.5 inline-block size-[0.7em] align-[-0.02em] transition-transform duration-300 group-hover:translate-x-1.5"
  />
)

function Details({ hobby, slug, className, children }: { hobby: HobbyData; slug: string; className?: string; children: ReactNode }) {
  if (!hobbyHasDetails(hobby)) return <div className={className}>{children}</div>
  return (
    <Link
      href={`/hobbies/${slug}`}
      className={cn(
        "group block rounded-[24px] transition-[scale] duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.985] active:duration-100",
        className
      )}
    >
      {children}
    </Link>
  )
}

/** The first hobby: text on the left, a large pictogram on the right */
export function HobbyFeature({ hobby: h, slug }: { hobby: HobbyData; slug: string }) {
  const more = hobbyHasDetails(h)
  return (
    <GlassCard className="flex h-full flex-col justify-between gap-[18px] rounded-[24px] p-2.5 md:flex-row md:gap-8 md:p-4">
      <div className="flex flex-1 flex-col items-start justify-between gap-[18px] px-2.5 pt-2.5 md:pt-5 md:pr-0 md:pb-2 md:pl-5">
        <div className="flex flex-col gap-1.5 md:gap-3">
          <h2 className={cn(cardTitle, "text-[36px] leading-[1.1] md:text-[56px] md:leading-[1.04]")}>
            {more ? (
              <Link
                href={`/hobbies/${slug}`}
                className="group rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {h.title}
                <Arrow />
              </Link>
            ) : (
              h.title
            )}
          </h2>
          <p className={body}>{h.text}</p>
        </div>
        {h.link ? (
          <PillLink href={h.link} variant="ghost">
            {h.linkLabel || "Open"}
            <SwapIcon />
          </PillLink>
        ) : null}
      </div>
      <PixelGlyph rows={h.glyph} className="h-[290px] w-full shrink-0 md:h-[420px] md:w-[420px] xl:w-[452px]" />
    </GlassCard>
  )
}

export function HobbyCard({ hobby: h, slug, tall }: { hobby: HobbyData; slug: string; tall?: boolean }) {
  return (
    <Details hobby={h} slug={slug} className="h-full">
      <GlassCard className="flex h-full flex-col rounded-[24px] p-2.5 md:p-3">
        <PixelGlyph rows={h.glyph} className={cn("h-[260px]", tall && "lg:h-[300px]")} />
        <div className="flex flex-col gap-1 px-2 pt-4 pb-2 md:px-3 md:pt-5 md:pb-3.5">
          <h2 className={cn(cardTitle, "text-[30px] leading-[1.2] md:text-[36px]")}>
            {h.title}
            {hobbyHasDetails(h) ? <Arrow /> : null}
          </h2>
          <p className={body}>{h.text}</p>
        </div>
      </GlassCard>
    </Details>
  )
}

export function HobbyDetails({ hobby: h, next }: { hobby: HobbyData; next?: { slug: string; data: HobbyData } }) {
  return (
    <>
      <DetailsHero href="/hobbies" parent="Hobbies" title={h.title} lead={h.text} beside />
      <Section className="pt-8 md:pt-14">
        <GlassCard tilt={false} className="rounded-[24px] p-2.5 md:p-3">
          <PixelGlyph
            rows={h.glyph}
            className="h-[260px] md:h-[540px] md:[--px:32px] lg:[--px:40px]"
          />
        </GlassCard>
      </Section>
      <Facts items={h.details} />
      <TextRows
        rows={[
          { title: "Story.", text: h.story },
          { title: "Link.", children: h.link ? <OutLink href={h.link} /> : null },
        ]}
      />
      <Pictures images={h.images} />
      <Next serif="hobby.">{next ? <HobbyCard hobby={next.data} slug={next.slug} /> : null}</Next>
    </>
  )
}
