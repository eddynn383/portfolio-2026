import type { CaseStudy } from "@/content/case-studies"

/* Aion case study content — Figma "Story — Project Details" (36:175) */

export const aion = {
  slug: "aion",
  title: "Aion",
  subtitle: "Product & brand design — 2026",
  meta: [
    { label: "My role", value: "Product & brand design — research, UX, UI and the design system" },
    { label: "Platform", value: "Web app · 3D editor" },
    { label: "Timeline & status", value: "2026 · In progress" },
    { label: "Deliverables", value: "Brand, design system, UI" },
  ],
  overview: [
    "Aion is a browser-based 3D editor for furniture — modelling, animation, interaction, textures and rendering in one place.",
    "We make furniture design as simple as a sketch: you model, animate, texture and render — without the learning curve of CAD.",
    "This case study focuses on the brand and the design system behind the product.",
  ],
  highlight:
    "A furniture studio in the browser — five modes, one flow, from the first sketch to the final render.",
  figures: [
    { n: "0.1", caption: "Main editor view.", tag: "Image" },
    { n: "0.2", caption: "From sketch to render.", tag: "Video loop" },
  ],
  audience: [
    "Carpenters and custom furniture workshops",
    "Interior designers presenting projects to clients",
    "End customers configuring their own wardrobe",
    "Manufacturers who need exact cut lists",
  ],
  values: [
    { title: "Precision", text: "Every millimetre counts — from dimension to cut list." },
    { title: "Clarity", text: "A calm, dark interface where the 3D object stays the star." },
    { title: "Freedom", text: "Five modes, one flow: from idea to render, no export." },
  ],
  /* Brand personality sliders — dot position in % of the track */
  personality: [
    { left: "Technical", right: "Friendly", value: 42.3 },
    { left: "Serious", right: "Playful", value: 39.6 },
    { left: "Minimal", right: "Expressive", value: 26.4 },
    { left: "For experts", right: "For anyone", value: 85.9 },
  ],
  palette: [
    { name: "Ink", hex: "#0A0A0B", role: "Background" },
    { name: "Panel", hex: "#1C1C1F", role: "Surfaces" },
    { name: "Aion Blue", hex: "#3B82F6", role: "Accent & focus" },
    { name: "Text", hex: "#EDEDED", role: "Primary text" },
  ],
  accent: [
    ["50", "#EFF6FF"],
    ["100", "#DBEAFE"],
    ["200", "#BFDBFE"],
    ["300", "#93C5FD"],
    ["400", "#60A5FA"],
    ["500", "#3B82F6"],
    ["600", "#2563EB"],
    ["700", "#1D4ED8"],
    ["800", "#1E40AF"],
    ["900", "#1E3A8A"],
  ] as [string, string][],
  typeScale: [
    { label: "Display", size: "64 px", className: "text-[clamp(34px,4vw,56px)] leading-[1.05] font-semibold tracking-[-0.03em]" },
    { label: "Heading 1", size: "32 px", className: "text-[clamp(24px,2.2vw,32px)] font-semibold tracking-[-0.02em]" },
    { label: "Heading 2", size: "18 px", className: "text-[18px] font-semibold" },
    { label: "Body", size: "15 px", className: "text-[15px]" },
    { label: "Mono value", size: "13 px", className: "font-mono text-[13px]" },
  ],
  contrast: [
    { ratio: "16.90 : 1 — AAA", pair: "Text on Ink", bg: "#0A0A0B", fg: "#EDEDED" },
    { ratio: "7.72 : 1 — AAA", pair: "Secondary on Ink", bg: "#0A0A0B", fg: "#A1A1AA" },
    { ratio: "3.68 : 1 — AA Large", pair: "White on Aion Blue", bg: "#3B82F6", fg: "#FFFFFF" },
    { ratio: "5.38 : 1 — AA", pair: "Blue on Ink", bg: "#0A0A0B", fg: "#3B82F6" },
  ],
  voice: [
    { title: "Precise, not technical.", text: "We say exactly what happens — in millimetres and in a carpenter’s words, not CAD jargon." },
    { title: "Calm and short.", text: "The interface is quiet, so is the copy: one idea per sentence, no exclamation marks." },
    { title: "Guide, don’t judge.", text: "When something goes wrong, we say why and what to do next." },
  ],
  voiceExamples: [
    { context: "Button", good: "Add shelf", bad: "Click here to add a new shelf" },
    { context: "Error", good: "The door exceeds the cabinet by 4 mm. Reduce the width.", bad: "Validation error (code 422)." },
    { context: "Empty state", good: "No objects yet. Start with a cabinet from the bottom bar.", bad: "The list is empty." },
  ],
  sitemap: [
    { group: "Workspace", items: ["My projects", "New project", "Cabinet templates", "Account & settings"] },
    { group: "Modelling", items: ["Object hierarchy", "Add cabinet / shelf / door", "Inspector", "Cut list"] },
    { group: "Animation", items: ["Timeline", "Keyframes", "Easing curves"] },
    { group: "Interaction", items: ["Doors & drawers", "Triggers", "Live preview"] },
    { group: "Textures", items: ["Decor library", "UV mapping", "Grain direction"] },
    { group: "Rendering", items: ["Quality & noise", "Lights & camera", "Export image / video"] },
  ],
  results: [
    { metric: "[Metric].", text: "[What it measures — e.g. time from first cabinet to first render.]" },
    { metric: "[Metric].", text: "[e.g. tasks completed in usability tests.]" },
  ],
  reflection:
    "[A short reflection — what worked, what you would do differently, and what you took into the next project.]",
  next: { title: "Invitello", href: "/work/invitello" },
}

/** The product story of Aion, on the shared case-study template */
export const aionCase: CaseStudy = {
  slug: aion.slug,
  title: aion.title,
  kind: "product",
  subtitle: aion.subtitle,
  accent: "#3B82F6",
  meta: aion.meta,
  overview: aion.overview.filter((t) => !t.startsWith("This case study focuses")),
  highlight: aion.highlight,
  brief: {
    title: "Who it’s for, and what it stands for.",
    audience: aion.audience,
    goalsTitle: "Values.",
    goals: aion.values,
  },
  figures: aion.figures.map((f) => ({ ...f, alt: "" })),
  results: aion.results,
  reflection: aion.reflection,
  next: aion.next,
}

/** "On this page" for the Design system view */
export const aionDesignToc = [
  { id: "personality", label: "Personality" },
  { id: "logo", label: "Logo" },
  { id: "colour", label: "Colour" },
  { id: "typography", label: "Typography" },
  { id: "components", label: "Components" },
  { id: "accessibility", label: "Accessibility" },
  { id: "voice", label: "Voice" },
  { id: "structure", label: "Structure" },
]
