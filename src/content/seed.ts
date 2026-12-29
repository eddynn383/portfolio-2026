import { aionCase } from "@/content/aion"
import { type CaseStudy, caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"
import { certifications, currentlyLearning, type Entry, resources, studies } from "@/content/education"
import { emptyCase } from "@/content/empty"
import { glyphs } from "@/content/glyphs"
import { hobbies, rightNow } from "@/content/hobbies"
import { projects } from "@/content/projects"
import { slugify } from "@/content/slug"
import { type Item, type ItemData, type Kind, sections } from "@/content/types"

/*
 * The content files as items. They fill the database the first time the admin
 * is opened, and the site reads them directly while there is no database.
 * After that, content is edited in the admin and these files are history.
 */

/** Text in [brackets] still waits for the author: it starts as a draft */
const waiting = (t: string) => t.trim().startsWith("[")

const cases: Record<string, CaseStudy | undefined> = { ...caseStudies, aion: aionCase }

function build(): Item[] {
  const items: Item[] = []
  const used = new Set<string>()
  const add = (kind: Kind, section: string, slug: string, data: ItemData) => {
    let unique = slug
    for (let n = 2; used.has(`${kind}/${unique}`); n++) unique = `${slug}-${n}`
    used.add(`${kind}/${unique}`)
    items.push({
      id: `${kind}-${unique}`,
      kind,
      section,
      slug: unique,
      position: items.filter((i) => i.kind === kind && i.section === section).length,
      published: !waiting(data.title),
      data,
    })
  }

  for (const s of sections.work)
    for (const p of projects.filter((x) => x.chapter === s.id).reverse())
      add("work", s.id, p.slug, {
        title: p.title,
        description: p.description,
        image: p.image ?? "",
        href: p.href ?? "",
        featured: Boolean(p.featured),
        tint: p.tint,
        cs: cases[p.slug] ?? emptyCase(),
        ds: designSystems[p.slug],
      })

  for (const s of studies)
    add("education", "studies", slugify(s.field), {
      title: s.field,
      level: s.level,
      school: s.school,
      start: s.start,
      end: s.end,
      note: s.note ?? "",
      about: "",
      subjects: [],
      project: "",
      link: "",
      images: [],
    })
  const entries = (section: string, list: Entry[]) =>
    list.forEach((e, i) =>
      add("education", section, slugify(e.title) || `${section}-${i + 1}`, {
        title: e.title,
        meta: e.meta ?? "",
        link: e.href ?? "",
      })
    )
  entries("certifications", certifications)
  entries("learning", currentlyLearning)
  entries("resources", resources)

  for (const h of hobbies)
    add("hobbies", "hobbies", slugify(h.title), {
      title: h.title,
      text: h.text,
      glyph: glyphs[h.glyph],
      story: "",
      details: [],
      images: [],
      link: h.link ?? "",
      linkLabel: h.linkLabel ?? "",
    })
  for (const r of rightNow) add("hobbies", "now", slugify(r.label), { title: r.title, label: r.label })

  return items
}

export const seedItems = build()
