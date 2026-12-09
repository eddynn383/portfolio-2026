"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useRef, useState, type KeyboardEvent } from "react"
import type { Shot } from "@/content/case-studies"
import { cn } from "@/lib/utils"

const control =
  "flex size-9 items-center justify-center rounded-full text-dim transition-colors outline-none hover:bg-white/12 hover:text-fg focus-visible:ring-2 focus-visible:ring-ring active:bg-white/12 active:text-fg disabled:pointer-events-none disabled:opacity-30"

/**
 * Screens of the product, one at a time. A native scroll-snap track: swipe on
 * touch, the arrows or arrow keys elsewhere, thumbnails from tablet up.
 * Same glass pill as the home carousel.
 */
export function ScreenGallery({ shots, title }: { shots: (Shot & { src: string })[]; title: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const pad = (n: number) => String(n).padStart(2, "0")

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const to = Math.max(0, Math.min(shots.length - 1, i))
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: to * el.clientWidth, behavior: smooth ? "smooth" : "auto" })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(active - 1)
    }
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(active + 1)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screens`}
      onKeyDown={onKey}
      className="flex w-full min-w-0 flex-col gap-4"
    >
      <div
        ref={track}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget
          setActive(Math.round(el.scrollLeft / el.clientWidth))
        }}
        className="panel flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[20px] outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring md:rounded-[28px] [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((f, i) => (
          <div
            key={f.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${shots.length}`}
            className="relative aspect-video w-full shrink-0 snap-start snap-always"
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(min-width: 1280px) 1040px, 100vw"
              draggable={false}
              className="object-cover object-top select-none"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 md:justify-between">
        {/* Thumbnails: tablet and up, where there's room to see them */}
        <ul className="hidden min-w-0 gap-2 overflow-x-auto p-0.5 md:flex">
          {shots.map((f, i) => (
            <li key={f.src} className="shrink-0">
              <button
                type="button"
                aria-label={`Show screen ${i + 1}: ${f.alt}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={cn(
                  "relative block aspect-video w-[96px] overflow-hidden rounded-[10px] border transition outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  i === active ? "border-white/60 opacity-100" : "border-white/10 opacity-50 hover:opacity-90"
                )}
              >
                <Image src={f.src} alt="" fill sizes="96px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/6 p-1.5">
          <button type="button" aria-label="Previous screen" disabled={active === 0} onClick={() => go(active - 1)} className={control}>
            <ChevronLeft aria-hidden className="size-[18px]" />
          </button>
          <p aria-live="polite" className="flex min-w-[76px] items-baseline justify-center gap-1 px-2 text-[13px] font-medium tracking-[0.08em] tabular-nums">
            <span className="sr-only">Screen </span>
            <span className="text-fg">{pad(active + 1)}</span>
            <span aria-hidden className="text-dim">/</span>
            <span className="sr-only"> of </span>
            <span className="text-dim">{pad(shots.length)}</span>
          </p>
          <button
            type="button"
            aria-label="Next screen"
            disabled={active === shots.length - 1}
            onClick={() => go(active + 1)}
            className={control}
          >
            <ChevronRight aria-hidden className="size-[18px]" />
          </button>
        </div>
      </div>
    </div>
  )
}
