import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { PathDot } from "@/components/site/primitives"
import { type EntryData, period, type StudyData, studyHasDetails, studyLine } from "@/content/types"
import { cn } from "@/lib/utils"

/** A study on the timeline. The dot sits on a line of the page grid. */
export function StudyRow({ study: s, slug, latest }: { study: StudyData; slug: string; latest?: boolean }) {
  const title = (
    <>
      {s.title}
      {studyHasDetails(s) ? (
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="ml-2.5 inline-block size-[0.6em] align-[0] transition-transform duration-300 group-hover:translate-x-1.5"
        />
      ) : null}
    </>
  )
  return (
    <li className="grid grid-cols-[18px_1fr] gap-x-[18px] text-[16px] leading-[1.5] md:grid-cols-[151px_18px_1fr] md:gap-x-0 md:text-[17px] lg:grid-cols-[311px_18px_1fr]">
      <p className="text-dim max-md:order-last max-md:col-start-2 max-md:mt-1 md:pt-[13px]">{period(s)}</p>
      <span data-dot className="mt-[9px] h-fit md:mt-[17px]">
        <PathDot on={latest} />
      </span>
      <div className="flex flex-col gap-1 md:gap-1.5 md:pl-[71px]">
        <h3 className="font-display-serif text-[32px] leading-[1.12] tracking-[-0.02em] md:text-[52px] md:leading-[1.04]">
          {studyHasDetails(s) ? (
            <Link
              href={`/education/${slug}`}
              className="group rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p>{studyLine(s)}</p>
        {s.note ? <p className="text-dim">{s.note}</p> : null}
      </div>
    </li>
  )
}

/** A row as a tile, without lines between rows: lines would clash with the page grid */
export function EntryRow({ entry: e, className }: { entry: EntryData; className?: string }) {
  return (
    <li
      className={cn(
        "flex justify-between gap-4 rounded-[14px] bg-[#242424] px-3.5 py-3 text-[16px] leading-[1.5] md:px-5 md:py-[15px] md:text-[17px]",
        className
      )}
    >
      {e.link ? (
        <a
          href={e.link}
          target="_blank"
          rel="noreferrer"
          className="rounded font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {e.title} <ArrowUpRight aria-hidden className="inline-block size-[1em] align-[-0.125em]" />
        </a>
      ) : (
        <span className="font-medium">{e.title}</span>
      )}
      {e.meta ? <span className="text-right text-dim">{e.meta}</span> : null}
    </li>
  )
}
