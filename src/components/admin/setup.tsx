import type { ReactNode } from "react"
import { DisplayHeading, GlassCard } from "@/components/site/primitives"

/** What is missing before this part works. The steps are in docs/admin.md. */
export function SetupNote({ names, children }: { names: string[]; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 text-[16px] leading-[1.5]">
      <p className="font-medium">{children}</p>
      <p className="text-dim">
        Add {names.map((n, i) => (
          <span key={n}>
            {i ? " and " : ""}
            <code className="font-mono text-[14px] break-all text-fg">{n}</code>
          </span>
        ))}{" "}
        in Vercel, then deploy again. The steps are in docs/admin.md.
      </p>
    </div>
  )
}

export function NoDatabase() {
  return (
    <GlassCard tilt={false} className="mt-10 rounded-[24px] p-5 md:p-10">
      <DisplayHeading as="h1" size="sm" serif="place to live." className="mb-5">
        Content needs a
      </DisplayHeading>
      <SetupNote names={["DATABASE_URL"]}>There is no database connected yet. The site keeps showing its files.</SetupNote>
    </GlassCard>
  )
}
