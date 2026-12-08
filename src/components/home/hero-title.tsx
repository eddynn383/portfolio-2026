"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

/** Words that rotate after "I design & build …" */
const rotating = ["interfaces", "experiences", "trust", "products", "systems", "journeys"]

/** Typewriter: types a word, holds, deletes it, types the next. Static under reduced motion. */
function RotatingWord({ reduce }: { reduce: boolean | null }) {
  const [state, setState] = useState({ i: 0, n: rotating[0].length, del: false })
  useEffect(() => {
    if (reduce) return
    const word = rotating[state.i]
    let delay: number
    let next: typeof state
    if (!state.del && state.n < word.length) {
      delay = 70 + Math.random() * 60 // human-ish typing
      next = { ...state, n: state.n + 1 }
    } else if (!state.del) {
      delay = state.i === 0 && state.n === word.length ? 2200 : 1600 // hold the full word
      next = { ...state, del: true }
    } else if (state.n > 0) {
      delay = 40
      next = { ...state, n: state.n - 1 }
    } else {
      delay = 350
      next = { i: (state.i + 1) % rotating.length, n: 0, del: false }
    }
    const t = setTimeout(() => setState(next), delay)
    return () => clearTimeout(t)
  }, [state, reduce])
  const text = reduce ? rotating[0] : rotating[state.i].slice(0, state.n)
  const full = reduce || state.n === rotating[state.i].length
  return (
    <>
      <span className="sr-only">{rotating.join(", ")}.</span>
      <span aria-hidden className="inline-flex items-baseline whitespace-nowrap">
        {text}
        {full ? "." : null}
        {reduce ? null : <span
          className="ml-[0.12em] inline-block size-[min(80px,0.72em)] bg-fg shadow-[0_0_14px_rgba(255,255,255,0.8)] motion-safe:animate-[caret-blink_1s_steps(1)_infinite]"
        />}
      </span>
    </>
  )
}

/**
 * Headline glows in word by word.
 * Always two lines from md up (font scales so the longest rotating word fits);
 * on mobile, "build <word>" stays together on its own third line.
 */
export function HeroTitle() {
  const reduce = useReducedMotion()
  let k = 0
  const Word = ({ text, serif, rotate }: { text: string; serif?: boolean; rotate?: boolean }) => {
    const i = k++
    return (
      <motion.span
        style={{ marginRight: "0.25em" }}
        className={
          serif ? "inline-block font-display-serif text-[1.135em] tracking-[-0.02em]" : "inline-block"
        }
        initial={reduce ? false : { opacity: 0, filter: "blur(12px)", y: 12 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
      >
        {rotate ? <RotatingWord reduce={reduce} /> : text}{" "}
      </motion.span>
    )
  }
  return (
    <h1 className="text-[clamp(32px,calc((100vw-40px)/8.6),64px)] leading-[1.02] font-medium tracking-[-0.04em] text-fg glow md:text-[min(104px,calc((min(100vw,1440px)-80px)/13.8))]">
      <span className="block">
        {Word({ text: "Hi," })}
        {Word({ text: "I'm" })}
        {Word({ text: "Eduard." })}
      </span>
      <span className="block md:whitespace-nowrap">
        {Word({ text: "I" })}
        {Word({ text: "design" })}
        {Word({ text: "&" })}
        <span className="block whitespace-nowrap md:inline">
          {Word({ text: "build" })}
          {Word({ text: "interfaces.", serif: true, rotate: true })}
        </span>
      </span>
    </h1>
  )
}
