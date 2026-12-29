import {
  Bricolage_Grotesque,
  Cormorant,
  Geist,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Source_Serif_4,
  Zen_Antique,
} from "next/font/google"
import type { ReactNode } from "react"
import { AionComponents, logo, structure, voice } from "@/components/case-study/aion-design"
import type { ChapterDef } from "@/components/case-study/case-study"
import {
  AikiComponents,
  MandatulComponents,
  TestMakerComponents,
  ThemeEditorComponents,
  UcvComponents,
} from "@/components/case-study/more-product-components"
import { ElmidoComponents, InvitelloComponents, OrarComponents } from "@/components/case-study/product-components"

/*
 * The parts of a design system that are code, not content: live components in
 * the product's own theme and its typefaces. Projects without an entry simply
 * have no Components chapter. The fonts load only when their text shows, so a
 * case study doesn't download the typefaces of the others.
 */

const zen = Zen_Antique({ subsets: ["latin"], weight: "400", variable: "--font-zen", preload: false })
const plex = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-plex-sans", preload: false })
const plexMono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400"], variable: "--font-plex-mono", preload: false })
const sourceSerif = Source_Serif_4({ subsets: ["latin", "latin-ext"], variable: "--font-source-serif", preload: false })
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", preload: false })
const cormorant = Cormorant({ subsets: ["latin", "latin-ext"], style: ["italic"], weight: ["500"], variable: "--font-cormorant", preload: false })
const bricolage = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], variable: "--font-bricolage", preload: false })

export type DesignExtras = {
  components: ReactNode
  /** Variables of the product's typefaces */
  fonts?: string
  /** Extra chapters: after Principles (e.g. Logo) and last (e.g. Voice, Structure) */
  afterPrinciples?: ChapterDef[]
  end?: ChapterDef[]
}

export const designExtras: Record<string, DesignExtras | undefined> = {
  aion: { components: <AionComponents />, afterPrinciples: [logo], end: [voice, structure] },
  "aiki-lingo": { components: <AikiComponents />, fonts: `${zen.variable} ${plex.variable}` },
  elmido: { components: <ElmidoComponents /> },
  "inf-ucv": { components: <UcvComponents />, fonts: `${sourceSerif.variable} ${plex.variable} ${plexMono.variable}` },
  invitello: { components: <InvitelloComponents />, fonts: cormorant.variable },
  mandatul: { components: <MandatulComponents />, fonts: `${bricolage.variable} ${plex.variable}` },
  "orar-universitate": { components: <OrarComponents />, fonts: geist.variable },
  testmaker: { components: <TestMakerComponents />, fonts: geist.variable },
  "theme-editor": { components: <ThemeEditorComponents />, fonts: geist.variable },
}
