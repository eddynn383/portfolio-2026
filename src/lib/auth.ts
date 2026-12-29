import "server-only"
import { createHmac, timingSafeEqual } from "node:crypto"
import { io } from "next/cache"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

/*
 * Sign in with GitHub, for one person. GitHub says who is at the door; the
 * account id has to match. The session is a signed cookie, checked again by
 * every page and every action of the admin.
 */

/** GitHub account id of eddynn383. Ids never change hands, unlike user names. */
const OWNER_ID = 85519028

const SESSION = "admin_session"
const STATE = "admin_state"
const DAYS = 30

export const canSignIn = Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET)

export const isOwner = (githubId: unknown) => githubId === OWNER_ID

function sign(value: string) {
  // The OAuth secret never leaves the server, so the key for cookies comes from it
  const key = createHmac("sha256", process.env.GITHUB_CLIENT_SECRET!).update("admin session v1").digest()
  return createHmac("sha256", key).update(value).digest("base64url")
}

function same(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

const cookie = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" } as const

export async function startSession() {
  const expires = Date.now() + DAYS * 86_400_000
  const value = `${OWNER_ID}.${expires}`
  ;(await cookies()).set(SESSION, `${value}.${sign(value)}`, { ...cookie, maxAge: DAYS * 86_400 })
}

export async function endSession() {
  ;(await cookies()).delete(SESSION)
}

export async function isSignedIn(): Promise<boolean> {
  const raw = (await cookies()).get(SESSION)?.value
  if (!raw || !canSignIn) return false
  const cut = raw.lastIndexOf(".")
  const value = raw.slice(0, cut)
  if (cut < 0 || !same(raw.slice(cut + 1), sign(value))) return false
  const [id, expires] = value.split(".").map(Number)
  await io()
  return isOwner(id) && expires > Date.now()
}

/** First line of every admin page */
export async function requireOwner() {
  if (!(await isSignedIn())) redirect("/admin/sign-in")
}

/** One-time value that ties GitHub's answer to the browser that asked */
export async function startState() {
  const state = crypto.randomUUID()
  ;(await cookies()).set(STATE, state, { ...cookie, maxAge: 600 })
  return state
}

export async function takeState(got: string | null) {
  const jar = await cookies()
  const want = jar.get(STATE)?.value
  jar.delete(STATE)
  return Boolean(got && want && same(got, want))
}
