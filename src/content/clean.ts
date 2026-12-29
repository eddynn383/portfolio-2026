import { z } from "zod"
import { emptyGlyph, GLYPH_WIDTH } from "@/content/empty"
import type { ItemData, Kind } from "@/content/types"

/*
 * The shape of the content, used on the server before anything is stored and
 * in the admin's preview. Trims, drops empty rows and refuses unknown fields.
 */

const text = (max = 5000) => z.string().max(max).transform((t) => t.trim())
/** Empty rows are left out; the forms keep them while you type */
const lines = z.array(text()).max(60).transform((l) => l.filter(Boolean))

/** "example.com" → "https://example.com" */
export function tidyLink(t: string) {
  const v = t.trim()
  return /^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(v) ? `https://${v}` : v
}
/** Empty, a page of this site, or a web address */
export const isLink = (t: string) => {
  const v = tidyLink(t)
  return !v || /^\/(?![/\\])\S*$/.test(v) || (/^https?:\/\/[^\s.]+\.\S+$/i.test(v) && URL.canParse(v))
}
const link = z.string().max(1000).refine(isLink).transform(tidyLink)

/** Images come from this site or from its own storage, nowhere else */
export const isImage = (t: string) =>
  /^\/[\w][\w./-]*$/.test(t) || /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/[\w./%-]+$/i.test(t)
const imageSrc = z.string().max(1000).refine((t) => !t || isImage(t))
const size = z.number().int().positive().max(20000).optional()

const image = z.object({ src: imageSrc.refine(Boolean), alt: text(500), width: size, height: size })
const shot = z.object({
  src: imageSrc.optional(),
  width: size,
  height: size,
  alt: text(500),
  n: z.string().max(20),
  caption: text(500),
  tag: z.string().max(40),
})

const pair = z.object({ title: text(300), text: text() })
const pairs = z.array(pair).max(40).transform((l) => l.filter((p) => p.title || p.text))
const steps = (l: { steps?: unknown[]; items?: unknown[] } | undefined) =>
  l && (l.steps ?? l.items ?? []).length ? l : undefined
const some = <T>(l: T[] | undefined) => (l?.length ? l : undefined)

