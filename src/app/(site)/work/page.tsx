import type { Metadata } from "next"
import { AnimatedTitle } from "@/components/site/animated-title"
import { PageHero } from "@/components/site/page-hero"
import { Closing, headingSizes, PathDot, PillLink, Section } from "@/components/site/primitives"
import { ProjectCard, ProjectRow } from "@/components/work/project-card"
import { Ribbon } from "@/components/work/ribbon"
import { SwapIcon } from "@/components/site/swap-icon"
import { inWords } from "@/content/projects"
import { sections } from "@/content/types"
import { getProjects } from "@/lib/content"
import { cn } from "@/lib/utils"

async function lead() {
  const count = inWords((await getProjects()).length)
  return `${count[0].toUpperCase()}${count.slice(1)} projects from nine years of work, latest first.`
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Work path", description: await lead() }
}

/** Projects shown as large cards on phones; the rest become rows there */
const LARGE_ON_PHONES = 5

export default async function WorkPage() {
  const latest = await getProjects()
  const chapters = sections.work.filter((c) => latest.some((p) => p.chapter === c.id))
  return (
    <>
      <PageHero
        // Phones: leaves room for the latest project in the first screen
        className="min-h-[calc(100svh-var(--nav-h)-430px)] justify-start pt-6 pb-10 md:pb-0"
        title={<AnimatedTitle text="Work" serif="path." className={headingSizes.hero} />}
        description={<p>{await lead()}</p>}
      />

      <Section className="md:pt-16">
        <Ribbon>
          {chapters.map((c, n) => {
            const items = latest.filter((p) => p.chapter === c.id)
            const shown = items.filter((p) => p.image)
            const rest = items.filter((p) => !p.image)
            return (
              <section
                key={c.id}
                aria-labelledby={`chapter-${c.id}`}
                className={cn("relative flex flex-col gap-6 lg:flex-row lg:gap-15 xl:gap-20", n > 0 && "pt-22 lg:pt-30")}
              >
                <div data-head className="flex flex-col lg:w-60 lg:shrink-0 lg:self-start lg:pt-4 xl:w-80">
                  <div className="flex items-center gap-4 lg:contents">
                    <span data-dot className="h-fit w-fit lg:-ml-[8.5px]">
                      <PathDot on={n === 0} />
                    </span>
                    <h2
                      id={`chapter-${c.id}`}
                      className="text-[34px] leading-[1.13] font-medium tracking-[-0.03em] lg:mt-6 lg:text-[36px] xl:text-[44px]"
                    >
                      {c.title}
                    </h2>
                  </div>
                  <p className="mt-2 max-w-[290px] text-[16px] leading-[1.5] text-dim md:max-w-none md:text-[17px] lg:mt-2.5 lg:max-w-[290px]">
                    {c.lead}
                  </p>
                </div>

                <ul className="grid min-w-0 flex-1 gap-3 md:grid-cols-2 md:gap-5">
                  {shown.map((p, i) => (
                    <li key={p.slug} className={cn(i === 0 && "md:col-span-2")}>
                      <ProjectCard
                        p={p}
                        eager={i === 0}
                        sizes={i === 0 ? "(min-width: 1024px) 960px, 100vw" : "(min-width: 768px) 470px, 100vw"}
                        className={cn("h-full", i >= LARGE_ON_PHONES && "max-md:hidden")}
                      />
                      {i >= LARGE_ON_PHONES ? <ProjectRow p={p} className="md:hidden" /> : null}
                    </li>
                  ))}
                  {rest.map((p) => (
                    <li key={p.slug} className="md:col-span-2">
                      <ProjectRow p={p} />
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </Ribbon>
      </Section>

      <Closing title="The next chapter" serif="could be yours.">
        <PillLink href="/#contact">
          Get in touch
          <SwapIcon />
        </PillLink>
      </Closing>
    </>
  )
}
