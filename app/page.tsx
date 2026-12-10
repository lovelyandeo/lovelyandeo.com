"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import MissionControl, { type Screens } from "@/components/mission-control"
import SiteHeader from "@/components/site-header"
import { Cable, Led, Panel, meta, screen, screenGrid, sub, tag } from "@/components/console"
import { ArrowUpRight, Award, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Instagram, Linkedin, Mail, Sparkle, Users } from "lucide-react"

// Mission control palette
// paper #f6f1ea · console #141a4d · module #1b2260 · screen #0b0f2e · rim #222a68 · line #2a3170 / #3a4290
// text #f6f1ea / #c9cdea / #8f97cf · salmon #e8957e · gold #c78b22 / glow #f2b64a · lavender #9aa6ff

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

const milestones = [
  {
    date: "Apr 2021",
    short: "Founded SEDS Philippines",
    title: "Founded SEDS Philippines",
    text: "Started the Philippines' first nationwide student space organization, to encourage Filipino students to take up space in the space sector and create opportunities for them.",
  },
  {
    date: "Jun 2024",
    short: "BS Physics, UP Diliman",
    title: "BS Physics, Magna Cum Laude",
    text: "Graduated from the National Institute of Physics, UP Diliman, with the Gawad Tsanselor award and undergraduate research in machine learning and space situational awareness.",
  },
  {
    date: "Oct 2026",
    short: "MASc, University of Toronto",
    title: "MASc in Aerospace Science and Engineering",
    text: "Completed my master's at the University of Toronto, building an anomaly detection pipeline for Canadarm3 inspection at TRAILab with Prof. Steven Waslander.",
  },
  {
    date: "Nov 2026",
    short: "Joined Resonance",
    title: "Space Market Intelligence Analyst, Resonance",
    text: "Translating data into insights on the companies, missions, funding rounds and partnerships shaping the space industry, for Space Insider.",
  },
]

const sedsPhotos = [
  { src: "/seds/seds-4.jpg", caption: "Opening remarks, SEDSPH Upskill Groups" },
  { src: "/seds/seds-1.jpg", caption: "Upskill Groups culminating event" },
  { src: "/seds/seds-2.jpg", caption: "Closing remarks, SEDSPH Career and Space Talk" },
  { src: "/seds/seds-3.jpg", caption: "Career and Space Talk" },
]

const research = [
  {
    title: "Anomaly detection for space robotic inspection",
    where: "Toronto Robotics and AI Laboratory (TRAILab), University of Toronto",
    when: "2024 – 2026",
    label: "Master's research",
    text: "Built an anomaly detection pipeline for space robotic inspection, specifically for Canadarm3, supervised by Prof. Steven Waslander.",
    tags: ["Deep learning", "Computer vision", "Space robotics"],
  },
  {
    title: "Tracking resident space objects with event-based vision",
    where: "Data and Computation Research Group, UP Diliman",
    when: "2024",
    label: "Undergraduate research",
    text: "Simulated resident space object tracking for space situational awareness using neuromorphic, event-based vision sensors.",
    tags: ["Event-based vision", "Space situational awareness"],
  },
  {
    title: "Mapping household wealth from satellite data",
    where: "Data and Computation Research Group, UP Diliman",
    when: "2023",
    label: "Undergraduate research",
    text: "Used machine learning on MOSAIKS satellite features to predict wealth indices of Philippine household clusters.",
    tags: ["Machine learning", "Remote sensing", "Social impact"],
  },
]

const awards = [
  {
    name: "Gawad Tsanselor para sa Natatanging Mag-aaral",
    by: "University of the Philippines Diliman | 2024",
    text: "The university's highest honour for students, recognising academic excellence, leadership and service.",
  },
  {
    name: "Magna Cum Laude, BS Physics",
    by: "University of the Philippines Diliman | 2024",
    text: "Graduated with high honours from the National Institute of Physics.",
  },
  {
    name: "Angelo King Scholarship",
    by: "Angelo King Foundation | 2021",
    text: "Merit scholarship supporting my undergraduate studies.",
  },
]

const pill =
  "inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] transition-colors"

function Sparkles() {
  const pts = [
    [8, 22, 3], [18, 70, 2], [32, 12, 2], [46, 84, 3], [58, 30, 2], [92, 18, 2], [88, 76, 3], [70, 92, 2],
  ]
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill={i % 3 === 0 ? "#c78b22" : "#141a4d"} opacity={i % 3 === 0 ? 0.7 : 0.18} />
      ))}
    </svg>
  )
}

const arrowBtn =
  "w-10 h-10 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] flex items-center justify-center transition-colors"

function Dots({ count, active, onPick, label }: { count: number; active: number; onPick: (i: number) => void; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onPick(i)}
          aria-label={`${label} ${i + 1}`}
          aria-current={i === active}
          className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-[#f2b64a]" : "w-2 bg-[#3a4290] hover:bg-[#8f97cf]"}`}
        />
      ))}
    </div>
  )
}

