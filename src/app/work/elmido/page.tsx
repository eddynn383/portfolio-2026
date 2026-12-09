import type { Metadata } from "next"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { ElmidoComponents } from "@/components/case-study/product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["elmido"]

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <CaseStudyPage cs={cs} design={{ ds: designSystems["elmido"], components: <ElmidoComponents /> }} />
  )
}
