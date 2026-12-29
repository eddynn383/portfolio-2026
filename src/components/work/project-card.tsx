import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { GlassCard } from "@/components/site/primitives"
import { type Project, projectHref } from "@/content/projects"
import { cn } from "@/lib/utils"

const focus = "outline-none focus-visible:ring-2 focus-visible:ring-ring"

/** Gives way a little under the finger or the mouse button */
const press = "transition-[scale] duration-300 active:scale-[0.985] active:duration-100"

/** Link to the case study or live site; plain block when there's nothing to open yet */
function ProjectLink({
  p,
  className,
  tabIndex,
  children,
}: {
  p: Project
  className?: string
  tabIndex?: number
  children: ReactNode
}) {
  const href = projectHref(p)
  if (!href) return <div className={className}>{children}</div>
  if (href.startsWith("http"))
    return (
      <a href={href} target="_blank" rel="noreferrer" tabIndex={tabIndex} className={cn("group", focus, className)}>
        {children}
      </a>
    )
  return (
    <Link href={href} tabIndex={tabIndex} className={cn("group", focus, className)}>
      {children}
    </Link>
  )
}

function Shot({ p, sizes, eager }: { p: Project; sizes: string; eager?: boolean }) {
  return p.image ? (
    <Image
      src={p.image}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      draggable={false}
      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
    />
  ) : (
    <span
      className="absolute inset-0"
      style={{ backgroundImage: `linear-gradient(150deg, ${p.tint[0]} 0%, ${p.tint[1]} 71%)` }}
    />
  )
}

/** A project with its screenshot: title and one line, nothing else */
export function ProjectCard({
  p,
  className,
  tabIndex,
  flat,
  eager,
  sizes = "(min-width: 1024px) 640px, 100vw",
}: {
  p: Project
  className?: string
  tabIndex?: number
  /** No 3D tilt: for cards that already move (carousel) */
  flat?: boolean
  /** In the first screen: load right away */
  eager?: boolean
  sizes?: string
}) {
  return (
    <ProjectLink
      p={p}
      tabIndex={tabIndex}
      className={cn("block rounded-[24px]", !flat && projectHref(p) && press, className)}
    >
      <GlassCard
        tilt={!flat}
        className={cn(
          "flex h-full flex-col rounded-[24px] p-2.5 md:p-3",
          flat && "!shadow-[0_16px_36px_rgba(0,0,0,0.45)]"
        )}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-[16px]">
          <Shot p={p} sizes={sizes} eager={eager} />
        </div>
        <div className="flex flex-col gap-1.5 px-2 pt-[18px] pb-2.5 md:px-3 md:pt-5 md:pb-3.5">
          <h3 className="text-[26px] leading-[1.2] font-medium tracking-[-0.025em] text-fg md:text-[32px]">
            {p.title}
            {/* Slides in next to the title */}
            <ArrowRight
              aria-hidden
              strokeWidth={1.75}
              className="ml-2.5 inline-block size-[0.8em] -translate-x-3 align-[-0.05em] opacity-0 transition duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            />
          </h3>
          <p className="text-[16px] leading-[1.5] text-dim md:text-[17px]">{p.description}</p>
        </div>
      </GlassCard>
    </ProjectLink>
  )
}

/** A project on one line. Phones show a small screenshot when there is one. */
export function ProjectRow({ p, className }: { p: Project; className?: string }) {
  const href = projectHref(p)
  const Arrow = href?.startsWith("http") ? ArrowUpRight : ArrowRight
  return (
    <ProjectLink p={p} className={cn("block rounded-[20px]", href && press, className)}>
      <GlassCard
        tilt={false}
        className={cn(
          "flex items-center gap-4 rounded-[20px] md:gap-5 md:px-7 md:py-6",
          p.image ? "p-3" : "p-[18px]"
        )}
      >
        {p.image ? (
          <span className="relative block h-[84px] w-28 shrink-0 overflow-hidden rounded-[12px]">
            <Shot p={p} sizes="112px" />
          </span>
        ) : null}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
          <h3 className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em] text-fg md:text-[22px]">{p.title}</h3>
          <p className={cn("leading-[1.5] text-dim md:text-[17px]", p.image ? "text-[15px]" : "text-[16px]")}>
            {p.description}
          </p>
        </span>
        {href && !p.image ? (
          <Arrow
            aria-hidden
            strokeWidth={1.75}
            className="size-6 shrink-0 text-fg transition-transform duration-300 group-hover:translate-x-1"
          />
        ) : null}
      </GlassCard>
    </ProjectLink>
  )
}
