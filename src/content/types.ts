import type { CaseStudy, Shot } from "@/content/case-studies"
import type { DesignSystem } from "@/content/design-systems"

/*
 * Everything the admin manages is an "item". `data` holds the content, whose
 * shape depends on the kind and, for Education and Hobbies, on the section.
 */
export const kinds = ["work", "education", "hobbies"] as const
export type Kind = (typeof kinds)[number]
export const isKind = (v: string): v is Kind => (kinds as readonly string[]).includes(v)

export type Image = { src: string; alt: string; width?: number; height?: number }
export type Pair = { title: string; text: string }

export type ProjectData = {
  title: string
  description: string
  image: string
  href: string
  featured: boolean
  tint: [string, string]
  /** The case study: empty until something is written */
  cs: CaseStudy
  ds?: DesignSystem
}

/** Education, section "studies" */
export type StudyData = {
  title: string
  level: string
  school: string
  start: string
  /** Empty = present */
  end: string
  note: string
  about: string
  subjects: string[]
  project: string
  link: string
  images: Image[]
}

/** Education, the other sections: a certificate, a course, a book */
export type EntryData = { title: string; meta: string; link: string }

export type HobbyData = {
  title: string
  text: string
  /** Rows of a 20 wide pictogram: "#" on, "+" dim, "." empty */
  glyph: string[]
  story: string
  details: Pair[]
  images: Image[]
  link: string
  linkLabel: string
}

/** Hobbies, section "now": "Playing" + "GTA 6" */
export type NowData = { title: string; label: string }

export type ItemData = ProjectData | StudyData | EntryData | HobbyData | NowData

export type Item<D extends ItemData = ItemData> = {
  id: string
  kind: Kind
  section: string
  slug: string
  /** Order inside the section, first on top */
  position: number
  published: boolean
  data: D
}

export type SectionDef = { id: string; title: string; serif?: string; lead?: string }

export const sections: Record<Kind, SectionDef[]> = {
  work: [
    { id: "now", title: "Now", lead: "Designing and building whole products, end to end." },
    { id: "ux-systems", title: "UX & systems", lead: "Moving closer to the people: research, accessibility, systems." },
    { id: "front-end", title: "Front-end", lead: "Shipping interfaces in React, learning what users really need." },
    { id: "beginnings", title: "Beginnings", lead: "First steps in IT, learning by building." },
  ],
  education: [
    { id: "studies", title: "From tourism", serif: "to AI." },
    { id: "certifications", title: "Proof of", serif: "practice." },
    { id: "learning", title: "On my desk", serif: "right now." },
    { id: "resources", title: "Things that", serif: "shaped me." },
  ],
  hobbies: [
    { id: "hobbies", title: "Hobbies" },
    { id: "now", title: "Right", serif: "now." },
  ],
}

export const isProject = (i: Item): i is Item<ProjectData> => i.kind === "work"
export const isStudy = (i: Item): i is Item<StudyData> => i.kind === "education" && i.section === "studies"
export const isEntry = (i: Item): i is Item<EntryData> => i.kind === "education" && i.section !== "studies"
export const isHobby = (i: Item): i is Item<HobbyData> => i.kind === "hobbies" && i.section === "hobbies"
export const isNow = (i: Item): i is Item<NowData> => i.kind === "hobbies" && i.section === "now"

export type { Shot }

export const period = (d: StudyData) =>
  !d.start ? d.end : d.end === d.start ? d.start : `${d.start} to ${d.end || "present"}`

/** "Master’s, Faculty of Sciences, University of Craiova" */
export const studyLine = (d: StudyData) => [d.level, d.school].filter(Boolean).join(", ")

/** A details page is worth opening only when it says more than the page itself */
export const studyHasDetails = (d: StudyData) =>
  Boolean(d.about || d.subjects.length || d.project || d.link || d.images.length)
export const hobbyHasDetails = (d: HobbyData) => Boolean(d.story || d.details.length || d.images.length)
export const projectHasDetails = (d: ProjectData) =>
  Boolean(d.cs.overview.length || d.cs.highlight || d.cs.figures.some((f) => f.src))

/** Where an item opens on the site */
export function itemHref(item: Item): string {
  if (isProject(item)) return projectHasDetails(item.data) ? `/work/${item.slug}` : "/work"
  if (isStudy(item)) return studyHasDetails(item.data) ? `/education/${item.slug}` : "/education"
  if (isHobby(item)) return hobbyHasDetails(item.data) ? `/hobbies/${item.slug}` : "/hobbies"
  return `/${item.kind}`
}
