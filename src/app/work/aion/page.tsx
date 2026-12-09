import type { Metadata } from "next"
import Image from "next/image"
import { SplitRow, Figure } from "@/components/case-study/blocks"
import { CaseStudyPage, type ChapterDef } from "@/components/case-study/case-study"
import { ModeChips } from "@/components/case-study/interactive"
import { Reveal } from "@/components/site/reveal"
import { aion, aionCase } from "@/content/aion"
import { designSystems } from "@/content/design-systems"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: aion.title,
  description:
    "Aion — a browser-based 3D editor for furniture. Brand and design system case study.",
}

export default function AionPage() {
  return (
    <CaseStudyPage
      cs={aionCase}
      cover={<Image src="/figma/aion-logo.svg" alt="Aion logo" width={254} height={96} unoptimized className="h-auto w-[44%]" />}
      design={{
        ds: designSystems.aion,
        components: <AionComponents />,
        afterPrinciples: [logo],
        end: [voice, structure],
      }}
    />
  )
}

/* ───────────────────────── design system extras ───────────────────────── */

const logo: ChapterDef = {
  id: "logo",
  label: "Logo",
  title: "Three axes, one point.",
  body: (n) => (
    <>
      <SplitRow title="The idea.">
        <p>
          The symbol is a 3D axis gizmo — X, Y and Z meeting at a single point, the exact tool users grab a
          hundred times a day.
        </p>
        <p>It works on dark, light and brand backgrounds, and scales down to a 16 px favicon.</p>
      </SplitRow>
            <Figure n={`${n}.0`} caption="Primary lockup." tag="Image">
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
                  {n}.1   On light · symbol at 96 / 48 / 24 px.
                </figcaption>
              </figure>
            </Reveal>
    </>
  ),
}

const voice: ChapterDef = {
  id: "voice",
  label: "Voice",
  title: "Precise, calm and short.",
  body: (n) => (
    <>
      <SplitRow title="How we speak.">
        {aion.voice.map((v) => (
          <p key={v.title}>
            <span className="font-medium text-fg">{v.title}</span> {v.text}
          </p>
        ))}
      </SplitRow>
            <Figure n={`${n}.0`} caption="Do / don’t — real interface copy." tag="Image" className="px-6 py-4 md:p-12">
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
    </>
  ),
}

const structure: ChapterDef = {
  id: "structure",
  label: "Structure",
  title: "One area per mode of work.",
  body: (n) => (
    <>
      <SplitRow title="The sitemap.">
        <p>Six areas, one per mode of work — the sitemap mirrors how people actually build furniture.</p>
      </SplitRow>
            <Figure n={`${n}.0`} caption="Sitemap." tag="Image" className="p-6 md:p-16">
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
    </>
  ),
}

function AionComponents() {
  return (
    <div className="flex flex-col gap-11 bg-[#141416] p-6 md:p-16">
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
    </div>
  )
}
