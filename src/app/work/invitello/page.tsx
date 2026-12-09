import type { Metadata } from "next"
import { Cormorant } from "next/font/google"
import { CaseStudyPage } from "@/components/case-study/case-study"
import { InvitelloComponents } from "@/components/case-study/product-components"
import { caseStudies } from "@/content/case-studies"
import { designSystems } from "@/content/design-systems"

const cs = caseStudies["invitello"]

/* The invitations' serif, for the type specimen */
const cormorant = Cormorant({ subsets: ["latin", "latin-ext"], style: ["italic"], weight: ["500"], variable: "--font-cormorant" })

export const metadata: Metadata = {
  title: cs.title,
  description: cs.highlight,
}

export default function Page() {
  return (
    <div className={cormorant.variable}>
      <CaseStudyPage cs={cs} design={{ ds: designSystems["invitello"], components: <InvitelloComponents /> }} />
    </div>
  )
}
