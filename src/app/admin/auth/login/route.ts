import { type NextRequest, NextResponse } from "next/server"
import { canSignIn, startState } from "@/lib/auth"

export async function GET(request: NextRequest) {
  if (!canSignIn) return NextResponse.redirect(new URL("/admin/sign-in", request.nextUrl.origin))
  const url = new URL("https://github.com/login/oauth/authorize")
  url.searchParams.set("client_id", process.env.GITHUB_CLIENT_ID!)
  url.searchParams.set("redirect_uri", `${request.nextUrl.origin}/admin/auth/callback`)
  url.searchParams.set("state", await startState())
  url.searchParams.set("allow_signup", "false")
  // No scope: only who you are, nothing about your repositories
  return NextResponse.redirect(url)
}
