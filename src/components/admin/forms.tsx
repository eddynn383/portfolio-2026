"use client"

import { Minus, Plus, X } from "lucide-react"
import { type ReactNode, useId, useState } from "react"
import { iconButton, Tabs } from "@/components/admin/controls"
import { AddButton, Cover, GlyphEditor, Pairs, Pictures, Select, Text, TextList, Toggle } from "@/components/admin/fields"
import { DisplayHeading, GlassCard } from "@/components/site/primitives"
import type { CaseStudy } from "@/content/case-studies"
import type { DesignSystem } from "@/content/design-systems"
import type { EntryData, HobbyData, NowData, ProjectData, StudyData } from "@/content/types"
import { cn } from "@/lib/utils"

type FormProps<D> = { data: D; set: (p: Partial<D>) => void; section: ReactNode }

export function Part({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <GlassCard tilt={false} className="flex flex-col gap-5 rounded-[20px] p-5 md:rounded-[24px] md:p-7">
      <PartHead title={title} text={text} />
      {children}
    </GlassCard>
  )
}

function PartHead({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-1">
      <DisplayHeading size="sm" serif={title} className="text-[28px] md:text-[32px]">
        On the
      </DisplayHeading>
      <p className="text-[16px] leading-[1.5] text-dim">{text}</p>
    </div>
  )
}

