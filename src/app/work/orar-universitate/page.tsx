import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { OrarComponents } from "@/components/case-study/product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["orar-universitate"]

/* The product's own typeface, for the specimen and components */
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={geist.variable}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["orar-universitate"], components: <OrarComponents /> }} />
    </div>
  )
}
