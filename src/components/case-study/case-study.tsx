import Image from "next/image"
import type { ReactNode } from "react"
import { Figure, SplitRow } from "@/components/case-study/blocks"
import { type DesignViewProps, designSystemChapters } from "@/components/case-study/design-system"
import { CaseCover, Crumb } from "@/components/case-study/hero-bits"
import { BeforeAfter, CaseStudyShell, Chapter } from "@/components/case-study/interactive"
import { ScreenGallery } from "@/components/case-study/screen-gallery"
import { AnimatedTitle } from "@/components/site/animated-title"
import { DisplayHeading, GlassCard, PillLink } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { List } from "@/components/site/list"
import { ProjectCard } from "@/components/work/project-card"
import { SwapIcon } from "@/components/site/swap-icon"
import { type CaseStudy, type Shot } from "@/content/case-studies"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"


/** Screenshot or video still. Figures without an image yet are left out. */
function ShotFigure({ f, className }: { f: Shot; className?: string }) {
  if (!f.src) return null
  return (
    <Figure n={f.n} caption={f.caption} tag={f.tag} className={className}>
      <div className="group relative aspect-video overflow-hidden">
        <Image
          src={f.src}
          alt={f.alt}
          fill
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
      </div>
    </Figure>
  )
}

/** Text in [brackets] is a note for the author, never shown on the page */
const isDraft = (t?: string) => !t || t.trim().startsWith("[")

/** A numbered chapter of either view; `body` gets its number for figure labels */
export type ChapterDef = { id: string; label: string; title: string; body: (n: number) => ReactNode }

