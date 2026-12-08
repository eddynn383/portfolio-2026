"use client"

import { useEffect, useRef } from "react"

const grid = (opacity: number) =>
  `linear-gradient(to right, rgba(255,255,255,${opacity}) 1px, transparent 1px),
   linear-gradient(to bottom, rgba(255,255,255,${opacity}) 1px, transparent 1px)`

/**
 * "Luminous grid — 80px": hairline grid with soft light pools,
 * a blurred glow pass and a spotlight that brightens lines near the cursor.
 */
export function LuminousGrid() {
  const spot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = spot.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.pageX}px`)
        el.style.setProperty("--y", `${e.pageY}px`)
        el.style.opacity = "1"
      })
    }
    const onLeave = () => (el.style.opacity = "0")
    window.addEventListener("pointermove", onMove)
    document.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  const common = {
    backgroundSize: "80px 80px",
    backgroundPosition: "40px 0",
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
      <div className="absolute inset-0" style={{ ...common, backgroundImage: grid(0.055) }} />
      {/* grid glow */}
      <div
        className="absolute inset-0 opacity-50 blur-[1.5px]"
        style={{ ...common, backgroundImage: grid(0.12) }}
      />
      {/* cursor spotlight */}
      <div
        ref={spot}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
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
