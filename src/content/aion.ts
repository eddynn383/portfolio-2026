import type { CaseStudy, Shot } from "@/content/case-studies"

/*
 * Aion case study content. Facts and screenshots come from the application itself
 * (its repository, English interface). Text in [brackets] is a note for the author.
 */

const shot = (file: string, n: string, alt: string, width = 2400, height = 1350): Shot => ({
  src: `/projects/aion-${file}.jpg`,
  width,
  height,
  alt,
  n,
  caption: alt,
  tag: "App",
})

/** Copy used only by the Design system view (Voice and Structure chapters) */
export const aion = {
  title: "Aion",
  voice: [
    { title: "Precise, not technical.", text: "Aion says exactly what happens, in millimetres and in the words of a workshop." },
    { title: "Calm and short.", text: "The interface is quiet and so is the copy. One idea per sentence, no exclamation marks." },
    { title: "Guide, don’t judge.", text: "When something can’t be done, the message says why or what to select first." },
  ],
  /* "Do" examples are the app's own strings (translations/en.json, core_en.json) */
  voiceExamples: [
    { context: "Button", good: "Add divider", bad: "Click here to add a new divider" },
    { context: "Error", good: "The divider would be less than 50 mm from another one or from a side.", bad: "Validation error (code 422)." },
    { context: "Empty state", good: "No parts. Add boards from the Library, or group each panel and use “Make board”.", bad: "The list is empty." },
  ],
  sitemap: [
    { group: "Start", items: ["New document", "Recent files with thumbnails", "Recovered documents", "Tool tour"] },
    { group: "Model", items: ["Objects, tags and materials", "Library of boards, units and hardware", "Inspector", "Cut list"] },
    { group: "Animate", items: ["Timeline and keyframes", "Easing curves", "Motion paths", "Scenes"] },
    { group: "Interact", items: ["Events", "Action blocks", "Live preview"] },
    { group: "Textures", items: ["Layers", "Colour, relief and gloss maps", "Brushes", "UV unwrapping"] },
    { group: "Rendering", items: ["Scenes, lights and cameras", "Fast or precise engine", "Image export"] },
  ],
}

