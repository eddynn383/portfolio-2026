import type { Metadata } from "next"
import { IBM_Plex_Sans, Zen_Antique } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { AikiComponents } from "@/components/case-study/more-product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["aiki-lingo"]

/* The product's own typefaces, for the specimen and components */
const zen = Zen_Antique({ subsets: ["latin"], weight: "400", variable: "--font-zen" })
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-plex-sans" })
const fontVars = `${zen.variable} ${sans.variable}`

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={fontVars}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["aiki-lingo"], components: <AikiComponents /> }} />
    </div>
  )
}
