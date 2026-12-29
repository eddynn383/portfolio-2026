import type { Metadata } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { UcvComponents } from "@/components/case-study/more-product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["inf-ucv"]

/* The product's own typefaces, for the specimen and components */
const serif = Source_Serif_4({ subsets: ["latin", "latin-ext"], variable: "--font-source-serif" })
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-plex-sans" })
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400"], variable: "--font-plex-mono" })
const fontVars = `${serif.variable} ${sans.variable} ${mono.variable}`

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={fontVars}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["inf-ucv"], components: <UcvComponents /> }} />
    </div>
  )
}
