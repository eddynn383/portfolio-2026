import type { Metadata } from "next"
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { MandatulComponents } from "@/components/case-study/more-product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["mandatul"]

/* The product's own typefaces, for the specimen and components */
const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], variable: "--font-bricolage" })
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-plex-sans" })
const fontVars = `${display.variable} ${sans.variable}`

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={fontVars}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["mandatul"], components: <MandatulComponents /> }} />
    </div>
  )
}
