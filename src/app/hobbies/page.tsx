import type { Metadata } from "next"
import { PixelGlyph } from "@/components/hobbies/pixel-glyph"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { DisplayHeading, GlassCard, headingSizes, PillLink, Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { SwapIcon } from "@/components/site/swap-icon"
import { hobbies, rightNow } from "@/content/hobbies"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Hobbies",
  description: "What I do when I'm not designing components.",
}

const cardTitle = "font-display-serif tracking-[-0.02em] text-fg"
const body = "text-[16px] leading-[1.5] text-dim md:text-[17px]"

export default function HobbiesPage() {
  return (
    <>
      <PageHero
        title={<AnimatedTitle text="Life" serif="off-screen." className={headingSizes.hero} />}
        description={<p>What I do when I’m not designing components, and why it quietly makes me better at it.</p>}
      />

      {/* Phones: "Right now" comes last */}
      <Section
        aria-label="Hobbies"
        className="grid gap-3 pt-6 md:grid-cols-2 md:gap-5 md:pt-20 lg:grid-cols-6 lg:pt-24"
      >
        <Reveal className="md:col-span-2 lg:col-span-4">
          <GlassCard className="flex h-full flex-col justify-between gap-[18px] rounded-[24px] p-2.5 md:flex-row md:gap-8 md:p-4">
            <div className="flex flex-1 flex-col items-start justify-between gap-[18px] px-2.5 pt-2.5 md:pt-5 md:pr-0 md:pb-2 md:pl-5">
              <div className="flex flex-col gap-1.5 md:gap-3">
                <h2 className={cn(cardTitle, "text-[36px] leading-[1.1] md:text-[56px] md:leading-[1.04]")}>
                  Game design
                </h2>
                <p className={body}>
                  Designing my own strategy game: systems, balancing and UI, one rule at a time. A design system, but
                  for a whole world.
                </p>
              </div>
              <PillLink href="/work/mandatul" variant="ghost">
                See Mandatul
                <SwapIcon />
              </PillLink>
            </div>
            <PixelGlyph name="game" className="h-[290px] w-full shrink-0 md:h-[420px] md:w-[420px] xl:w-[452px]" />
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08} className="max-md:order-last md:col-span-2 lg:col-span-2">
          <GlassCard className="flex h-full flex-col justify-between gap-8 rounded-[24px] p-5 md:p-8">
            <DisplayHeading size="sm" serif="now.">
              Right
            </DisplayHeading>
            <dl className="flex flex-col gap-6 text-[16px] leading-[1.5] md:gap-7 md:text-[17px]">
              {rightNow.map((r) => (
                <div key={r.label} className="flex gap-4">
                  <dt className="w-[92px] shrink-0 text-dim">{r.label}</dt>
                  <dd className="font-medium">{r.title}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </Reveal>

        {hobbies.map((h, i) => (
          <Reveal
            key={h.title}
            delay={(i % 3) * 0.08}
            className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === hobbies.length - 1 && "md:max-lg:col-span-2")}
          >
            <GlassCard className="flex h-full flex-col rounded-[24px] p-2.5 md:p-3">
              <PixelGlyph name={h.glyph} className={cn("h-[260px]", i < 2 && "lg:h-[300px]")} />
              <div className="flex flex-col gap-1 px-2 pt-4 pb-2 md:px-3 md:pt-5 md:pb-3.5">
                <h2 className={cn(cardTitle, "text-[30px] leading-[1.2] md:text-[36px]")}>{h.title}</h2>
                <p className={body}>{h.text}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </Section>

      <Section className="flex flex-col gap-7 pt-28 pb-18 md:pt-40 md:pb-32 lg:flex-row lg:items-end lg:justify-between lg:pt-50 lg:pb-40">
        <blockquote className="max-w-[920px] font-display-serif text-[clamp(46px,6.66vw,96px)] leading-none tracking-[-0.02em] glow">
          “Every hobby is a design problem in disguise.”
        </blockquote>
        <PillLink href="/#contact" className="sm:w-fit lg:mb-4">
          Get in touch
          <SwapIcon />
        </PillLink>
      </Section>
    </>
  )
}
