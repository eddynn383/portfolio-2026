import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PillLink, Section } from "@/components/site/primitives"
import { WorkPath } from "@/components/work/work-path"
import { profile } from "@/content/profile"

export const metadata: Metadata = {
  title: "Work path",
  description: "Every project from nine years of work experience.",
}

export default function WorkPage() {
  return (
    <>
      <WorkPath
        title={
          <AnimatedTitle
            text="Work"
            serif="path."
            serifClassName="text-[1.11em]"
            className="text-[clamp(56px,12.2vw,176px)] leading-[0.95] tracking-[-0.05em] glow-lg"
          />
        }
        lead="Every project from nine years of work experience — from the very first one to the latest."
      />
      <Section className="screen flex flex-col items-center gap-7 py-20 text-center">
        <Image src="/figma/cta-dot.svg" alt="" width={68} height={68} unoptimized className="-my-6 animate-pulse" />
        <h2 className="text-[clamp(42px,6.66vw,96px)] leading-none font-medium tracking-[-0.04em] text-fg glow">
          The next chapter
          <br />
          <span className="font-display-serif text-[1.125em] tracking-[-0.02em]">could be yours.</span>
        </h2>
        <PillLink href={`mailto:${profile.email}`}>Start a project<ArrowRight aria-hidden className="size-[1.1em]" /></PillLink>
      </Section>
    </>
  )
}
