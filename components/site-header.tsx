"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"

const sections = [
  { label: "Now", id: "now" },
  { label: "Research", id: "research" },
  { label: "Outreach", id: "outreach" },
  { label: "Recognition", id: "recognition" },
  { label: "Contact", id: "contact" },
]
const pages = [
  { label: "Shop", href: "/shop" },
  { label: "Tools", href: "/tools" },
]

// Logo on the left, one dropdown menu on the right. `home` makes section links scroll in place.
export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const item =
    "flex items-center gap-3 px-3 py-2.5 rounded-xl font-mono-x text-xs uppercase tracking-[0.12em] text-[#c9cdea] hover:bg-[#1b2260] hover:text-[#f6f1ea] group"

  return (
    <header className="sticky top-0 z-40 bg-[#f6f1ea]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
        <a href={home ? "#" : "/"} className="flex items-center gap-2.5 sm:gap-3" aria-label="Lovely Andeo, home">
          <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#141a4d] flex items-center justify-center">
            <span className="font-display text-[#f6f1ea] text-base sm:text-lg">LA</span>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#c78b22] ring-2 ring-[#f6f1ea]" />
          </span>
          <span className="font-display text-base sm:text-lg text-[#141a4d]">Lovely Andeo</span>
        </a>

        <div className="flex items-center gap-2">
        <ThemeToggle />
        <div ref={ref} className="relative">
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-haspopup="menu"
            className="flex items-center gap-2.5 pl-3 pr-2.5 sm:pl-3.5 sm:pr-3 h-9 sm:h-10 rounded-full bg-[#141a4d] ring-1 ring-[#2a3170] font-mono-x text-xs uppercase tracking-[0.14em] text-[#f6f1ea] hover:bg-[#1b2260] transition-colors"
          >
            <span
              className={`w-2 h-2 rounded-full ${open ? "bg-[#f2b64a] shadow-[0_0_6px_2px_rgba(242,182,74,0.7)]" : "bg-[#3a4290]"}`}
              aria-hidden="true"
            />
            Menu
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>

          {open && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-[#141a4d] ring-1 ring-[#2a3170] p-2 shadow-[0_20px_40px_-15px_rgba(20,26,77,0.6)]"
            >
              <div className="px-3 pt-2 pb-1 font-mono-x text-[11px] uppercase tracking-[0.14em] text-[#5a64b8]">sections</div>
              {sections.map((s) => (
                <a
                  key={s.id}
                  role="menuitem"
                  href={home ? `#${s.id}` : `/#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={item}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a4290] group-hover:bg-[#f2b64a]" aria-hidden="true" />
                  {s.label}
                </a>
              ))}
              <div className="my-2 h-px bg-[#2a3170]" />
              <div className="px-3 pt-1 pb-1 font-mono-x text-[11px] uppercase tracking-[0.14em] text-[#5a64b8]">pages</div>
              {pages.map((p) => (
                <a key={p.href} role="menuitem" href={p.href} onClick={() => setOpen(false)} className={item}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a4290] group-hover:bg-[#f2b64a]" aria-hidden="true" />
                  {p.label}
                </a>
              ))}
            </div>
          )}
        </div>
        </div>
      </div>
    </header>
  )
}
