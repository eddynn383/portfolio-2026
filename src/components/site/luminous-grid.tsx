"use client"

import { useEffect, useRef } from "react"

const grid = (opacity: number) =>
  `linear-gradient(to right, rgba(255,255,255,${opacity}) 1px, transparent 1px),
   linear-gradient(to bottom, rgba(255,255,255,${opacity}) 1px, transparent 1px)`

/**
 * "Luminous grid": hairline grid with soft light pools,
 * a blurred glow pass, a spotlight that brightens lines near the cursor and
 * squares that light up where you point or tap.
 */
export function LuminousGrid() {
  const spot = useRef<HTMLDivElement>(null)
  const squares = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = spot.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Lights the square under a point, then lets it fade. A small pool of
    // elements is reused; only their opacity animates.
    const pool = [...(squares.current?.children ?? [])] as HTMLElement[]
    let next = 0
    const light = (x: number, y: number, cell: number, strength: number, delay = 0) => {
      const sq = pool[next++ % pool.length]
      if (!sq) return
      sq.style.transform = `translate(${x * cell}px, ${y * cell}px)`
      sq.animate([{ opacity: strength }, { opacity: 0 }], {
        duration: 1100,
        delay,
        easing: "cubic-bezier(0.22,1,0.36,1)",
      })
    }
    const at = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const cell = pool[0]?.offsetWidth ? pool[0].getBoundingClientRect().width : 80
      return { x: Math.floor((e.clientX - r.left) / cell), y: Math.floor((e.clientY - r.top) / cell), cell }
    }
    // Click or tap: the square lights up and spreads to its neighbours
    const onClick = (e: MouseEvent) => {
      if (!e.clientX && !e.clientY) return
      const { x, y, cell } = at(e)
      light(x, y, cell, 0.24)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) light(x + dx, y + dy, cell, 0.1, 90)
    }
    window.addEventListener("click", onClick)
    if (!window.matchMedia("(pointer: fine)").matches) return () => window.removeEventListener("click", onClick)

    let raf = 0
    let last = ""
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty("--x", `${e.clientX - r.left}px`)
        el.style.setProperty("--y", `${e.clientY - r.top}px`)
        el.style.opacity = "1"
        const { x, y, cell } = at(e)
        if (last !== `${x} ${y}`) light(x, y, cell, 0.09)
        last = `${x} ${y}`
      })
    }
    const onLeave = () => (el.style.opacity = "0")
    window.addEventListener("pointermove", onMove)
    document.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("click", onClick)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  // The layers start 20 squares left of the 1440px site container, so the lines
  // fall on its gutters at any window width and still cover the whole page.
  const common = {
    left: "calc(max(0px, 50% - 720px) + var(--gutter) - 20 * var(--cell))",
    backgroundSize: "var(--cell) var(--cell)",
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* light pools */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(650px 400px at 28% 380px, rgba(255,255,255,0.10), transparent 70%),
            radial-gradient(600px 350px at 50% 1000px, rgba(255,255,255,0.06), transparent 70%),
            radial-gradient(500px 400px at 70% 2600px, rgba(255,255,255,0.05), transparent 70%),
            radial-gradient(650px 350px at 50% calc(100% - 300px), rgba(255,255,255,0.07), transparent 70%)`,
        }}
      />
      {/* grid lines */}
      <div className="absolute inset-y-0 right-0" style={{ ...common, backgroundImage: grid(0.055) }} />
      {/* grid glow */}
      <div
        className="absolute inset-y-0 right-0 opacity-50 blur-[1.5px]"
        style={{ ...common, backgroundImage: grid(0.12) }}
      />
      {/* squares that light up under the cursor or a tap */}
      <div ref={squares} className="absolute inset-y-0 right-0" style={{ left: common.left }}>
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="absolute top-0 left-0 size-(--cell) bg-fg opacity-0" />
        ))}
      </div>
      {/* cursor spotlight */}
      <div
        ref={spot}
        className="absolute inset-y-0 right-0 opacity-0 transition-opacity duration-500"
        style={{
          ...common,
          backgroundImage: grid(0.28),
          maskImage:
            "radial-gradient(260px circle at var(--x, -999px) var(--y, -999px), #000 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(260px circle at var(--x, -999px) var(--y, -999px), #000 0%, transparent 70%)",
        }}
      />
    </div>
  )
}
