import { Suspense } from "react"
import { ContactForm } from "@/components/home/contact-form"
import { CopyEmail } from "@/components/home/copy-email"
import { CountUp } from "@/components/home/count-up"
import { HeroTitle } from "@/components/home/hero-title"
import { ProjectCarousel } from "@/components/home/project-carousel"
import { ProjectTimeline } from "@/components/home/project-timeline"
import { SkillChip, SkillsWell } from "@/components/home/skills-well"
import { PathLine } from "@/components/site/path-line"
import { DisplayHeading, GlassCard, PathDot, PillLink, Section } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { SnapRow } from "@/components/site/snap-row"
import { SwapIcon } from "@/components/site/swap-icon"
import { profile, skillRows } from "@/content/profile"
import { inWords } from "@/content/projects"
import { getProjects } from "@/lib/content"

const intro = (
  <div className="flex flex-col gap-2">
    <p className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em] text-fg md:text-[22px]">{profile.role}</p>
    <p className="text-[16px] leading-[1.5] text-dim md:text-[17px]">{profile.summary}</p>
  </div>
)

const pathTitle = (
  <DisplayHeading serif="so far." stack>
    The path
  </DisplayHeading>
)

const lead = "text-[21px] leading-[1.42] tracking-[-0.01em] text-fg md:text-[26px] lg:text-[30px]"