const color = z.string().max(60).regex(/^[#\w(),.%/\s-]*$/)

const caseStudy = z.object({
  slug: z.string().max(80),
  title: z.string().max(200),
  kind: z.enum(["product", "feature", "ux-fix", "facelift"]),
  subtitle: text(300),
  accent: color,
  live: z
    .object({ label: z.string().max(200), href: link })
    .optional()
    .transform((l) => (l?.href ? { href: l.href, label: l.label || hostOf(l.href) } : undefined)),
  meta: z
    .array(z.object({ label: text(100), value: text(500) }))
    .max(12)
    .transform((l) => l.filter((m) => m.value)),
  overview: lines,
  highlight: text(1000).optional(),
  brief: z.object({
    title: text(300),
    text: lines.optional(),
    audience: lines.optional(),
    goalsTitle: text(100).optional(),
    goals: pairs.optional(),
    before: z.array(shot).max(20).optional(),
  }),
  approach: z.object({ title: text(300), steps: pairs }).optional().transform((v) => steps(v) as typeof v),
  stack: z
    .array(z.object({ group: text(100), items: lines }))
    .max(12)
    .optional()
    .transform((l) => some(l?.filter((g) => g.items.length))),
  numbers: z
    .array(z.object({ value: text(40), label: text(100) }))
    .max(12)
    .optional()
    .transform((l) => some(l?.filter((x) => x.value))),
  figures: z.array(shot).max(40),
  beforeAfter: z.object({ before: shot, after: shot, caption: text(500) }).optional(),
  flow: z
    .object({ title: text(300), caption: text(500), steps: pairs })
    .optional()
    .transform((v) => steps(v) as typeof v),
  features: pairs.optional(),
  constraints: z.object({ title: text(300), items: pairs }).optional().transform((v) => steps(v) as typeof v),
  results: z
    .array(z.object({ metric: text(300), text: text() }))
    .max(40)
    .transform((l) => l.filter((r) => r.metric || r.text)),
  reflection: text(),
  next: z.object({ title: z.string().max(200), href: z.string().max(200) }),
})

const hex = z.string().regex(/^#[0-9a-f]{6}$/i)
const designSystem = z.object({
  principles: z.object({
    title: text(300),
    items: pairs,
    personality: z.array(z.object({ left: text(100), right: text(100), value: z.number() })).optional(),
  }),
  colour: z.object({
    title: text(300),
    text: lines,
    palette: z.array(z.object({ name: text(100), hex, role: text(200) })).max(24),
    scale: z.object({ name: text(100), steps: z.array(z.tuple([z.string().max(20), hex])) }).optional(),
    gradient: z.array(hex).optional(),
    source: text(500),
  }),
  type: z.object({
    title: text(300),
    text: lines,
    families: z.array(z.object({ name: text(100), role: text(200), className: z.string().max(200).optional() })),
    scale: z.array(z.object({ label: text(100), size: text(100), className: z.string().max(300) })),
    sample: text(300),
  }),
  components: z.object({ title: text(300), text: lines }),
  contrast: z.array(z.object({ pair: text(200), bg: hex, fg: hex })),
})

const glyph = z
  .array(z.string().regex(new RegExp(`^[#+.]{${GLYPH_WIDTH}}$`)))
  .min(2)
  .max(20)
  .catch(emptyGlyph)

const year = z.string().regex(/^(\d{4})?$/)

const schemas = {
  project: z.object({
    title: text(200),
    description: text(600),
    image: imageSrc,
    href: link,
    featured: z.boolean(),
    tint: z.tuple([color, color]),
    cs: caseStudy,
    ds: designSystem.optional(),
  }),
  study: z.object({
    title: text(200),
    level: text(200),
    school: text(300),
    start: year,
    end: year,
    note: text(500),
    about: text(),
    subjects: lines,
    project: text(1000),
    link,
    images: z.array(image).max(40),
  }),
  entry: z.object({ title: text(200), meta: text(300), link }),
  hobby: z.object({
    title: text(200),
    text: text(600),
    glyph,
    story: text(),
    details: pairs,
    images: z.array(image).max(40),
    link,
    linkLabel: text(60),
  }),
  now: z.object({ title: text(200), label: text(60) }),
}

export const schemaFor = (kind: Kind, section: string) =>
  kind === "work"
    ? schemas.project
    : kind === "education"
      ? section === "studies"
        ? schemas.study
        : schemas.entry
      : section === "now"
        ? schemas.now
        : schemas.hobby

/** Stored shape, or null when it can't be content */
export function cleanData(kind: Kind, section: string, data: unknown): ItemData | null {
  const r = schemaFor(kind, section).safeParse(data)
  return r.success ? (r.data as ItemData) : null
}

function hostOf(href: string) {
  try {
    return new URL(href).host.replace(/^www\./, "")
  } catch {
    return href
  }
}

/** Field → what to do about it. Links are always checked, the rest only to publish. */
export type FieldErrors = Record<string, string>

export function checkData(kind: Kind, section: string, data: ItemData, publish: boolean): FieldErrors {
  const e: FieldErrors = {}
  const d = data as unknown as Record<string, unknown>
  const badLink = "Use a full address, like https://example.com."
  for (const f of ["link", "href"]) if (typeof d[f] === "string" && !isLink(d[f])) e[f] = badLink
  if (kind === "work") {
    const live = (data as { cs?: { live?: { href: string } } }).cs?.live?.href
    if (live && !isLink(live)) e.live = badLink
  }
  if (publish) {
    const need = (f: string, what: string) => {
      if (typeof d[f] !== "string" || !d[f].trim()) e[f] = `Add ${what} before you publish.`
    }
    const study = kind === "education" && section === "studies"
    need("title", study ? "the field" : "a title")
    if (kind === "work") need("description", "a short description")
    if (study) {
      need("school", "the school")
      need("start", "the first year")
    }
    if (kind === "hobbies" && section === "hobbies") need("text", "a short description")
    if (kind === "hobbies" && section === "now") need("label", "what you’re doing")
  }
  const { start, end } = d as { start?: string; end?: string }
  if (start && end && end < start) e.end = "The last year is before the first one."
  return e
}
