import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { ThemeEditorComponents } from "@/components/case-study/more-product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["theme-editor"]

/* The product's own typefaces, for the specimen and components */
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist" })
const fontVars = geist.variable

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={fontVars}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["theme-editor"], components: <ThemeEditorComponents /> }} />
    </div>
  )
}
