import Image from "next/image"
import type React from "react"
import Link from "next/link"
import { projects } from "@/content/projects"
import { cn } from "@/lib/utils"

/** "Work / Project 10" — the way back, folded into the eyebrow above the title. */
export function WorkCrumb({ slug }: { slug: string }) {
  const p = projects.find((x) => x.slug === slug)
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-[13px] font-medium tracking-[0.08em] text-dim uppercase">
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
}) {
  const p = projects.find((x) => x.slug === slug)
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[18px] border border-white/12 bg-[#151515] shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:rounded-[24px]",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/8 px-3 py-2.5 md:px-4 md:py-3">
        <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
        <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
        <span className="size-2 rounded-full bg-white/15 md:size-2.5" />
        {label ? (
          <span className="ml-2 truncate rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-dim md:text-[11px]">
            {label}
          </span>
        ) : null}
      </div>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          sizes="(min-width: 1280px) 1040px, 100vw"
          className="h-auto w-full"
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
    </div>
  )
}
