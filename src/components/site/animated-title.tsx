"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

/** Square block caret, sized like a cell of the background grid (shrinks with the text). */
export function BlockCaret({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "ml-[0.12em] inline-block size-[min(80px,0.72em)] bg-fg shadow-[0_0_14px_rgba(255,255,255,0.8)] motion-safe:animate-[caret-blink_1s_steps(1)_infinite]",
        className
      )}
    />
  )
}

/** Types `word` once, letter by letter, after `delay` seconds. */
function TypedWord({ word, delay, reduce }: { word: string; delay: number; reduce: boolean | null }) {
  const [n, setN] = useState(reduce ? word.length : 0)
  useEffect(() => {
    if (reduce) return
    let t: ReturnType<typeof setTimeout>
    const tick = (i: number) => {
      setN(i)
      if (i < word.length) t = setTimeout(() => tick(i + 1), 70 + Math.random() * 60)
    }
    t = setTimeout(() => tick(1), delay * 1000)
    return () => clearTimeout(t)
  }, [word, delay, reduce])
  return (
    <>
      <span className="sr-only">{word}</span>
      {/* The full word (invisible) reserves the final width, so the line
          never re-wraps while the letters are being typed. */}
      <span aria-hidden className="relative inline-flex items-baseline whitespace-nowrap">
        <span className="invisible">
          {word}
          {reduce ? null : <BlockCaret className="motion-safe:animate-none" />}
        </span>
        <span className="absolute inset-0 inline-flex items-baseline">
          {word.slice(0, n)}
          {reduce ? null : <BlockCaret />}
        </span>
      </span>
    </>
  )
}

/**
 * Page title with the Home intro: words glow in one by one (blur → sharp),
 * then the serif word is typed out with the square caret.
 */
export function AnimatedTitle({
  text,
  serif,
  className,
  serifClassName = "text-[1.12em]",
}: {
  text: string
  serif?: string
  /** Size / glow classes for the h1 */
  className?: string
  serifClassName?: string
}) {
  const reduce = useReducedMotion()
  const words = text.split(" ").filter(Boolean)
  return (
    <h1 className={cn("font-medium text-fg", className)}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          className="inline-block"
          style={{ marginRight: "0.25em" }}
          initial={reduce ? false : { opacity: 0, filter: "blur(12px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.09, ease }}
        >
          {w}
        </motion.span>
      ))}
      {serif ? (
        // Phones: the serif part always starts its own line
        <span className={cn("block font-display-serif tracking-[-0.02em] md:inline-block", serifClassName)}>
          <TypedWord word={serif} delay={0.35 + words.length * 0.09} reduce={reduce} />
        </span>
      ) : null}
    </h1>
  )
}
