import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import { cn } from "@/lib/utils"
import { SystemsDiagram } from "@/components/hobbies/systems-diagram"
import { Chip, Eyebrow, GlassCard, headingSizes, Section } from "@/components/site/primitives"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { hobbies, rightNow, sideProjects } from "@/content/hobbies"

export const metadata: Metadata = {
  title: "Hobbies",
  description: "What I do when I'm not designing components.",
}

export default function HobbiesPage() {
  return (
    <>
      {/* Header */}
      <PageHero
        title={
          <AnimatedTitle text="Life" serif="off-screen." className={headingSizes.hero} />
        }
        description={<p>What I do when I&apos;m not designing components — and, secretly, why it makes me better at it.</p>}
        scrollTo="bento"
        scrollLabel="Scroll to see what keeps me busy"
      />

      {/* Bento */}
      <Section id="bento" className="screen scroll-mt-4 flex flex-col gap-4 py-16 md:gap-5 md:py-20">
        <div className="flex flex-col gap-4 md:gap-5 lg:flex-row">
          <Reveal className="lg:w-[66%] lg:shrink-0">
            <GlassCard className="flex h-full flex-col gap-6 rounded-[24px] p-4 md:rounded-[28px] md:p-5 lg:flex-row lg:gap-8 lg:pl-9">
              <div className="flex flex-col justify-between gap-6 px-3 pt-3 md:px-3 lg:w-[380px] lg:shrink-0 lg:px-0 lg:py-5">
                <div className="flex flex-col gap-4">
                  <Chip className="w-fit">
                    <span className="mr-2 inline-block size-2 animate-[soft-pulse_2s_ease-in-out_infinite] rounded-full bg-fg" />
                    In progress
                  </Chip>
                  <h2 className="font-display-serif text-[48px] leading-none text-fg md:text-[56px] lg:text-[64px]">
                    Game design
                  </h2>
                  <p className="text-[16px] leading-[1.55] text-dim md:text-[17px]">
                    Designing my own strategy game — systems, balancing and UI,
                    one rule at a time. A design system, but for a whole world.
                  </p>
                </div>
                <a href="#" className="text-[15px] font-medium text-fg hover:underline">
                  Read the devlog <ArrowRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
                </a>
              </div>
              <div className="min-w-0 flex-1">
                <SystemsDiagram />
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08} className="flex-1">
            <GlassCard className="flex h-full flex-col justify-between gap-8 rounded-[24px] p-6 md:rounded-[28px] md:px-8 md:py-9">
              <div className="flex flex-col gap-3.5">
                <Eyebrow>Side projects</Eyebrow>
                <p className="font-display-serif text-[36px] leading-[1.05] text-fg md:text-[44px]">
                  Small tools, built for fun.
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {sideProjects.map((p) => (
                  <li
                    key={p.title}
                    className="flex items-center justify-between gap-4 rounded-[14px] bg-white/5 px-[18px] py-[14px]"
                  >
                    <span className="text-[16px] font-medium text-fg">{p.title}</span>
                    <span className="text-right text-[13px] text-dim">{p.stack}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>

        {/* 5 cards: 2 wide on top, 3 below (6-column grid on desktop) */}
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-6">
          {hobbies.map((h, i) => (
            <Reveal
              key={i}
              delay={i * 0.08}
              className={cn(
                "h-full",
                i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                i === hobbies.length - 1 && hobbies.length % 2 === 1 && "sm:col-span-2"
              )}
            >
              <GlassCard className="group flex h-full flex-col gap-[18px] rounded-[24px] px-4 pt-4 pb-7 md:rounded-[28px]">
                <div
                  className="flex h-[200px] items-end rounded-[18px] pb-3.5 pl-4 grayscale-[0.7] transition-[filter] duration-500 group-hover:grayscale-0 md:h-[210px] lg:h-[260px]"
                  style={{
                    backgroundImage: `linear-gradient(147deg, ${h.tint[0]} 0%, ${h.tint[1]} 71%)`,
                  }}
                >
                  <span className="text-[12px] font-medium text-fg/60">Photo</span>
                </div>
                <div className="flex flex-col gap-2 px-3">
                  <p className="font-display-serif text-[32px] text-fg md:text-[36px]">{h.title}</p>
                  <p className="text-[15px] leading-[1.5] text-dim">{h.text}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Right now */}
      {/* Short section — sized to its content, not the full screen */}
      <Section className="flex flex-col gap-8 py-16 md:py-20">
        <Eyebrow>Right now</Eyebrow>
        <div className="grid grid-cols-2 gap-3 md:gap-3 lg:grid-cols-4 lg:gap-5">
          {rightNow.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.06} className="h-full">
              <GlassCard className="flex h-full flex-col gap-2.5 rounded-[18px] p-4 md:rounded-[22px] md:p-6">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className="size-2 animate-[soft-pulse_2.4s_ease-in-out_infinite] rounded-full bg-fg shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                  <Eyebrow className="text-[12px] md:text-[13px]">{r.label}</Eyebrow>
                </div>
                <p className="text-[17px] font-medium tracking-[-0.01em] text-fg md:text-[22px]">
                  {r.title}
                </p>
                <p className="text-[13px] text-dim md:text-[14px]">{r.meta}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Quote */}
      <Section className="screen flex flex-col items-center gap-6 py-16 text-center md:py-20">
        <blockquote className="max-w-[900px] font-display-serif text-[clamp(44px,6.66vw,96px)] leading-none text-fg glow text-balance">
          “Every hobby is a design problem in disguise.”
        </blockquote>
        <p className="text-[15px] text-dim md:text-[16px]">
          — Me, probably while designing a game menu
        </p>
      </Section>
    </>
  )
}
