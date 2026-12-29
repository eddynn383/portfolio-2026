import type { Metadata } from "next"
import { HobbyCard, HobbyFeature } from "@/components/hobbies/hobby"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { DisplayHeading, GlassCard, headingSizes, PillLink, Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { SwapIcon } from "@/components/site/swap-icon"
import { getHobbies } from "@/lib/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Hobbies",
  description: "What I do when I'm not designing components.",
}

/** Cards in rows of three; the ones left over go first, two wide cards to a row */
const rest = (n: number) => (n % 3 === 0 ? n : n % 3 === 2 ? n - 2 : Math.max(0, n - 4))

export default async function HobbiesPage() {
  const { hobbies: all, now } = await getHobbies()
  const [first, ...hobbies] = all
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
        {first ? (
          <Reveal className={cn("md:col-span-2", now.length ? "lg:col-span-4" : "lg:col-span-6")}>
            <HobbyFeature hobby={first.data} slug={first.slug} />
          </Reveal>
        ) : null}

        {now.length ? (
          <Reveal delay={0.08} className="max-md:order-last md:col-span-2 lg:col-span-2">
            <GlassCard className="flex h-full flex-col justify-between gap-8 rounded-[24px] p-5 md:p-8">
              <DisplayHeading size="sm" serif="now.">
                Right
              </DisplayHeading>
              <dl className="flex flex-col gap-6 text-[16px] leading-[1.5] md:gap-7 md:text-[17px]">
                {now.map(({ id, data: r }) => (
                  <div key={id} className="flex gap-4">
                    <dt className="w-[92px] shrink-0 text-dim">{r.label}</dt>
                    <dd className="font-medium">{r.title}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </Reveal>
        ) : null}

        {hobbies.map((h, i) => (
          <Reveal
            key={h.id}
            delay={(i % 3) * 0.08}
            className={cn(
              i < hobbies.length - rest(hobbies.length) ? "lg:col-span-3" : "lg:col-span-2",
              hobbies.length % 2 === 1 && i === hobbies.length - 1 && "md:max-lg:col-span-2"
            )}
          >
            <HobbyCard hobby={h.data} slug={h.slug} tall={i < hobbies.length - rest(hobbies.length)} />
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
