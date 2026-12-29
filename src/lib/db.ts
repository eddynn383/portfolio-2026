import "server-only"
import postgres, { type Sql } from "postgres"
import { seedItems } from "@/content/seed"

/** Postgres, from DATABASE_URL. Without it the site shows the content files and the admin stays closed. */
export const hasDatabase = Boolean(process.env.DATABASE_URL)

const g = globalThis as unknown as { __sql?: Sql; __ready?: Promise<void> }

export function sql(): Sql {
  if (g.__sql) return g.__sql
  const url = new URL(process.env.DATABASE_URL!)
  // Neon adds it for libpq; this driver would send it to the server as a setting, which refuses it
  url.searchParams.delete("channel_binding")
  g.__sql = postgres(url.toString(), {
    // The pooled connection string doesn't keep prepared statements
    prepare: false,
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    onnotice: () => {},
  })
  return g.__sql
}

/** Creates the table and fills it from the content files, once. All or nothing. */
export function prepareDatabase(): Promise<void> {
  g.__ready ??= create().catch((e) => {
    g.__ready = undefined
    throw e
  })
  return g.__ready
}

async function create() {
  const db = sql()
  const [{ found }] = await db`select to_regclass('public.items') is not null as found`
  if (found) return
  await db.begin(async (tx) => {
    // Two first visits at once: the second one waits, then finds the table
    await tx`select pg_advisory_xact_lock(718231)`
    const [{ found }] = await tx`select to_regclass('public.items') is not null as found`
    if (found) return
    await tx`
      create table public.items (
        id text primary key,
        kind text not null,
        section text not null,
        slug text not null,
        position integer not null,
        published boolean not null default false,
        data jsonb not null,
        updated_at timestamptz not null default now(),
        unique (kind, slug)
      )`
    for (const i of seedItems)
      await tx`
        insert into public.items (id, kind, section, slug, position, published, data)
        values (${i.id}, ${i.kind}, ${i.section}, ${i.slug}, ${i.position}, ${i.published}, ${tx.json(i.data as never)})`
  })
}

/** The table isn't there yet: nobody has opened the admin */
export const isMissingTable = (e: unknown) => (e as { code?: string })?.code === "42P01"
