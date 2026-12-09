import { Clock, Download, Flame, Heart, Landmark, MapPin, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

/* Live component samples for the newer case studies, each in its product's own theme */

export function UcvComponents() {
  const focus = "outline-none focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
  return (
    <div className="flex flex-col gap-10 bg-white p-6 font-[family-name:var(--font-plex-sans)] text-[#0E1B2C] md:p-12">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={cn("rounded-[4px] bg-[#FFD23F] px-5 py-3 text-[15px] font-semibold text-[#0B3366] transition hover:bg-[#F5C21A]", focus)}>
          Vreau să aplic
        </button>
        <button type="button" className={cn("rounded-[4px] bg-[#0B3366] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1F4E8C]", focus)}>
          Sunt student
        </button>
        <button type="button" className={cn("flex items-center gap-2 rounded-[4px] border border-[#7A8799] px-4 py-3 text-[15px] font-medium transition hover:bg-[#EBEFF4]", focus)}>
          <Download className="size-4" /> Descarcă .ics
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          ["Publicat", "bg-[#E6EEF8] text-[#0B3366] border-[#9DB5D6]"],
          ["Ciornă", "bg-[#F4F6F9] text-[#5B6676] border-[#C3CBD6]"],
          ["Expirat", "bg-[#FDF1F1] text-[#C8282E] border-[#F0B9BB]"],
          ["Automat", "bg-[#FFF8DE] text-[#4D3800] border-[#FFE073]"],
        ].map(([t, c]) => (
          <span key={t} className={cn("rounded-[4px] border px-2 py-0.5 text-[12px] font-semibold", c)}>
            {t}
          </span>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex gap-3 rounded-[4px] border border-[#DDE3EA] border-l-4 border-l-[#1F3C88] bg-white p-4">
          <span className="flex flex-col gap-1">
            <span className="text-[15px] font-semibold">Arhitectura sistemelor de calcul</span>
            <span className="flex gap-4 font-[family-name:var(--font-plex-mono)] text-[12px] text-[#5B6676]">
              <span className="flex items-center gap-1.5"><Clock className="size-3.5" /> 08:00–10:00</span>
              <span className="flex items-center gap-1.5"><MapPin className="size-3.5" /> C365</span>
            </span>
          </span>
        </div>
        <div className="flex items-center gap-4 rounded-[4px] border border-[#DDE3EA] p-4">
          <span className="flex w-14 shrink-0 flex-col items-center rounded-[4px] border border-[#9DB5D6] bg-[#E6EEF8] py-1.5 text-[#0B3366]">
            <span className="font-[family-name:var(--font-source-serif)] text-[24px] leading-none font-semibold">25</span>
            <span className="font-[family-name:var(--font-plex-mono)] text-[11px] uppercase">sep.</span>
          </span>
          <span className="text-[15px] font-medium text-[#1F5FA8] underline underline-offset-4">Deschiderea anului universitar 2026–2027</span>
        </div>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#5B6676]">
        {[
          ["Curs", "#1F3C88"],
          ["Seminar", "#D97706"],
          ["Laborator", "#0F9488"],
          ["Proiect", "#9333EA"],
          ["Altele", "#DB2777"],
        ].map(([t, c]) => (
          <li key={t} className="flex items-center gap-2">
            <span className="size-3 rounded-[2px]" style={{ backgroundColor: c }} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MandatulComponents() {
  const gauge = (value: string, label: string, color: string, pct: number) => (
    <div key={label} className="flex flex-col items-center gap-2">
      <span
        className="flex size-[84px] items-center justify-center rounded-full"
        style={{ background: `conic-gradient(${color} ${pct}%, #22324A ${pct}% 100%)` }}
      >
        <span className="flex size-[72px] items-center justify-center rounded-full bg-[#111D2C] font-[family-name:var(--font-bricolage)] text-[20px] font-bold text-[#E9EEF5] tabular-nums">
          {value}
        </span>
      </span>
      <span className="text-[12px] text-[#E9EEF5]">{label}</span>
    </div>
  )
  return (
    <div className="flex flex-col gap-10 bg-[#0B1420] p-6 font-[family-name:var(--font-plex-sans)] text-[#E9EEF5] md:p-12">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-1.5 text-[12px] text-[#8E9BB0]">
          Capital
          {[1, 1, 1, 0, 0, 0].map((on, i) => (
            <span key={i} className={cn("size-3 rounded-full border-[1.5px] border-[#F2C14E]", on ? "bg-[#F2C14E] shadow-[0_0_6px_rgba(242,193,78,.6)]" : "opacity-40")} />
          ))}
        </span>
        <button type="button" className="rounded-[8px] bg-[#F2C14E] px-3.5 py-2 font-[family-name:var(--font-bricolage)] text-[14px] font-extrabold text-[#0B1420] outline-none transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C14E]">
          Luna următoare ▸
        </button>
      </div>
      <div className="flex flex-wrap gap-6 md:gap-10">
        {gauge("42%", "Popularitate", "#F2A64E", 42)}
        {gauge("9,3%", "Deficit", "#FF5D6C", 70)}
        {gauge("5,7%", "Inflație", "#3FCB8A", 40)}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["TVA", "19%", "#B49BE0", 3],
          ["Salariul minim", "4.050 lei", "#E07487", 2],
        ].map(([t, v, c, lvl]) => (
          <div key={t as string} className="flex items-center gap-3 rounded-[10px] border border-[#22324A] bg-[#111D2C] p-3" style={{ borderLeft: `3px solid ${c}` }}>
            <span className="flex size-8 items-center justify-center rounded-full border" style={{ borderColor: c as string, color: c as string }}>
              <Landmark className="size-4" />
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-[14px] font-semibold">{t}</span>
              <span className="text-[12px] text-[#8E9BB0]">{v}</span>
              <span className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-[3px] w-4 rounded-full" style={{ backgroundColor: i < (lvl as number) ? (c as string) : "#22324A" }} />
                ))}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Intenție de vot", "42%"],
          ["Deficit", "9,3%"],
          ["Dobânda 10 ani", "6,7%"],
          ["Rating țară", "BBB−"],
        ].map(([l, v]) => (
          <div key={l} className="flex flex-col rounded-[8px] border border-[#22324A] bg-[#172639] px-2.5 py-1.5">
            <span className="text-[11.5px] text-[#8E9BB0]">{l}</span>
            <span className="font-[family-name:var(--font-bricolage)] text-[18px] font-bold tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AikiComponents() {
  return (
    <div className="flex flex-col gap-10 bg-[#F5F1E6] p-6 font-[family-name:var(--font-plex-sans)] text-[#211E1A] md:p-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-[#C63D2F] font-[family-name:var(--font-zen)] text-[20px] text-white">合</span>
          <span className="font-[family-name:var(--font-zen)] text-[24px]">Aiki-Lingo</span>
        </span>
        <span className="flex items-center gap-4 text-[15px] font-semibold">
          <span className="flex items-center gap-1"><Flame className="size-4 text-[#C63D2F]" /> 3</span>
          <span className="flex items-center gap-1"><Heart className="size-4 fill-[#C63D2F] text-[#C63D2F]" /> 5</span>
          <span className="flex items-center gap-1"><Zap className="size-4 text-[#B8912F]" /> 120</span>
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-[12px] tracking-[0.1em] text-[#8F887A] uppercase">Entering the dojo</p>
        <p className="font-[family-name:var(--font-zen)] text-[24px]">
          Which term means “<span className="text-[#2C4A6E]">bow</span>”?
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {["rei", "mokusō", "chakuseki", "dōjō"].map((t, i) => (
            <button
              key={t}
              type="button"
              className={cn(
                "rounded-[14px] border-2 px-4 py-3 text-left text-[16px] outline-none transition focus-visible:ring-4 focus-visible:ring-[#2C4A6E]/25",
                i === 0 ? "border-[#2C4A6E] bg-[#DDE5EE]" : "border-[#D8D0BD] bg-[#FBF8F0] hover:bg-[#ECE6D6]"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 rounded-[22px] bg-[#E2EAD8] p-4">
        <span className="text-[15px] font-semibold text-[#4C6A39]">Correct! rei · bow</span>
        <button type="button" className="rounded-[14px] bg-[#5F8248] px-4 py-3 text-[15px] font-semibold text-white shadow-[0_3px_0_#4C6A39] outline-none transition active:translate-y-0.5 active:shadow-none focus-visible:ring-4 focus-visible:ring-[#5F8248]/30">
          Continue
        </button>
      </div>
    </div>
  )
}

export function TestMakerComponents() {
  const raised = "shadow-[6px_6px_12px_#b8c0cc,-6px_-6px_12px_#ffffff]"
  return (
    <div className="flex flex-col gap-10 bg-[#E0E5EE] p-6 font-[family-name:var(--font-geist)] text-[#3D4A5C] md:p-12">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="rounded-[12px] bg-[#6366F1] px-5 py-3 text-[14px] font-semibold text-white shadow-[5px_5px_12px_rgba(84,88,232,0.45),-4px_-4px_10px_rgba(255,255,255,0.35)] outline-none transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-[#6366F1]/30">
          + New Test
        </button>
        <span className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold", raised)}>
          <Clock className="size-4 text-[#6366F1]" /> 29:55
        </span>
        <span className="rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[12px] font-semibold text-[#15803D]">Passed</span>
        <span className="rounded-full bg-[#FDE8E8] px-2.5 py-0.5 text-[12px] font-semibold text-[#B91C1C]">Failed</span>
      </div>
      <div className={cn("flex flex-col gap-3 rounded-[18px] p-5", raised)}>
        <span className="text-[12px] font-medium text-[#6366F1]">Question 2 of 3</span>
        <span className="text-[17px] font-medium">Which data structure works on a first in, first out basis?</span>
        {["Stack", "Queue", "Tree"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-[12px] px-4 py-3 text-[15px]",
              i === 1
                ? "bg-[#EAECF8] text-[#3730A3] shadow-[inset_3px_3px_7px_#b8bce8,inset_-3px_-3px_7px_#f4f5ff]"
                : "shadow-[4px_4px_8px_#b8c0cc,-4px_-4px_8px_#ffffff]"
            )}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ThemeEditorComponents() {
  /* Generated by the editor from #6366F1 */
  const scale = ["#E8E8FD", "#A5A7F7", "#6366F1", "#6366F1", "#1014B3", "#0A0C71", "#04052F"]
  return (
    <div className="flex flex-col gap-10 bg-white p-6 font-[family-name:var(--font-geist)] text-[#1F2937] md:p-12">
      <div className="flex flex-col gap-3">
        <span className="flex items-center justify-between text-[15px] font-medium">
          Accent color
          <span className="size-9 rounded-[8px] border border-[#E5E7EB] bg-[#6366F1]" />
        </span>
        <div className="grid grid-cols-7 gap-1.5">
          {scale.map((c, i) => (
            <span key={i} className="flex flex-col items-center gap-1.5">
              <span className="h-9 w-full rounded-[6px] border border-black/5" style={{ backgroundColor: c }} />
              <span className="text-[11px] text-[#6B7280]">{(i + 1) * 100}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-[4px] bg-[#6366F1] px-4 py-2.5 text-[14px] font-medium text-[#E8E8FD] outline-none transition hover:bg-[#1014B3] focus-visible:ring-4 focus-visible:ring-[#6366F1]/30">
          Primary Button
        </button>
        <button type="button" disabled className="rounded-[4px] bg-[#D1D5DB] px-4 py-2.5 text-[14px] font-medium text-[#6B7280]">
          Disabled
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {[
          ["Background", "accent-400", "#6366F1"],
          ["Text color", "accent-100", "#E8E8FD"],
        ].map(([l, t, c]) => (
          <span key={l} className="flex items-center gap-3 rounded-[8px] border border-[#E5E7EB] bg-[#F3F4F6] p-2.5">
            <span className="size-8 rounded-[6px] border border-black/10" style={{ backgroundColor: c }} />
            <span className="flex flex-col text-[13px] leading-tight">
              {l}
              <span className="text-[#6B7280]">{t}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
