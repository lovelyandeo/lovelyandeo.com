import type React from "react"

// Shared mission control pieces: screws, status lights and console panels.

export function Screw({ className }: { className: string }) {
  return (
    <span
      className={`absolute w-3 h-3 rounded-full bg-[#2a3170] ring-1 ring-[#3a4290] screw ${className}`}
      aria-hidden="true"
    >
      <span className="absolute left-1/2 top-1/2 w-2 h-[1.5px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#141a4d]" />
    </span>
  )
}

export function Led({ on = true, blink = false }: { on?: boolean; blink?: boolean }) {
  return (
    <span
      className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
        on ? "bg-[#f2b64a] shadow-[0_0_8px_2px_rgba(242,182,74,0.7)]" : "bg-[#3a4290]"
      } ${blink ? "animate-pulse" : ""}`}
      aria-hidden="true"
    />
  )
}

// Card inside a panel
export const sub = "rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] metal-sub"
// Screen inside a panel
export const screen = "relative rounded-2xl bg-[#0b0f2e] ring-[6px] ring-[#222a68] overflow-hidden glass"
export const screenGrid: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(125,140,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(125,140,255,0.12) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
}
export const tag = "px-3 py-1 text-sm rounded-full ring-1 ring-[#3a4290] text-[#c9cdea]"
export const meta = "font-mono-x text-xs sm:text-sm text-[#8f97cf]"

export function ConsoleBox({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[28px] bg-[#141a4d] p-3 sm:p-6 lg:p-8 metal ring-1 ring-[#2a3170] ${className}`}
    >
      <Screw className="left-3 top-3" />
      <Screw className="right-3 top-3" />
      <Screw className="left-3 bottom-3" />
      <Screw className="right-3 bottom-3" />
      {children}
    </div>
  )
}

export function Panel({
  id,
  label,
  status,
  title,
  intro,
  children,
}: {
  id?: string
  label?: string // leave out for no label row
  status?: string
  title?: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="px-3 sm:px-8 scroll-mt-20">
      <ConsoleBox className="max-w-6xl mx-auto">
        {label && (<div className="flex items-center justify-between gap-4 px-4 sm:px-3 mb-5 font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#8f97cf]">
          <span>module | {label}</span>
          <span className="flex items-center gap-2 text-right">
            <Led /> {status}
          </span>
        </div>)}
        {title && (
          <div className={`px-2 sm:px-3 mb-5 sm:mb-7 ${label ? "" : "pt-5 sm:pt-3"}`}>
            <h2 className="font-display text-[28px] leading-tight sm:text-5xl text-[#f6f1ea]">{title}</h2>
            {intro && <p className="mt-3 text-base sm:text-lg text-[#c9cdea] leading-relaxed max-w-3xl">{intro}</p>}
          </div>
        )}
        {children}
      </ConsoleBox>
    </section>
  )
}

// Cables linking one module to the next, with signal lights running down them
export function Cable() {
  return (
    <div className="relative max-w-6xl mx-auto h-16 sm:h-20 px-4 sm:px-8" aria-hidden="true">
      {["left-[14%]", "right-[14%]"].map((pos, i) => (
        <span key={pos} className={`absolute ${pos} top-0 bottom-0 flex flex-col items-center`}>
          <span className="w-7 h-2.5 rounded-b-md bg-[#2a3170]" />
          <span className="relative flex-1 w-3 bg-[#141a4d] ring-1 ring-[#2a3170] overflow-hidden">
            <span
              className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#f2b64a] shadow-[0_0_6px_2px_rgba(242,182,74,0.7)] animate-signal"
              style={{ animationDelay: `${i * 0.9}s` }}
            />
          </span>
          <span className="w-7 h-2.5 rounded-t-md bg-[#2a3170]" />
        </span>
      ))}
      <span className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-[#e8957e]/70" />
    </div>
  )
}
