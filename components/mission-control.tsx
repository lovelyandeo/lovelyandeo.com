"use client"

import { useEffect, useState } from "react"
import { Instagram, Linkedin, MapPin } from "lucide-react"

// A playful mission control desk. Each control animates, then takes you to a section.

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

function go(target: string) {
  window.setTimeout(() => {
    if (target.startsWith("/")) window.location.href = target
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
  }, 450)
}

function Screw({ className }: { className: string }) {
  return (
    <span
      className={`absolute w-3 h-3 rounded-full bg-[#2a3170] ring-1 ring-[#3a4290] ${className}`}
      aria-hidden="true"
    >
      <span className="absolute left-1/2 top-1/2 w-2 h-[1.5px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#141a4d]" />
    </span>
  )
}

function Led({ on, blink = false }: { on: boolean; blink?: boolean }) {
  return (
    <span
      className={`inline-block w-2.5 h-2.5 rounded-full transition-colors ${
        on ? "bg-[#f2b64a] shadow-[0_0_8px_2px_rgba(242,182,74,0.7)]" : "bg-[#3a4290]"
      } ${blink ? "animate-pulse" : ""}`}
      aria-hidden="true"
    />
  )
}

function Toggle({ label, section, on, onFlip }: { label: string; section?: string; on: boolean; onFlip: () => void }) {
  return (
    <button
      onClick={onFlip}
      className="group flex flex-col items-center gap-2 focus-visible:outline-[#f2b64a]"
      aria-label={`Go to ${section ?? label}`}
    >
      <Led on={on} />
      <span className="relative w-9 h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] shadow-inner">
        <span
          className={`absolute left-1 right-1 h-7 rounded-full bg-[#f6f1ea] shadow-[0_2px_0_#c9c0b2] transition-all duration-300 ${
            on ? "top-[calc(100%-2rem)]" : "top-1"
          } group-hover:bg-white`}
        />
      </span>
      <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">{label}</span>
    </button>
  )
}