function MissionTimeline() {
  const [sel, setSel] = useState(milestones.length - 1)
  const m = milestones[sel]
  const fill = milestones.length > 1 ? (sel / (milestones.length - 1)) * 100 : 0
  return (
    <div className={`${sub} mt-5 p-5 sm:p-7`}>
      <div className="flex items-center justify-between mb-5">
        <div className={`${meta} uppercase tracking-[0.14em] text-[11px] sm:text-xs`}>mission timeline</div>
        <div className={`${meta} text-[11px] sm:text-xs`}>select a milestone</div>
      </div>
      <div className="relative">
        {/* track */}
        <span className="absolute left-[12.5%] right-[12.5%] top-[19px] border-t border-dashed border-[#3a4290]" aria-hidden="true" />
        <span
          className="absolute left-[12.5%] top-[18px] h-[3px] bg-[#e8957e] rounded-full transition-[width] duration-500"
          style={{ width: `${fill * 0.75}%` }}
          aria-hidden="true"
        />
        <ol className="relative grid grid-cols-4">
          {milestones.map((x, i) => {
            const active = i === sel
            const reached = i <= sel
            return (
              <li key={x.date} className="flex justify-center">
                <button
                  onClick={() => setSel(i)}
                  aria-pressed={active}
                  className="group flex flex-col items-center text-center px-1 focus:outline-none"
                >
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center ring-2 transition-all duration-300 ${
                      active
                        ? "bg-[#0b0f2e] ring-[#f2b64a] scale-110 shadow-[0_0_14px_rgba(242,182,74,0.45)]"
                        : reached
                          ? "bg-[#0b0f2e] ring-[#e8957e] group-hover:ring-[#f2b64a]"
                          : "bg-[#0b0f2e] ring-[#3a4290] group-hover:ring-[#8f97cf]"
                    } group-focus-visible:ring-[#f2b64a]`}
                  >
                    <Led on={reached} blink={active} />
                  </span>
                  <span className={`mt-2 font-mono-x text-xs sm:text-sm transition-colors ${active ? "text-[#f2b64a]" : "text-[#e8957e]"}`}>
                    {x.date}
                  </span>
                  <span
                    className={`hidden sm:block mt-1 text-sm leading-snug max-w-[12rem] transition-colors ${
                      active ? "text-[#f6f1ea]" : "text-[#8f97cf] group-hover:text-[#c9cdea]"
                    }`}
                  >
                    {x.short}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      {/* readout */}
      <div className={`${screen} mt-6 p-5 sm:p-7`} style={screenGrid}>
        <div key={sel} className="relative animate-[fadeUp_0.4s_ease-out]">
          <div className="flex items-center gap-2 font-mono-x text-xs text-[#9aa6ff] mb-2">
            <Led /> readout | {m.date}
          </div>
          <h3 className="font-display text-xl sm:text-3xl text-[#f6f1ea] mb-2 leading-snug">{m.title}</h3>
          <p className="text-[#c9cdea] leading-relaxed max-w-3xl">{m.text}</p>
        </div>
      </div>
    </div>
  )
}

function ResearchSlides() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = research.length
  const go = (d: number) => setI((v) => (v + d + n) % n)
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setI((v) => (v + 1) % n), 7000)
    return () => clearTimeout(t)
  }, [i, paused, n])
  return (
    <div
      className={`${screen} p-5 sm:p-10`}
      style={screenGrid}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative grid">
        {research.map((p, k) => {
          const on = k === i
          return (
            <article
              key={p.title}
              aria-hidden={!on}
              className={`[grid-area:1/1] flex flex-col transition-all duration-700 ease-out ${
                on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-[#9aa6ff] text-[#0b0f2e]">{p.label}</span>
                <span className={meta}>{p.when}</span>
              </div>
              <h3 className="font-display text-[#f6f1ea] mb-3 leading-snug text-2xl sm:text-4xl max-w-3xl">{p.title}</h3>
              <p className="text-[#c9cdea] leading-relaxed mb-4 text-base sm:text-lg max-w-3xl">{p.text}</p>
              <div className="text-sm text-[#e8957e] mb-5">{p.where}</div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((t) => (
                  <span key={t} className={tag}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
      <div className="relative mt-8 pt-5 border-t border-dashed border-[#2a3170] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-mono-x text-sm text-[#8f97cf]">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <Dots count={n} active={i} onPick={setI} label="Show study" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous study" className={arrowBtn}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={() => go(1)} aria-label="Next study" className={arrowBtn}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function SedsSlides() {
  const [i, setI] = useState(0)
  const n = sedsPhotos.length
  const go = (d: number) => setI((v) => (v + d + n) % n)
  return (
    <div className="lg:m-4 flex flex-col">
      <div className="relative aspect-[3/2] lg:aspect-auto lg:flex-1 lg:min-h-[320px] lg:rounded-xl overflow-hidden glass ring-[6px] ring-[#222a68] bg-[#0b0f2e]">
        <button onClick={() => go(1)} aria-label="Show next photo" className="absolute inset-0 w-full h-full cursor-pointer group">
          {sedsPhotos.map((p, k) => (
            <img
              key={p.src}
              src={p.src}
              alt={p.caption}
              loading={k === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0f2e]/90 to-transparent" />
          <span className="absolute left-4 bottom-3 right-24 text-left text-sm text-[#f6f1ea]">{sedsPhotos[i].caption}</span>
          <span className="absolute right-4 bottom-3 font-mono-x text-xs text-[#c9cdea]">
            {i + 1} / {n}
          </span>
        </button>
        <button onClick={() => go(-1)} aria-label="Previous photo" className={`${arrowBtn} absolute left-3 top-1/2 -translate-y-1/2 bg-[#0b0f2e]/80`}>
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={() => go(1)} aria-label="Next photo" className={`${arrowBtn} absolute right-3 top-1/2 -translate-y-1/2 bg-[#0b0f2e]/80`}>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2 p-4 lg:p-0 lg:pt-3">
        {sedsPhotos.map((p, k) => (
          <button
            key={p.src}
            onClick={() => setI(k)}
            aria-label={`Show photo ${k + 1}`}
            aria-current={k === i}
            className={`aspect-[3/2] rounded-md overflow-hidden ring-2 transition-all ${
              k === i ? "ring-[#f2b64a] opacity-100" : "ring-transparent opacity-50 hover:opacity-90"
            }`}
          >
            <img src={p.src} alt="" loading="lazy" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

// ---- Desk screens: compact versions of each section, flashed onto the main screen.
// Each has its own scene in the background that reacts to what you pick on the screen.
const sT = "font-display text-xl sm:text-3xl text-[#f6f1ea] leading-tight mb-2"
const sP = "text-[13px] sm:text-sm text-[#f6f1ea]/70 leading-relaxed"
const sBtn =
  "inline-flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-full ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] transition-colors"
const sGo =
  "inline-flex items-center gap-1.5 text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] transition-colors"

// colours come from CSS variables so the scenes follow light and dark mode
const cA = "var(--art-a)"
const cG = "var(--art-b)"
const cC = "var(--art-c)"
const ease = "transform 0.7s cubic-bezier(.3,.7,.2,1), opacity 0.4s"

// Scene layer: anchored bottom right so it stays in view on phones
function Scene({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMaxYMax slice"
      className="mc-art2 absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
const hit: React.CSSProperties = { pointerEvents: "auto", cursor: "pointer" }
const hoverProps = (set: (v: number | null) => void, i: number) => ({
  onMouseEnter: () => set(i),
  onMouseLeave: () => set(null),
  onFocus: () => set(i),
  onBlur: () => set(null),
})

// Points along the Now trajectory (a cubic curve), with arc-length fractions for the progress line
const NOW_P = [
  [600, 560],
  [740, 548],
  [890, 470],
  [985, 150],
]
function bez(t: number) {
  const [a, b, c, d] = NOW_P
  const u = 1 - t
  const f = (k: number) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]
  return [f(0), f(1)]
}
const NOW_T = [0.16, 0.45, 0.72, 0.97]
const NOW_LEN = (() => {
  const pts = Array.from({ length: 101 }, (_, i) => bez(i / 100))
  const cum = [0]
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  return NOW_T.map((t) => cum[Math.round(t * 100)] / cum[100])
})()
const NOW_D = `M${NOW_P[0].join(" ")} C ${NOW_P[1].join(" ")}, ${NOW_P[2].join(" ")}, ${NOW_P[3].join(" ")}`

function NowScreen() {
  const [sel, setSel] = useState(milestones.length - 1)
  const m = milestones[sel]
  const [sx, sy] = bez(NOW_T[sel])
  return (
    <>
      <Scene>
        <path d={NOW_D} fill="none" stroke={cA} strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 8" />
        <path
          d={NOW_D}
          fill="none"
          stroke={cG}
          strokeWidth="3"
          pathLength={1}
          strokeDasharray={`${NOW_LEN[sel]} 1`}
          style={{ transition: "stroke-dasharray 0.7s cubic-bezier(.3,.7,.2,1)" }}
          opacity=".8"
        />
        {NOW_T.map((t, i) => {
          const [x, y] = bez(t)
          const on = i === sel
          return (
            <g key={i} style={hit} onClick={() => setSel(i)}>
              <circle cx={x} cy={y} r="20" fill="transparent" />
              <circle cx={x} cy={y} r={on ? 7 : 5} fill={i <= sel ? cG : cC} opacity={on ? 1 : 0.6} />
              <text x={x - 14} y={y - 12} textAnchor="end" fontSize="15" fill={on ? cG : cA} opacity={on ? 0.95 : 0.45} className="font-mono-x">
                {milestones[i].date}
              </text>
            </g>
          )
        })}
        {/* the craft flies to the milestone you pick */}
        <g style={{ transform: `translate(${sx}px, ${sy}px)`, transition: ease }}>
          <circle r="22" fill="none" stroke={cG} className="mc-ping" />
          <path d="M0 -11 L6 7 L0 3 L-6 7 Z" fill={cG} transform="rotate(35)" />
        </g>
      </Scene>
      <div className="relative">
        <h2 className={sT}>Making sense of the space economy</h2>
        <p className={`${sP} max-w-2xl`}>
          I'm a Space Market Intelligence Analyst at Resonance, working on Space Insider. I analyze the whole space industry, from
          companies, missions, funding rounds, news to market size, then turn it into analysis and forecasts people can act on.
        </p>
        <ol className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
          {milestones.map((x, i) => (
            <li key={x.date}>
              <button
                onClick={() => setSel(i)}
                aria-pressed={i === sel}
                className={`w-full h-full text-left rounded-lg px-2 py-1.5 ring-1 transition-all duration-300 ${
                  i === sel
                    ? "ring-[#c78b22] bg-[#25202c] opacity-100"
                    : "ring-[#2a3170] opacity-55 hover:opacity-90 hover:ring-[#8f97cf]"
                }`}
              >
                <span className={`block font-mono-x text-[10px] sm:text-xs ${i === sel ? "text-[#f2b64a]" : "text-[#e8957e]"}`}>{x.date}</span>
                <span className="hidden sm:block text-[11px] text-[#c9cdea] leading-snug mt-0.5">{x.short}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="relative mt-2.5 max-w-2xl">
          <span
            className="absolute -top-[7px] w-3 h-3 rotate-45 bg-[#25202c] border-l border-t border-[#c78b22]/60 transition-[left] duration-300"
            style={{ left: `calc(${(sel + 0.5) * 25}% - 6px)` }}
            aria-hidden="true"
          />
          <div key={sel} className="rounded-xl bg-[#25202c] ring-1 ring-[#c78b22]/60 px-3.5 py-2.5 animate-[fadeUp_0.3s_ease-out]">
            <div className="text-[13px] sm:text-sm text-[#f2b64a] font-medium leading-snug">{m.title}</div>
            <p className="text-xs sm:text-[13px] text-[#f6f1ea]/75 leading-relaxed mt-0.5">{m.text}</p>
          </div>
        </div>
      </div>
    </>
  )
}

// one target per project; the reticle locks onto the one you open
const TGT = [
  [860, 260],
  [770, 420],
  [925, 470],
]
function ResearchScreen() {
  const [open, setOpen] = useState(0)
  const [tx, ty] = TGT[open]
  return (
    <>
      <Scene>
        <path d={`M${TGT.map((p) => p.join(" ")).join(" L")} Z`} fill="none" stroke={cA} strokeOpacity=".25" strokeDasharray="3 7" />
        {TGT.map(([x, y], k) => (
          <g key={k} style={hit} onClick={() => setOpen(k)}>
            <circle cx={x} cy={y} r="22" fill="transparent" />
            <circle cx={x} cy={y} r={k === open ? 5 : 4} fill={k === open ? cG : cC} opacity={k === open ? 1 : 0.65} className={k === open ? "" : "mc-blink"} />
            <text x={x - 14} y={y + 34} textAnchor="end" fontSize="14" fill={k === open ? cG : cA} opacity={k === open ? 0.9 : 0.45} className="font-mono-x">
              TGT 0{k + 1}
            </text>
          </g>
        ))}
        <g style={{ transform: `translate(${tx}px, ${ty}px)`, transition: ease }}>
          {[38, 74].map((r, i) => (
            <circle key={r} r={r} fill="none" stroke={cA} strokeOpacity={0.55 - i * 0.2} />
          ))}
          <g className="mc-spin">
            <circle r="56" fill="none" stroke={cG} strokeOpacity=".75" strokeDasharray="22 40" strokeWidth="2" />
          </g>
          {[0, 90, 180, 270].map((a) => (
            <line key={a} x1="0" y1="-96" x2="0" y2="-82" stroke={cA} strokeWidth="2" transform={`rotate(${a})`} />
          ))}
          <path d="M-20 -9 V-20 H-9 M9 -20 H20 V-9 M20 9 V20 H9 M-9 20 H-20 V9" fill="none" stroke={cC} strokeWidth="2" />
        </g>
      </Scene>
      <div className="relative">
        <h2 className={sT}>Research</h2>
        <ul className="space-y-1.5 max-w-2xl">
          {research.map((p, k) => (
            <li key={p.title}>
              <button
                onClick={() => setOpen(k)}
                aria-expanded={k === open}
                className={`w-full text-left rounded-lg px-3 py-2 ring-1 transition-colors ${
                  k === open ? "ring-[#c78b22] bg-[#25202c] opacity-100" : "ring-[#2a3170] opacity-55 hover:opacity-90 hover:ring-[#8f97cf]"
                }`}
              >
                <span className={`block font-mono-x text-[10px] sm:text-[11px] ${k === open ? "text-[#f2b64a]" : "text-[#9aa6ff]"}`}>
                  TGT 0{k + 1} | {p.label} | {p.when}
                </span>
                <span className="block text-sm sm:text-base text-[#f6f1ea] leading-snug">{p.title}</span>
                {k === open && (
                  <span className="block animate-[fadeUp_0.3s_ease-out]">
                    <span className={`block ${sP} mt-1`}>{p.text}</span>
                    <span className="block text-xs text-[#e8957e]/80 mt-1">{p.where}</span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

// the community: a hub (leadership), partner links, and program clusters
const NET_N = [
  [690, 470], [780, 400], [870, 450], [945, 360], [820, 300], [935, 245], [760, 520], [890, 530], [985, 455],
]
const NET_E = [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [3, 5], [0, 6], [6, 7], [2, 7], [7, 8], [3, 8], [2, 4]]
const NET_G = [
  { n: [2], e: [1, 2, 8, 11] }, // led the organization: the hub
  { n: [3, 5, 8], e: [2, 4, 5, 9, 10] }, // partnerships reaching out
  { n: [0, 6, 7, 1], e: [0, 6, 7, 8] }, // programs and events
]
const outreachPoints = [
  "Led the organization as chairperson for three years",
  "Built partnerships with local and international space organizations",
  "Launched the Career and Space Talk and SEDSPH Upskill Groups",
]
function OutreachScreen() {
  const [h, setH] = useState<number | null>(null)
  const grp = h == null ? null : NET_G[h]
  return (
    <>
      <Scene>
        {NET_E.map(([a, b], i) => {
          const on = grp?.e.includes(i)
          return (
            <line
              key={i}
              x1={NET_N[a][0]}
              y1={NET_N[a][1]}
              x2={NET_N[b][0]}
              y2={NET_N[b][1]}
              stroke={on ? cG : cA}
              strokeWidth={on ? 2.5 : 1.2}
              strokeOpacity={grp ? (on ? 0.9 : 0.15) : 0.45}
              style={{ transition: "all 0.35s" }}
            />
          )
        })}
        {NET_N.map(([x, y], i) => {
          const on = grp?.n.includes(i)
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 2 ? 8 : on ? 7 : 4.5}
              fill={on || (!grp && i === 2) ? cG : i % 3 ? cA : cC}
              opacity={grp && !on ? 0.3 : 1}
              style={{ transition: "all 0.35s" }}
            />
          )
        })}
        <circle cx="870" cy="450" r="22" fill="none" stroke={cG} className="mc-ping" />
      </Scene>
      <div className="relative grid sm:grid-cols-[minmax(0,1fr)_200px] gap-4 items-start">
        <div>
          <h2 className={sT}>SEDS Philippines</h2>
          <div className="font-mono-x text-[10px] sm:text-[11px] text-[#e8957e]/80 -mt-1 mb-2">Founder | Chairperson 2021 – 2024</div>
          <p className={sP}>
            Founded the Philippines' first nationwide student space organization, encouraging hundreds of students across the
            Philippines to take up space in the space sector and creating opportunities for them.
          </p>
          <ul className="mt-3 space-y-1">
            {outreachPoints.map((t, i) => (
              <li key={t}>
                <button
                  {...hoverProps(setH, i)}
                  onClick={() => setH(h === i ? null : i)}
                  className={`w-full flex items-start gap-2 text-left rounded-md px-1.5 py-0.5 text-[13px] sm:text-sm transition-colors ${
                    h === i ? "text-[#f2b64a] bg-[#25202c]" : "text-[#f6f1ea]/85"
                  }`}
                >
                  <Sparkle className="w-3.5 h-3.5 text-[#f2b64a] mt-0.5 shrink-0" />
                  <span>{t}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="https://www.instagram.com/seds.ph/" target="_blank" rel="noopener noreferrer" className={sBtn}>
              <Instagram className="w-3.5 h-3.5" /> Instagram
            </a>
            <a href="https://www.linkedin.com/company/seds-philippines/" target="_blank" rel="noopener noreferrer" className={sBtn}>
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>
        </div>
        <img src="/seds/seds-4.jpg" alt="Opening remarks, SEDSPH Upskill Groups" className="hidden sm:block w-full aspect-[4/3] object-cover rounded-xl ring-2 ring-[#222a68]" />
      </div>
    </>
  )
}

// one orbit per honour around a star
const ORB = [
  [70, 26],
  [115, 42],
  [160, 58],
]
function HonoursScreen() {
  const [h, setH] = useState<number | null>(null)
  return (
    <>
      <Scene>
        <g transform="translate(860 410) rotate(-18)">
          {ORB.map(([rx, ry], i) => {
            const on = h === i
            const dim = h != null && !on
            return (
              <g key={i} style={hit} onClick={() => setH(on ? null : i)} opacity={dim ? 0.25 : 1}>
                <ellipse rx={rx} ry={ry} fill="none" stroke="transparent" strokeWidth="16" />
                <ellipse
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke={on ? cG : cA}
                  strokeWidth={on ? 2.5 : 1.2}
                  strokeOpacity={on ? 0.95 : 0.55}
                  style={{ transition: "all 0.35s" }}
                />
                <circle r={on ? 7 : 4.5} fill={on ? cG : i === 1 ? cC : cA}>
                  <animateMotion dur={`${9 + i * 5}s`} repeatCount="indefinite" path={`M${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0`} />
                </circle>
              </g>
            )
          })}
          <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill={cG} transform="rotate(18)" />
        </g>
      </Scene>
      <div className="relative">
        <h2 className={sT}>Honours and awards</h2>
        <ul className="space-y-1.5 max-w-2xl">
          {awards.map((a, i) => (
            <li key={a.name}>
              <button
                {...hoverProps(setH, i)}
                onClick={() => setH(h === i ? null : i)}
                className={`w-full flex items-start gap-3 text-left rounded-lg px-2 py-1.5 transition-all ${
                  h === i ? "bg-[#25202c] ring-1 ring-[#c78b22]/60" : h != null ? "opacity-55" : ""
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-[#c78b22]/25 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#f2b64a]" />
                </span>
                <span>
                  <span className="block text-sm sm:text-base text-[#f6f1ea] leading-snug">{a.name}</span>
                  <span className="block font-mono-x text-[10px] sm:text-[11px] text-[#e8957e]/80 mt-0.5">{a.by}</span>
                  <span className={`block ${sP} mt-0.5`}>{a.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

// shop: products waiting on the launch pad; hovering the button launches the rocket
const SHOP_D = "M760 528 C 770 420, 830 290, 990 170"
function ShopScreen() {
  const [go, setGo] = useState(false)
  const anim = useRef<SVGAnimateMotionElement>(null)
  useEffect(() => {
    if (go) anim.current?.beginElement()
    else anim.current?.endElement()
  }, [go])
  return (
    <>
      <Scene>
        <path id="art-shop" d={SHOP_D} fill="none" stroke={cG} strokeWidth="2" strokeDasharray="6 7" opacity={go ? 0.9 : 0.4} style={{ transition: "opacity 0.3s" }} />
        <line x1="706" y1="230" x2="706" y2="540" stroke={cA} strokeOpacity=".35" />
        {[480, 420, 360, 300, 240].map((y, i) => (
          <g key={y}>
            <line x1="700" y1={y} x2="712" y2={y} stroke={cA} strokeOpacity=".6" />
            <text x="690" y={y + 5} textAnchor="end" fontSize="13" fill={cA} opacity=".45" className="font-mono-x">
              {(i + 1) * 20}
            </text>
          </g>
        ))}
        <path d="M730 540 H790 M742 540 L760 512 L778 540" fill="none" stroke={cC} strokeWidth="2" />
        <text x="800" y="545" fontSize="14" fill={go ? cG : cA} opacity=".8" className="font-mono-x">
          {go ? "LIFTOFF" : "T-0 | ON THE PAD"}
        </text>
        <g transform={go ? undefined : "translate(760 512)"}>
          <path d="M0 -12 L6 7 L0 3 L-6 7 Z" fill={cG} />
          {go && <path d="M-3 8 L0 20 L3 8 Z" fill={cC} className="mc-blink" />}
          <animateMotion ref={anim} begin="indefinite" dur="3.2s" fill="freeze" rotate="auto">
            <mpath href="#art-shop" />
          </animateMotion>
        </g>
      </Scene>
      <div className="relative">
        <h2 className={sT}>Digital downloads</h2>
        <p className={`${sP} max-w-xl`}>Templates, planners and guides I've made. The first products are on the launch pad.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/shop" className={sGo} onMouseEnter={() => setGo(true)} onMouseLeave={() => setGo(false)} onFocus={() => setGo(true)} onBlur={() => setGo(false)}>
            Visit the shop <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </>
  )
}

// tools: Cash Comet; the comet flares when you reach for it
function ToolsScreen() {
  const [h, setH] = useState(false)
  return (
    <>
      <Scene>
        <defs>
          <linearGradient id="art-tail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={cG} stopOpacity="0" />
            <stop offset="1" stopColor={cG} stopOpacity=".85" />
          </linearGradient>
        </defs>
        <path
          d="M640 540 Q 820 470 930 300"
          fill="none"
          stroke="url(#art-tail)"
          strokeWidth={h ? 16 : 9}
          strokeLinecap="round"
          className="mc-draw"
          style={{ transition: "stroke-width 0.4s" }}
        />
        <path d="M670 555 Q 840 480 935 320" fill="none" stroke={cA} strokeOpacity=".35" strokeDasharray="2 8" />
        <g style={{ transform: `translate(932px, 298px) scale(${h ? 1.35 : 1})`, transition: ease }}>
          <circle r="11" fill={cG} />
          <circle r="26" fill="none" stroke={cG} className="mc-ping" />
        </g>
        <text x="900" y="350" textAnchor="end" fontSize="14" fill={cG} opacity={h ? 0.95 : 0.5} className="font-mono-x" style={{ transition: "opacity 0.3s" }}>
          CASH COMET
        </text>
        {[
          [980, 220],
          [870, 230],
          [990, 400],
          [800, 380],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill={cA} className="mc-blink" />
        ))}
      </Scene>
      <div className="relative">
        <h2 className={sT}>Cash Comet budget planner</h2>
        <p className={`${sP} max-w-xl`}>
          Plan every pay, see when your savings goals are done, then project your investments. It runs in your browser, so your
          numbers stay on your device.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/tools/cash-comet" className={sGo} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onFocus={() => setH(true)} onBlur={() => setH(false)}>
            Open Cash Comet <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href="/tools" className={sBtn}>
            All tools
          </a>
        </div>
      </div>
    </>
  )
}

// comms: one satellite per channel; each button uplinks to its own
const SATS = [
  { x: 930, y: 115, label: "LINKEDIN" },
  { x: 780, y: 185, label: "EMAIL" },
  { x: 920, y: 300, label: "INSTAGRAM" },
]
const ANT = [880, 470]
function CommsScreen() {
  const [h, setH] = useState<number | null>(null)
  return (
    <>
      <Scene>
        {SATS.map((s, i) => {
          const on = h === i
          return (
            <g key={i} opacity={h == null ? 0.7 : on ? 1 : 0.25} style={{ transition: "opacity 0.3s" }}>
              <line x1={ANT[0]} y1={ANT[1]} x2={s.x} y2={s.y} stroke={on ? cG : cC} strokeWidth={on ? 2.5 : 1.2} strokeDasharray="4 7" className="mc-dash" />
              <g transform={`translate(${s.x} ${s.y})`}>
                <rect x="-6" y="-6" width="12" height="12" fill={on ? cG : cA} />
                <rect x="-28" y="-3" width="18" height="6" fill={cA} />
                <rect x="10" y="-3" width="18" height="6" fill={cA} />
                <text x="0" y="26" textAnchor="middle" fontSize="13" fill={on ? cG : cA} className="font-mono-x">
                  {s.label}
                </text>
              </g>
            </g>
          )
        })}
        <g transform={`translate(${ANT[0]} ${ANT[1]})`}>
          <path d="M-14 30 L0 0 L14 30 M-8 18 H8" fill="none" stroke={cA} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <circle key={i} r="30" fill="none" stroke={cG} strokeWidth="2" className="mc-wave" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}
        </g>
      </Scene>
      <div className="relative">
        <h2 className={sT}>Let's connect</h2>
        <p className={`${sP} max-w-xl`}>
          Want to talk about the space industry, research, or space education? I'd love to hear from you.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={sGo} {...hoverProps(setH, 0)}>
            <Linkedin className="w-3.5 h-3.5" /> Message me on LinkedIn
          </a>
          <a href="mailto:lovelyandeo4@gmail.com" className={sBtn} {...hoverProps(setH, 1)}>
            <Mail className="w-3.5 h-3.5" /> Email me
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={sBtn} {...hoverProps(setH, 2)}>
            <Instagram className="w-3.5 h-3.5" /> Instagram
          </a>
        </div>
      </div>
    </>
  )
}

const deskScreens: Screens = {
  now: { label: "now", node: <NowScreen /> },
  research: { label: "research", node: <ResearchScreen /> },
  outreach: { label: "outreach", node: <OutreachScreen /> },
  recognition: { label: "honours", node: <HonoursScreen /> },
  shop: { label: "shop", node: <ShopScreen /> },
  tools: { label: "tools", node: <ToolsScreen /> },
  contact: { label: "comms", node: <CommsScreen /> },
}

export default function Portfolio() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [whole, setWhole] = useState(false)
  const [view, setView] = useState("home")
  const wholeRef = useRef(whole)
  wholeRef.current = whole

  // Menu links (#now, #contact...) flash that section on the desk while the whole system is hidden
  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.slice(1)
      if (!id || wholeRef.current || !deskScreens[id]) return
      setView(id)
      history.replaceState(null, "", window.location.pathname)
      document.getElementById("desk")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    apply()
    window.addEventListener("hashchange", apply)
    return () => window.removeEventListener("hashchange", apply)
  }, [])

  const toggleWhole = () => {
    const next = !whole
    setWhole(next)
    if (next) window.setTimeout(() => document.getElementById("now")?.scrollIntoView({ behavior: "smooth" }), 60)
  }

  useEffect(() => {
    const handleScroll = () => {
      const top = document.documentElement.scrollTop
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(h > 0 ? (top / h) * 100 : 0)
      setScrolled(top > 300)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const year = new Date().getFullYear()

  return (
    <div className="orbital min-h-screen bg-desk text-[#141a4d] font-body">
      {/* Progress line */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-50">
        <div className="h-full bg-[#e8957e] transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      <SiteHeader home />

      {/* Hero: mission control */}
      <section id="desk" className="relative pt-6 sm:pt-10 px-3 sm:px-8 scroll-mt-4">
        <Sparkles />
        <div className="max-w-6xl mx-auto relative">
          <MissionControl view={view} onView={setView} screens={deskScreens} whole={whole} />
          <div className="mt-5 flex flex-col items-center gap-3">
            <p className="text-center font-mono-x text-xs sm:text-sm text-[#4a5080]">
              {whole
                ? "Flip a switch, turn the dial or press a button to jump to a section."
                : "Flip a switch, turn the dial or press a button to put it on the screen."}
            </p>
            <button
              onClick={toggleWhole}
              aria-expanded={whole}
              aria-controls="system"
              className="inline-flex items-center gap-2 rounded-full bg-[#141a4d] ring-1 ring-[#3a4290] hover:ring-[#f2b64a] text-[#f6f1ea] px-5 py-2.5 font-mono-x text-xs uppercase tracking-[0.12em] transition-colors"
            >
              {whole ? "Hide the whole system" : "Show the whole system"}
              <ChevronDown className={`w-4 h-4 transition-transform ${whole ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      <div id="system" hidden={!whole}>
      <Cable />

      {/* Now */}
      <Panel id="now" label="now" status="transmitting" title="Making sense of the space economy">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-5 items-stretch">
          <div className={screen}>
            <img
              src="/lovely-aviation.jpg"
              alt="Lovely Andeo at an aerospace museum, in front of a Canadian delta-wing aircraft"
              className="w-full h-full min-h-[260px] max-h-[340px] sm:min-h-[300px] sm:max-h-[460px] object-cover object-[50%_60%]"
            />
          </div>
          <div className={`${sub} p-5 sm:p-8 flex flex-col justify-center`}>
            <p className="text-base sm:text-lg text-[#e1e4f5] leading-relaxed mb-5">
              I'm a Space Market Intelligence Analyst at Resonance, working on Space Insider. I analyze the
              whole space industry, from companies, missions, funding rounds, news to market size, then turn it into analysis
              and forecasts people can act on.
            </p>
            <p className="text-base sm:text-lg text-[#c9cdea] leading-relaxed">
              I also enjoy organizing and creating systems that make everyday life run better.
            </p>
          </div>
        </div>

        <MissionTimeline />
      </Panel>

      <Cable />

      {/* Research */}
      <Panel
        id="research"
        label="research"
        status="3 projects"
        title="Research"
        intro="AI and space technology, from robotic inspection in orbit to reading the Earth from satellite data."
      >
        <ResearchSlides />
      </Panel>

      <Cable />

      {/* Outreach */}
      <Panel
        id="outreach"
        label="outreach"
        status="active"
        title="Building space communities"
        intro="I want Filipino students to take up space in the space sector, so I build communities and programs that create opportunities for them."
      >
        <article className={`${sub} grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] overflow-hidden`} style={screenGrid}>
          <div className="p-5 sm:p-8">
            <div className="flex items-center gap-2 text-sm text-[#e8957e] mb-3">
              <Users className="w-4 h-4" />
              Founder | Chairperson 2021 – 2024
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-1 leading-snug">SEDS Philippines</h3>
            <div className={`${meta} mb-5`}>Apr 2021 – present</div>
            <p className="text-[#c9cdea] leading-relaxed mb-6 text-base sm:text-lg">
              Founded the Philippines' first nationwide student space organization, encouraging hundreds of students
              across the Philippines to take up space in the space sector and creating opportunities for them.
            </p>
            <ul className="space-y-2.5 mb-7">
              {[
                "Led the organization as chairperson for three years before passing on the leadership to the next team",
                "Built partnerships with local and international space organizations",
                "Launched programs and events such as the Career and Space Talk and SEDSPH Upskill Groups",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[#e1e4f5]">
                  <Sparkle className="w-4 h-4 text-[#f2b64a] mt-1 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              <a href="https://www.instagram.com/seds.ph/" target="_blank" rel="noopener noreferrer" className={pill}>
                <Instagram className="w-3.5 h-3.5" /> Instagram
              </a>
              <a href="https://www.linkedin.com/company/seds-philippines/" target="_blank" rel="noopener noreferrer" className={pill}>
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
          <SedsSlides />
        </article>
      </Panel>

      <Cable />

      {/* Recognition */}
      <Panel id="recognition" label="recognition" status="3 honours" title="Honours and awards">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {awards.map((a) => (
            <div
              key={a.name}
              tabIndex={0}
              style={screenGrid}
              className={`group ${sub} p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-[#f2b64a] hover:bg-[#232b75] hover:shadow-[0_12px_30px_-8px_rgba(242,182,74,0.35)] focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#f2b64a] focus:outline-none`}
            >
              <div className="relative w-14 h-14 mb-5">
                <span className="absolute inset-0 rounded-full bg-[#c78b22]/20 transition-all duration-300 group-hover:bg-[#c78b22]/40 group-hover:shadow-[0_0_18px_rgba(242,182,74,0.6)]" />
                <span className="absolute -inset-1.5 rounded-full border border-dashed border-[#c78b22]/60 transition-transform duration-700 group-hover:rotate-90" />
                <Award className="absolute inset-0 m-auto w-6 h-6 text-[#f2b64a]" />
              </div>
              <h3 className="font-display text-xl text-[#f6f1ea] mb-1.5 leading-snug">{a.name}</h3>
              <div className="font-mono-x text-xs text-[#e8957e] mb-3">{a.by}</div>
              <p className="text-[15px] text-[#c9cdea] leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Cable />

      {/* Tools and shop */}
      <Panel label="tools and shop" status="online" title="Things I've built">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a href="/tools" className={`group ${sub} p-5 sm:p-8 hover:ring-[#f2b64a] transition-colors flex flex-col`} style={screenGrid}>
            <div className={`${meta} mb-2`}>free tools</div>
            <h3 className="font-display text-xl sm:text-3xl text-[#f6f1ea] mb-3">Cash Comet budget planner</h3>
            <p className="text-[#c9cdea] leading-relaxed mb-6 flex-1">
              Plan every pay, see when your savings goals are done, then project your investments. It runs in your
              browser, so your numbers stay on your device.
            </p>
            <span className="inline-flex items-center gap-2 text-[#f2b64a]">
              Open tools <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
          <a href="/shop" className={`group ${sub} p-5 sm:p-8 hover:ring-[#f2b64a] transition-colors flex flex-col`} style={screenGrid}>
            <div className={`${meta} mb-2 flex items-center gap-2`}>
              <Led blink /> shop
            </div>
            <h3 className="font-display text-xl sm:text-3xl text-[#f6f1ea] mb-3">Digital downloads</h3>
            <p className="text-[#c9cdea] leading-relaxed mb-6 flex-1">
              Templates, planners and guides I've made. The first products are on the launch pad.
            </p>
            <span className="inline-flex items-center gap-2 text-[#f2b64a]">
              Visit the shop <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
        </div>
      </Panel>

      <Cable />

      {/* Contact */}
      <Panel id="contact" label="comms" status="channel open" title="Let's connect">
        <div className={`${screen} p-5 sm:p-10`} style={screenGrid}>
          <div className="relative">
            <p className="text-base sm:text-lg text-[#c9cdea] leading-relaxed mb-8 max-w-xl">
              Want to talk about the space industry, research, or space education? I'd love to hear from you.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] px-6 py-3 rounded-full transition-colors"
              >
                <Linkedin className="w-4 h-4" /> Message me on LinkedIn
              </a>
              <a
                href="mailto:lovelyandeo4@gmail.com"
                className="inline-flex items-center gap-2 ring-1 ring-[#3a4290] hover:ring-[#f6f1ea] text-[#f6f1ea] px-6 py-3 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" /> Email me
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 ring-1 ring-[#3a4290] hover:ring-[#f6f1ea] text-[#f6f1ea] px-6 py-3 rounded-full transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </Panel>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-[#0d1238] text-[#9aa1cf] py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {year} Lovely Andeo</p>
          <p className="font-mono-x text-xs">Bridging cultures, building communities, reaching for the stars.</p>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#141a4d] ring-1 ring-[#3a4290] text-white flex items-center justify-center shadow-lg transition-opacity ${
          scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  )
}
