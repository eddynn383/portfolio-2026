// Hobbies page content — easy to update. Text in [brackets] is a placeholder.

import type { glyphs } from "@/content/glyphs"

/** The first one gets the large card */
export const hobbies: { title: string; text: string; glyph: keyof typeof glyphs; link?: string; linkLabel?: string }[] = [
  {
    title: "Game design",
    text: "Designing my own strategy game: systems, balancing and UI, one rule at a time. A design system, but for a whole world.",
    glyph: "game",
    link: "/work/mandatul",
    linkLabel: "See Mandatul",
  },
  {
    title: "Martial arts",
    text: "Aiki Jujutsu (brown belt) and Iai do. Discipline, precision and repeating the basics until they become second nature.",
    glyph: "belt",
  },
  {
    title: "Photography",
    text: "Framing, light and patience: the same eye I use when I lay out an interface.",
    glyph: "camera",
  },
  {
    title: "Manga",
    text: "Long stories told in panels, and a lesson in pacing, hierarchy and visual storytelling.",
    glyph: "manga",
  },
  {
    title: "Music",
    text: "Always on while I work. The right album sets the rhythm of a design session.",
    glyph: "music",
  },
  {
    title: "Policy",
    text: "Environmental and digitalisation policy, and how public decisions shape our everyday life.",
    glyph: "policy",
  },
]

export const rightNow = [
  { label: "Playing", title: "GTA 6" },
  { label: "Reading", title: "One Piece" },
  { label: "Listening", title: "Hello World, Alan Walker" },
  { label: "Building", title: "Mandatul" },
]
