import type { ReactNode } from "react"
import { Figure, SplitRow } from "@/components/case-study/blocks"
import type { ChapterDef } from "@/components/case-study/case-study"
import { PersonalitySliders, Swatch } from "@/components/case-study/interactive"
import type { DesignSystem } from "@/content/design-systems"
import { List } from "@/components/site/list"
import { contrastLabel } from "@/lib/contrast"
import { cn } from "@/lib/utils"

export type DesignViewProps = {
  ds: DesignSystem
  /** Live components in the product's own theme */
  components?: ReactNode
  /** Extra chapters: `afterPrinciples` (e.g. Logo) and `end` (e.g. Voice, Structure) */
  afterPrinciples?: ChapterDef[]
  end?: ChapterDef[]
}

/**
 * The Design system view, in the same shape as the story: numbered chapters,
 * a SplitRow with the reasoning, then numbered figures.
 * Principles · Colour · Typography · Components · Accessibility.
 */
export function designSystemChapters({ ds, components, afterPrinciples = [], end = [] }: DesignViewProps): ChapterDef[] {
  const has: Record<string, boolean> = {
    principles: ds.principles.items.length > 0,
    colour: ds.colour.palette.length > 0,
    typography: ds.type.families.length > 0,
    components: Boolean(components),
    accessibility: ds.contrast.length > 0,
  }
  const chapters: ChapterDef[] = [
    {
      id: "principles",
      label: "Principles",
      title: ds.principles.title,
      body: (n) => (
        <>
          <SplitRow title="What guides it.">
            <List
              check
              items={ds.principles.items.map((p) => ({
                key: p.title,
                content: (
                  <>
                    <span className="font-medium text-fg">{p.title}</span> {p.text}
                  </>
                ),
              }))}
            />
          </SplitRow>
          {ds.principles.personality ? (
            <Figure n={`${n}.0`} caption="Brand personality." tag="Chart" className="p-6 md:p-16">
              <PersonalitySliders rows={ds.principles.personality} />
            </Figure>
          ) : null}
        </>
      ),
    },
    ...afterPrinciples,
    {
      id: "colour",
      label: "Colour",
      title: ds.colour.title,
      body: (n) => (
        <>
          <SplitRow title="How colour works.">
            {ds.colour.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitRow>
          <Figure n={`${n}.0`} caption={`Core palette. ${ds.colour.source}`} tag="Tokens" className="p-6 md:p-16">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {ds.colour.palette.map((c) => (
                <Swatch key={c.hex} {...c} />
              ))}
            </div>
          </Figure>
          {ds.colour.scale ? (
            <Figure n={`${n}.1`} caption={`${ds.colour.scale.name} scale.`} tag="Tokens">
              <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${Math.min(ds.colour.scale.steps.length, 10)}, minmax(0, 1fr))` }}
              >
                {ds.colour.scale.steps.map(([step, hex], i, all) => (
                  <div
                    key={step}
                    className={cn(
                      "flex h-[110px] min-w-0 flex-col justify-end gap-0.5 p-2 transition-transform duration-300 hover:z-10 hover:scale-y-110 md:h-[140px] md:p-3.5",
                      i < all.length / 2 ? "text-[#0A0A0B]" : "text-white"
                    )}
                    style={{ backgroundColor: hex }}
                  >
                    <span className="text-[12px] font-semibold md:text-[13px]">{step}</span>
                    <span className="truncate font-mono text-[9px] opacity-80 md:text-[11px]">{hex}</span>
                  </div>
                ))}
              </div>
            </Figure>
          ) : null}
          {ds.colour.gradient ? (
            <Figure n={`${n}.1`} caption="Brand gradient." tag="Tokens">
              <div
                className="flex h-[160px] items-end justify-between p-4 font-mono text-[10px] text-white/85 md:h-[220px] md:p-6 md:text-[12px]"
                style={{ backgroundImage: `linear-gradient(115deg, ${ds.colour.gradient.join(", ")})` }}
              >
                <span>{ds.colour.gradient[0]}</span>
                <span>{ds.colour.gradient[ds.colour.gradient.length - 1]}</span>
              </div>
            </Figure>
          ) : null}
        </>
      ),
    },
    {
      id: "typography",
      label: "Typography",
      title: ds.type.title,
      body: (n) => (
        <>
          <SplitRow title="How type works.">
            {ds.type.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitRow>
          <Figure n={`${n}.0`} caption="Typefaces & scale." tag="Tokens" className="p-6 md:p-16">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
              <div className="flex gap-10 lg:w-[220px] lg:shrink-0 lg:flex-col">
                {ds.type.families.map((f) => (
                  <div key={f.name} className="flex flex-col gap-1.5">
                    <span className={cn("text-[88px] leading-none font-semibold tracking-[-0.04em] text-fg md:text-[120px]", f.className)}>
                      Aa
                    </span>
                    {/* A name in [brackets] still needs confirming: show only the role */}
                    {f.name.startsWith("[") ? null : (
                      <span className="text-[18px] font-medium text-fg md:text-[20px]">{f.name}</span>
                    )}
                    <span className="text-[13px] text-dim">{f.role}</span>
                  </div>
                ))}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-6 md:gap-[26px]">
                {ds.type.scale.map((t) => (
                  <div key={t.label} className="flex items-center gap-6">
                    <span className="w-[88px] shrink-0 text-[13px] leading-[1.3] text-dim">
                      {t.label}
                      <br />
                      {t.size}
                    </span>
                    <span className={cn("min-w-0 truncate text-fg", t.className)}>{ds.type.sample}</span>
                  </div>
                ))}
              </div>
            </div>
          </Figure>
        </>
      ),
    },
    {
      id: "components",
      label: "Components",
      title: ds.components.title,
      body: (n) => (
        <>
          <SplitRow title="How it’s built.">
            {ds.components.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitRow>
          <Figure n={`${n}.0`} caption="Components in the product’s own theme." tag="Live" className="p-0">
            {components}
          </Figure>
        </>
      ),
    },
    {
      id: "accessibility",
      label: "Accessibility",
      title: "Contrast, measured.",
      body: (n) => (
        <>
          <SplitRow title="How it’s checked.">
            <p>Key colour pairs checked against WCAG 2.2. The ratios are calculated from the tokens.</p>
          </SplitRow>
          <Figure n={`${n}.0`} caption="Contrast checks." tag="Computed" className="p-6 md:p-16">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {ds.contrast.map((c) => (
                <div key={c.pair} className="flex flex-col gap-3">
                  <div
                    className="flex h-[120px] items-center justify-center rounded-[16px] border border-white/10 md:h-[150px]"
                    style={{ backgroundColor: c.bg, color: c.fg }}
                  >
                    <span className="text-[44px] font-semibold md:text-[52px]">Aa</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[15px] font-medium text-fg md:text-[16px]">{contrastLabel(c.bg, c.fg)}</span>
                    <span className="text-[13px] text-dim">{c.pair}</span>
                  </div>
                </div>
              ))}
            </div>
          </Figure>
        </>
      ),
    },
    ...end,
  ]
  // Chapters without content are left out
  return chapters.filter((c) => has[c.id] ?? true)
}
