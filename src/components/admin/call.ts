import type { Result } from "@/app/admin/actions"

export type Answer = Result | { status: "unknown" }

/**
 * Runs an action. No answer in 20 seconds, or a dropped connection, is
 * "unknown": it may have worked, so nobody should read it as a failure.
 */
export async function call(action: Promise<Result>): Promise<Answer> {
  let t: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      action,
      new Promise<Answer>((done) => {
        t = setTimeout(() => done({ status: "unknown" }), 20_000)
      }),
    ])
  } catch {
    return { status: "unknown" }
  } finally {
    clearTimeout(t)
  }
}
