import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { DetailsHero, Facts, Next, OutLink, Pictures, TextRows } from "@/components/site/details"
import { GlassCard } from "@/components/site/primitives"
import { period, type StudyData, studyHasDetails, studyLine } from "@/content/types"

export function StudyDetails({ study: s, next }: { study: StudyData; next?: { slug: string; data: StudyData } }) {
  return (
    <>
      <DetailsHero href="/education" parent="Education" title={s.title} lead={studyLine(s)} />
      <Facts
        items={[
          { title: "Degree", text: s.level },
          { title: "Period", text: period(s) },
          { title: "School", text: s.school },
        ].filter((f) => f.text)}
      />
      <TextRows
        rows={[
          { title: "About.", text: s.about },
          { title: "Subjects.", text: s.subjects.join(", ") },
          { title: "Main project.", text: s.project },
          { title: "Link.", children: s.link ? <OutLink href={s.link} /> : null },
          { title: "Note.", text: s.note },
        ]}
      />
      <Pictures images={s.images} />
      <Next serif="study.">
        {next ? (
          <Link
            href={studyHasDetails(next.data) ? `/education/${next.slug}` : "/education"}
            className="group block rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GlassCard tilt={false} className="flex items-center gap-5 rounded-[20px] p-[18px] md:px-7 md:py-6">
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-display-serif text-[30px] leading-[1.15] tracking-[-0.02em] md:text-[36px]">
                  {next.data.title}
                </span>
                <span className="text-[16px] leading-[1.5] text-dim md:text-[17px]">{studyLine(next.data)}</span>
              </span>
              <ArrowRight
                aria-hidden
                strokeWidth={1.75}
                className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </GlassCard>
          </Link>
        ) : null}
      </Next>
    </>
  )
}