export default async function HomePage() {
  const projects = await getProjects()
  const chosen = projects.filter((p) => p.featured)
  const featured = chosen.length ? chosen : projects.slice(0, 5)
  const allProjects = (
    <PillLink href="/work" variant="ghost">
      See all {inWords(projects.length)} projects
      <SwapIcon />
    </PillLink>
  )
  return (
    <>
      {/* Phones: fills the screen, text and actions at the bottom */}
      <Section className="flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-end gap-6 pb-10 lg:min-h-0 lg:pt-12 lg:pb-0">
        <HeroTitle />
        <div className="flex flex-col gap-6 lg:hidden">
          {intro}
          <div className="flex flex-col gap-3 sm:flex-row">
            <PillLink href="/work" variant="ghost">
              See the work
              <SwapIcon />
            </PillLink>
            <PillLink href="#contact">Get in touch</PillLink>
          </div>
        </div>
      </Section>

      <Section aria-label="Projects" className="pt-18 lg:pt-20 xl:pt-24">
        <div className="lg:hidden">
          {pathTitle}
          {/* Swiper reads the clock on render: keep it out of the prerender */}
          <Suspense fallback={null}>
            <ProjectCarousel items={featured} />
          </Suspense>
          <div className="mt-4 flex flex-col sm:items-center">{allProjects}</div>
        </div>
        <ProjectTimeline
          items={featured}
          start={
            <div className="flex flex-col gap-7">
              {intro}
              <div className="flex gap-3">
                <PillLink href="/work" variant="ghost">
                  See the work
                  <SwapIcon />
                </PillLink>
                <PillLink href={profile.links.resume} variant="ghost" external>
                  Résumé
                  <SwapIcon kind="download" />
                </PillLink>
              </div>
            </div>
          }
          end={
            <div className="flex flex-col items-start gap-7">
              {pathTitle}
              {allProjects}
            </div>
          }
        />
      </Section>

      {/* Experience */}
      <Section aria-label="Experience" className="flex flex-col pt-28 md:pt-40 lg:flex-row lg:pt-50">
        <div className="flex shrink-0 items-end gap-3.5 lg:w-80 lg:flex-col lg:items-start lg:gap-6 xl:w-[480px]">
          <CountUp
            to={profile.yearsOfExperience}
            className="text-[200px] leading-[0.75] font-medium tracking-[-0.06em] [text-shadow:0_0_60px_rgba(255,255,255,0.3)] lg:text-[300px] xl:text-[380px]"
          />
          <p className="font-display-serif text-[clamp(32px,10vw,40px)] leading-[0.95] tracking-[-0.02em] md:text-[56px] lg:text-[60px] xl:text-[72px]">
            years of work
            <br />
            experience
          </p>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-10 pt-9 lg:gap-20 lg:pt-0">
          <Reveal>
            <p className={lead}>
              Nine years of turning complex problems into clear, inclusive interfaces, from my first lines of HTML to
              accessibility work in a design system.
            </p>
          </Reveal>
          {/* Phones: newest first, down the grid line of the gutter. Desktop: oldest to newest, along a grid row. */}
          <PathLine className="lg:hidden">
            <ol className="-ml-[9px] flex flex-col gap-6">
              {profile.roles.map((r, i) => (
                <li key={r.title} className="relative flex gap-[18px]">
                  <span data-dot className="mt-1 h-fit">
                    <PathDot on={i === 0} />
                  </span>
                  <Role {...r} />
                </li>
              ))}
            </ol>
          </PathLine>
          <SnapRow line={8.5} className="hidden lg:block">
            <span
              aria-hidden
              className="absolute top-2 left-0 h-0.5 w-[480px] bg-[linear-gradient(90deg,#3a3a3a,#d0d0d0)] xl:w-[640px]"
            />
            <ol className="relative flex">
              {profile.roles.toReversed().map((r, i, all) => {
                const last = i === all.length - 1
                return (
                  <li key={r.title} className={last ? "flex-1" : "w-60 shrink-0 xl:w-80"}>
                    <PathDot on={last} className="relative -left-[8.5px]" />
                    <div className="pt-6 pr-3">
                      <Role {...r} />
                    </div>
                  </li>
                )
              })}
            </ol>
          </SnapRow>
        </div>
      </Section>

      {/* Skills */}
      <Section className="flex flex-col gap-7 pt-28 md:gap-12 md:pt-40 lg:pt-50">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <DisplayHeading serif="fall into place." serifClassName="max-md:block">
            Skills that
          </DisplayHeading>
          <div className="flex gap-2">
            <SkillChip skill={{ label: "UX design", group: "ux" }} className="lg:h-9 lg:px-4 lg:text-[14px]" />
            <SkillChip skill={{ label: "Front-end", group: "fe" }} className="lg:h-9 lg:px-4 lg:text-[14px]" />
          </div>
        </div>
        <SkillsWell rows={skillRows} />
      </Section>

      {/* About */}
      <Section className="flex flex-col gap-7 pt-28 md:gap-14 md:pt-40 lg:pt-50">
        <DisplayHeading serif="about me." serifClassName="max-md:block">
          A bit more
        </DisplayHeading>
        <div className="flex flex-col gap-7 md:gap-10 lg:flex-row lg:gap-20">
          {/* Replace the text with <Image src="/me.jpg" … /> */}
          <GlassCard
            tilt={false}
            className="flex aspect-square items-end rounded-[24px] p-6 md:aspect-[16/10] lg:aspect-auto lg:min-h-[600px] lg:w-[400px] lg:shrink-0 xl:w-[480px]"
          >
            <p className="text-[15px] text-dim">[Your photo]</p>
          </GlassCard>
          <div className="flex flex-1 flex-col justify-between gap-8 lg:gap-14">
            <div className="flex flex-col gap-5">
              <p className={lead}>{profile.bio.lead}</p>
              <p className="max-w-[720px] text-[16px] leading-[1.55] text-dim md:text-[17px]">{profile.bio.body}</p>
            </div>
            <dl className="flex flex-col gap-4 text-[16px] leading-[1.5] md:text-[17px]">
              {profile.quickFacts.map((f) => (
                <div key={f.label} className="flex gap-4">
                  <dt className="w-24 shrink-0 text-dim lg:w-50">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PillLink href={profile.links.resume} external>
                Download résumé
                <SwapIcon kind="download" />
              </PillLink>
              <PillLink href="/hobbies" variant="ghost">
                Life off-screen
                <SwapIcon />
              </PillLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        className="grid gap-x-10 gap-y-7 pt-24 pb-10 md:pt-40 lg:grid-cols-[1fr_minmax(0,560px)] lg:grid-rows-[auto_1fr] lg:gap-y-10 lg:pt-50 lg:pb-40"
      >
        <DisplayHeading serif="good, together." stack className="lg:max-w-[640px]">
          Let’s make something
        </DisplayHeading>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm
            email={profile.email}
            canSend={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL)}
          />
        </div>
        <CopyEmail email={profile.email} />
      </Section>
    </>
  )
}

function Role({ title, company }: { title: string; company: string }) {
  return (
    <div>
      <p className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em] xl:text-[22px]">{title}</p>
      <p className="font-display-serif text-[22px] leading-[1.28] tracking-[-0.02em] text-[#c9c9c9] xl:text-[25px]">
        {company}
      </p>
    </div>
  )
}
