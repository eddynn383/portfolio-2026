import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { StudyDetails } from "@/components/education/study-details"
import { studyLine } from "@/content/types"
import { getEducation, getStudy } from "@/lib/content"

type Props = PageProps<"/education/[slug]">

export const instant = false

export async function generateStaticParams() {
  const slugs = (await getEducation()).studies.map((i) => ({ slug: i.slug }))
  // The build needs at least one address; this one is a 404
  return slugs.length ? slugs : [{ slug: "none" }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getStudy((await params).slug)
  return found ? { title: found.item.data.title, description: studyLine(found.item.data) } : {}
}

export default async function Page({ params }: Props) {
  const found = await getStudy((await params).slug)
  if (!found) notFound()
  return <StudyDetails study={found.item.data} next={found.next} />
}
