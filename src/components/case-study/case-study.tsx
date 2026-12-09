import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Figure, SplitRow } from "@/components/case-study/blocks"
import { type DesignViewProps, designSystemChapters } from "@/components/case-study/design-system"
import { CaseCover, WorkCrumb } from "@/components/case-study/hero-bits"
import { BeforeAfter, CaseStudyShell, Chapter } from "@/components/case-study/interactive"
import { ScreenGallery } from "@/components/case-study/screen-gallery"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { headingSizes } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { List } from "@/components/site/list"
import { type CaseStudy, type Shot } from "@/content/case-studies"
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
          sizes="(min-width: 1280px) 1040px, 100vw"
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

/** Renders chapters as accordions — title, a short description, + / − — the first one open */
function Chapters({ items }: { items: ChapterDef[] }) {
  return (
    <div className="relative isolate border-b border-white/10">
      {/* Solid ground under the accordion: hides the page grid, fades out at the edges.
          One mask only (vertical); the side fade is a gradient — mask-composite isn't reliable on Android. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-5 -inset-y-20 -z-10 md:-inset-x-24 md:-inset-y-28"
        style={{
          backgroundImage:
            "linear-gradient(to right, transparent, #0c0c0c var(--fade-x), #0c0c0c calc(100% - var(--fade-x)), transparent)",
          maskImage: "linear-gradient(to bottom, transparent, #000 96px, #000 calc(100% - 96px), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 96px, #000 calc(100% - 96px), transparent)",
        }}
      />
      {items.map((c, i) => (
        <Chapter key={c.id} id={c.id} group={items[0].id} title={c.label} description={c.title} defaultOpen={i === 0}>
          {c.body(i + 1)}
        </Chapter>
      ))}
    </div>
  )
}

const tocOf = (items: ChapterDef[]) => items.map((c) => ({ id: c.id, label: c.label }))

/**
 * Case study page — one template for products, new features, UX fixes and
 * facelifts: Overview · Context · Approach · Solution · Constraints · Outcome.
 * Empty chapters are left out. With `design`, a "Case study / Design system"
 * switch shows under the cover; both views use the same numbered chapters.
 */
export function CaseStudyPage({
  cs,
  cover,
  design,
}: {
  cs: CaseStudy
  /** Drawn on the cover when there's no screenshot (e.g. a logo) */
  cover?: ReactNode
  design?: DesignViewProps
}) {
  const first = cs.figures[0]
  const shots = cs.figures.filter((f): f is Shot & { src: string } => Boolean(f.src))

  const hero = (
    <PageHero
      className="min-h-0 px-0 md:min-h-[calc(100svh-var(--nav-h))] md:px-0"
      top={<WorkCrumb slug={cs.slug} />}
      visual={
        <CaseCover
          slug={cs.slug}
          src={cover ? undefined : first?.src}
          width={first?.width}
          height={first?.height}
          alt={first?.alt}
          label={cs.live?.label}
          href={cs.live?.href}
        >
          {cover}
        </CaseCover>
      }
      scrollCueClassName="hidden md:flex"
      title={<AnimatedTitle text={cs.title} className={headingSizes.hero} />}
      scrollTo="overview"
      scrollLabel="Scroll to read the story"
    />
  )

  const story: ChapterDef[] = [
    {
      id: "overview",
      label: "Overview",
      title: "At a glance.",
      body: () => (
        <Reveal>
          <div className="flex flex-col-reverse gap-12 md:flex-row md:gap-16">
            <dl className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:flex md:w-[220px] md:shrink-0 md:flex-col md:gap-8 lg:w-[300px]">
              {cs.meta.map((m) => (
                <div key={m.label} className="flex flex-col gap-2 text-[15px]">
                  <dt className="font-medium text-fg">{m.label}</dt>
                  <dd className="leading-[1.6] text-dim">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex min-w-0 flex-1 flex-col gap-6">
              <div className="flex max-w-[676px] flex-col gap-5 text-[16px] leading-[1.65] text-dim md:text-[17px]">
                {cs.highlight ? <p className="font-medium text-fg">{cs.highlight}</p> : null}
                {cs.overview.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ),
    },
    {
      id: "context",
      label: "Context",
      title: cs.brief.title,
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
    },
  ]

  if (cs.approach || cs.stack?.length) {
    story.push({
      id: "approach",
      label: "Approach",
      title: cs.approach?.title ?? "How it was built.",
      body: (n) => (
        <>
          {cs.approach ? (
            <ol className="grid gap-4 md:grid-cols-2">
              {cs.approach.steps.map((s, i) => (
                <li key={s.title} className="h-full">
                  <Reveal delay={(i % 2) * 0.06} className="panel flex h-full flex-col gap-2.5 rounded-[20px] p-6">
                    <span className="text-[18px] font-medium text-fg">{s.title}</span>
                    <span className="text-[15px] leading-[1.55] text-dim">{s.text}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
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

        {/* Every screen with an image, the cover's included, so the gallery is complete */}
        {shots.length > 1 ? (
          <Reveal className="min-w-0">
            <ScreenGallery shots={shots} title={cs.title} />
          </Reveal>
        ) : cover ? (
          shots.map((f) => <ShotFigure key={f.n} f={f} />)
        ) : null}

        {cs.flow ? (
          <>
            <SplitRow title={cs.flow.title}>
              <p>{cs.flow.caption}</p>
            </SplitRow>
            <ol
              className={cn(
                "grid gap-4",
                cs.flow.steps.length === 3 && "md:grid-cols-3",
                cs.flow.steps.length === 4 && "sm:grid-cols-2 lg:grid-cols-4",
                cs.flow.steps.length >= 5 && "sm:grid-cols-2 lg:grid-cols-3"
              )}
            >
              {cs.flow.steps.map((s, i) => (
                <li key={s.title} className="h-full">
                  <Reveal delay={i * 0.08} className="panel flex h-full flex-col gap-2.5 rounded-[20px] p-6">
                    <span className="text-[18px] font-medium text-fg">{s.title}</span>
                    <span className="text-[15px] leading-[1.55] text-dim">{s.text}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </>
        ) : null}

        {cs.features?.length ? (
          <>
            <SplitRow title="Features.">
              <p>What users can do. I designed and built each one end to end.</p>
            </SplitRow>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                  <div className="panel flex h-full flex-col gap-2.5 rounded-[20px] p-6">
                    <p className="text-[18px] font-medium text-fg">{f.title}</p>
                    <p className="text-[15px] leading-[1.55] text-dim">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        ) : null}
      </>
    ),
  })

  if (cs.constraints) {
    const c = cs.constraints
    story.push({
      id: "constraints",
      label: "Constraints",
      title: c.title,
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

  const after = (
    <section className="screen items-center gap-4 py-16 text-center md:py-24">
      <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">Next case study</p>
      <Link
        href={cs.next.href}
        className="group text-[clamp(44px,6.7vw,96px)] leading-[1.2] font-medium tracking-[-0.04em] text-balance text-fg glow transition-[text-shadow] hover:[text-shadow:0_0_50px_rgba(255,255,255,0.5)]"
      >
        {cs.next.title}{" "}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">
          <ArrowRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
        </span>
      </Link>
    </section>
  )

  return (
    <CaseStudyShell
      accent={cs.accent}
      hero={hero}
      story={<Chapters items={story} />}
      design={designChapters ? <Chapters items={designChapters} /> : undefined}
      storyToc={tocOf(story)}
      designToc={designChapters ? tocOf(designChapters) : undefined}
      after={after}
    />
  )
}
