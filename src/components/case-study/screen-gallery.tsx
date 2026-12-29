"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useRef, useState, type KeyboardEvent } from "react"
import { roundButton } from "@/components/site/primitives"
import type { Shot } from "@/content/case-studies"
import { cn } from "@/lib/utils"

/**
 * Screens of the product, one at a time. A native scroll-snap track: swipe on
 * touch, the thumbnails, arrows or arrow keys elsewhere.
 */
export function ScreenGallery({ shots, title }: { shots: (Shot & { src: string })[]; title: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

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
        className="panel flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[16px] outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring md:rounded-[24px] [&::-webkit-scrollbar]:hidden"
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
              sizes="(min-width: 1440px) 1360px, 100vw"
              draggable={false}
              className="object-cover object-top select-none"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
        <ul className="-m-1 flex min-w-0 gap-2.5 overflow-x-auto p-1 [scrollbar-width:none] md:gap-3 [&::-webkit-scrollbar]:hidden">
          {shots.map((f, i) => (
            <li key={f.src} className="shrink-0">
              <button
                type="button"
                aria-label={`Show screen ${i + 1}: ${f.alt}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={cn(
                  "relative block aspect-video w-16 overflow-hidden rounded-[8px] outline-2 outline-offset-2 transition-opacity focus-visible:opacity-100 focus-visible:outline-ring md:w-28",
                  i === active ? "outline-fg" : "opacity-60 outline-transparent hover:opacity-100"
                )}
              >
                <Image src={f.src} alt="" fill sizes="112px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Previous screen"
            disabled={active === 0}
            onClick={() => go(active - 1)}
            className={roundButton}
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <p aria-live="polite" className="min-w-14 text-center text-[16px] tabular-nums">
            <span className="sr-only">Screen </span>
            {active + 1} of {shots.length}
          </p>
          <button
            type="button"
            aria-label="Next screen"
            disabled={active === shots.length - 1}
            onClick={() => go(active + 1)}
            className={roundButton}
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
