import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { SetupNote } from "@/components/admin/setup"
import { Logo } from "@/components/site/logo"
import { DisplayHeading, GlassCard, pillClass, CaretLabel } from "@/components/site/primitives"
import { canSignIn, isSignedIn } from "@/lib/auth"

export const instant = false
export const metadata: Metadata = { title: "Sign in" }

const problems: Record<string, string> = {
  cancelled: "The sign in was stopped before it finished. Try again.",
  github: "GitHub didn’t answer. Nothing is wrong with your account, so try again.",
  "not-you": "That GitHub account can’t open the admin. Switch to your own on github.com, then try again.",
}

export default async function Page({ searchParams }: PageProps<"/admin/sign-in">) {
  if (await isSignedIn()) redirect("/admin/work")
  const { problem } = await searchParams
  const text = typeof problem === "string" ? problems[problem] : undefined
  return (
    <main className="flex min-h-svh flex-col px-5 md:px-10">
      <header className="flex h-(--nav-h) items-center">
        <Logo height={60} />
      </header>
      <div className="flex flex-1 items-center justify-center py-10">
        <GlassCard tilt={false} className="w-full max-w-[560px] rounded-[24px] p-5 md:p-10">
          <DisplayHeading as="h1" size="lg" serif="the scenes." stack>
            Behind
          </DisplayHeading>
          <div className="mt-8 flex flex-col items-start gap-4">
            {canSignIn ? (
              <>
                {text ? (
                  <p role="alert" className="text-[16px] leading-[1.5] text-[#ff9d95]">
                    {text}
                  </p>
                ) : null}
                {/* A plain link: the address answers with a redirect to GitHub */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/admin/auth/login" className={pillClass("primary", "L", "max-sm:w-full")}>
                  <CaretLabel>{text ? "Try again" : "Continue with GitHub"}</CaretLabel>
                </a>
                <p className="text-[16px] leading-[1.5] text-dim">Only Eduard can open the admin.</p>
              </>
            ) : (
              <SetupNote names={["GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET"]}>
                Sign in with GitHub isn’t connected yet.
              </SetupNote>
            )}
          </div>
        </GlassCard>
      </div>
    </main>
  )
}
