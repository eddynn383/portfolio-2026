import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import type React from "react"
import Link from "next/link"
import { projects } from "@/content/projects"
import { cn } from "@/lib/utils"

/** "Work / Case study 10": the way back, above the title */
export function WorkCrumb({ slug }: { slug: string }) {
  const p = projects.find((x) => x.slug === slug)
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-[16px] leading-[1.5] text-dim md:text-[17px]">
        <li>
          <Link
            href="/work"
            className="rounded text-fg underline decoration-white/30 underline-offset-4 transition-colors outline-none hover:decoration-white focus-visible:ring-2 focus-visible:ring-ring"
          >
            Work
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page">Case study{p ? ` ${p.number}` : ""}</li>
      </ol>
    </nav>
  )
}

/** Cover under the title: a screenshot in browser chrome, or the project's tint. */
export function CaseCover({
  slug,
  src,
  width = 2880,
  height = 1560,
  alt = "",
  label,
  className,
  children,
  href,
}: {
  slug: string
  src?: string
  width?: number
  height?: number
  alt?: string
  label?: string
  className?: string
  /** Drawn centred on the tint when there's no screenshot (e.g. a logo) */
  children?: React.ReactNode
  /** Live site: the whole cover becomes the link */
  href?: string
}) {
  const p = projects.find((x) => x.slug === slug)
  const body = (
    <>
      {/* Browser bar only when the cover opens the live site */}
      {href ? (
        <div className="flex items-center gap-1.5 border-b border-white/8 px-3 py-2.5 md:px-4 md:py-3">
          <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
          <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
          <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
          {label ? (
            <span className="ml-2 truncate rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-dim md:text-[11px]">
              {label}
            </span>
          ) : null}
          {href ? (
            <span className="ml-auto flex items-center gap-1.5 text-[11px] font-medium text-fg md:text-[12px]">
              <span
                aria-hidden
                className="size-1.5 animate-[soft-pulse_2s_ease-in-out_infinite] rounded-full bg-[var(--accent,#fff)] shadow-[0_0_8px_var(--accent,#fff)]"
              />
              Visit
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover/cover:translate-x-0.5 group-hover/cover:-translate-y-0.5" />
            </span>
          ) : null}
        </div>
      ) : null}
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-out group-hover/cover:scale-[1.015]"
        />
      ) : (
        <div
          className="flex aspect-[16/8] items-center justify-center"
          style={{
            backgroundImage: p ? `linear-gradient(146deg, ${p.tint[0]} 0%, ${p.tint[1]} 71%)` : undefined,
          }}
        >
          {children}
        </div>
      )}
    </>
  )
  const frame = cn(
    "group/cover block overflow-hidden rounded-[16px] border border-white/12 bg-[#151515] shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:rounded-[24px]",
    href && "transition-colors outline-none hover:border-white/25 focus-visible:ring-2 focus-visible:ring-ring",
    className
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${label ?? "the live site"} (new tab)`} className={frame}>
      {body}
    </a>
  ) : (
    <div className={frame}>{body}</div>
  )
}
