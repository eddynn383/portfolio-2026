import type { Metadata, Viewport } from "next"
import { Inter, Instrument_Serif, Geist_Mono } from "next/font/google"
import { LuminousGrid } from "@/components/site/luminous-grid"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["italic", "normal"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Eduard Boboc · UX designer & front-end developer",
    template: "%s · Eduard Boboc",
  },
  description:
    "UX designer & front-end developer with 9 years of experience. Accessible design systems, React & Next.js. Available for freelance projects.",
}

export const viewport: Viewport = {
  themeColor: "#080808",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${instrumentSerif.variable} ${geistMono.variable} antialiased`}
    >
      <body className="relative min-h-dvh overflow-x-clip bg-ink font-sans text-fg">
        <LuminousGrid />
        {/* Site container: everything but the background grid is capped at 1440px */}
        <div className="relative mx-auto w-full max-w-[1440px]">
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
