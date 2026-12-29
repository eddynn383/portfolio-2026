import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { designExtras } from "@/components/case-study/design-extras"
import { getProject, getProjects } from "@/lib/content"

type Props = PageProps<"/work/[slug]">

// A project published after the build renders in full on its first visit,
// and an unknown or unpublished one shows the 404 page
export const instant = false

export async function generateStaticParams() {
  const slugs = (await getProjects()).filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }))
  // The build needs at least one address; this one is a 404
  return slugs.length ? slugs : [{ slug: "none" }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getProject((await params).slug)
  if (!found) return {}
  return { title: found.cs.title, description: found.cs.highlight || found.project.description }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const found = await getProject(slug)
  if (!found) notFound()
  const { cs, ds, project, next } = found
  const extras = designExtras[slug]
  return (
    <div className={extras?.fonts}>
      <CaseStudyPage key={slug} cs={cs} project={project} next={next} design={ds ? { ds, ...extras } : undefined} />
    </div>
  )
}
