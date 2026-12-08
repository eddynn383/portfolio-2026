import type { Metadata } from "next"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { caseStudies } from "@/content/case-studies"

const cs = caseStudies["orar-universitate"]

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return <CaseStudyPage cs={cs} />
}
