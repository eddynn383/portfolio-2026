"use client"

import { ChevronsLeftRight, Minus, Plus } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/* ── Chapter — a numbered section that opens and closes (accordion) ── */
/** Fired when a chapter opens, so the others in its group close (one open at a time) */
const OPENED_EVENT = "chapter:opened"
const DURATION = 500

/** Brings the chapter's header back into view once the others have closed */
function settleInView(id: string) {
  setTimeout(() => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.6) el.scrollIntoView({ behavior: "smooth" })
  }, DURATION + 40)
}

export function Chapter({
  id,
  group,
  title,
  description,
  defaultOpen = false,
  children,
}: {
  id: string
  /** Chapters of the same group close each other */
  group: string
  title: string
  description: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  // Clip the body only while it opens or closes, so hover effects aren't cut
  const [moving, setMoving] = useState(false)

  useEffect(() => {
    const show = () => {
      setMoving(true)
      setOpen(true)
      window.dispatchEvent(new CustomEvent(OPENED_EVENT, { detail: { id, group } }))
    }
    const onOpened = (e: Event) => {
      const d = (e as CustomEvent<{ id: string; group: string }>).detail
      if (d.group === group && d.id !== id) {
        setOpen((o) => {
          if (o) setMoving(true)
          return false
        })
      }
    }
    const onHash = () => {
      if (window.location.hash.slice(1) === id) show()
    }
    onHash()
    window.addEventListener(OPENED_EVENT, onOpened)
    window.addEventListener("hashchange", onHash)
    return () => {
      window.removeEventListener(OPENED_EVENT, onOpened)
      window.removeEventListener("hashchange", onHash)
    }
  }, [id, group])

  return (
    <section id={id} className="scroll-mt-24 border-t border-white/10">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={() => {
            setMoving(true)
            if (open) return setOpen(false)
            setOpen(true)
            window.dispatchEvent(new CustomEvent(OPENED_EVENT, { detail: { id, group } }))
            settleInView(id)
          }}
          className="group flex w-full items-center gap-5 py-[22px] text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[20px] leading-[1.3] font-medium tracking-[-0.01em] text-fg md:text-[22px]">{title}</span>
            <span className="text-[16px] leading-[1.5] text-dim md:text-[17px]">{description}</span>
          </span>
          <span
            aria-hidden
            className={cn(
              "relative flex size-11 shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,scale] duration-300",
              open ? "border-transparent bg-fg text-[#0a0a0a]" : "border-chip-border bg-chip text-fg group-hover:border-fg group-hover:bg-fg group-hover:text-[#0a0a0a] group-active:scale-90"
            )}
          >
            <Plus
              className={cn(
                "absolute size-[18px] transition-all duration-300",
                open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
              )}
            />
            <Minus
              className={cn(
                "absolute size-[18px] transition-all duration-300",
                open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
              )}
            />
          </span>
        </button>
      </h2>
      <div
        id={`${id}-body`}
        inert={!open}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) setMoving(false)
        }}
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className={cn("min-h-0 min-w-0", (!open || moving) && "overflow-hidden")}>
          <div className="flex flex-col gap-12 pb-10 md:gap-20 md:pb-16">{children}</div>
        </div>
      </div>
    </section>
  )
}

/* ── Figure 1.0 — personality sliders, dots slide into place ── */
export function PersonalitySliders({
  rows,
}: {
  rows: { left: string; right: string; value: number }[]
}) {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-col gap-7 md:gap-9">
      {rows.map((r, i) => (
        <div
          key={r.left}
          className="grid grid-cols-[1fr_1fr] items-center gap-x-4 gap-y-3 md:grid-cols-[150px_1fr_150px] md:gap-7"
        >
          <span className="text-[14px] text-fg md:text-[16px]">{r.left}</span>
          <span className="order-last col-span-2 md:order-none md:col-span-1">
            <span className="relative block h-0.5 rounded-full bg-white/12">
              <motion.span
                aria-hidden
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.8)]"
                initial={reduce ? false : { left: "50%", opacity: 0 }}
                whileInView={{ left: `${r.value}%`, opacity: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ type: "spring", stiffness: 70, damping: 14, delay: i * 0.1 }}
                style={reduce ? { left: `${r.value}%` } : undefined}
              />
            </span>
          </span>
          <span className="text-right text-[14px] text-dim md:text-[16px]">{r.right}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Figure 5.0 — mode chips you can actually toggle ── */
export function ModeChips({ modes }: { modes: string[] }) {
  const [active, setActive] = useState(modes[0])
  return (
    <div role="radiogroup" aria-label="Editor mode" className="flex flex-wrap gap-2.5">
      {modes.map((m) => {
        const on = m === active
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setActive(m)}
            className={cn(
              "relative rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40",
              on
                ? "border-transparent text-white"
                : "border-[#2e2e33] bg-[#1c1c1f] text-[#ededed] hover:border-[#3B82F6]/60"
            )}
          >
            {on ? (
              <motion.span
                layoutId="aion-mode"
                className="absolute inset-0 -z-0 rounded-full bg-[#3B82F6]"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            ) : null}
            <span className="relative">{m}</span>
          </button>
        )
      })}
    </div>
  )
}

