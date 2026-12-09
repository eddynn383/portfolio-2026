import { ArrowRight, BookOpen, Check, Clock, Flame, MapPin, Target } from "lucide-react"
import { cn } from "@/lib/utils"

/* Live component samples, each in its product's own theme (Design system view) */

const label = "font-mono text-[11px] tracking-[0.12em] uppercase"

export function InvitelloComponents() {
  return (
    <div className="flex flex-col gap-10 bg-[#0C0B11] p-6 font-sans md:p-12">
      <div className="flex flex-col gap-4">
        <span className="w-fit rounded-full bg-[#CAE946] px-3 py-1 text-[13px] font-medium text-[#0C0B11]">
          Nou · editorul complet pentru invitații
        </span>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="rounded-[10px] bg-[#745CF0] px-5 py-3 text-[15px] font-medium text-white outline-none transition hover:bg-[#6549E6] focus-visible:ring-4 focus-visible:ring-[#745CF0]/35">
            Începe gratuit
          </button>
          <button type="button" className="rounded-[10px] border border-white/12 bg-[#15141B] px-5 py-3 text-[15px] font-medium text-[#E5E5E7] outline-none transition hover:bg-[#1D1C25] focus-visible:ring-4 focus-visible:ring-[#745CF0]/35">
            Vezi modelele
          </button>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[#ADACB1]">
          {["Fără cont la început", "Plătești doar când publici"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="flex size-[18px] items-center justify-center rounded-full bg-[#745CF0]/25 text-[#A897FF]">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1 rounded-[14px] border border-white/8 bg-[#14141C] p-4">
          <span className={cn(label, "pb-2 text-[#8B8A93]")}>Structură</span>
          {["Fundal", "Titlu", "Numele mirilor", "Data"].map((t) => (
            <span
              key={t}
              className={cn(
                "rounded-[8px] px-3 py-2 text-[14px]",
                t === "Numele mirilor" ? "bg-[#745CF0]/20 text-[#B6A8FF]" : "text-[#C9C8CD] hover:bg-white/5"
              )}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-5 rounded-[14px] border border-white/8 bg-[#14141C] p-4">
          <div className="flex flex-col gap-2">
            <span className={cn(label, "text-[#8B8A93]")}>Text</span>
            <span className="flex justify-between rounded-[10px] border border-white/10 px-3.5 py-2.5 text-[14px] text-[#E5E5E7]">
              Cormorant <span className="text-[#8B8A93]">54</span>
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className={cn(label, "text-[#8B8A93]")}>Culoare</span>
            <div className="flex gap-2.5">
              {["#2E3A2B", "#7E9573", "#D5DACF", "#C4573A", "#22406E", "#B9934E"].map((c, i) => (
                <span
                  key={c}
                  className={cn("size-7 rounded-full", i === 1 && "ring-2 ring-[#745CF0] ring-offset-2 ring-offset-[#14141C]")}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <span className="w-fit rounded-full bg-[#745CF0]/25 px-3 py-1 text-[13px] text-[#B6A8FF]">Plan Complet</span>
        </div>
      </div>
    </div>
  )
}

export function ElmidoComponents() {
  return (
    <div className="flex flex-col gap-10 p-6 md:p-12" style={{ backgroundImage: "linear-gradient(125deg, #340083, #4A0FB0 45%, #2F6FD1 80%, #1C93E5)" }}>
      <div className="flex flex-col gap-5">
        <span className="w-fit rounded-full border border-white/35 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.08em] text-white uppercase">
          Trusted by learners
        </span>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="flex items-center gap-2 rounded-[10px] bg-white px-5 py-3 text-[15px] font-bold text-[#2A0070] shadow-[0_8px_24px_rgba(0,0,0,0.2)] outline-none transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-white/40">
            Start Learning Free <ArrowRight className="size-4" />
          </button>
          <button type="button" className="rounded-[10px] border-2 border-white/40 bg-white/10 px-5 py-3 text-[15px] font-semibold text-white outline-none transition hover:bg-white/20 focus-visible:ring-4 focus-visible:ring-white/40">
            View Courses
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {[
          { title: "Advanced React Patterns", sub: "by Alex Johnson · 4.9", chip: "Enrolled", Icon: BookOpen },
          { title: "Your Learning Streak", sub: "14 days in a row — keep it up!", chip: "+120 XP", Icon: Flame },
          { title: "Quiz Score", sub: "Data Science Basics — Module 3", chip: "92%", Icon: Target },
        ].map((c) => (
          <div key={c.title} className="flex items-center gap-4 rounded-[16px] border border-white/25 bg-white/10 p-4 transition hover:bg-white/15">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/20 text-white">
              <c.Icon className="size-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-[15px] font-semibold text-white md:text-[17px]">{c.title}</span>
              <span className="truncate text-[13px] text-white/75">{c.sub}</span>
            </span>
            <span className="shrink-0 rounded-full bg-[#61D7CB]/25 px-3 py-1 text-[12px] font-semibold text-[#9FF0E6]">{c.chip}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] bg-[#E7E3EF]">
        {[
          ["20+", "Courses available"],
          ["500+", "Active learners"],
        ].map(([v, l]) => (
          <div key={l} className="flex flex-col items-center gap-1 bg-white px-4 py-6">
            <span className="text-[32px] font-bold text-[#6729B2] md:text-[40px]">{v}</span>
            <span className="text-[13px] text-[#6B6577]">{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function OrarComponents() {
  const ring = "outline-none focus-visible:ring-[3px] focus-visible:ring-[#5752FF]/50"
  return (
    <div className="flex flex-col gap-10 bg-[#F5F6F8] p-6 font-[family-name:var(--font-geist)] text-[#17191C] md:p-12">
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" className={cn("h-9 rounded-md bg-[#5752FF] px-4 text-[14px] font-medium text-[#EEEEFF] transition hover:bg-[#3D39B3]", ring)}>
          Aprobă orarul
        </button>
        <button type="button" className={cn("h-9 rounded-md bg-[#E3E5E8] px-4 text-[14px] font-medium transition hover:bg-[#D5D7DD]", ring)}>
          Salvează
        </button>
        <button type="button" className={cn("h-9 rounded-md border border-[#E3E5E8] bg-white px-4 text-[14px] font-medium shadow-xs transition hover:bg-[#E3E5E8]", ring)}>
          Exportă
        </button>
        <button type="button" className={cn("h-9 rounded-md bg-[#BC2E0B] px-4 text-[14px] font-medium text-[#F8EAE7] transition hover:bg-[#842008]", ring)}>
          Respinge
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          ["Aprobat", "bg-[#F0F8F0] text-[#4A7F4B] border-[#C3E1C4]"],
          ["În așteptare", "bg-[#FFF5E8] text-[#B36F12] border-[#FFD9A3]"],
          ["Respins", "bg-[#F8EAE7] text-[#842008] border-[#E4AB9D]"],
          ["Ciornă", "bg-[#E7F6F7] text-[#0B747D] border-[#9FDBE0]"],
        ].map(([t, c]) => (
          <span key={t} className={cn("rounded-md border px-2 py-0.5 text-[12px] font-medium", c)}>
            {t}
          </span>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-lg border border-[#E3E5E8] bg-white p-4 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold">Structuri de date</span>
              <span className="text-[13px] text-[#5C6370]">Curs · Anul II, seria A</span>
            </span>
            <span className="rounded-md border border-[#BCBAFF] bg-[#EEEEFF] px-2 py-0.5 text-[12px] font-medium text-[#3D39B3]">Curs</span>
          </div>
          <div className="flex gap-4 font-mono text-[12px] text-[#454A54]">
            <span className="flex items-center gap-1.5"><Clock className="size-3.5" /> 08:00–09:50</span>
            <span className="flex items-center gap-1.5"><MapPin className="size-3.5" /> A-204</span>
          </div>
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-[14px] font-medium">Sală</span>
          <span className="flex h-9 items-center rounded-md border border-[#5752FF] bg-white px-3 text-[14px] shadow-[0_0_0_3px_rgba(87,82,255,0.2)]">
            A-204
          </span>
          <span className="text-[13px] text-[#5C6370]">Capacitate 120 de locuri</span>
        </label>
      </div>
    </div>
  )
}
