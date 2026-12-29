import { type NextRequest, NextResponse } from "next/server"
import { canSignIn, isOwner, startSession, takeState } from "@/lib/auth"

export async function GET(request: NextRequest) {
  const { origin, searchParams } = request.nextUrl
  const back = (why: string) => NextResponse.redirect(new URL(`/admin/sign-in?problem=${why}`, origin))
  const known = await takeState(searchParams.get("state"))
  const code = searchParams.get("code")
  if (!canSignIn || !known || !code) return back("cancelled")

  try {
    const timeout = () => AbortSignal.timeout(10_000)
    const answer = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${origin}/admin/auth/callback`,
      }),
      signal: timeout(),
    })
    const { access_token: token } = (await answer.json()) as { access_token?: string }
    if (!token) return back("github")
    const who = await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      signal: timeout(),
    })
    if (!who.ok) return back("github")
    const { id } = (await who.json()) as { id?: number }
    if (!isOwner(id)) return back("not-you")
  } catch {
    return back("github")
  }
  await startSession()
  return NextResponse.redirect(new URL("/admin/work", origin))
}
