"use client"

import "swiper/css"
import "swiper/css/effect-creative"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { useState } from "react"
import type { Swiper as SwiperInstance } from "swiper"
import { A11y, EffectCreative, Keyboard } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { TimelineCard } from "@/components/home/project-timeline"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"

/** How a neighbour sits behind the card in focus (mirrored for the other side). */
const side = (dir: -1 | 1) => ({
  // Smaller, nudged out and tilted around its bottom edge: the top corners
  // fan out past the focused card without rising above it.
  translate: [`${dir * 10}%`, 0, 0],
  rotate: [0, 0, dir * 6],
  scale: 0.86,
  origin: "bottom center",
  // Darkens the card with its progress (styled below as .swiper-slide-shadow)
  shadow: true,
})

/**
 * Phones / tablets: the featured projects as a fanned carousel (Swiper, creative
 * effect) — one full-width card in focus, smaller neighbours peeking out on
 * both sides, tilted like a hand of cards. Swipe, tap a side card, or use the
 * arrows / arrow keys.
 */
export function ProjectCarousel({ items }: { items: Project[] }) {
  const reduce = useReducedMotion()
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)
  const [active, setActive] = useState(0)

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="-mx-5 w-[calc(100%+2.5rem)] max-w-none overflow-x-clip px-5 md:-mx-10 md:w-[calc(100%+5rem)] md:px-10 lg:hidden"
    >
      <Swiper
        modules={[EffectCreative, Keyboard, A11y]}
        effect="creative"
        creativeEffect={{ limitProgress: 1, prev: side(-1), next: side(1) }}
        loop={items.length >= 3}
        // Centred loop: Swiper then keeps a card on both sides of the active
        // one from the start (otherwise only after the first swipe).
        centeredSlides
        speed={reduce ? 0 : 420}
        slideToClickedSlide
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ enabled: true, slideRole: "group" }}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.realIndex)}
        className={cn(
          // Neighbours show outside the focused card (the wrapper above clips
          // at the screen edge instead).
          "!overflow-visible pt-12 pb-10",
          "[&_.swiper-slide]:[transition-timing-function:cubic-bezier(0.32,0.72,0,1)]",
          "[&_.swiper-slide-shadow]:!rounded-[inherit] [&_.swiper-slide-shadow]:!bg-black/55"
        )}
      >
        {items.map((p) => (
          <SwiperSlide
            key={p.slug}
            className="!h-auto cursor-pointer rounded-[24px] md:rounded-[28px]"
          >
            {({ isActive }) => (
              <TimelineCard
                p={p}
                flat
                tabIndex={isActive ? 0 : -1}
                // Side cards only bring themselves to the front.
                className={cn("h-full select-none", !isActive && "pointer-events-none")}
              />
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Controls: one glass pill, like the main nav and the Work filters */}
      <div className="relative z-20 flex justify-center pt-4">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/6 p-1.5">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => swiper?.slidePrev()}
            className="flex size-9 items-center justify-center rounded-full text-dim transition-colors outline-none hover:bg-white/12 hover:text-fg focus-visible:ring-2 focus-visible:ring-ring active:bg-white/12 active:text-fg"
          >
            <ChevronLeft aria-hidden className="size-[18px]" />
          </button>
          {/* Swiper's a11y module already announces the slide change */}
          <p
            className="flex min-w-[76px] items-baseline justify-center gap-1 px-2 text-[13px] font-medium tracking-[0.08em] tabular-nums"
          >
            <span className="sr-only">Project </span>
            <span className="text-fg">{String(active + 1).padStart(2, "0")}</span>
            <span aria-hidden className="text-dim">/</span>
            <span className="sr-only"> of </span>
            <span className="text-dim">{String(items.length).padStart(2, "0")}</span>
          </p>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => swiper?.slideNext()}
            className="flex size-9 items-center justify-center rounded-full text-dim transition-colors outline-none hover:bg-white/12 hover:text-fg focus-visible:ring-2 focus-visible:ring-ring active:bg-white/12 active:text-fg"
          >
            <ChevronRight aria-hidden className="size-[18px]" />
          </button>
        </div>
      </div>
    </div>
  )
}
