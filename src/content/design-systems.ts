/*
 * Design system data for the "Design system" view of each case study.
 * Orar Universitate: tokens from the repository (app/globals.css, components/).
 * Invitello and Elmido: colours sampled from the live sites. Text in [brackets]
 * still needs the author's confirmation.
 */

export type DesignSystem = {
  principles: {
    title: string
    items: { title: string; text: string }[]
    personality?: { left: string; right: string; value: number }[]
  }
  colour: {
    title: string
    text: string[]
    palette: { name: string; hex: string; role: string }[]
    /** Tonal scale of the brand colour, light → dark */
    scale?: { name: string; steps: [string, string][] }
    /** Brand gradient, left → right */
    gradient?: string[]
    source: string
  }
  type: {
    title: string
    text: string[]
    families: { name: string; role: string; className?: string }[]
    scale: { label: string; size: string; className: string }[]
    sample: string
  }
  components: { title: string; text: string[] }
  contrast: { pair: string; bg: string; fg: string }[]
}

export const designSystems: Record<string, DesignSystem> = {
  aion: {
    principles: {
      title: "Calm, precise, for anyone.",
      items: [
        { title: "Precision.", text: "Every millimetre counts — from dimension to cut list." },
        { title: "Clarity.", text: "A calm, dark interface where the 3D object stays the star." },
        { title: "Freedom.", text: "Five modes, one flow: from idea to render, no export." },
      ],
      personality: [
        { left: "Technical", right: "Friendly", value: 42.3 },
        { left: "Serious", right: "Playful", value: 39.6 },
        { left: "Minimal", right: "Expressive", value: 26.4 },
        { left: "For experts", right: "For anyone", value: 85.9 },
      ],
    },
    colour: {
      title: "One blue does all the talking.",
      text: [
        "A near-black canvas keeps the 3D object as the star. One blue carries selection, focus and primary actions.",
        "The axis colours (red, green, blue) are reserved for X, Y and Z only.",
      ],
      palette: [
        { name: "Ink", hex: "#0A0A0B", role: "Background" },
        { name: "Panel", hex: "#1C1C1F", role: "Surfaces" },
        { name: "Aion Blue", hex: "#3B82F6", role: "Accent & focus" },
        { name: "Text", hex: "#EDEDED", role: "Primary text" },
      ],
      scale: {
        name: "Accent",
        steps: [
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
        ],
      },
      source: "From the design tokens.",
    },
    type: {
      title: "Millimetres always line up.",
      text: [
        "One family for headings and UI, Geist Mono for dimensions and values.",
        "A tight scale keeps panels dense but readable.",
      ],
      families: [
        { name: "Inter", role: "Headings & UI" },
        { name: "Geist Mono", role: "Dimensions & values", className: "font-mono" },
      ],
      scale: [
        { label: "Display", size: "64 px", className: "text-[clamp(34px,4vw,56px)] leading-[1.05] font-semibold tracking-[-0.03em]" },
        { label: "Heading 1", size: "32 px", className: "text-[clamp(24px,2.2vw,32px)] font-semibold tracking-[-0.02em]" },
        { label: "Heading 2", size: "18 px", className: "text-[18px] font-semibold" },
        { label: "Body", size: "15 px", className: "text-[15px]" },
        { label: "Mono value", size: "13 px", className: "font-mono text-[13px]" },
      ],
      sample: "Shape your dreams",
    },
    components: {
      title: "Every state, designed.",
      text: ["Every component exists in all its states — default, hover, focus, error, disabled — so engineering never has to guess."],
    },
    contrast: [
      { pair: "Text on Ink", bg: "#0A0A0B", fg: "#EDEDED" },
      { pair: "Secondary on Ink", bg: "#0A0A0B", fg: "#A1A1AA" },
      { pair: "White on Aion Blue", bg: "#3B82F6", fg: "#FFFFFF" },
      { pair: "Blue on Ink", bg: "#0A0A0B", fg: "#3B82F6" },
    ],
  },

  invitello: {
    principles: {
      title: "The invitation is the star.",
      items: [
        { title: "Quiet tool, loud invitation.", text: "A near-black editor so the couple’s colours, photos and typefaces are the only thing that shines." },
        { title: "Change anything, break nothing.", text: "Every element can be restyled, but always from a small, curated set of fonts, colours and animations." },
        { title: "Speak like a friend.", text: "Romanian, short and warm — “Începe gratuit”, not “Creează cont”." },
      ],
    },
    colour: {
      title: "Violet for actions, lime for news.",
      text: [
        "The product chrome stays dark and neutral. One violet carries every action, selection and paid feature.",
        "A single lime is kept for “new” moments, so it never competes with the buttons.",
      ],
      palette: [
        { name: "Night", hex: "#0C0B11", role: "Background" },
        { name: "Panel", hex: "#14141C", role: "Editor surfaces" },
        { name: "Violet", hex: "#745CF0", role: "Actions & selection" },
        { name: "Lime", hex: "#CAE946", role: "New · highlights" },
        { name: "Text", hex: "#E5E5E7", role: "Primary text" },
        { name: "Muted", hex: "#ADACB1", role: "Secondary text" },
      ],
      source: "Sampled from invitello.vercel.app.",
    },
    type: {
      title: "A grotesk for the tool, a serif for the day.",
      text: [
        "The interface uses one tight sans; the invitations themselves get classic serifs like Cormorant.",
        "Small mono capitals label sections and editor panels.",
      ],
      families: [
        { name: "[UI sans]", role: "Headings & UI" },
        { name: "Cormorant", role: "Invitations", className: "font-[family-name:var(--font-cormorant)] italic" },
      ],
      scale: [
        { label: "Display", size: "72 px", className: "text-[clamp(34px,4vw,56px)] leading-[1.05] font-semibold tracking-[-0.04em]" },
        { label: "Heading", size: "32 px", className: "text-[clamp(24px,2.2vw,32px)] font-semibold tracking-[-0.03em]" },
        { label: "Body", size: "18 px", className: "text-[17px]" },
        { label: "Eyebrow", size: "13 px", className: "font-mono text-[13px] tracking-[0.12em] uppercase" },
        { label: "Invitation", size: "54 px", className: "font-[family-name:var(--font-cormorant)] text-[clamp(30px,3.4vw,44px)] italic" },
      ],
      sample: "Ana & Mihai",
    },
    components: {
      title: "Few parts, every screen.",
      text: ["Buttons, badges, the editor’s structure list and the colour picker — the same pieces in the landing page, the editor and the creator studio."],
    },
    contrast: [
      { pair: "Text on Night", bg: "#0C0B11", fg: "#E5E5E7" },
      { pair: "Muted on Night", bg: "#0C0B11", fg: "#ADACB1" },
      { pair: "White on Violet", bg: "#745CF0", fg: "#FFFFFF" },
      { pair: "Night on Lime", bg: "#CAE946", fg: "#0C0B11" },
    ],
  },

  elmido: {
    principles: {
      title: "Learning should feel like progress.",
      items: [
        { title: "Show the next step.", text: "Every screen answers “what do I do now?” — a course to continue, a quiz to take, a streak to keep." },
        { title: "Reward, don’t nag.", text: "XP, streaks and certificates appear as small, bright moments on a calm surface." },
        { title: "Your school, your colours.", text: "Each tenant re-themes the platform; the structure and states stay the same." },
      ],
    },
    colour: {
      title: "From deep violet to sky blue.",
      text: [
        "The brand lives in one gradient — deep violet into sky blue — used on hero areas and key moments.",
        "Inside the app, surfaces are white and the violet is kept for numbers, links and progress. Teal marks success and rewards.",
      ],
      palette: [
        { name: "Deep violet", hex: "#340083", role: "Brand · hero" },
        { name: "Violet", hex: "#6729B2", role: "Numbers & links" },
        { name: "Sky", hex: "#1C93E5", role: "Gradient end" },
        { name: "Mint", hex: "#61D7CB", role: "Success & rewards" },
      ],
      gradient: ["#340083", "#4A0FB0", "#2F6FD1", "#1C93E5", "#38B3EC"],
      source: "Sampled from elmido.vercel.app.",
    },
    type: {
      title: "Bold headlines, friendly body.",
      text: ["One sans in two voices: tight, heavy headlines and a light, airy body for long reading."],
      families: [{ name: "[UI sans]", role: "Headings & UI" }],
      scale: [
        { label: "Display", size: "72 px", className: "text-[clamp(34px,4vw,56px)] leading-[1.05] font-bold tracking-[-0.03em]" },
        { label: "Stat", size: "44 px", className: "text-[clamp(30px,3vw,40px)] font-bold text-[#9C7BDB]" },
        { label: "Card title", size: "20 px", className: "text-[19px] font-semibold" },
        { label: "Body", size: "22 px", className: "text-[17px] font-light" },
        { label: "Label", size: "14 px", className: "text-[13px] font-semibold tracking-[0.1em] uppercase" },
      ],
      sample: "Learn without limits",
    },
    components: {
      title: "Built for progress.",
      text: ["Activity cards, status chips and buttons that work on the gradient and on white — re-coloured per school by the theming engine."],
    },
    contrast: [
      { pair: "White on Deep violet", bg: "#340083", fg: "#FFFFFF" },
      { pair: "Violet on White", bg: "#FFFFFF", fg: "#6729B2" },
      { pair: "White on Sky", bg: "#1C93E5", fg: "#FFFFFF" },
      { pair: "Deep violet on White", bg: "#FFFFFF", fg: "#340083" },
    ],
  },

  "orar-universitate": {
    principles: {
      title: "Dense data, calm screens.",
      items: [
        { title: "The timetable comes first.", text: "Neutral greys everywhere else, so courses, rooms and conflicts are what you see." },
        { title: "Every role, the same language.", text: "Students, teachers and secretaries see different actions, built from the same components." },
        { title: "Status is a colour.", text: "Approved, rejected, pending and info each have their own scale — never just a word." },
      ],
    },
    colour: {
      title: "Seven steps for every colour.",
      text: [
        "Every colour has a 100–700 scale: neutral greys for surfaces and text, one brand indigo, and four status colours.",
        "Light and dark themes swap only the neutrals — brand and status scales stay the same.",
      ],
      palette: [
        { name: "Background", hex: "#F5F6F8", role: "primary-background-200" },
        { name: "Text", hex: "#17191C", role: "primary-text-700" },
        { name: "Brand", hex: "#5752FF", role: "accent-brand-400" },
        { name: "Success", hex: "#69B56B", role: "accent-success-400" },
        { name: "Fail", hex: "#BC2E0B", role: "accent-fail-400" },
        { name: "Warning", hex: "#FF9F1A", role: "accent-warning-400" },
        { name: "Info", hex: "#10A5B2", role: "accent-info-400" },
        { name: "Dark surface", hex: "#1C1E22", role: "Dark · background-200" },
      ],
      scale: {
        name: "Brand",
        steps: [
          ["100", "#EEEEFF"],
          ["200", "#BCBAFF"],
          ["300", "#8986FF"],
          ["400", "#5752FF"],
          ["500", "#3D39B3"],
          ["600", "#232166"],
          ["700", "#09081A"],
        ],
      },
      source: "Tokens from app/globals.css.",
    },
    type: {
      title: "Geist, top to bottom.",
      text: ["Geist for the interface and Geist Mono for hours, rooms and codes — so a timetable column lines up."],
      families: [
        { name: "Geist", role: "Headings & UI", className: "font-[family-name:var(--font-geist)]" },
        { name: "Geist Mono", role: "Hours, rooms, codes", className: "font-mono" },
      ],
      scale: [
        { label: "H1", size: "36 px", className: "font-[family-name:var(--font-geist)] text-[clamp(28px,3vw,36px)] font-extrabold tracking-tight" },
        { label: "H2", size: "30 px", className: "font-[family-name:var(--font-geist)] text-[clamp(24px,2.4vw,30px)] font-semibold tracking-tight" },
        { label: "H3", size: "24 px", className: "font-[family-name:var(--font-geist)] text-[24px] font-semibold tracking-tight" },
        { label: "Body", size: "14 px", className: "font-[family-name:var(--font-geist)] text-[14px]" },
        { label: "Mono", size: "13 px", className: "font-mono text-[13px]" },
      ],
      sample: "Orar semestrul I",
    },
    components: {
      title: "One kit, every role.",
      text: [
        "A Radix-based kit with class-variance-authority variants: seven button variants in three sizes, badges, fields, dialogs and sheets.",
        "6 px corners on controls, 8 px on cards; focus is always a 3 px ring.",
      ],
    },
    contrast: [
      { pair: "Text on Background", bg: "#F5F6F8", fg: "#17191C" },
      { pair: "Secondary on Background", bg: "#F5F6F8", fg: "#5C6370" },
      { pair: "White on Brand", bg: "#5752FF", fg: "#FFFFFF" },
      { pair: "Text on Dark", bg: "#1C1E22", fg: "#E3E5E8" },
    ],
  },
}