/* ── Colour swatch — click to copy the hex ── */
export function Swatch({
  name,
  hex,
  role,
}: {
  name: string
  hex: string
  role: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(hex).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1400)
        })
      }}
      className="group flex flex-col gap-3 text-left outline-none"
      aria-label={`Copy ${name} ${hex}`}
    >
      <span
        className="relative block h-[140px] w-full rounded-[16px] border border-white/10 transition-transform duration-300 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring md:h-[180px] lg:h-[220px]"
        style={{ backgroundColor: hex }}
      >
        <span
          className={cn(
            "absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur transition-opacity duration-200",
            copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          {copied ? "Copied" : "Copy"}
        </span>
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="text-[16px] font-medium text-fg">{name}</span>
        <span className="text-[13px] text-dim">
          {hex} · {role}
        </span>
      </span>
    </button>
  )
}

/* ── Case study page shell: "Case study / Design system" switch ── */
export function CaseStudyShell({
  hero,
  story,
  design,
  storyIds,
  designIds,
  after,
  accent,
}: {
  hero: React.ReactNode
  story: React.ReactNode
  design?: React.ReactNode
  /** Chapter ids of each view, for deep links */
  storyIds: string[]
  designIds: string[]
  after: React.ReactNode
  accent?: string
}) {
  const [view, setView] = useState<"story" | "design">("story")
  const panels = useRef<HTMLDivElement>(null)

  // Deep links (#design, #colour…) open the Design system view
  useEffect(() => {
    if (!design) return
    const sync = () => {
      const id = window.location.hash.slice(1)
      if (id === "design" || designIds.includes(id)) setView("design")
      else if (storyIds.includes(id)) setView("story")
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [design, designIds, storyIds])

  const choose = (v: "story" | "design") => {
    if (v === view) return
    setView(v)
    // Already reading below the switch? Start the other view from its top.
    const el = panels.current
    if (el && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 72 })
    }
  }

  return (
    <div
      className="relative px-5 md:px-10"
      style={accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}
    >
      <article>
        {hero}
        {design ? (
          <div className="sticky top-3 z-30 mt-12 flex pb-8 md:top-5 md:mt-28 md:pb-10">
            <div
              role="tablist"
              aria-label="View"
              className="flex w-full rounded-full border border-white/14 bg-[#141414] p-[5px] shadow-[0_12px_40px_rgba(0,0,0,0.5)] md:w-fit"
            >
              {(
                [
                  ["story", "Case study"],
                  ["design", "Design system"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  id={`view-${v}`}
                  aria-selected={view === v}
                  aria-controls={`panel-${v}`}
                  onClick={() => choose(v)}
                  className={cn(
                    "relative isolate h-11 flex-1 rounded-full px-4 text-center text-[16px] font-medium md:h-9 md:w-35 md:flex-none md:text-[14px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    view === v ? "text-[#0a0a0a]" : "text-dim hover:text-fg"
                  )}
                >
                  {view === v ? (
                    <motion.span
                      layoutId="case-view"
                      className="absolute inset-0 -z-10 rounded-full bg-fg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <div ref={panels}>
          <div
            id="panel-story"
            role={design ? "tabpanel" : undefined}
            aria-labelledby={design ? "view-story" : undefined}
            hidden={view !== "story"}
          >
            {story}
          </div>
          {design ? (
            <div id="panel-design" role="tabpanel" aria-labelledby="view-design" hidden={view !== "design"}>
              {design}
            </div>
          ) : null}
        </div>
        {after}
      </article>
    </div>
  )
}

/* ── Before / after — drag (or use the arrow keys) to compare ── */
export function BeforeAfter({
  before,
  after,
}: {
  before: { src: string; width?: number; height?: number; alt: string }
  after: { src: string; width?: number; height?: number; alt: string }
}) {
  const [pos, setPos] = useState(50)
  return (
    <div className="relative select-none">
      <Image
        src={after.src}
        alt={after.alt}
        width={after.width ?? 2880}
        height={after.height ?? 1560}
        sizes="(min-width: 1440px) 1360px, 100vw"
        className="h-auto w-full"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={before.src}
          alt={before.alt}
          width={before.width ?? 2880}
          height={before.height ?? 1560}
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-fg">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-fg">
        After
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-fg shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-fg text-[#0a0a0a]">
          <ChevronsLeftRight className="size-4" />
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