/** Renders chapters as accordions: title, a short description, + / −; `open` starts expanded */
function Chapters({ items, open }: { items: ChapterDef[]; open: string }) {
  return (
    <div className="relative isolate border-b border-white/14">
      {/* Solid ground behind the accordion, as wide as the window: the page grid
          fades out above it and comes back below, so its lines never meet the
          accordion's. A plain gradient, no mask (unreliable on Android). */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-y-28 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(180deg,rgba(12,12,12,0),#0c0c0c_100px,#0c0c0c_calc(100%-100px),rgba(12,12,12,0))]"
      />
      {items.map((c, i) => (
        <Chapter
          key={c.id}
          id={c.id}
          group={items[0].id}
          title={c.label}
          description={c.title}
          defaultOpen={c.id === open}
        >
          {c.body(i + 1)}
        </Chapter>
      ))}
    </div>
  )
}

/** Title + text cards under one heading */
function Cards({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <div className="flex flex-col gap-5 md:gap-7">
      <Reveal>
        <h3 className="text-[34px] leading-[1.13] font-medium tracking-[-0.03em] md:text-[44px]">{title}</h3>
      </Reveal>
      <ul
        className={cn(
          "grid gap-3 md:grid-cols-2 md:gap-5",
          items.length % 2 === 0 && items.length % 3 !== 0 ? "xl:grid-cols-4" : "lg:grid-cols-3",
          items.length === 2 && "xl:grid-cols-2",
          items.length === 5 && "xl:grid-cols-5"
        )}
      >
        {items.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <GlassCard tilt={false} className="flex h-full flex-col gap-1.5 rounded-[18px] px-[22px] pt-5 pb-6">
                <p className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em] md:text-[22px]">{s.title}</p>
                <p className="text-[16px] leading-[1.5] text-dim md:text-[17px]">{s.text}</p>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

const idsOf = (items: ChapterDef[]) => items.map((c) => c.id)

/** Longer names get a smaller size, so they stay on one or two lines */
const titleSize = (t: string) =>
  t.length <= 5
    ? "text-[clamp(88px,13.9vw,200px)] leading-[0.92]"
    : t.length <= 10
      ? "text-[clamp(60px,10vw,144px)] leading-[0.95]"
      : "text-[clamp(52px,8.4vw,120px)] leading-[0.95]"

/**
 * Case study page — one template for products, new features, UX fixes and
 * facelifts. In plain view: title, one line, cover, overview and role. Then the
 * chapters: Context · Approach · Solution · Constraints · Outcome. Empty
 * chapters are left out. With `design`, a "Case study / Design system"
 * switch shows under the cover; both views use the same chapters.
 */
export function CaseStudyPage({
  cs,
  project,
  next,
  cover,
  design,
}: {
  cs: CaseStudy
  project: Project
  /** Shown at the end of the page */
  next?: Project
  /** Drawn on the cover when there's no screenshot (e.g. a logo) */
  cover?: ReactNode
  design?: DesignViewProps
}) {
  const first = cs.figures[0]
  const shots = cs.figures.filter((f): f is Shot & { src: string } => Boolean(f.src))

  // The cover isn't repeated in the gallery
  const gallery = cover ? shots : shots.filter((f) => f !== first)

  const hero = (
    <header className="pt-4 md:pt-6">
      <Crumb href="/work" parent="Work" here={`Case study ${project.number}`} />
      <div className="mt-6 flex flex-col gap-4 lg:mt-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <AnimatedTitle text={cs.title} className={cn("tracking-[-0.05em] glow-lg lg:-ml-1.5", titleSize(cs.title))} />
        {cs.highlight ? (
          <p className="text-[21px] leading-[1.42] tracking-[-0.01em] md:text-[26px] lg:w-[41%] lg:shrink-0 lg:pb-4 xl:text-[30px]">
            {cs.highlight}
          </p>
        ) : null}
      </div>
      <CaseCover
        className="mt-8 md:mt-14"
        tint={project.tint}
        src={cover ? undefined : first?.src}
        width={first?.width}
        height={first?.height}
        alt={first?.alt}
        label={cs.live?.label}
        href={cs.live?.href}
      >
        {cover}
      </CaseCover>
      <section id="overview" aria-label="Overview" className="scroll-mt-10 pt-8 md:pt-18">
        {cs.overview[0] ? (
          <p className="max-w-[1000px] text-[21px] leading-[1.42] tracking-[-0.01em] md:text-[26px] xl:text-[30px]">
            {cs.overview[0]}
          </p>
        ) : null}
        <div className="mt-5 flex max-w-[680px] flex-col gap-4 text-[16px] leading-[1.55] text-dim md:mt-8 md:text-[17px]">
          {cs.overview.slice(1).map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <dl className="mt-8 grid gap-[18px] text-[16px] leading-[1.5] md:mt-16 md:grid-cols-2 md:gap-x-5 md:gap-y-8 md:text-[17px] lg:grid-cols-4">
          {cs.meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1 md:pr-8">
              <dt className="font-medium">{m.label}</dt>
              <dd className="text-dim">{m.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </header>
  )

  const story: ChapterDef[] = []
  const b = cs.brief
  if (b.text?.length || b.audience?.length || b.goals?.length || b.before?.length) {
    story.push({
      id: "context",
      label: "Context",
      title: cs.brief.title || "Where it started.",
      body: () => (
        <>
          {cs.brief.text?.length ? (
            <SplitRow title="The problem.">
              {cs.brief.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </SplitRow>
          ) : null}
          {cs.brief.audience?.length ? (
            <SplitRow title="Audience.">
              <List ordered items={cs.brief.audience.map((a) => ({ key: a, content: a }))} />
            </SplitRow>
          ) : null}
          {cs.brief.goals?.length ? (
            <SplitRow title={cs.brief.goalsTitle ?? "Goals."}>
              <List
                check
                items={cs.brief.goals.map((g) => ({
                  key: g.title,
                  content: (
                    <>
                      <span className="font-medium text-fg">{g.title}</span> {g.text}
                    </>
                  ),
                }))}
              />
            </SplitRow>
          ) : null}
          {cs.brief.before?.map((f) => <ShotFigure key={f.n} f={f} />)}
        </>
      ),
    })
  }

  if (cs.approach || cs.stack?.length) {
    story.push({
      id: "approach",
      label: "Approach",
      title: cs.approach?.title || "How it was built.",
      body: (n) => (
        <>
          {cs.approach ? (
            <Cards title="Step by step" items={cs.approach.steps} />
          ) : null}
          {cs.stack?.length ? (
            <Figure n={`${n}.0`} caption="Numbers from the repository." tag="Data" className="p-6 md:p-12">
              <div className="flex flex-col gap-10">
                {cs.numbers?.length ? (
                  <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
                    {cs.numbers.map((x) => (
                      <div key={x.label} className="flex flex-col gap-1">
                        <dt className="order-2 text-[13px] text-dim md:text-[14px]">{x.label}</dt>
                        <dd className="order-1 text-[40px] leading-none font-medium tracking-[-0.03em] text-fg glow-sm md:text-[52px]">
                          {x.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <div className={cn("grid gap-6 md:grid-cols-3", cs.numbers?.length && "border-t border-white/8 pt-8")}>
                  {cs.stack.map((g) => (
                    <div key={g.group} className="flex flex-col gap-3">
                      <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">{g.group}</p>
                      <ul className="flex flex-wrap gap-2">
                        {g.items.map((it) => (
                          <li
                            key={it}
                            className="rounded-full border border-[#2e2e2e] bg-[rgba(46,46,46,0.5)] px-3 py-1.5 text-[13px] font-medium text-fg"
                          >
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Figure>
          ) : null}
        </>
      ),
    })
  }

  if (gallery.length || cs.flow || cs.features?.length || cs.beforeAfter) {
    story.push({
      id: "solution",
      label: "Solution",
      title: "What I designed and built.",
      body: (n) => (
        <>
          {cs.beforeAfter?.before.src && cs.beforeAfter.after.src ? (
            <Figure n={`${n}.0`} caption={cs.beforeAfter.caption} tag="Before / after">
              <BeforeAfter
                before={{ ...cs.beforeAfter.before, src: cs.beforeAfter.before.src }}
                after={{ ...cs.beforeAfter.after, src: cs.beforeAfter.after.src }}
              />
            </Figure>
          ) : null}

          {gallery.length > 1 ? (
            <Reveal className="min-w-0">
              <ScreenGallery shots={gallery} title={cs.title} />
            </Reveal>
          ) : (
            gallery.map((f) => <ShotFigure key={f.n} f={f} />)
          )}
          {cs.flow ? <Cards title={cs.flow.title.replace(/\.$/, "")} items={cs.flow.steps} /> : null}
          {cs.features?.length ? <Cards title="What people can do" items={cs.features} /> : null}
        </>
      ),
    })
  }

  if (cs.constraints) {
    const c = cs.constraints
    story.push({
      id: "constraints",
      label: "Constraints",
      title: c.title || "What shaped it.",
      body: () => (
        <SplitRow title="What shaped it.">
          <List
            items={c.items.map((x) => ({
              key: x.title,
              content: (
                <>
                  <span className="font-medium text-fg">{x.title}</span> {x.text}
                </>
              ),
            }))}
          />
        </SplitRow>
      ),
    })
  }

  const results = cs.results.filter((r) => !isDraft(r.metric) && !isDraft(r.text))
  const reflection = isDraft(cs.reflection) ? undefined : cs.reflection
  if (results.length || reflection) {
    story.push({
      id: "outcome",
      label: "Outcome",
      title: "What it changed.",
      body: () => (
        <>
          {results.length ? (
            <SplitRow title="Results.">
              {results.map((r, i) => (
                <p key={i}>
                  <span className="font-medium text-fg">{r.metric}</span> {r.text}
                </p>
              ))}
            </SplitRow>
          ) : null}
          {reflection ? (
            <SplitRow title="Reflection.">
              <p>{reflection}</p>
            </SplitRow>
          ) : null}
        </>
      ),
    })
  }

  const designChapters = design ? designSystemChapters(design) : undefined

  const after = !next ? (
    <div className="h-28" />
  ) : (
    <section className="flex flex-col gap-5 pt-28 pb-18 md:pt-50 md:pb-32 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-40">
      <div className="contents lg:flex lg:flex-col lg:items-start lg:gap-8">
        <DisplayHeading serif="case study." serifClassName="lg:block" className="max-md:text-[34px]">
          Next
        </DisplayHeading>
        <PillLink href="/#contact" className="max-lg:order-last md:max-lg:w-fit">
          Get in touch
          <SwapIcon />
        </PillLink>
      </div>
      <ProjectCard p={next} sizes="(min-width: 1024px) 720px, 100vw" className="lg:w-[54%] lg:max-w-[720px]" />
    </section>
  )

  return (
    <CaseStudyShell
      accent={cs.accent}
      hero={hero}
      story={story.length ? <Chapters items={story} open="solution" /> : null}
      design={designChapters?.length ? <Chapters items={designChapters} open="colour" /> : undefined}
      storyIds={idsOf(story)}
      designIds={designChapters ? idsOf(designChapters) : []}
      after={after}
    />
  )
}
