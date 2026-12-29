import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { PathLine } from "@/components/site/path-line"
import {
  Closing,
  DisplayHeading,
  GlassCard,
  headingSizes,
  PathDot,
  PillLink,
  Section,
} from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { SwapIcon } from "@/components/site/swap-icon"
import { certifications, currentlyLearning, type Entry, resources, studies } from "@/content/education"
import { profile } from "@/content/profile"

export const metadata: Metadata = {
  title: "Education",
  description: "Formal studies, certifications and the courses that keep me curious.",
}

export default function EducationPage() {
  return (
    <>
      <PageHero
        title={<AnimatedTitle text="Always" serif="learning." className={headingSizes.hero} />}
        // Learning curve hidden for now (Eduard, 2026-12-08). Component kept in
        // components/education/learning-curve.tsx.
        description={
          <p>
            Formal studies, certifications and the courses that keep me curious. Nine years of work are built on top of
            them.
          </p>
        }
      />

      <Section className="pt-14 md:pt-28">
        <DisplayHeading serif="to AI." serifClassName="max-md:block">
          From tourism
        </DisplayHeading>
        {/* The dots sit on a line of the page grid: the gutter on phones, the 2nd / 4th line from md / lg up */}
        <PathLine className="mt-9 md:mt-18">
          <ol className="flex flex-col gap-9 max-md:-ml-[9px] md:gap-14">
            {studies.map((s, i) => (
              <li
                key={s.period}
                className="grid grid-cols-[18px_1fr] gap-x-[18px] text-[16px] leading-[1.5] md:grid-cols-[151px_18px_1fr] md:gap-x-0 md:text-[17px] lg:grid-cols-[311px_18px_1fr]"
              >
                <p className="text-dim max-md:order-last max-md:col-start-2 max-md:mt-1 md:pt-[13px]">{s.period}</p>
                <span data-dot className="mt-[9px] h-fit md:mt-[17px]">
                  <PathDot on={i === 0} />
                </span>
                <div className="flex flex-col gap-1 md:gap-1.5 md:pl-[71px]">
                  <h3 className="font-display-serif text-[32px] leading-[1.12] tracking-[-0.02em] md:text-[52px] md:leading-[1.04]">
                    {s.field}
                  </h3>
                  <p>{s.detail}</p>
                  {s.note ? <p className="text-dim">{s.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </PathLine>
      </Section>

      <Section className="flex flex-col gap-7 pt-28 md:pt-40 lg:flex-row lg:gap-20 lg:pt-50">
        <DisplayHeading serif="practice." serifClassName="block" className="shrink-0 lg:w-[400px] xl:w-[480px]">
          Proof of
        </DisplayHeading>
        <Reveal className="min-w-0 flex-1">
          <GlassCard tilt={false} className="rounded-[24px] p-2.5 md:p-5">
            <Entries items={certifications} />
          </GlassCard>
        </Reveal>
      </Section>

      <Section className="grid gap-3 pt-28 md:gap-5 lg:grid-cols-2 lg:pt-40">
        {[
          { title: "On my desk", serif: "right now.", items: currentlyLearning },
          { title: "Things that", serif: "shaped me.", items: resources },
        ].map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <GlassCard
              tilt={false}
              className="flex h-full flex-col gap-5 rounded-[24px] px-2.5 pt-[22px] pb-2.5 md:gap-8 md:px-5 md:pt-9 md:pb-5"
            >
              <DisplayHeading size="sm" serif={c.serif} serifClassName="max-md:block" className="pl-2.5 md:pl-5">
                {c.title}
              </DisplayHeading>
              <Entries items={c.items} />
            </GlassCard>
          </Reveal>
        ))}
      </Section>

      <Closing title="Want the" serif="full picture?">
        <PillLink href={profile.links.resume} external>
          Download résumé
          <SwapIcon kind="download" />
        </PillLink>
        <PillLink href="/work" variant="ghost">
          See the work
          <SwapIcon />
        </PillLink>
      </Closing>
    </>
  )
}

/** Rows as tiles, without lines between them: lines would clash with the page grid */
function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((e) => (
        <li
          key={e.title}
          className="flex justify-between gap-4 rounded-[14px] bg-[#242424] px-3.5 py-3 text-[16px] leading-[1.5] md:px-5 md:py-[15px] md:text-[17px]"
        >
          {e.href ? (
            <a
              href={e.href}
              target="_blank"
              rel="noreferrer"
              className="rounded font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {e.title} <ArrowUpRight aria-hidden className="inline-block size-[1em] align-[-0.125em]" />
            </a>
          ) : (
            <span className="font-medium">{e.title}</span>
          )}
          {e.meta ? <span className="text-right text-dim">{e.meta}</span> : null}
        </li>
      ))}
    </ul>
  )
}
