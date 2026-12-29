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
        { title: "Precision.", text: "Every length can be typed, and the cut list is read from the model." },
        { title: "Clarity.", text: "A calm, dark interface that keeps attention on the 3D object." },
        { title: "Freedom.", text: "Five modes in one file, from idea to render, with nothing to export in between." },
      ],
      personality: [
        { left: "Technical", right: "Friendly", value: 42.3 },
        { left: "Serious", right: "Playful", value: 39.6 },
        { left: "Minimal", right: "Expressive", value: 26.4 },
        { left: "For experts", right: "For anyone", value: 85.9 },
      ],
    },
    colour: {
      title: "One blue for every action.",
      text: [
        "A near-black canvas keeps the focus on the model. A single blue marks selection, focus and primary actions.",
        "Red, green and blue mark the X, Y and Z axes. Cyan and magenta appear only while snapping.",
        "Every colour is a token with a dark and a light value. The accent is blue 500 in the dark theme and 600 in the light one.",
      ],
      palette: [
        { name: "Ink", hex: "#0A0A0B", role: "Background" },
        { name: "Panel", hex: "#141416", role: "Side panels" },
        { name: "Raised", hex: "#1C1C1F", role: "Menus & dialogs" },
        { name: "Aion Blue", hex: "#3B82F6", role: "Accent & focus" },
        { name: "Text", hex: "#EDEDED", role: "Primary text" },
        { name: "Axis X", hex: "#EF4444", role: "X axis" },
        { name: "Axis Y", hex: "#22C55E", role: "Y axis" },
        { name: "Snap cyan", hex: "#06B6D4", role: "Midpoint snap" },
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
        "Inter for headings and the interface, Geist Mono for dimensions and values.",
        "A tight scale, from 11 to 15 px, keeps panels dense but readable.",
      ],
      families: [
        { name: "Inter", role: "Headings & UI" },
        { name: "Geist Mono", role: "Dimensions & values", className: "font-mono" },
      ],
      scale: [
        { label: "Title", size: "15 px", className: "text-[15px] font-semibold" },
        { label: "Body", size: "13 px", className: "text-[13px]" },
        { label: "Label", size: "12 px", className: "text-[12px]" },
        { label: "Caption", size: "11 px", className: "text-[11px]" },
        { label: "Mono value", size: "13 px", className: "font-mono text-[13px]" },
      ],
      sample: "Shape what lasts.",
    },
    components: {
      title: "Designed in every state.",
      text: [
        "41 reusable components, from buttons and number fields to data tables. They take every colour, radius and spacing from the same tokens.",
        "A built-in storybook shows them in the dark and light themes.",
      ],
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
        { title: "Quiet tool, loud invitation.", text: "The editor stays near-black, so the couple’s colours, photos and fonts stand out." },
        { title: "Change anything, break nothing.", text: "Every element can be restyled, using a curated set of fonts, colours and animations." },
        { title: "Speak like a friend.", text: "Short, warm Romanian copy: “Începe gratuit” instead of “Creează cont”." },
      ],
    },
    colour: {
      title: "Violet for actions, lime for news.",
      text: [
        "The product chrome stays dark and neutral. One violet carries every action, selection and paid feature.",
        "Lime is used only for what is new, so it doesn’t compete with the buttons.",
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
      title: "Sans for the tool, serif for the day.",
      text: [
        "The interface uses a single compact sans. The invitations use classic serifs such as Cormorant.",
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
      title: "A few parts, used everywhere.",
      text: ["Buttons, badges, the structure list and the colour picker are shared by the landing page, the editor and the creator studio."],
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
        { title: "Show the next step.", text: "Every screen answers “what do I do now?” with a course to continue, a quiz to take or a streak to keep." },
        { title: "Reward without nagging.", text: "XP, streaks and certificates appear as small, bright moments on a calm surface." },
        { title: "Your school, your colours.", text: "Each tenant applies its own theme. The structure and states stay the same." },
      ],
    },
    colour: {
      title: "From deep violet to sky blue.",
      text: [
        "The brand is a single gradient from deep violet to sky blue, used on hero areas and key moments.",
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
      text: ["Activity cards, status chips and buttons work on the gradient and on white. The theming engine recolours them for each school."],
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
        { title: "Status at a glance.", text: "Approved, rejected, pending and info each have their own colour scale next to the label." },
      ],
    },
    colour: {
      title: "Seven steps for every colour.",
      text: [
        "Every colour has a 100–700 scale: neutral greys for surfaces and text, one brand indigo, and four status colours.",
        "Light and dark themes swap only the neutrals. Brand and status scales stay the same.",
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
      text: ["Geist for the interface and Geist Mono for hours, rooms and codes, so timetable columns line up."],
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

  "inf-ucv": {
    principles: {
      title: "An institution, made easy to use.",
      items: [
        { title: "Serious, not stiff.", text: "Navy and a serif for headings give the university’s weight. Plain sentences keep it approachable." },
        { title: "Yellow means act.", text: "The signal yellow is kept for the main action and the focus ring, so it always stands out." },
        { title: "Dates and rooms line up.", text: "A mono typeface for hours, rooms and dates makes timetables quick to scan." },
      ],
    },
    colour: {
      title: "Navy and a signal yellow.",
      text: [
        "Navy carries the brand, the header and the admin sidebar. Signal yellow is used for primary buttons and the 4 px focus halo.",
        "Each type of class has its own colour: course, seminar, lab, project and other, so a timetable reads before you read it.",
      ],
      palette: [
        { name: "Navy", hex: "#0B3366", role: "Brand · header" },
        { name: "Signal", hex: "#FFD23F", role: "Primary action · focus" },
        { name: "Ink", hex: "#0E1B2C", role: "Text" },
        { name: "Surface alt", hex: "#F4F6F9", role: "Sections" },
        { name: "Course", hex: "#1F3C88", role: "Curs" },
        { name: "Seminar", hex: "#D97706", role: "Seminar" },
        { name: "Lab", hex: "#0F9488", role: "Laborator" },
        { name: "Project", hex: "#9333EA", role: "Proiect" },
      ],
      scale: {
        name: "Navy",
        steps: [
          ["50", "#E6EEF8"],
          ["100", "#CCDBEE"],
          ["200", "#9DB5D6"],
          ["300", "#6C8DBC"],
          ["400", "#3D669E"],
          ["500", "#1F4E8C"],
          ["700", "#0B3366"],
          ["800", "#082952"],
          ["900", "#061E3D"],
        ],
      },
      source: "Tokens from src/app/globals.css.",
    },
    type: {
      title: "Serif for the voice, mono for the data.",
      text: [
        "Source Serif 4 for headings, IBM Plex Sans for the interface and IBM Plex Mono for hours, rooms and dates.",
        "Corners stay at 4 px everywhere, which keeps dense tables calm.",
      ],
      families: [
        { name: "Source Serif 4", role: "Headings", className: "font-[family-name:var(--font-source-serif)]" },
        { name: "IBM Plex Sans", role: "Interface", className: "font-[family-name:var(--font-plex-sans)]" },
        { name: "IBM Plex Mono", role: "Hours, rooms, dates", className: "font-[family-name:var(--font-plex-mono)]" },
      ],
      scale: [
        { label: "Display", size: "48 px", className: "font-[family-name:var(--font-source-serif)] text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-semibold" },
        { label: "Heading", size: "28 px", className: "font-[family-name:var(--font-source-serif)] text-[clamp(24px,2.2vw,28px)] font-semibold" },
        { label: "Body", size: "16 px", className: "font-[family-name:var(--font-plex-sans)] text-[16px]" },
        { label: "Mono", size: "13 px", className: "font-[family-name:var(--font-plex-mono)] text-[13px]" },
      ],
      sample: "Orar semestrul 1",
    },
    components: {
      title: "Built for the secretariat.",
      text: ["shadcn/ui on Base UI, restyled with the tokens: status badges, date badges, filter chips, activity cards and a timetable legend."],
    },
    contrast: [
      { pair: "Ink on White", bg: "#FFFFFF", fg: "#0E1B2C" },
      { pair: "White on Navy", bg: "#0B3366", fg: "#FFFFFF" },
      { pair: "Navy on Signal", bg: "#FFD23F", fg: "#0B3366" },
      { pair: "Muted on White", bg: "#FFFFFF", fg: "#5B6676" },
    ],
  },

  mandatul: {
    principles: {
      title: "A war room at night.",
      items: [
        { title: "The map is the board.", text: "Indicators sit in the centre and policies around them, so cause and effect are always in view." },
        { title: "Panels slide over.", text: "Briefing, government, treasury and coalition open as dossiers on the side, without leaving the map." },
        { title: "Gold is power.", text: "Political capital, the next-month button and focus are gold. Nothing else is." },
      ],
    },
    colour: {
      title: "Night blue, gold and three signals.",
      text: [
        "A single dark world: night blue for the background, two panel tones and a gold accent for what costs or advances the game.",
        "Green, amber and red show whether an indicator is getting better or worse. Each party has its own colour on the coalition and election screens.",
      ],
      palette: [
        { name: "Night", hex: "#0B1420", role: "Background" },
        { name: "Panel", hex: "#111D2C", role: "HUD · panels" },
        { name: "Gold", hex: "#F2C14E", role: "Capital · action" },
        { name: "Blue", hex: "#5B86FF", role: "Links · selection" },
        { name: "Good", hex: "#3FCB8A", role: "Improving" },
        { name: "Warn", hex: "#F2A64E", role: "Watch" },
        { name: "Bad", hex: "#FF5D6C", role: "Getting worse" },
        { name: "Ink", hex: "#E9EEF5", role: "Text" },
      ],
      source: "Tokens from src/styles.css.",
    },
    type: {
      title: "Bold headlines, tabular numbers.",
      text: ["Bricolage Grotesque for headings and figures, IBM Plex Sans for everything else. All numbers are tabular, so changing values don’t jump."],
      families: [
        { name: "Bricolage Grotesque", role: "Headings & figures", className: "font-[family-name:var(--font-bricolage)]" },
        { name: "IBM Plex Sans", role: "Interface", className: "font-[family-name:var(--font-plex-sans)]" },
      ],
      scale: [
        { label: "Title", size: "28 px", className: "font-[family-name:var(--font-bricolage)] text-[clamp(26px,2.6vw,34px)] font-bold" },
        { label: "Figure", size: "22 px", className: "font-[family-name:var(--font-bricolage)] text-[26px] font-bold tabular-nums" },
        { label: "Body", size: "14 px", className: "font-[family-name:var(--font-plex-sans)] text-[14px]" },
        { label: "Label", size: "12 px", className: "font-[family-name:var(--font-plex-sans)] text-[12px]" },
      ],
      sample: "Luna următoare",
    },
    components: {
      title: "Instruments, not forms.",
      text: ["Gauges for indicators, stat tiles in the HUD, policy cards with their level, and the gold button that ends the month."],
    },
    contrast: [
      { pair: "Ink on Night", bg: "#0B1420", fg: "#E9EEF5" },
      { pair: "Muted on Night", bg: "#0B1420", fg: "#8E9BB0" },
      { pair: "Night on Gold", bg: "#F2C14E", fg: "#0B1420" },
      { pair: "Bad on Panel", bg: "#111D2C", fg: "#FF5D6C" },
    ],
  },

  "aiki-lingo": {
    principles: {
      title: "Paper, ink and a red seal.",
      items: [
        { title: "Calm like a dojo.", text: "Warm paper tones and few colours, so the Japanese terms are what you notice." },
        { title: "Red for the moment.", text: "Vermilion marks the logo, mistakes and the main action, like a seal on a certificate." },
        { title: "Progress is visible.", text: "Streak, hearts and XP sit in the header on every screen." },
      ],
    },
    colour: {
      title: "Indigo, vermilion and matcha.",
      text: [
        "Three traditional Japanese colours on a warm paper background: indigo for structure and selection, vermilion for action and errors, matcha for correct answers.",
        "Gold is used only for XP and rewards.",
      ],
      palette: [
        { name: "Paper", hex: "#F5F1E6", role: "Background" },
        { name: "Ink", hex: "#211E1A", role: "Text" },
        { name: "Indigo", hex: "#2C4A6E", role: "Structure · selection" },
        { name: "Vermilion", hex: "#C63D2F", role: "Action · errors" },
        { name: "Matcha", hex: "#5F8248", role: "Correct" },
        { name: "Gold", hex: "#B8912F", role: "XP · rewards" },
      ],
      source: "Tokens from app/globals.css.",
    },
    type: {
      title: "A brush for titles, a sans for the rest.",
      text: ["Zen Antique gives titles the feel of a printed scroll. IBM Plex Sans keeps exercises easy to read on a phone."],
      families: [
        { name: "Zen Antique", role: "Titles", className: "font-[family-name:var(--font-zen)]" },
        { name: "IBM Plex Sans", role: "Interface", className: "font-[family-name:var(--font-plex-sans)]" },
      ],
      scale: [
        { label: "Title", size: "32 px", className: "font-[family-name:var(--font-zen)] text-[clamp(28px,3vw,36px)]" },
        { label: "Question", size: "24 px", className: "font-[family-name:var(--font-zen)] text-[24px]" },
        { label: "Body", size: "16 px", className: "font-[family-name:var(--font-plex-sans)] text-[16px]" },
        { label: "Label", size: "12 px", className: "font-[family-name:var(--font-plex-sans)] text-[12px] tracking-[0.1em] uppercase" },
      ],
      sample: "Entering the Dojo",
    },
    components: {
      title: "Made for thumbs.",
      text: ["Large answer cards, a full-width check button, lesson nodes on a dashed path and a bottom navigation bar. Corners at 8, 14 and 22 px."],
    },
    contrast: [
      { pair: "Ink on Paper", bg: "#F5F1E6", fg: "#211E1A" },
      { pair: "Indigo on Paper", bg: "#F5F1E6", fg: "#2C4A6E" },
      { pair: "White on Vermilion", bg: "#C63D2F", fg: "#FFFFFF" },
      { pair: "Soft ink on Paper", bg: "#F5F1E6", fg: "#5C564C" },
    ],
  },

  testmaker: {
    principles: {
      title: "Soft surfaces, clear answers.",
      items: [
        { title: "Focus on one question.", text: "One question per screen, the timer at the bottom and nothing else competing for attention." },
        { title: "Feedback you can’t miss.", text: "Green and red panels right after each answer, with the correct one written out." },
        { title: "Your choice of look.", text: "Neumorphism or minimalist, in light or dark, all from the same tokens." },
      ],
    },
    colour: {
      title: "Grey-blue and one indigo.",
      text: [
        "Surfaces share the page colour and get their shape from light and shadow. Indigo marks buttons, progress and the selected answer.",
        "Green and red are only used for correct and wrong answers.",
      ],
      palette: [
        { name: "Page", hex: "#E0E5EE", role: "Background · surfaces" },
        { name: "Text", hex: "#3D4A5C", role: "Primary text" },
        { name: "Muted", hex: "#8896AA", role: "Secondary text" },
        { name: "Indigo", hex: "#6366F1", role: "Action · progress" },
        { name: "Correct", hex: "#15803D", role: "Right answer" },
        { name: "Wrong", hex: "#B91C1C", role: "Wrong answer" },
        { name: "Dark page", hex: "#1E2535", role: "Dark theme" },
      ],
      source: "Tokens from app/globals.css.",
    },
    type: {
      title: "One sans, plus math.",
      text: ["Geist for the interface. Formulas use KaTeX, so they look like they did in the original paper."],
      families: [
        { name: "Geist", role: "Interface", className: "font-[family-name:var(--font-geist)]" },
      ],
      scale: [
        { label: "Title", size: "24 px", className: "font-[family-name:var(--font-geist)] text-[24px] font-semibold" },
        { label: "Question", size: "18 px", className: "font-[family-name:var(--font-geist)] text-[18px] font-medium" },
        { label: "Body", size: "15 px", className: "font-[family-name:var(--font-geist)] text-[15px]" },
        { label: "Caption", size: "12 px", className: "font-[family-name:var(--font-geist)] text-[12px]" },
      ],
      sample: "Question 1 of 3",
    },
    components: {
      title: "Pressed in, popped out.",
      text: ["Cards and buttons rise from the page with a double shadow. A selected answer is pressed in, so state is shown by depth, not only colour."],
    },
    contrast: [
      { pair: "Text on Page", bg: "#E0E5EE", fg: "#3D4A5C" },
      { pair: "White on Indigo", bg: "#6366F1", fg: "#FFFFFF" },
      { pair: "Correct on green", bg: "#E8F5E9", fg: "#15803D" },
      { pair: "Wrong on red", bg: "#FDE8E8", fg: "#B91C1C" },
    ],
  },

  "theme-editor": {
    principles: {
      title: "Tokens first, components second.",
      items: [
        { title: "Scales, not swatches.", text: "Every colour is a 100–700 scale, so components refer to a step, never a hex value." },
        { title: "One source for both modes.", text: "Dark mode reverses the scales, so light and dark never drift apart." },
        { title: "Override locally.", text: "A component can change its own colours or radius without touching the global theme." },
      ],
    },
    colour: {
      title: "Three inputs, seven steps each.",
      text: [
        "The default theme starts from an indigo accent, a white background and a dark slate text colour. Success, fail, warning and info get their own scales.",
        "The same 100–700 naming is used in Orar Universitate, which is where the idea came from.",
      ],
      palette: [
        { name: "Accent", hex: "#6366F1", role: "accent-400" },
        { name: "Background", hex: "#FFFFFF", role: "bg-100" },
        { name: "Text", hex: "#1F2937", role: "text-100" },
        { name: "Success", hex: "#22C55E", role: "Status" },
        { name: "Fail", hex: "#EF4444", role: "Status" },
        { name: "Warning", hex: "#F59E0B", role: "Status" },
        { name: "Info", hex: "#3B82F6", role: "Status" },
      ],
      source: "Defaults from components/ThemeProvider.tsx.",
    },
    type: {
      title: "Geist, nothing else.",
      text: ["The editor stays neutral, so the theme being edited is the only thing with personality."],
      families: [
        { name: "Geist", role: "Interface", className: "font-[family-name:var(--font-geist)]" },
      ],
      scale: [
        { label: "Title", size: "24 px", className: "font-[family-name:var(--font-geist)] text-[24px] font-semibold" },
        { label: "Section", size: "16 px", className: "font-[family-name:var(--font-geist)] text-[16px] font-medium" },
        { label: "Label", size: "12 px", className: "font-[family-name:var(--font-geist)] text-[12px] tracking-[0.08em] uppercase" },
      ],
      sample: "Component Preview",
    },
    components: {
      title: "Every setting, previewed.",
      text: ["Colour rows show the swatch and the token it points to, so a designer and a developer read the same thing."],
    },
    contrast: [
      { pair: "Text on Background", bg: "#FFFFFF", fg: "#1F2937" },
      { pair: "White on Accent", bg: "#6366F1", fg: "#FFFFFF" },
      { pair: "Accent on Background", bg: "#FFFFFF", fg: "#6366F1" },
      { pair: "Background on Text (dark)", bg: "#1F2937", fg: "#FFFFFF" },
    ],
  },
}
