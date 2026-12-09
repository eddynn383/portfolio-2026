import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import {
  Chip,
  DisplayHeading,
  Eyebrow,
  GlassCard,
  headingSizes,
  PillLink,
  Section,
} from "@/components/site/primitives"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import {
  certifications,
  currentlyLearning,
  resources,
  studies,
} from "@/content/education"
import { profile } from "@/content/profile"

export const metadata: Metadata = {
  title: "Education",
  description:
    "Formal studies, certifications and the courses that keep me curious.",
}

const intro =
  "Formal studies, certifications and the courses that keep me curious. Nine years of work experience are built on top of them."

export default function EducationPage() {
  return (
    <>
      {/* Header */}
      <PageHero
        title={
          <AnimatedTitle text="Always" serif="learning." className={headingSizes.hero} />
        }
        // Learning curve hidden for now (Eduard, 2026-12-08). Component kept in
        // components/education/learning-curve.tsx — to bring it back:
        // top={<LearningCurve milestones={milestones} autoplay />}
        description={<p>{intro}</p>}
        scrollTo="studies"
        scrollLabel="Scroll to see where it all started"
      />

      {/* 01 Studies */}
      <Section id="studies" className="screen scroll-mt-4 flex flex-col gap-8 pt-10 pb-20 md:gap-12 md:py-20">
        <Eyebrow>01 / Studies</Eyebrow>
        <DisplayHeading size="lg" serif="started.">
          Where it all
        </DisplayHeading>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {studies.map((s, i) => (
            <Reveal key={s.school} delay={i * 0.08} className="h-full">
              <GlassCard className="flex h-full flex-col gap-4 rounded-[24px] p-6 md:gap-5 md:rounded-[28px] md:p-9">
                <div className="flex items-start justify-between gap-4 text-dim">
                  <Eyebrow>{s.kicker}</Eyebrow>
                  <p className="text-[13px] md:text-[14px]">{s.period}</p>
                </div>
                <p className="font-display-serif text-[36px] leading-[1.05] text-fg md:text-[52px]">
                  {s.school}
                </p>
                <p className="text-[18px] font-medium text-fg md:text-[20px]">{s.degree}</p>
                <p className="text-[15px] leading-[1.55] text-dim md:text-[16px]">{s.text}</p>
                <div className="flex flex-wrap gap-2">
                  {s.chips.map((c, j) => (
                    <Reveal key={j} delay={0.2 + j * 0.08} y={8}>
                      <Chip>{c}</Chip>
                    </Reveal>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 Certifications */}
      <Section className="screen flex flex-col gap-8 pt-10 pb-20 md:gap-12 md:py-20">
        <Eyebrow>02 / Certifications</Eyebrow>
        <DisplayHeading size="lg" serif="practice.">
          Proof of
        </DisplayHeading>
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <GlassCard className="group flex h-full flex-col items-start gap-3.5 rounded-[24px] p-6 md:p-7">
                <span className="relative size-11">
                  <Image
                    src="/figma/badge-grid-cell.svg"
                    alt=""
                    width={68}
                    height={68}
                    unoptimized
                    className="absolute -inset-3 max-w-none transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-x-[3px] group-hover:translate-y-[3px]"
                  />
                </span>
                <Eyebrow>{c.area}</Eyebrow>
                <p className="text-[20px] leading-[1.25] font-medium tracking-[-0.01em] text-fg md:text-[22px]">
                  {c.title}
                </p>
                <p className="text-[14px] text-dim">{c.meta}</p>
                <a
                  href={c.href}
                  className="text-[14px] font-medium text-fg underline-offset-4 hover:underline"
                >
                  View credential <ArrowUpRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 Always learning */}
      <Section className="screen py-16 md:py-20">
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <GlassCard className="flex h-full flex-col gap-6 rounded-[24px] p-6 md:rounded-[28px] md:p-10">
            <Eyebrow>03 / Currently learning</Eyebrow>
            <DisplayHeading as="h3" size="sm" serif="right now.">
              On my desk
            </DisplayHeading>
            <div className="flex flex-wrap gap-2">
              {currentlyLearning.map((t, i) => (
                <Chip
                  key={i}
                  className="animate-[drift_6s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * -1.3}s` }}
                >
                  {t}
                </Chip>
              ))}
            </div>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.08} className="self-start">
          <GlassCard className="flex flex-col gap-6 rounded-[24px] p-6 md:rounded-[28px] md:p-10">
            <Eyebrow>Books, talks &amp; resources</Eyebrow>
            <DisplayHeading as="h3" size="sm" serif="shaped me.">
              Things that
            </DisplayHeading>
            <ul className="flex flex-col gap-2">
              {resources.map((r) => (
                <li
                  key={r.title}
                  className="flex items-start justify-between gap-4 rounded-[14px] bg-white/4 px-[18px] py-[14px] backdrop-blur-[6px]"
                >
                  <span className="text-[16px] font-medium text-fg">{r.title}</span>
                  <span className="text-right text-[14px] text-dim">{r.source}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <Section className="screen flex flex-col items-center gap-7 py-16 text-center md:py-20">
        <DisplayHeading size="cta" serif="full picture?">
          Want the
        </DisplayHeading>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <PillLink href={profile.links.resume} external className="md:!px-7 md:!py-4 md:!text-[16px]">
            Download résumé<ArrowUpRight aria-hidden className="size-[1.1em]" />
          </PillLink>
          <PillLink href="/work" variant="ghost" className="md:!px-7 md:!py-4 md:!text-[16px]">
            See my work<ArrowRight aria-hidden className="size-[1.1em]" />
          </PillLink>
        </div>
      </Section>
    </>
  )
}