/** The product story of Aion, on the shared case-study template */
export const aionCase: CaseStudy = {
  slug: "aion",
  title: aion.title,
  kind: "product",
  subtitle: "Product design, brand & development · 2026",
  accent: "#3B82F6",
  meta: [
    { label: "My role", value: "Product design, brand, UX/UI and development" },
    { label: "Platform", value: "Native macOS app · Android tablet version in progress" },
    { label: "Timeline & status", value: "2026 · In active development" },
    { label: "Deliverables", value: "Desktop app, tablet interface, brand, design system" },
  ],
  overview: [
    "Aion is a native 3D modeller for fitted furniture: kitchens, wardrobes and shelving. You draw or place cabinets at real dimensions, then take the same file through animation, interaction, textures and rendering.",
    "It keeps the directness of sketching in 3D and adds what a workshop needs: boards with real thickness, hinges and handles, and a cut list that follows the model.",
    "The app runs on macOS. A touch interface for Android tablets is being built on the same code.",
  ],
  highlight:
    "A furniture studio in one app, with five modes that take you from the first line to the final render.",
  figures: [
    shot("model", "0.1", "Aion in Model mode: a kitchen with one base unit selected and its dimensions in the Inspector"),
    shot("animate", "0.2", "Animate mode: a timeline that opens the kitchen doors one after another"),
    shot("cutlist", "0.3", "Cut list with boards, raw sheets and hardware counted from the kitchen cabinets"),
    shot("interact", "0.4", "Interaction editor with rules built from blocks, such as When I click, Play animation"),
    shot("render", "0.5", "Rendering mode: a furnished two-storey house in daylight"),
    shot("final", "0.6", "Final image of the kitchen, rendered in Aion with the precise engine", 1920, 1080),
    shot("tablet", "0.7", "Tablet interface with the furniture library open over the model"),
    shot("textures", "0.8", "Textures mode on the tablet interface: a wood plank texture next to the floor it covers"),
  ],
  brief: {
    title: "Audience and values.",
    text: [
      "Fitted furniture is often drawn in a general 3D modeller with a separate extension for the cut list, or in specialised software that only runs on Windows.",
      "Aion brings the model, the parts and the presentation together in a native Mac app.",
    ],
    audience: [
      "Advanced hobbyists who design their own furniture",
      "Small workshops that make fitted furniture",
      "Interior designers presenting projects to clients",
    ],
    goalsTitle: "Values.",
    goals: [
      { title: "Precision.", text: "Every length can be typed, and the cut list is read from the model." },
      { title: "Clarity.", text: "A calm, dark interface that keeps attention on the 3D object." },
      { title: "Freedom.", text: "Five modes in one file, from idea to render, with nothing to export in between." },
    ],
  },
  approach: {
    title: "How it was designed and built.",
    steps: [
      { title: "Start with the geometry", text: "Drawing, snapping, push/pull and undo came first, with automated tests, before any furniture feature." },
      { title: "Narrow the audience", text: "The general modeller then focused on fitted furniture, with typed boards, cabinets and hardware." },
      { title: "Split the work into modes", text: "Each mode shows only the tools, panels and shortcuts that belong to it." },
      { title: "Rethink it for touch", text: "Prototypes on a real tablet led to larger targets, floating bars and a numeric keypad." },
    ],
  },
  stack: [
    { group: "Core", items: ["C++20", "Manifold", "glm", "Catch2"] },
    { group: "Interface", items: ["Qt 6", "Qt Quick / QML", "Inter", "Geist Mono"] },
    { group: "Graphics", items: ["Qt RHI", "Metal", "OpenGL ES", "Path tracing"] },
  ],
  numbers: [
    { value: "5", label: "modes of work" },
    { value: "599", label: "automated test cases" },
    { value: "50", label: "architecture decisions documented" },
    { value: "572", label: "commits" },
  ],
  flow: {
    title: "Five modes, one file.",
    caption: "The model stays the same. Only the tools around it change.",
    steps: [
      { title: "Model", text: "Draw, push and pull, or place ready-made units and set their size in millimetres." },
      { title: "Animate", text: "Set keyframes on a timeline and shape the motion with easing curves." },
      { title: "Interact", text: "Build rules from blocks: when I click a door, play its animation." },
      { title: "Textures", text: "Create wood, brick or tile from parameters, then paint in layers." },
      { title: "Rendering", text: "Set the sun, lights and cameras, then export the image." },
    ],
  },
  features: [
    { title: "Parametric cabinets", text: "Change the width, shelves or doors and the boards follow. Materials and hardware choices stay in place." },
    { title: "Cut list", text: "Boards grouped by type, size and decor, with raw sheets, edge banding and hardware, exported as CSV." },
    { title: "Snapping and typed values", text: "The cursor finds corners, midpoints, edges and centres. Type a length to make it exact." },
    { title: "Library", text: "Doors, windows, boards, cabinets and hardware, plus the components you save yourself." },
    { title: "Two render engines", text: "A fast one that updates as you work and a precise one, based on path tracing, for the final image." },
    { title: "Recovery", text: "After an unexpected close, the start screen offers the last autosaved copy." },
  ],
  constraints: {
    title: "One codebase, several platforms.",
    items: [
      { title: "Mouse and touch.", text: "The tablet has its own layout, but shares the geometry, the file format and the design tokens with the Mac." },
      { title: "Large models.", text: "Orbiting has to stay smooth, so the drawing is kept between frames and rebuilt only when the model changes." },
      { title: "Two languages.", text: "The interface is available in Romanian and English, so labels and panels must fit both." },
    ],
  },
  results: [
    { metric: "[Metric].", text: "[What it measures, e.g. time from first cabinet to first render.]" },
    { metric: "[Metric].", text: "[e.g. tasks completed in usability tests.]" },
  ],
  reflection:
    "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
  next: { title: "inf.ucv.ro", href: "/work/inf-ucv" },
}