/** Sections that open one at a time */
function Folds({ items }: { items: { id: string; title: string; text: string; filled: boolean; body: ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(items[0].id)
  const uid = useId()
  return (
    <div className="flex flex-col gap-3">
      {items.map((f) => {
        const on = open === f.id
        return (
          <GlassCard key={f.id} tilt={false} className="rounded-[20px]">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${uid}-${f.id}`}
                onClick={() => setOpen(on ? null : f.id)}
                className="group flex w-full cursor-pointer items-center gap-4 rounded-[20px] px-5 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:px-7"
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[18px] leading-[1.35] font-medium">{f.title}</span>
                  <span className="text-[15px] leading-[1.5] text-dim">{f.filled ? f.text : "Empty, hidden on the page"}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    on
                      ? "border-transparent bg-fg text-[#0a0a0a]"
                      : "border-chip-border bg-chip group-hover:border-fg group-hover:bg-fg group-hover:text-[#0a0a0a]"
                  )}
                >
                  {on ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <div id={`${uid}-${f.id}`} hidden={!on} className="px-5 pt-1 pb-6 md:px-7">
              <div className="flex flex-col gap-5">{f.body}</div>
            </div>
          </GlassCard>
        )
      })}
    </div>
  )
}

/* ── Work ── */

const facts = [
  ["My role", "My role"],
  ["Platform", "Platform"],
  ["Timeline & status", "Status"],
  ["Deliverables", "Deliverables"],
] as const

export function ProjectForm({ data: d, set, section }: FormProps<ProjectData>) {
  const [view, setView] = useState<"story" | "design">("story")
  const cs = d.cs
  const setCase = (p: Partial<CaseStudy>) => set({ cs: { ...cs, ...p } })
  const fact = (label: string) => cs.meta.find((m) => m.label === label)?.value ?? ""
  const setFact = (label: string, value: string) => {
    const has = cs.meta.some((m) => m.label === label)
    const meta = has ? cs.meta.map((m) => (m.label === label ? { ...m, value } : m)) : [...cs.meta, { label, value }]
    setCase({ meta })
  }
  const shots = cs.figures.filter((f) => f.src)

  return (
    <>
      <Part title="Work page." text="The short version, shown in the list of projects.">
        <Cover value={d.image} onChange={(image) => set({ image })} />
        <Text label="Title" name="title" value={d.title} onChange={(title) => set({ title })} />
        <Text label="Short description" name="description" rows={2} value={d.description} onChange={(description) => set({ description })} />
        {section}
        <Toggle label="Show on Home" hint="One of the projects on the first page." value={d.featured} onChange={(featured) => set({ featured })} />
        <Text
          label="Website"
          name="href"
          type="url"
          placeholder="https://"
          hint="Opened from the card while the project has no details page."
          value={d.href}
          onChange={(href) => set({ href })}
        />
      </Part>

      <div className="mt-6 flex flex-col gap-4 px-0.5">
        <PartHead title="details page." text="Everything about the project. Sections without content stay hidden." />
        <Tabs
          light
          label="View"
          value={view}
          onChange={setView}
          className="md:w-fit"
          options={[
            { value: "story", label: "Case study" },
            { value: "design", label: "Design system" },
          ]}
        />
      </div>

      <div hidden={view !== "story"}>
        <Folds
          items={[
            {
              id: "overview",
              title: "Overview",
              text: "Role, platform, status and the first lines",
              filled: Boolean(cs.highlight || cs.overview.length || cs.meta.length || shots.length),
              body: (
                <>
                  <Text label="Line next to the title" rows={2} value={cs.highlight ?? ""} onChange={(highlight) => setCase({ highlight })} />
                  <TextList
                    label="Overview"
                    by={"\n\n"}
                    hint="Leave a blank line to start a new paragraph."
                    value={cs.overview}
                    onChange={(overview) => setCase({ overview })}
                  />
                  <div className="grid gap-5 md:grid-cols-2 md:gap-x-4">
                    {facts.map(([key, label]) => (
                      <Text key={key} label={label} value={fact(key)} onChange={(v) => setFact(key, v)} />
                    ))}
                  </div>
                  <Text
                    label="Live link"
                    name="live"
                    type="url"
                    placeholder="https://"
                    value={cs.live?.href ?? ""}
                    onChange={(href) => setCase({ live: href ? { href, label: "" } : undefined })}
                  />
                  <Pictures
                    legend="Screenshots"
                    value={shots.map((f) => ({ src: f.src!, alt: f.alt, width: f.width, height: f.height }))}
                    onChange={(list) =>
                      setCase({
                        figures: list.map((p, i) => ({
                          ...(shots.find((f) => f.src === p.src) ?? { tag: "App" }),
                          ...p,
                          caption: p.alt,
                          n: `0.${i + 1}`,
                        })),
                      })
                    }
                  />
                </>
              ),
            },
            {
              id: "context",
              title: "Context",
              text: "Audience and goals",
              filled: Boolean(cs.brief.text?.length || cs.brief.audience?.length || cs.brief.goals?.length),
              body: (
                <>
                  <Text label="Section description" value={cs.brief.title} onChange={(title) => setCase({ brief: { ...cs.brief, title } })} />
                  <TextList
                    label="The problem"
                    by={"\n\n"}
                    hint="Leave a blank line to start a new paragraph."
                    value={cs.brief.text}
                    onChange={(text) => setCase({ brief: { ...cs.brief, text } })}
                  />
                  <TextList label="Audience" hint="One per line." value={cs.brief.audience} onChange={(audience) => setCase({ brief: { ...cs.brief, audience } })} />
                  <Pairs legend="Goals" add="Add goal" value={cs.brief.goals} onChange={(goals) => setCase({ brief: { ...cs.brief, goals } })} />
                </>
              ),
            },
            {
              id: "approach",
              title: "Approach",
              text: "Steps, stack and numbers",
              filled: Boolean(cs.approach?.steps.length || cs.stack?.length || cs.numbers?.length),
              body: (
                <>
                  <Text
                    label="Section description"
                    value={cs.approach?.title ?? ""}
                    onChange={(title) => setCase({ approach: { title, steps: cs.approach?.steps ?? [] } })}
                  />
                  <Pairs
                    legend="Steps"
                    add="Add step"
                    value={cs.approach?.steps}
                    onChange={(steps) => setCase({ approach: { title: cs.approach?.title ?? "", steps } })}
                  />
                  <Pairs
                    legend="Stack"
                    add="Add group"
                    labels={["Group", "Tools, with commas"]}
                    value={cs.stack?.map((g) => ({ title: g.group, text: g.items.join(",") }))}
                    onChange={(l) => setCase({ stack: l.map((p) => ({ group: p.title, items: p.text.split(",") })) })}
                  />
                  <Pairs
                    legend="Numbers"
                    add="Add number"
                    long={false}
                    labels={["Number", "What it counts"]}
                    value={cs.numbers?.map((n) => ({ title: n.value, text: n.label }))}
                    onChange={(l) => setCase({ numbers: l.map((p) => ({ value: p.title, label: p.text })) })}
                  />
                </>
              ),
            },
            {
              id: "solution",
              title: "Solution",
              text: "Flow and features, after the screenshots",
              filled: Boolean(cs.flow?.steps.length || cs.features?.length),
              body: (
                <>
                  <Text
                    label="Title of the flow"
                    value={cs.flow?.title ?? ""}
                    onChange={(title) => setCase({ flow: { caption: "", steps: [], ...cs.flow, title } })}
                  />
                  <Pairs
                    legend="Flow"
                    add="Add step"
                    value={cs.flow?.steps}
                    onChange={(steps) => setCase({ flow: { title: "", caption: "", ...cs.flow, steps } })}
                  />
                  <Pairs legend="What people can do" add="Add feature" value={cs.features} onChange={(features) => setCase({ features })} />
                </>
              ),
            },
            {
              id: "constraints",
              title: "Constraints",
              text: "What shaped it",
              filled: Boolean(cs.constraints?.items.length),
              body: (
                <>
                  <Text
                    label="Section description"
                    value={cs.constraints?.title ?? ""}
                    onChange={(title) => setCase({ constraints: { title, items: cs.constraints?.items ?? [] } })}
                  />
                  <Pairs
                    legend="Constraints"
                    add="Add constraint"
                    value={cs.constraints?.items}
                    onChange={(items) => setCase({ constraints: { title: cs.constraints?.title ?? "", items } })}
                  />
                </>
              ),
            },
            {
              id: "outcome",
              title: "Outcome",
              text: "Results and reflection",
              // Text in [brackets] is a note to yourself and never shows on the page
              filled: Boolean(
                cs.results.some((r) => r.metric && r.text && !r.metric.startsWith("[") && !r.text.startsWith("[")) ||
                  (cs.reflection && !cs.reflection.trim().startsWith("["))
              ),
              body: (
                <>
                  <p className="text-[15px] leading-[1.5] text-dim">Text in [brackets] is a note to yourself. The page leaves it out.</p>
                  <Pairs
                    legend="Results"
                    add="Add result"
                    value={cs.results.map((r) => ({ title: r.metric, text: r.text }))}
                    onChange={(l) => setCase({ results: l.map((p) => ({ metric: p.title, text: p.text })) })}
                  />
                  <Text label="Reflection" rows={3} value={cs.reflection} onChange={(reflection) => setCase({ reflection })} />
                </>
              ),
            },
          ]}
        />
      </div>
      <div hidden={view !== "design"}>
        <DesignForm ds={d.ds ?? emptyDesign} set={(ds) => set({ ds })} />
      </div>
    </>
  )
}

const emptyDesign: DesignSystem = {
  principles: { title: "", items: [] },
  colour: { title: "", text: [], palette: [], source: "" },
  type: { title: "", text: [], families: [], scale: [], sample: "" },
  components: { title: "", text: [] },
  contrast: [],
}

function DesignForm({ ds, set }: { ds: DesignSystem; set: (d: DesignSystem) => void }) {
  return (
    <Folds
      items={[
        {
          id: "principles",
          title: "Principles",
          text: "What guides it",
          filled: ds.principles.items.length > 0,
          body: (
            <>
              <Text label="Section description" value={ds.principles.title} onChange={(title) => set({ ...ds, principles: { ...ds.principles, title } })} />
              <Pairs legend="Principles" add="Add principle" value={ds.principles.items} onChange={(items) => set({ ...ds, principles: { ...ds.principles, items } })} />
            </>
          ),
        },
        {
          id: "colour",
          title: "Colour",
          text: "How colour works, and the palette",
          filled: ds.colour.palette.length > 0,
          body: (
            <>
              <Text label="Section description" value={ds.colour.title} onChange={(title) => set({ ...ds, colour: { ...ds.colour, title } })} />
              <TextList
                label="How colour works"
                by={"\n\n"}
                hint="Leave a blank line to start a new paragraph."
                value={ds.colour.text}
                onChange={(text) => set({ ...ds, colour: { ...ds.colour, text } })}
              />
              <Palette value={ds.colour.palette} onChange={(palette) => set({ ...ds, colour: { ...ds.colour, palette } })} />
            </>
          ),
        },
        ...(ds.type.families.length
          ? [
              {
                id: "type",
                title: "Typography",
                text: "How type works. The samples are part of the code",
                filled: true,
                body: (
                  <>
                    <Text label="Section description" value={ds.type.title} onChange={(title) => set({ ...ds, type: { ...ds.type, title } })} />
                    <TextList
                      label="How type works"
                      by={"\n\n"}
                      hint="Leave a blank line to start a new paragraph."
                      value={ds.type.text}
                      onChange={(text) => set({ ...ds, type: { ...ds.type, text } })}
                    />
                    <Text label="Sample text" value={ds.type.sample} onChange={(sample) => set({ ...ds, type: { ...ds.type, sample } })} />
                  </>
                ),
              },
              {
                id: "components",
                title: "Components",
                text: "How it’s built. The live samples are part of the code",
                filled: true,
                body: (
                  <>
                    <Text label="Section description" value={ds.components.title} onChange={(title) => set({ ...ds, components: { ...ds.components, title } })} />
                    <TextList
                      label="How it’s built"
                      by={"\n\n"}
                      hint="Leave a blank line to start a new paragraph."
                      value={ds.components.text}
                      onChange={(text) => set({ ...ds, components: { ...ds.components, text } })}
                    />
                  </>
                ),
              },
            ]
          : []),
      ]}
    />
  )
}

function Palette({ value, onChange }: { value: DesignSystem["colour"]["palette"]; onChange: (v: DesignSystem["colour"]["palette"]) => void }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="mb-2 text-[15px] leading-[22px] font-medium">Palette</legend>
      {value.map((c, i) => {
        const set = (p: Partial<(typeof value)[number]>) => onChange(value.map((x, n) => (n === i ? { ...x, ...p } : x)))
        return <PaletteRow key={i} c={c} n={i + 1} set={set} remove={() => onChange(value.filter((_, n) => n !== i))} />
      })}
      <AddButton onClick={() => onChange([...value, { name: "", hex: "#808080", role: "" }])}>Add colour</AddButton>
    </fieldset>
  )
}

function PaletteRow({
  c,
  n,
  set,
  remove,
}: {
  c: { name: string; hex: string; role: string }
  n: number
  set: (p: Partial<{ name: string; hex: string; role: string }>) => void
  remove: () => void
}) {
  const field =
    "h-11 w-full min-w-0 rounded-[12px] border border-[#6b6b6b] bg-[#0c0c0c] px-3.5 text-[16px] outline-none placeholder:text-[#8a8a8a] hover:border-[#8a8a8a] focus-visible:border-fg focus-visible:ring-1 focus-visible:ring-fg md:h-9 md:text-[15px]"
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        aria-label={`Colour ${n}, ${c.hex}`}
        value={c.hex}
        onChange={(e) => set({ hex: e.target.value.toUpperCase() })}
        className="h-11 w-14 shrink-0 cursor-pointer rounded-[12px] border border-[#6b6b6b] bg-[#0c0c0c] p-1 outline-none focus-visible:ring-2 focus-visible:ring-fg md:h-9"
      />
      <input aria-label={`Colour ${n}, name`} placeholder="Name" value={c.name} onChange={(e) => set({ name: e.target.value })} className={field} />
      <input aria-label={`Colour ${n}, role`} placeholder="Role" value={c.role} onChange={(e) => set({ role: e.target.value })} className={field} />
      <button type="button" aria-label={`Remove ${c.name || `colour ${n}`}`} onClick={remove} className={cn(iconButton, "text-dim hover:text-fg max-md:-mr-2.5")}>
        <X aria-hidden />
      </button>
    </div>
  )
}

/* ── Education ── */

const years = (from: number) => Array.from({ length: from - 1999 }, (_, i) => String(from - i))

export function StudyForm({ data: d, set, section, year }: FormProps<StudyData> & { year: number }) {
  return (
    <>
      <Part title="Education page." text="The short version, shown on the timeline.">
        <div className="grid gap-5 md:grid-cols-2 md:gap-x-4">
          {section}
          <Text label="Level" placeholder="Master’s" value={d.level} onChange={(level) => set({ level })} />
        </div>
        <Text label="Field" name="title" value={d.title} onChange={(title) => set({ title })} />
        <Text label="School" name="school" value={d.school} onChange={(school) => set({ school })} />
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Start"
            name="start"
            value={d.start}
            onChange={(start) => set({ start })}
            options={[{ value: "", label: "Choose a year" }, ...years(year + 1).map((y) => ({ value: y, label: y }))]}
          />
          <Select
            label="End"
            name="end"
            value={d.end}
            onChange={(end) => set({ end })}
            options={[{ value: "", label: "Present" }, ...years(year + 6).map((y) => ({ value: y, label: y }))]}
          />
        </div>
        <Text label="Note" placeholder="Optional, one line under the school" value={d.note} onChange={(note) => set({ note })} />
      </Part>
      <Part title="details page." text="Everything about this study. Empty fields stay hidden, and without any the page isn’t linked.">
        <Text label="About" rows={3} placeholder="What you study, why you chose it and what you want to do with it" value={d.about} onChange={(about) => set({ about })} />
        <TextList label="Subjects" by="," placeholder="With commas between them" value={d.subjects} onChange={(subjects) => set({ subjects })} />
        <Text label="Main project" placeholder="The title and a few words about it" value={d.project} onChange={(project) => set({ project })} />
        <Text label="Link" name="link" type="url" placeholder="https://" value={d.link} onChange={(link) => set({ link })} />
        <Pictures legend="Images" value={d.images} onChange={(images) => set({ images })} />
      </Part>
    </>
  )
}

export function EntryForm({ data: d, set, section }: FormProps<EntryData>) {
  return (
    <Part title="Education page." text="One line in its list. It has no details page; the link opens the source.">
      {section}
      <Text label="Title" name="title" value={d.title} onChange={(title) => set({ title })} />
      <Text label="Details" placeholder="Issuer and year, or the author" value={d.meta} onChange={(meta) => set({ meta })} />
      <Text label="Link" name="link" type="url" placeholder="https://" value={d.link} onChange={(link) => set({ link })} />
    </Part>
  )
}

/* ── Hobbies ── */

export function HobbyForm({ data: d, set, section }: FormProps<HobbyData>) {
  return (
    <>
      <Part title="Hobbies page." text="The short version, shown as a card. The first hobby gets the large one.">
        <GlyphEditor rows={d.glyph} onChange={(glyph) => set({ glyph })} />
        {section}
        <Text label="Title" name="title" value={d.title} onChange={(title) => set({ title })} />
        <Text label="Short description" name="text" rows={2} value={d.text} onChange={(text) => set({ text })} />
      </Part>
      <Part title="details page." text="Everything about this hobby. Empty fields stay hidden, and without any the page isn’t linked.">
        <Text label="Story" rows={3} placeholder="How you started, what you practise now and what it changed in the way you work" value={d.story} onChange={(story) => set({ story })} />
        <Pairs legend="Details" add="Add detail" long={false} labels={["Detail", "Value"]} value={d.details} onChange={(details) => set({ details })} />
        <Pictures legend="Photos" value={d.images} onChange={(images) => set({ images })} />
        <div className="grid gap-5 md:grid-cols-2 md:gap-x-4">
          <Text label="Link" name="link" type="url" placeholder="https:// or /work/mandatul" value={d.link} onChange={(link) => set({ link })} />
          <Text label="Text of the link" placeholder="See Mandatul" value={d.linkLabel} onChange={(linkLabel) => set({ linkLabel })} />
        </div>
      </Part>
    </>
  )
}

export function NowForm({ data: d, set, section }: FormProps<NowData>) {
  return (
    <Part title="Hobbies page." text="One line in “Right now”. It has no details page.">
      {section}
      <Text label="What you’re doing" name="label" placeholder="Reading" value={d.label} onChange={(label) => set({ label })} />
      <Text label="Title" name="title" placeholder="One Piece" value={d.title} onChange={(title) => set({ title })} />
    </Part>
  )
}
