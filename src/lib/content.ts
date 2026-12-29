import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import type { CaseStudy } from "@/content/case-studies"
import type { Project } from "@/content/projects"
import { seedItems } from "@/content/seed"
import {
  type HobbyData,
  isEntry,
  isHobby,
  isNow,
  isProject,
  isStudy,
  type Item,
  type Kind,
  type ProjectData,
  projectHasDetails,
  sections,
  type StudyData,
} from "@/content/types"
import { hasDatabase, isMissingTable, sql } from "@/lib/db"

/*
 * What the public site reads. Only published items ever leave this file:
 * drafts are filtered out in the query itself.
 */

export const CONTENT_TAG = "content"

async function publishedItems(): Promise<Item[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("max")
  const files = () => seedItems.filter((i) => i.published)
  if (!hasDatabase) return files()
  try {
    const rows = await sql()<Item[]>`
      select id, kind, section, slug, position, published, data
      from public.items where published order by kind, section, position, id`
    return rows.map((r) => ({ ...r }))
  } catch (e) {
    if (isMissingTable(e)) return files()
    throw e
  }
}

/** In the order of the page: by section, first on top */
async function ordered(kind: Kind) {
  const all = (await publishedItems()).filter((i) => i.kind === kind)
  return sections[kind].flatMap((s) => all.filter((i) => i.section === s.id))
}

const toProject = (i: Item<ProjectData>, number: number): Project => ({
  slug: i.slug,
  number: String(number).padStart(2, "0"),
  title: i.data.title,
  description: i.data.description,
  chapter: i.section as Project["chapter"],
  tint: i.data.tint,
  featured: i.data.featured,
  caseStudy: projectHasDetails(i.data),
  href: i.data.href || undefined,
  image: i.data.image || undefined,
})

/** Latest first; numbered from the oldest */
export async function getProjects(): Promise<Project[]> {
  const items = (await ordered("work")).filter(isProject)
  return items.map((i, n) => toProject(i, items.length - n))
}

export async function getProject(slug: string) {
  const items = (await ordered("work")).filter(isProject)
  const at = items.findIndex((i) => i.slug === slug && projectHasDetails(i.data))
  if (at < 0) return null
  const all = items.map((i, n) => toProject(i, items.length - n))
  const project = all[at]
  const { cs, ds } = items[at].data
  const caseStudy: CaseStudy = { ...cs, slug, title: items[at].data.title }
  // The chosen next one, or simply the one below while that is a draft
  const others = [...all.slice(at + 1), ...all.slice(0, at)].filter((p) => p.caseStudy)
  const next = others.find((p) => cs.next.href === `/work/${p.slug}`) ?? others[0]
  return { project, cs: caseStudy, ds, next }
}

export async function getEducation() {
  const items = await ordered("education")
  const entries = (section: string) => items.filter(isEntry).filter((i) => i.section === section)
  return {
    studies: items.filter(isStudy),
    certifications: entries("certifications"),
    learning: entries("learning"),
    resources: entries("resources"),
  }
}

export async function getHobbies() {
  const items = await ordered("hobbies")
  return { hobbies: items.filter(isHobby), now: items.filter(isNow) }
}

/** The one on the page after `slug`, starting again from the top */
function around<T extends Item<StudyData> | Item<HobbyData>>(items: T[], slug: string) {
  const at = items.findIndex((i) => i.slug === slug)
  if (at < 0) return null
  return { item: items[at], next: items.length > 1 ? items[(at + 1) % items.length] : undefined }
}
export const getStudy = async (slug: string) => around((await getEducation()).studies, slug)
export const getHobby = async (slug: string) => around((await getHobbies()).hobbies, slug)
