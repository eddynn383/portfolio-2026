import "server-only"
import { del } from "@vercel/blob"

/** Vercel Blob, connected to the project (OIDC) or through a token */
export const hasImageStore = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN)

const stored = (data: unknown) =>
  new Set(JSON.stringify(data ?? null).match(/https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/[\w./%-]+/gi) ?? [])

/**
 * Deletes the uploaded images that `before` used and `after` doesn't. Only on
 * the live site: a preview may share its images with it.
 */
export async function dropImages(before: unknown, after?: unknown) {
  if (!hasImageStore || process.env.VERCEL_ENV !== "production") return
  const kept = stored(after)
  const gone = [...stored(before)].filter((u) => !kept.has(u))
  if (!gone.length) return
  try {
    await del(gone)
  } catch (e) {
    // The content is already saved; a leftover file does no harm
    console.error("Could not delete images", e)
  }
}
