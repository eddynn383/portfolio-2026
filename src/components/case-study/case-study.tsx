import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ChapterHead, Figure, SplitRow, SubHead } from "@/components/case-study/blocks"
import { CaseCover, WorkCrumb } from "@/components/case-study/hero-bits"
import { BeforeAfter, CaseStudyShell } from "@/components/case-study/interactive"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { headingSizes } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { TiltSurface } from "@/components/site/tilt-surface"
import { type CaseStudy, caseKindLabel, type Shot } from "@/content/case-studies"
import { cn } from "@/lib/utils"

type TocItem = { id: string; label: string; sub?: boolean }

const section = "screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24"

/** Screenshot or video still, or a placeholder until there is one */
function ShotFigure({ f, className }: { f: Shot; className?: string }) {
  return (
    <Figure n={f.n} caption={f.caption} tag={f.tag} className={className}>
      {f.src ? (
        <div className="group overflow-hidden">
          <Image
            src={f.src}
            alt={f.alt}
            width={f.width ?? 2880}
            height={f.height ?? 1560}
            sizes="(min-width: 1280px) 1040px, 100vw"
            className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        </div>
      ) : (
        <div className="flex h-[240px] items-center justify-center text-[14px] text-dim md:h-[420px]">
          Add product screenshot / video loop
        </div>
      )}
    </Figure>
  )
}

/** Which sections a case study has — drives both the page and "On this page" */
function storyToc(cs: CaseStudy): TocItem[] {
  const toc: TocItem[] = [
    { id: "overview", label: "Overview" },
    { id: "context", label: "Context" },
  ]
  if (cs.approach || cs.stack?.length) toc.push({ id: "approach", label: "Approach" })
  toc.push({ id: "solution", label: "Solution" })
  if (cs.flow) toc.push({ id: "flow", label: "How it works", sub: true })
  if (cs.features?.length) toc.push({ id: "features", label: "Features", sub: true })
  if (cs.constraints) toc.push({ id: "constraints", label: "Constraints" })
  toc.push({ id: "outcome", label: "Outcome" })
  return toc
}

/**
 * Case study page — one template for products, new features, UX fixes and
 * facelifts: 01 Overview · 02 Context · 03 Approach · 04 Solution ·
 * 05 Constraints · 06 Outcome. Empty sections are left out. With `design`,
 * a "Case study / Design system" switch shows under the cover.
 */
