import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { CaseCover, WorkCrumb } from "@/components/case-study/hero-bits"
import {
  ModeChips,
  PersonalitySliders,
  SectionNav,
  Swatch,
} from "@/components/case-study/interactive"
import { ChapterHead, Figure, SplitRow, SubHead } from "@/components/case-study/blocks"
import { headingSizes } from "@/components/site/primitives"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { aion, aionToc } from "@/content/aion"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: aion.title,
  description:
    "Aion — a browser-based 3D editor for furniture. Brand and design system case study.",
}

export default function AionPage() {
  return <AionCaseStudy />
}

/* ───────────────────────── building blocks ───────────────────────── */

function LogoPlaceholder({ label = "Add product screenshot / video loop" }) {
  return (
    <div className="flex h-[240px] flex-col items-center justify-center gap-10 md:h-[420px] lg:h-[560px]">
      <Image src="/figma/aion-logo-dark.svg" alt="" width={148} height={56} unoptimized />
      <p className="text-[13px] font-medium text-dim md:text-[14px]">{label}</p>
    </div>
  )
}

/* ───────────────────────── page ───────────────────────── */

function AionCaseStudy() {
  return (
    <div className="relative mx-auto flex max-w-[1440px] gap-14 px-5 md:px-10 xl:pl-[120px]">
      <article className="min-w-0 flex-1 xl:max-w-[1040px]">
        {/* Hero */}
        <PageHero
          className="min-h-0 px-0 md:min-h-[calc(100svh-var(--nav-h))] md:px-0"
          top={<WorkCrumb slug="aion" />}
          visual={
            <CaseCover slug="aion" label="Aion — brand & design system">
              <Image src="/figma/aion-logo.svg" alt="Aion logo" width={254} height={96} unoptimized className="h-auto w-[44%]" />
            </CaseCover>
          }
          scrollCueClassName="hidden md:flex"
          title={
            <AnimatedTitle text={aion.title} className={headingSizes.hero} />
          }
          description={<p>{aion.subtitle}</p>}
          scrollTo="overview"
          scrollLabel="Scroll to read the story"
        />

        {/* Overview */}
        <section id="overview" className="screen scroll-mt-28 py-16 md:py-24">
          <Reveal>
            <div className="flex flex-col-reverse gap-12 md:flex-row md:gap-16">
              <dl className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:flex md:w-[220px] md:shrink-0 md:flex-col md:gap-8 lg:w-[300px]">
                {aion.meta.map((m) => (
                  <div key={m.label} className="flex flex-col gap-2 text-[15px]">
                    <dt className="font-medium text-fg">{m.label}</dt>
                    <dd className="leading-[1.6] text-dim">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex min-w-0 flex-1 flex-col gap-[22px]">
                <p className="text-[15px] font-medium text-fg">Overview</p>
                <div className="flex max-w-[676px] flex-col gap-6 text-[18px] leading-[1.6] text-dim md:text-[20px]">
                  {aion.overview.map((t) => (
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
                {aion.highlight}
              </p>
            </div>
          </Reveal>
          {aion.figures.map((f) => (
            <Figure key={f.n} n={f.n} caption={f.caption} tag={f.tag}>
              <LogoPlaceholder />
            </Figure>
          ))}
        </section>

        {/* The brief */}
        <section id="brief" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="The brief" title="Who it’s for, and what it stands for." />
          <SplitRow title="Audience.">
            <ol className="flex flex-col gap-4 md:gap-[22px]">
              {aion.audience.map((a, i) => (
                <li key={a}>
                  <span className="text-fg">{String(i + 1).padStart(2, "0")} — </span>
                  {a}
                </li>
              ))}
            </ol>
          </SplitRow>
          <SplitRow title="Values.">
            <ul className="flex flex-col gap-4 md:gap-[22px]">
              {aion.values.map((v) => (
                <li key={v.title}>
                  <span className="font-medium text-fg">{v.title}</span>  {v.text}
                </li>
              ))}
            </ul>
          </SplitRow>
          <Figure n="1.0" caption="Brand personality." tag="Chart" className="p-6 md:p-16">
            <PersonalitySliders rows={aion.personality} />
          </Figure>
        </section>

        {/* Brand & design system */}
        <section id="brand" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="Brand & design system" title="A system, not just screens." />

          {/* Logo */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="logo" title="Logo.">
              <p>
                The symbol is a 3D axis gizmo — X, Y and Z meeting at a single point,
                the exact tool users grab a hundred times a day.
              </p>
              <p>
                It works on dark, light and brand backgrounds, and scales down to a 16 px
                favicon.
              </p>
            </SubHead>
            <Figure n="2.0" caption="Primary lockup." tag="Image">
              <div className="flex h-[240px] items-center justify-center p-8 md:h-[440px]">
                <Image
                  src="/figma/aion-logo.svg"
                  alt="Aion logo"
                  width={254}
                  height={96}
                  unoptimized
                  className="h-auto w-[180px] md:w-[254px]"
                />
              </div>
            </Figure>
            <Reveal>
              <figure className="flex flex-col gap-3.5">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex h-[220px] items-center justify-center rounded-[20px] bg-[#f4f4f2] md:h-[320px] md:rounded-[28px]">
                    <Image
                      src="/figma/aion-logo-light.svg"
                      alt="Aion logo on light"
                      width={159}
                      height={60}
                      unoptimized
                    />
                  </div>
                  <div className="panel flex h-[220px] items-end justify-center gap-7 rounded-[20px] pb-[70px] md:h-[320px] md:rounded-[28px] md:pb-[110px]">
                    {[96, 48, 24].map((s) => (
                      <span
                        key={s}
                        className="relative block shrink-0 overflow-hidden"
                        style={{ width: s, height: s }}
                      >
                        <Image
                          src="/figma/aion-logo.svg"
                          alt={`Symbol at ${s}px`}
                          width={Math.round((s * 254.18) / 96)}
                          height={s}
                          unoptimized
                          className="absolute top-0 left-0 max-w-none"
                          style={{ width: (s * 254.18) / 96, height: s }}
                        />
                      </span>
                    ))}
                  </div>
                </div>
                <figcaption className="text-right text-[12px] whitespace-pre text-dim md:text-[13px]">
                  2.1   On light · symbol at 96 / 48 / 24 px.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Colour */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="colour" title="Colour.">
              <p>
                A near-black canvas keeps the 3D object as the star. One blue does all
                the talking — selection, focus and primary actions.
              </p>
              <p>The axis colours (red, green, blue) are reserved for X, Y and Z only.</p>
            </SubHead>
            <Figure n="3.0" caption="Core palette." tag="Image" className="p-6 md:p-16">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {aion.palette.map((c) => (
                  <Swatch key={c.hex} {...c} />
                ))}
              </div>
            </Figure>
            <Figure n="3.1" caption="Accent scale." tag="Image">
              <div className="grid grid-cols-5 md:grid-cols-10">
                {aion.accent.map(([step, hex], i) => (
                  <div
                    key={step}
                    className={cn(
                      "flex h-[110px] flex-col justify-end gap-0.5 p-2.5 transition-transform duration-300 hover:z-10 hover:scale-y-110 md:h-[140px] md:p-3.5",
                      i < 5 ? "text-[#0A0A0B]" : "text-white"
                    )}
                    style={{ backgroundColor: hex }}
                  >
                    <span className="text-[13px] font-semibold">{step}</span>
                    <span className="font-mono text-[10px] opacity-80 md:text-[11px]">{hex}</span>
                  </div>
                ))}
              </div>
            </Figure>
          </div>

          {/* Typography */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="typography" title="Typography.">
              <p>
                One family for headings and UI, Geist Mono for dimensions and values —
                millimetres always line up.
              </p>
              <p>A tight scale keeps panels dense but readable.</p>
            </SubHead>
            <Figure n="4.0" caption="Typeface & scale." tag="Image" className="p-6 md:p-16">
              <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
                <div className="flex flex-col gap-2 lg:w-[220px] lg:shrink-0">
                  <span className="text-[120px] leading-none font-semibold tracking-[-0.04em] text-fg md:text-[180px]">
                    Aa
                  </span>
                  <span className="text-[22px] font-medium text-fg md:text-[24px]">Inter</span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-6 md:gap-[26px]">
                  {aion.typeScale.map((t) => (
                    <div key={t.label} className="flex items-center gap-6">
                      <span className="w-[100px] shrink-0 text-[13px] leading-[1.3] text-dim">
                        {t.label}
                        <br />
                        {t.size}
                      </span>
                      <span className={cn("min-w-0 text-fg", t.className)}>
                        Shape your dreams
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Figure>
          </div>

          {/* Components */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="components" title="Components.">
              <p>
                Every component exists in all its states — default, hover, focus, error,
                disabled — so engineering never has to guess.
              </p>
            </SubHead>
            <Figure
              n="5.0"
              caption="Buttons, inputs and mode chips — in the product theme."
              tag="Image"
              className="flex flex-col gap-11 bg-[#141416] p-6 md:p-16"
            >
              <div className="flex flex-wrap gap-3">
                <button type="button" className="rounded-[8px] bg-[#3b82f6] px-[22px] py-[13px] text-[15px] font-semibold text-white transition hover:bg-[#2563EB] focus-visible:ring-4 focus-visible:ring-[#3B82F6]/30 outline-none">
                  Create
                </button>
                <button type="button" className="rounded-[8px] border-[1.5px] border-[#2e2e33] px-[22px] py-[13px] text-[15px] font-semibold text-[#ededed] transition hover:bg-white/5 focus-visible:ring-4 focus-visible:ring-[#3B82F6]/30 outline-none">
                  Export CSV
                </button>
                <button type="button" className="rounded-[8px] px-[22px] py-[13px] text-[15px] font-semibold text-[#3b82f6] transition hover:bg-[#3B82F6]/10 focus-visible:ring-4 focus-visible:ring-[#3B82F6]/30 outline-none">
                  Cancel
                </button>
                <button type="button" className="rounded-[8px] bg-[rgba(248,113,113,0.15)] px-[22px] py-[13px] text-[15px] font-semibold text-[#f87171] transition hover:bg-[rgba(248,113,113,0.25)] focus-visible:ring-4 focus-visible:ring-[#f87171]/30 outline-none">
                  Delete
                </button>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {[
                  { state: "Default", value: "600", box: "border border-[#2e2e33] text-[#a1a1aa]", note: "text-[#a1a1aa]" },
                  { state: "Focus", value: "600", box: "border-2 border-[#3b82f6] shadow-[0_0_0_4px_rgba(59,130,246,0.25)] text-[#ededed]", note: "text-[#a1a1aa]" },
                  { state: "Maximum 2400 mm", value: "2600", box: "border-2 border-[#f87171] text-[#ededed]", note: "text-[#f87171]" },
                ].map((f) => (
                  <div key={f.state} className="flex flex-col gap-2">
                    <span className="text-[14px] font-medium text-[#ededed]">Width (mm)</span>
                    <span className={cn("rounded-[8px] bg-[#1c1c1f] px-3.5 py-3 text-[15px]", f.box)}>
                      {f.value}
                    </span>
                    <span className={cn("text-[13px]", f.note)}>{f.state}</span>
                  </div>
                ))}
              </div>
              <ModeChips modes={["Modelling", "Animation", "Interaction", "Textures", "Rendering"]} />
            </Figure>
          </div>

          {/* Accessibility */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="accessibility" title="Accessibility.">
              <p>
                Every key colour pair is measured against WCAG 2.2 — the ratios below are
                computed, not guessed.
              </p>
            </SubHead>
            <Figure n="6.0" caption="Contrast checks." tag="Image" className="p-6 md:p-16">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {aion.contrast.map((c) => (
                  <div key={c.pair} className="flex flex-col gap-3">
                    <div
                      className="flex h-[120px] items-center justify-center rounded-[16px] border border-white/10 md:h-[150px]"
                      style={{ backgroundColor: c.bg, color: c.fg }}
                    >
                      <span className="text-[44px] font-semibold md:text-[52px]">Aa</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[15px] font-medium text-fg md:text-[16px]">{c.ratio}</span>
                      <span className="text-[13px] text-dim">{c.pair}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Figure>
          </div>

          {/* Voice */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="voice" title="Voice.">
              {aion.voice.map((v) => (
                <p key={v.title}>
                  <span className="font-medium text-fg">{v.title}</span> {v.text}
                </p>
              ))}
            </SubHead>
            <Figure n="7.0" caption="Do / don’t — real interface copy." tag="Image" className="px-6 py-4 md:p-12">
              <div className="flex flex-col divide-y divide-white/8">
                {aion.voiceExamples.map((v) => (
                  <div
                    key={v.context}
                    className="grid gap-3 py-5 md:grid-cols-[130px_1fr_1fr] md:gap-8 md:py-[22px]"
                  >
                    <span className="text-[14px] font-medium text-dim">{v.context}</span>
                    <p className="flex gap-2.5 text-[16px] leading-[1.5] text-fg">
                      <span aria-label="Do" className="text-[#4ade80]">✓</span>
                      {v.good}
                    </p>
                    <p className="flex gap-2.5 text-[16px] leading-[1.5] text-dim line-through decoration-[#f87171]/50">
                      <span aria-label="Don’t" className="text-[#f87171] no-underline">✕</span>
                      {v.bad}
                    </p>
                  </div>
                ))}
              </div>
            </Figure>
          </div>

          {/* Structure */}
          <div className="flex flex-col gap-10 md:gap-16">
            <SubHead id="structure" title="Structure.">
              <p>
                Six areas, one per mode of work — the sitemap mirrors how people actually
                build furniture.
              </p>
            </SubHead>
            <Figure n="8.0" caption="Sitemap." tag="Image" className="p-6 md:p-16">
              <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:gap-y-12">
                {aion.sitemap.map((g) => (
                  <div key={g.group} className="group flex flex-col gap-2.5">
                    <p className="flex items-center gap-2.5 text-[17px] font-medium text-fg">
                      <span className="size-[7px] rounded-full bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-transform duration-300 group-hover:scale-150" />
                      {g.group}
                    </p>
                    <ul className="flex flex-col gap-2.5 border-l border-white/10 pl-4 text-[15px] text-dim">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Figure>
          </div>
        </section>

        {/* Outcome */}
        <section id="outcome" className="screen scroll-mt-28 gap-14 py-16 md:gap-24 md:py-24">
          <ChapterHead eyebrow="Outcome" title="What it changed." />
          <SplitRow title="Results.">
            {aion.results.map((r, i) => (
              <p key={i}>
                <span className="font-medium text-fg">{r.metric}</span> {r.text}
              </p>
            ))}
          </SplitRow>
          <SplitRow title="Reflection.">
            <p>{aion.reflection}</p>
          </SplitRow>
        </section>

        {/* Next */}
        <section className="screen items-center gap-4 py-16 text-center md:py-24">
          <p className="text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
            Next case study
          </p>
          <Link
            href={aion.next.href}
            className="group text-[clamp(56px,6.7vw,96px)] leading-[1.2] font-medium tracking-[-0.04em] text-fg glow transition-[text-shadow] hover:[text-shadow:0_0_50px_rgba(255,255,255,0.5)]"
          >
            {aion.next.title}{" "}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">
              <ArrowRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
            </span>
          </Link>
        </section>
      </article>

      <aside className="hidden w-[184px] shrink-0 xl:block">
        <div className="sticky top-6 mt-6">
          <SectionNav items={aionToc} />
        </div>
      </aside>
    </div>
  )
}
