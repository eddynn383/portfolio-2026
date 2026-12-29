"use server"

import { revalidatePath, updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { checkData, cleanData, type FieldErrors } from "@/content/clean"
import { slugify } from "@/content/slug"
import { isKind, type Item, type ItemData, type Kind, sections } from "@/content/types"
import { endSession, isSignedIn } from "@/lib/auth"
import { CONTENT_TAG } from "@/lib/content"
import { hasDatabase, prepareDatabase, sql } from "@/lib/db"
import { dropImages } from "@/lib/images"

export type Result =
  | { status: "done"; item?: Item }
  | { status: "signed-out" | "refused" | "gone" }
  | { status: "check"; errors: FieldErrors }

/** Every action is a public address: each one checks who is calling */
async function allowed(): Promise<Result | null> {
  if (!(await isSignedIn())) return { status: "signed-out" }
  if (!hasDatabase) return { status: "refused" }
  await prepareDatabase()
  return null
}

/** The next visitor gets the new content, also at an address that was a 404 until now */
function refreshSite() {
  updateTag(CONTENT_TAG)
  revalidatePath("/", "layout")
}

const isId = (v: unknown): v is string => typeof v === "string" && /^[\w-]{8,100}$/.test(v)
const isSection = (kind: Kind, v: unknown): v is string => sections[kind].some((s) => s.id === v)
const temporary = /^(work|education|hobbies)-[0-9a-f]{6}$/

/**
 * Creates or updates an item. `id` comes from the browser and stays the same
 * when a save is tried again, so trying twice can't create two.
 */
export async function saveItem(input: {
  id: string
  kind: Kind
  section: string
  published: boolean
  data: ItemData
  isNew: boolean
}): Promise<Result> {
  const stop = await allowed()
  if (stop) return stop
  const { id, kind, section, published, isNew } = input ?? {}
  if (!isId(id) || typeof kind !== "string" || !isKind(kind) || !isSection(kind, section) || typeof published !== "boolean")
    return { status: "refused" }
  const errors = checkData(kind, section, input.data, published)
  if (Object.keys(errors).length) return { status: "check", errors }
  const data = cleanData(kind, section, input.data)
  if (!data) return { status: "refused" }

  let before: Item | undefined
  const item = await sql().begin(async (tx): Promise<Item | null> => {
    // One writer at a time: names and positions stay unique
    await tx`select pg_advisory_xact_lock(718231)`
    ;[before] = await tx<Item[]>`select id, kind, section, slug, position, published, data from public.items where id = ${id}`
    // Deleted meanwhile in another tab: don't bring it back
    if (!before && !isNew) return null
    if (before && before.kind !== kind) return null

    let slug = before?.slug
    if (!slug || temporary.test(slug)) {
      const base = slugify(data.title)
      slug = base || slug || `${kind}-${crypto.randomUUID().replace(/-/g, "").slice(0, 6)}`
      const taken = new Set(
        (await tx<{ slug: string }[]>`select slug from public.items where kind = ${kind} and id <> ${id}`).map((r) => r.slug)
      )
      for (let n = 2, first = slug; taken.has(slug); n++) slug = `${first}-${n}`
    }
    // New, or moved to another section: on top, like everything latest
    let position = before?.position ?? 0
    if (!before || before.section !== section) {
      const [{ top }] = await tx<{ top: number | null }[]>`
        select min(position) as top from public.items where kind = ${kind} and section = ${section}`
      position = top === null ? 0 : top - 1
    }
    const [row] = await tx<Item[]>`
      insert into public.items (id, kind, section, slug, position, published, data)
      values (${id}, ${kind}, ${section}, ${slug}, ${position}, ${published}, ${tx.json(data as never)})
      on conflict (id) do update set section = excluded.section, slug = excluded.slug, position = excluded.position,
        published = excluded.published, data = excluded.data, updated_at = now()
      returning id, kind, section, slug, position, published, data`
    return { ...row }
  })
  if (!item) return { status: "gone" }
  refreshSite()
  await dropImages(before?.data, item.data)
  return { status: "done", item }
}

export async function setPublished(id: string, published: boolean): Promise<Result> {
  const stop = await allowed()
  if (stop) return stop
  if (!isId(id) || typeof published !== "boolean") return { status: "refused" }
  const [item] = await sql()<Item[]>`select id, kind, section, data from public.items where id = ${id}`
  if (!item) return { status: "gone" }
  if (published) {
    const errors = checkData(item.kind, item.section, item.data, true)
    if (Object.keys(errors).length) return { status: "check", errors }
  }
  await sql()`update public.items set published = ${published}, updated_at = now() where id = ${id}`
  refreshSite()
  return { status: "done" }
}

/** `ids`: the whole section, top to bottom */
export async function reorder(kind: Kind, section: string, ids: string[]): Promise<Result> {
  const stop = await allowed()
  if (stop) return stop
  if (typeof kind !== "string" || !isKind(kind) || !isSection(kind, section)) return { status: "refused" }
  if (!Array.isArray(ids) || ids.length > 500 || !ids.every(isId)) return { status: "refused" }
  await sql()`
    update public.items i set position = o.position::int
    from unnest(${ids}::text[]) with ordinality as o(id, position)
    where i.id = o.id and i.kind = ${kind} and i.section = ${section}`
  refreshSite()
  return { status: "done" }
}

export async function deleteItem(id: string): Promise<Result> {
  const stop = await allowed()
  if (stop) return stop
  if (!isId(id)) return { status: "refused" }
  const [gone] = await sql()<Item[]>`delete from public.items where id = ${id} returning data`
  refreshSite()
  await dropImages(gone?.data)
  return { status: "done" }
}

export async function signOut() {
  await endSession()
  redirect("/admin/sign-in")
}