export default function MissionControl() {
  const [active, setActive] = useState<string | null>(null)
  const [dial, setDial] = useState(-45)
  const [pressed, setPressed] = useState<string | null>(null)
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19))
    tick()
    const t = window.setInterval(tick, 1000)
    return () => window.clearInterval(t)
  }, [])

  const flip = (key: string, target: string) => {
    setActive(key)
    go(target)
  }
  const press = (key: string, target: string) => {
    setPressed(key)
    window.setTimeout(() => setPressed(null), 300)
    go(target)
  }

  return (
    <div className="relative rounded-[28px] bg-[#141a4d] p-4 sm:p-6 lg:p-7 shadow-[0_30px_60px_-30px_rgba(20,26,77,0.6)] ring-1 ring-[#2a3170]">
      <Screw className="left-3 top-3" />
      <Screw className="right-3 top-3" />
      <Screw className="left-3 bottom-3" />
      <Screw className="right-3 bottom-3" />

      {/* Panel label */}
      <div className="flex items-center justify-between px-3 sm:px-4 mb-4 font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#8f97cf]">
        <span>LA-01 | mission control</span>
        <span className="hidden sm:flex items-center gap-2">
          <Led on blink /> systems nominal
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[170px_minmax(0,1fr)_190px] gap-4 lg:gap-5">
        {/* Main screen */}
        <div className="order-1 lg:order-2 relative rounded-2xl bg-[#0b0f2e] ring-[6px] ring-[#222a68] overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.35] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(125,140,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(125,140,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
            aria-hidden="true"
          />
          <div className="relative grid sm:grid-cols-[auto_minmax(0,1fr)] gap-6 items-center p-6 sm:p-8">
            <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52">
              <svg viewBox="0 0 220 220" className="absolute -inset-3 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)]" aria-hidden="true">
                <circle cx="110" cy="110" r="106" fill="none" stroke="#e8957e" strokeWidth="1" strokeDasharray="2 6" />
                <g className="animate-orbit">
                  <circle cx="110" cy="4" r="5" fill="#f2b64a" />
                </g>
              </svg>
              <img
                src="/lovely-porthole.jpg"
                alt="Lovely Andeo in a space station porthole exhibit at the Canada Aviation and Space Museum"
                className="relative w-full h-full rounded-full object-cover ring-4 ring-[#222a68]"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="font-mono-x text-xs text-[#e8957e] mb-3">incoming transmission</div>
              <h1 className="font-display text-5xl sm:text-6xl leading-[1.02] text-[#f6f1ea] mb-3">
                Hi, I'm <span className="italic text-[#9aa6ff]">Lovely</span>
              </h1>
              <p className="text-[#c9cdea] text-lg mb-1">Space Market Intelligence Analyst at Resonance</p>
              <p className="flex items-center justify-center sm:justify-start gap-1.5 text-sm text-[#8f97cf] mb-4">
                <MapPin className="w-4 h-4 text-[#e8957e]" /> Montreal, Canada
              </p>
              <p className="text-[#c9cdea] leading-relaxed max-w-lg mx-auto sm:mx-0">
                I track where the space industry is heading. On the side, I build free tools and digital products.
              </p>
            </div>
          </div>
        </div>

        {/* Left: switches */}
        <div className="order-2 lg:order-1 rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] p-4 sm:p-5 flex flex-col">
          <div className="font-mono-x text-[11px] uppercase tracking-[0.14em] text-[#8f97cf] mb-4">explore</div>
          <div className="flex lg:flex-col justify-around lg:justify-between flex-1 gap-4">
            <Toggle label="Now" on={active === "now"} onFlip={() => flip("now", "#now")} />
            <Toggle label="Research" on={active === "research"} onFlip={() => flip("research", "#research")} />
            <Toggle label="Leaders" section="Leadership" on={active === "leadership"} onFlip={() => flip("leadership", "#leadership")} />
          </div>
        </div>

        {/* Right: dial, launch button, comms */}
        <div className="order-3 grid grid-cols-3 lg:grid-cols-1 gap-4">
          <button
            onClick={() => {
              setDial((d) => d + 90)
              go("/shop")
            }}
            className="group rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] p-4 flex flex-col items-center gap-2"
            aria-label="Go to the shop"
          >
            <span className="relative w-16 h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <span
                  key={a}
                  className="absolute w-[2px] h-1.5 bg-[#3a4290]"
                  style={{ transform: `rotate(${a}deg) translateY(-26px)` }}
                />
              ))}
              <span
                className="w-11 h-11 rounded-full bg-[#c78b22] shadow-[inset_0_-3px_0_rgba(0,0,0,0.25)] transition-transform duration-500 relative"
                style={{ transform: `rotate(${dial}deg)` }}
              >
                <span className="absolute left-1/2 top-1 w-1 h-3.5 -translate-x-1/2 rounded-full bg-[#141a4d]" />
              </span>
            </span>
            <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">Shop</span>
          </button>

          <button
            onClick={() => press("tools", "/tools")}
            className="rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] p-4 flex flex-col items-center gap-2"
            aria-label="Go to free tools"
          >
            <span className="w-16 h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              <span
                className={`w-12 h-12 rounded-full bg-[#e8957e] transition-all duration-150 ${
                  pressed === "tools"
                    ? "translate-y-0.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.35)]"
                    : "shadow-[0_4px_0_#a84a2a]"
                }`}
              />
            </span>
            <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">Tools</span>
          </button>

          <button
            onClick={() => press("comms", "#contact")}
            className="rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] p-4 flex flex-col items-center gap-2"
            aria-label="Go to contact"
          >
            <span className="w-16 h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
                <path d="M20 22 L20 36" stroke="#9aa6ff" strokeWidth="2" strokeLinecap="round" />
                <circle cx="20" cy="20" r="3" fill="#f6f1ea" />
                <path
                  d="M12 12 a11 11 0 0 0 0 16 M28 12 a11 11 0 0 1 0 16"
                  fill="none"
                  stroke={pressed === "comms" ? "#f2b64a" : "#9aa6ff"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 7 a18 18 0 0 0 0 26 M33 7 a18 18 0 0 1 0 26"
                  fill="none"
                  stroke={pressed === "comms" ? "#f2b64a" : "#5a64b8"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">Comms</span>
          </button>
        </div>
      </div>

      {/* Telemetry strip */}
      <div className="mt-4 rounded-xl bg-[#0b0f2e] ring-1 ring-[#222a68] px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-x text-[11px] sm:text-xs text-[#8f97cf]">
        <span className="text-[#f6f1ea] tabular-nums">{time || "--:--:--"} UTC</span>
        <span>45.50° N | 73.57° W</span>
        <span className="flex items-center gap-2">
          <Led on blink /> shop: digital downloads coming soon
        </span>
        <span className="ml-auto flex items-center gap-2">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-md bg-[#1b2260] ring-1 ring-[#3a4290] flex items-center justify-center text-[#c9cdea] hover:text-[#f2b64a]"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-8 h-8 rounded-md bg-[#1b2260] ring-1 ring-[#3a4290] flex items-center justify-center text-[#c9cdea] hover:text-[#f2b64a]"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </span>
      </div>
    </div>
  )
}
