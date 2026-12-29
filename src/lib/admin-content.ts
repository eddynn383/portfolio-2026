import "server-only"
import type { Item, Kind } from "@/content/types"
import { requireOwner } from "@/lib/auth"
import { prepareDatabase, sql } from "@/lib/db"

/** Drafts included, so both ask who is there first */
export async function listItems(kind: Kind): Promise<Item[]> {
  await requireOwner()
  await prepareDatabase()
  const rows = await sql()<Item[]>`
    select id, kind, section, slug, position, published, data
    from public.items where kind = ${kind} order by position, id`
  return rows.map((r) => ({ ...r }))
}

export async function findItem(kind: Kind, id: string): Promise<Item | null> {
  await requireOwner()
  await prepareDatabase()
  const [row] = await sql()<Item[]>`
    select id, kind, section, slug, position, published, data
    from public.items where kind = ${kind} and id = ${id}`
  return row ? { ...row } : null
}
