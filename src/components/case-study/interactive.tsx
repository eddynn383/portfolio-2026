"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

/* ── "On this page" — sticky, highlights the section in view ── */
export function SectionNav({
  items,
}: {
  items: { id: string; label: string; sub?: boolean }[]
}) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    // Active = the last section whose top has passed 30% of the viewport
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.3
      let current = items[0]?.id
      for (const i of items) {
        const el = document.getElementById(i.id)
        if (el && el.getBoundingClientRect().top <= line) current = i.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [items])

  return (
    <nav
      aria-label="On this page"
      className="flex flex-col gap-0.5 rounded-[20px] border border-white/22 bg-[rgba(20,20,20,0.6)] px-[18px] py-5 backdrop-blur-[12px]"
    >
      <p className="pb-2.5 text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
        On this page
      </p>
      {items.map((item) => {
        const on = item.id === active
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={on ? "location" : undefined}
            className={cn(
              "relative flex items-center gap-2.5 rounded-[10px] py-2 pr-2 text-[14px] leading-4 transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              item.sub ? "pl-4" : "pl-2",
              on ? "font-medium text-fg" : "text-dim hover:text-fg"
            )}
          >
            {on ? (
              <motion.span
                layoutId="toc-active"
                className="absolute inset-0 -z-10 rounded-[10px] bg-white/8"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            ) : null}
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-all duration-300",
                on ? "bg-fg shadow-[0_0_8px_rgba(255,255,255,0.9)]" : "bg-white/25"
              )}
            />
            {item.label}
          </a>
        )
      })}
    </nav>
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
          {hex} — {role}
        </span>
      </span>
    </button>
  )
}
