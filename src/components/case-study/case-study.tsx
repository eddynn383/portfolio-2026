import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { ChapterHead, Figure, SplitRow, SubHead } from "@/components/case-study/blocks"
import { SectionNav } from "@/components/case-study/interactive"
import { TiltSurface } from "@/components/site/tilt-surface"
import { headingSizes } from "@/components/site/primitives"
import { AnimatedTitle } from "@/components/site/animated-title"
import { CaseCover, WorkCrumb } from "@/components/case-study/hero-bits"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { type CaseStudy, caseStudyToc } from "@/content/case-studies"
import { cn } from "@/lib/utils"

/** Case study page for a personal project — same structure as the Aion story. */
export function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  return (
    <div
      className="relative mx-auto flex max-w-[1440px] gap-14 px-5 md:px-10 xl:pl-[120px]"
      style={{ "--accent": cs.accent } as CSSProperties}
    >
      <article className="min-w-0 flex-1 xl:max-w-[1040px]">
        {/* Hero */}
        <PageHero
          className="min-h-0 px-0 md:min-h-[calc(100svh-var(--nav-h))] md:px-0"
          top={<WorkCrumb slug={cs.slug} />}
          visual={
            <CaseCover
              slug={cs.slug}
              src={cs.figures[0]?.src}
              width={cs.figures[0]?.width}
              height={cs.figures[0]?.height}
              alt={cs.figures[0]?.alt}
              label={cs.live?.label}
            />
          }
          scrollCueClassName="hidden md:flex"
          title={
            <AnimatedTitle text={cs.title} className={headingSizes.hero} />
          }
          description={<p>{cs.subtitle}</p>}
          extra={
            cs.live ? (
              <a
                href={cs.live.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/14 bg-white/5 px-4 py-2 text-[14px] font-medium text-fg backdrop-blur-[6px] transition-colors hover:bg-white/10"
              >
                <span
                  aria-hidden
                  className="size-2 animate-[soft-pulse_2s_ease-in-out_infinite] rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
                />
                {cs.live.label} <ArrowUpRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
              </a>
            ) : null
          }
          scrollTo="overview"
          scrollLabel="Scroll to read the story"
        />

        {/* Overview */}
        <section id="overview" className="screen scroll-mt-28 py-16 md:py-24">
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
                <p className="text-[15px] font-medium text-fg">Overview</p>
                <div className="flex max-w-[676px] flex-col gap-6 text-[18px] leading-[1.6] text-dim md:text-[20px]">
                  {cs.overview.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Highlights */}
        <section id="highlights" className="screen scroll-mt-28 gap-10 py-16 md:py-24">
          <Reveal>
            <div className="panel flex flex-col items-center gap-[22px] rounded-[24px] px-6 py-12 text-center md:rounded-[32px] md:px-20 md:py-[72px]">
              <Image
                src="/figma/highlights-icon.svg"
                alt=""
                width={63}
                height={63}
                unoptimized
                className="-m-[11.5px]"
              />
              <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
                Highlights
              </p>
              <p className="max-w-[760px] text-[22px] leading-[1.4] font-medium tracking-[-0.01em] text-balance text-fg md:text-[30px]">
                {cs.highlight}
              </p>
            </div>
          </Reveal>
          {cs.figures.map((f) => (
            <Figure key={f.n} n={f.n} caption={f.caption} tag={f.tag}>
              {f.src ? (
                <div className="group relative">
                  {/* Browser chrome */}
                  <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-3">
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                    {cs.live ? (
                      <span className="ml-3 truncate rounded-full bg-white/5 px-3 py-1 text-[11px] text-dim">
                        {cs.live.label}
                      </span>
                    ) : null}
                  </div>
                  <div className="overflow-hidden">
                    <Image
                      src={f.src}
                      alt={f.alt}
                      width={f.width ?? 2880}
                      height={f.height ?? 1560}
                      sizes="(min-width: 1280px) 1040px, 100vw"
                      className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-[240px] items-center justify-center text-[14px] text-dim md:h-[420px]">
                  Add product screenshot / video loop
                </div>
              )}
            </Figure>
          ))}
        </section>

        {/* The brief */}
        <section id="brief" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="The brief" title={cs.brief.title} />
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
          <SplitRow title="Goals.">
            <ul className="flex flex-col gap-4 md:gap-[22px]">
              {cs.brief.goals.map((g) => (
                <li key={g.title}>
                  <span className="font-medium text-fg">{g.title}</span> {g.text}
                </li>
              ))}
            </ul>
          </SplitRow>
        </section>

        {/* The product */}
        <section id="product" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="The product" title="What I designed and built." />

          {cs.flow ? (
            <div className="flex flex-col gap-10 md:gap-16">
              <SubHead id="flow" title={cs.flow.title}>
                <p>{cs.flow.caption}</p>
              </SubHead>
              <Figure n="1.0" caption="How the pieces fit." tag="Flow" className="p-6 md:p-12">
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

          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="features" title="Features.">
              <p>What a user can actually do — each one designed and shipped end to end.</p>
            </SubHead>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                  <TiltSurface className="panel relative flex h-full flex-col gap-2.5 overflow-hidden rounded-[20px] p-6">
                    <span
                      aria-hidden
                      className="mb-2 h-0.5 w-8 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
                    />
                    <p className="text-[18px] font-medium text-fg">{f.title}</p>
                    <p className="text-[15px] leading-[1.55] text-dim">{f.text}</p>
                  </TiltSurface>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="stack" title="Stack.">
              <p>The tools behind it, and the size of what was built.</p>
            </SubHead>
            <Figure n="2.0" caption="By the numbers — from the repository." tag="Data" className="p-6 md:p-12">
              <div className="flex flex-col gap-10">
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
                <div className="grid gap-6 border-t border-white/8 pt-8 md:grid-cols-3">
                  {cs.stack.map((g) => (
                    <div key={g.group} className="flex flex-col gap-3">
                      <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
                        {g.group}
                      </p>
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
          </div>
        </section>

        {/* Outcome */}
        <section id="outcome" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="Outcome" title="What it changed." />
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

        {/* Next */}
        <section className="screen items-center gap-4 py-16 text-center md:py-24">
          <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
            Next case study
          </p>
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
      </article>

      <aside className="hidden w-[184px] shrink-0 xl:block">
        <div className="sticky top-6 mt-6">
          <SectionNav items={cs.flow ? caseStudyToc : caseStudyToc.filter((t) => t.id !== "flow")} />
        </div>
      </aside>
    </div>
  )
}