export function CaseStudyPage({
  cs,
  cover,
  design,
}: {
  cs: CaseStudy
  /** Drawn on the cover when there's no screenshot (e.g. a logo) */
  cover?: ReactNode
  design?: { content: ReactNode; toc: TocItem[] }
}) {
  const first = cs.figures[0]
  const toc = storyToc(cs)
  const num = (id: string) => String(toc.filter((t) => !t.sub).findIndex((t) => t.id === id) + 1).padStart(2, "0")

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

  const story = (
    <>
      {/* 01 Overview */}
      <section id="overview" className={cn(section, "gap-10 md:gap-16")}>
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
            <div className="flex min-w-0 flex-1 flex-col gap-[22px]">
              <p className="flex items-center gap-3 text-[15px] font-medium text-fg">
                <span>{num("overview")} — Overview</span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-fg">
                  {caseKindLabel[cs.kind]}
                </span>
              </p>
              <div className="flex max-w-[676px] flex-col gap-6 text-[18px] leading-[1.6] text-dim md:text-[20px]">
                {cs.overview.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        {cs.highlight ? (
          <Reveal>
            <div className="panel flex flex-col items-center gap-[22px] rounded-[24px] px-6 py-12 text-center md:rounded-[32px] md:px-20 md:py-[72px]">
              <Image src="/figma/highlights-icon.svg" alt="" width={63} height={63} unoptimized className="-m-[11.5px]" />
              <p className="max-w-[760px] text-[22px] leading-[1.4] font-medium tracking-[-0.01em] text-balance text-fg md:text-[30px]">
                {cs.highlight}
              </p>
            </div>
          </Reveal>
        ) : null}
      </section>

      {/* 02 Context */}
      <section id="context" className={section}>
        <ChapterHead eyebrow={`${num("context")} — Context`} title={cs.brief.title} />
        {cs.brief.text?.length ? (
          <SplitRow title="The problem.">
            {cs.brief.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitRow>
        ) : null}
        {cs.brief.audience?.length ? (
          <SplitRow title="Audience.">
            <ol className="flex flex-col gap-4 md:gap-[22px]">
              {cs.brief.audience.map((a, i) => (
                <li key={a}>
                  <span className="text-fg">{String(i + 1).padStart(2, "0")} — </span>
                  {a}
                </li>
              ))}
            </ol>
          </SplitRow>
        ) : null}
        {cs.brief.goals?.length ? (
          <SplitRow title={cs.brief.goalsTitle ?? "Goals."}>
            <ul className="flex flex-col gap-4 md:gap-[22px]">
              {cs.brief.goals.map((g) => (
                <li key={g.title}>
                  <span className="font-medium text-fg">{g.title}</span> {g.text}
                </li>
              ))}
            </ul>
          </SplitRow>
        ) : null}
        {cs.brief.before?.map((f) => <ShotFigure key={f.n} f={f} />)}
      </section>

      {/* 03 Approach */}
      {cs.approach || cs.stack?.length ? (
        <section id="approach" className={section}>
          <ChapterHead eyebrow={`${num("approach")} — Approach`} title={cs.approach?.title ?? "How it was built."} />
          {cs.approach ? (
            <ol className="grid gap-4 md:grid-cols-2">
              {cs.approach.steps.map((s, i) => (
                <li key={s.title} className="h-full">
                  <Reveal delay={(i % 2) * 0.06} className="panel flex h-full flex-col gap-2.5 rounded-[20px] p-6">
                    <span className="font-mono text-[13px] text-dim">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[18px] font-medium text-fg">{s.title}</span>
                    <span className="text-[15px] leading-[1.55] text-dim">{s.text}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          ) : null}
          {cs.stack?.length ? (
            <Figure n="3.0" caption="By the numbers — from the repository." tag="Data" className="p-6 md:p-12">
              <div className="flex flex-col gap-10">
                {cs.numbers?.length ? (
                  <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
                    {cs.numbers.map((n) => (
                      <div key={n.label} className="flex flex-col gap-1">
                        <dt className="order-2 text-[13px] text-dim md:text-[14px]">{n.label}</dt>
                        <dd className="order-1 text-[40px] leading-none font-medium tracking-[-0.03em] text-fg glow-sm md:text-[52px]">
                          {n.value}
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
        </section>
      ) : null}

      {/* 04 Solution */}
      <section id="solution" className={section}>
        <ChapterHead eyebrow={`${num("solution")} — Solution`} title="What I designed and built." />

        {cs.beforeAfter?.before.src && cs.beforeAfter.after.src ? (
          <Figure n="4.0" caption={cs.beforeAfter.caption} tag="Before / after">
            <BeforeAfter
              before={{ ...cs.beforeAfter.before, src: cs.beforeAfter.before.src }}
              after={{ ...cs.beforeAfter.after, src: cs.beforeAfter.after.src }}
            />
          </Figure>
        ) : null}

        {/* The first screenshot is already the cover */}
        {cs.figures.slice(cover ? 0 : 1).map((f) => (
          <ShotFigure key={f.n} f={f} />
        ))}

        {cs.flow ? (
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="flow" title={cs.flow.title}>
              <p>{cs.flow.caption}</p>
            </SubHead>
            <Figure n="4.1" caption="How the pieces fit." tag="Flow" className="p-6 md:p-12">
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
                    <Reveal delay={i * 0.08} className="group relative flex h-full flex-col gap-3 rounded-[18px] border border-white/8 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--accent)_60%,transparent)] md:p-6">
                      <span className="flex size-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] font-mono text-[13px] font-medium text-fg ring-1 ring-[color-mix(in_srgb,var(--accent)_55%,transparent)] transition-shadow duration-300 group-hover:shadow-[0_0_18px_var(--accent)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[17px] font-medium text-fg">{s.title}</span>
                      <span className="text-[14px] leading-[1.55] text-dim">{s.text}</span>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </Figure>
          </div>
        ) : null}

        {cs.features?.length ? (
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="features" title="Features.">
              <p>What a user can actually do — each one designed and shipped end to end.</p>
            </SubHead>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                  <TiltSurface className="panel relative flex h-full flex-col gap-2.5 overflow-hidden rounded-[20px] p-6">
                    <span aria-hidden className="mb-2 h-0.5 w-8 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
                    <p className="text-[18px] font-medium text-fg">{f.title}</p>
                    <p className="text-[15px] leading-[1.55] text-dim">{f.text}</p>
                  </TiltSurface>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* 05 Constraints (optional) */}
      {cs.constraints ? (
        <section id="constraints" className={section}>
          <ChapterHead eyebrow={`${num("constraints")} — Constraints`} title={cs.constraints.title} />
          <SplitRow title="What shaped it.">
            <ul className="flex flex-col gap-4 md:gap-[22px]">
              {cs.constraints.items.map((c) => (
                <li key={c.title}>
                  <span className="font-medium text-fg">{c.title}</span> {c.text}
                </li>
              ))}
            </ul>
          </SplitRow>
        </section>
      ) : null}

      {/* 06 Outcome */}
      <section id="outcome" className={section}>
        <ChapterHead eyebrow={`${num("outcome")} — Outcome`} title="What it changed." />
        <SplitRow title="Results.">
          {cs.results.map((r, i) => (
            <p key={i}>
              <span className="font-medium text-fg">{r.metric}</span> {r.text}
            </p>
          ))}
        </SplitRow>
        <SplitRow title="Reflection.">
          <p>{cs.reflection}</p>
        </SplitRow>
      </section>
    </>
  )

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
      story={story}
      design={design?.content}
      storyToc={toc}
      designToc={design?.toc}
      after={after}
    />
  )
}
