import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { HobbyDetails } from "@/components/hobbies/hobby"
import { getHobbies, getHobby } from "@/lib/content"

type Props = PageProps<"/hobbies/[slug]">

export const instant = false

export async function generateStaticParams() {
  const slugs = (await getHobbies()).hobbies.map((i) => ({ slug: i.slug }))
  // The build needs at least one address; this one is a 404
  return slugs.length ? slugs : [{ slug: "none" }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getHobby((await params).slug)
  return found ? { title: found.item.data.title, description: found.item.data.text } : {}
}

export default async function Page({ params }: Props) {
  const found = await getHobby((await params).slug)
  if (!found) notFound()
  return <HobbyDetails hobby={found.item.data} next={found.next} />
}
