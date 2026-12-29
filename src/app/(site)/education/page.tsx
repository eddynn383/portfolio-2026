import type { Metadata } from "next"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { PathLine } from "@/components/site/path-line"
import {
  Closing,
  DisplayHeading,
  GlassCard,
  headingSizes,
  PillLink,
  Section,
} from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { SwapIcon } from "@/components/site/swap-icon"
import { EntryRow, StudyRow } from "@/components/education/study"
import { profile } from "@/content/profile"
import type { EntryData, Item } from "@/content/types"
import { getEducation } from "@/lib/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Education",
  description: "Formal studies, certifications and the courses that keep me curious.",
}

export default async function EducationPage() {
  const { studies, certifications, learning, resources } = await getEducation()
  // Sections with nothing published stay hidden
  const lists = [
    { title: "On my desk", serif: "right now.", items: learning },
    { title: "Things that", serif: "shaped me.", items: resources },
  ].filter((l) => l.items.length)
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
              <StudyRow key={s.id} study={s.data} slug={s.slug} latest={i === 0} />
            ))}
          </ol>
        </PathLine>
      </Section>

      {certifications.length ? (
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
      ) : null}

      {lists.length ? (
        <Section className={cn("grid gap-3 pt-28 md:gap-5 lg:pt-40", lists.length > 1 && "lg:grid-cols-2")}>
          {lists.map((c, i) => (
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
      ) : null}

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

function Entries({ items }: { items: Item<EntryData>[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((e) => (
        <EntryRow key={e.id} entry={e.data} />
      ))}
    </ul>
  )
}
