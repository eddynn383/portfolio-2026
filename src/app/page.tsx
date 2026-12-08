import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Suspense } from "react"
import { CountUp } from "@/components/home/count-up"
import { HeroTitle } from "@/components/home/hero-title"
import { ProjectCarousel } from "@/components/home/project-carousel"
import { ProjectTimeline } from "@/components/home/project-timeline"
import { SkillChip, SkillsWell } from "@/components/home/skills-well"
import {
  DisplayHeading,
  Eyebrow,
  GlassCard,
  PillLink,
  Section,
} from "@/components/site/primitives"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { offScreen } from "@/content/hobbies"
import { profile, skillRows } from "@/content/profile"
import { featuredProjects } from "@/content/projects"
import { cn } from "@/lib/utils"

export default function HomePage() {
  return (
    <>
      {/* 01 Hero — full screen */}
      <PageHero
        title={<HeroTitle />}
        description={
          <div className="flex flex-col gap-1.5">
            <p className="text-[18px] font-medium text-fg md:text-[22px]">{profile.role}</p>
            <p>{profile.summary}</p>
          </div>
        }
        scrollTo="experience"
        scrollLabel="Scroll to start the story"
      />

      {/* 02 Experience & skills */}
      <Section
        id="experience"
        className="screen flex scroll-mt-10 flex-col gap-12 py-20 md:gap-[72px] lg:py-24"
      >
        <Eyebrow>01 — Experience &amp; skills</Eyebrow>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div className="flex shrink-0 items-end gap-4 text-fg sm:gap-6 lg:flex-col lg:items-start lg:gap-0">
            <CountUp
              to={profile.yearsOfExperience}
              className="text-[200px] leading-[0.8] font-medium tracking-[-0.06em] [text-shadow:0_0_60px_rgba(255,255,255,0.35)] lg:text-[380px]"
            />
            <p className="pb-2 font-display-serif text-[40px] leading-[0.95] sm:text-[48px] md:text-[56px] lg:pb-0 lg:text-[72px]">
              years of work
              <br />
              experience
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-10 lg:gap-12 lg:pt-10">
            <Reveal>
              <p className="text-[22px] leading-[1.4] tracking-[-0.01em] text-fg md:text-[26px] lg:text-[30px]">
                From my first lines of HTML to accessibility work in a design
                system — nine years of turning complex problems into clear,
                inclusive interfaces.
              </p>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-3 lg:gap-4 lg:pt-2">
              {profile.roles.map((r, i) => (
                <Reveal key={r.when} delay={i * 0.1} className="h-full">
                  <GlassCard className="flex h-full min-h-[200px] flex-col justify-between gap-5 rounded-[24px] p-6 lg:h-[220px]">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className={cn(
                          "size-2 rounded-full",
                          "current" in r && r.current
                            ? "bg-fg shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                            : "bg-fg/35"
                        )}
                      />
                      <Eyebrow className="text-[12px] md:text-[12px]">{r.when}</Eyebrow>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-[20px] font-medium tracking-[-0.01em] text-fg lg:text-[22px]">
                        {r.title}
                      </p>
                      <p className="font-display-serif text-[22px] leading-tight text-fg/75 lg:text-[26px]">
                        {r.company}
                      </p>
                    </div>
                    <p className="text-[14px] leading-[1.5] text-dim">{r.skills}</p>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-6 md:flex-row md:items-end md:justify-between md:pt-[60px]">
          <DisplayHeading size="md" serif="fall into place.">
            Skills that
          </DisplayHeading>
          <div className="flex gap-2.5">
            <SkillChip skill={{ label: "UX design", group: "ux" }} />
            <SkillChip skill={{ label: "Front-end", group: "fe" }} className="backdrop-blur-[2px]" />
          </div>
        </div>

        <SkillsWell rows={skillRows} />
      </Section>

      {/* 03 Projects — zig-zag timeline */}
      <Section className="screen flex flex-col items-center gap-16 py-20 md:gap-24 lg:py-24">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow>02 — Projects</Eyebrow>
          <DisplayHeading size="xl" serif="so far.">
            The path
          </DisplayHeading>
          <p className="text-[16px] text-dim md:text-[18px]">
            Latest first — <span className="lg:hidden">swipe</span>
            <span className="hidden lg:inline">scroll</span> to travel back in time.
          </p>
        </div>
        {/* Swiper reads the clock on render: keep it out of the prerender */}
        <Suspense fallback={null}>
          <ProjectCarousel items={featuredProjects} />
        </Suspense>
        <ProjectTimeline items={featuredProjects} />
        <div className="flex flex-col items-center gap-3.5 pt-10">
          <PillLink href="/work" variant="ghost">
            See the full project path<ArrowRight aria-hidden className="size-[1.1em]" />
          </PillLink>
          <p className="text-[14px] text-dim">Every project, in chronological order</p>
        </div>
      </Section>

      {/* 04 About */}
      <Section className="screen flex flex-col gap-12 py-20 md:gap-[72px] lg:py-24">
        <Eyebrow>03 — About</Eyebrow>
        <DisplayHeading size="xl" serif="about me.">
          A bit more
        </DisplayHeading>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-[72px]">
          <Reveal className="w-full lg:w-[520px] lg:shrink-0">
            <div
              className="flex aspect-[520/680] w-full items-end overflow-hidden rounded-[28px] border border-white/28 p-6 md:aspect-[688/480] lg:aspect-auto lg:h-[680px]"
              style={{
                backgroundImage:
                  "linear-gradient(127deg, rgb(44,44,44) 0%, rgb(18,18,18) 71%)",
              }}
            >
              {/* Replace with <Image src="/me.jpg" … /> */}
              <p className="text-[14px] font-medium text-dim">Your photo here</p>
            </div>
          </Reveal>

          <div className="flex flex-1 flex-col gap-14">
            <div className="flex flex-col gap-5">
              <p className="text-[20px] leading-[1.45] tracking-[-0.01em] text-fg md:text-[26px]">
                {profile.bio.lead}
              </p>
              <p className="text-[16px] leading-[1.55] text-dim md:text-[18px]">
                {profile.bio.body}
              </p>
            </div>

            <dl className="grid gap-3.5 sm:grid-cols-2">
              {profile.quickFacts.map((f) => (
                <div key={f.label} className="panel flex flex-col gap-1.5 rounded-[16px] px-5 py-4">
                  <dt className="text-[12px] font-medium uppercase tracking-[0.08em] text-dim">
                    {f.label}
                  </dt>
                  <dd className="text-[18px] font-medium text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-5">
              <h3 className="text-[28px] font-medium tracking-[-0.02em] text-fg md:text-[32px]">
                Off-screen
              </h3>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {offScreen.map((h, i) => (
                  <Reveal key={i} delay={(i % 2) * 0.08} className="h-full">
                    <GlassCard className="flex h-full flex-col gap-2 rounded-[20px] px-6 pt-[22px] pb-6 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
                      <p className="font-display-serif text-[28px] text-fg md:text-[30px]">
                        {h.title}
                      </p>
                      <p className="text-[15px] leading-[1.5] text-dim">{h.text}</p>
                    </GlassCard>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <PillLink href={profile.links.resume} external>
                Download résumé<ArrowUpRight aria-hidden className="size-[1.1em]" />
              </PillLink>
              <PillLink href={profile.links.linkedin} variant="ghost">
                LinkedIn<ArrowUpRight aria-hidden className="size-[1.1em]" />
              </PillLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 05 Contact */}
      <Section
        id="contact"
        className="screen flex flex-col items-center gap-10 py-20 text-center md:gap-12"
      >
        <Eyebrow>04 — Contact</Eyebrow>
        <h2 className="text-[clamp(44px,7.78vw,112px)] leading-none font-medium tracking-[-0.04em] text-fg [text-shadow:0_0_48px_rgba(255,255,255,0.35)]">
          Let&apos;s make something
          <br />
          <span className="font-display-serif text-[1.125em] tracking-[-0.02em]">
            good, together.
          </span>
        </h2>
        <PillLink href={`mailto:${profile.email}`} className="hover:scale-[1.03]">
          {profile.email}<ArrowRight aria-hidden className="size-[1.1em]" />
        </PillLink>
      </Section>
    </>
  )
}
