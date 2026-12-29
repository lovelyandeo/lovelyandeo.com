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
    title: "Strategy Analyst, Resonance",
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

// ---- Desk screens: each section is an interactive scene. Pick an element and its readout appears.
// Scene colours come from CSS variables on .mc-screen, so they change with light and dark mode.
const cA = "var(--art-a)" // lines
const cB = "var(--art-b)" // accent and selection
const cC = "var(--art-c)" // secondary
const cD = "var(--art-d)" // labels
const ease = "transform 0.7s cubic-bezier(.3,.7,.2,1), opacity 0.4s"
const mono = { fontFamily: "var(--font-jbmono), ui-monospace, monospace" } as React.CSSProperties

const hudBtn =
  "inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] transition-colors"
const hudGo =
  "inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] transition-colors"

// Layout: title and instruction top left, scene on the right (on phones: above), readout bottom left (on phones: below)
function Stage({ title, hint, scene, children, flip = false }: { title: string; hint: string; scene: React.ReactNode; children: React.ReactNode; flip?: boolean }) {
  // Title and readout share one column on desktop, so the readout always sits below the title and never covers it.
  // On phones the column dissolves (display: contents) so the order is title, scene, readout.
  return (
    <div className="relative flex flex-col sm:block sm:flex-1 sm:min-h-[312px] lg:min-h-[380px]">
      <div className={`contents sm:relative sm:z-[1] sm:flex sm:flex-col sm:w-[40%] sm:min-h-[312px] lg:min-h-[380px] ${flip ? "sm:ml-auto" : ""}`}>
        <div className="order-1">
          <h2 className="font-display text-lg sm:text-2xl text-[#f6f1ea] leading-tight">{title}</h2>
          <p className="mc-hint mt-1 font-mono-x text-[10px] sm:text-[11px] uppercase tracking-[0.12em]">▸ {hint}</p>
        </div>
        <div className="order-3 relative z-[1] mt-1 sm:mt-auto sm:pt-3">{children}</div>
      </div>
      <div className={`order-2 relative mt-1 h-[200px] sm:absolute sm:mt-0 sm:-top-2 sm:bottom-0 sm:w-[62%] sm:h-auto ${flip ? "sm:-left-2" : "sm:-right-2"}`}>{scene}</div>
    </div>
  )
}

function Scene({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" className="mc-scene w-full h-full overflow-visible" role="group" aria-label={label}>
      {children}
    </svg>
  )
}
function Hud({ tag, k, children }: { tag: string; k: string | number; children: React.ReactNode }) {
  return (
    <div key={k} className="mc-hud rounded-xl border bg-[#0b0f2e]/85 backdrop-blur-[2px] px-3.5 py-2.5 animate-[fadeUp_0.3s_ease-out]">
      <div className="hud-tag font-mono-x text-[10px] sm:text-[11px] uppercase tracking-[0.1em] mb-1">{tag}</div>
      {children}
    </div>
  )
}
const hT = "text-sm sm:text-[15px] text-[#f6f1ea] font-medium leading-snug"
const hP = "text-xs sm:text-[13px] text-[#f6f1ea]/70 leading-relaxed mt-1"
// an SVG element you can click or press Enter on
function Pick({ on, label, onPick, children }: { on: boolean; label: string; onPick: () => void; children: React.ReactNode }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      onClick={onPick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onPick()
        }
      }}
    >
      {children}
    </g>
  )
}
// corner brackets around the selection
function Lock({ r = 18 }: { r?: number }) {
  const a = r * 0.55
  return (
    <path
      d={`M${-r} ${-r + a} V${-r} H${-r + a} M${r - a} ${-r} H${r} V${-r + a} M${r} ${r - a} V${r} H${r - a} M${-r + a} ${r} H${-r} V${r - a}`}
      fill="none"
      stroke={cB}
      strokeWidth="2"
      className="glow"
    />
  )
}
function T({ x, y, children, a = "start", c = cD, o = 0.75, s = 15 }: { x: number; y: number; children: React.ReactNode; a?: "start" | "middle" | "end"; c?: string; o?: number; s?: number }) {
  return (
    <text x={x} y={y} textAnchor={a} fontSize={s} fill={c} opacity={o} style={mono} letterSpacing=".06em">
      {children}
    </text>
  )
}

// Scattered starfield: seeded random points, same on server and browser
function starfield(n: number, seed: number) {
  let v = seed
  const r = () => ((v = (v * 16807) % 2147483647) / 2147483647)
  return Array.from({ length: n }, (_, i) => ({ x: r() * 600, y: r() * 400, big: r() > 0.8, blink: i % 6 === 0 }))
}
const STARS_A = starfield(26, 11)
const STARS_B = starfield(34, 29)

// ---------- Now: mission log along a trajectory
const NOW_P = [
  [70, 360],
  [250, 350],
  [430, 260],
  [560, 60],
]
function bez(t: number) {
  const [a, b, c, d] = NOW_P
  const u = 1 - t
  const f = (k: number) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]
  return [f(0), f(1)]
}
const NOW_T = [0.12, 0.45, 0.72, 0.95]
// label spot for each milestone: pushed off the line on its upper-left (open) side
const NOW_LBL = NOW_T.map((t) => {
  const [x, y] = bez(t)
  const [x2, y2] = bez(t + 0.001)
  const dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy)
  const nx = dy / L, ny = -dx / L
  return { x: x + nx * 30, y: y + ny * 30 + 5, a: (nx < -0.45 ? "end" : "middle") as "end" | "middle" }
})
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
    <Stage
      title="Mission log"
      hint="Select a milestone on the trajectory"
      scene={
        <Scene label="Mission trajectory">
          {/* planet limb and altitude scale */}
          <path d="M0 400 Q 150 330 330 400" fill="none" stroke={cA} strokeOpacity=".6" />
          <path d="M0 400 Q 150 345 330 400 Z" fill={cA} opacity=".06" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <line x1="590" y1={360 - i * 50} x2="600" y2={360 - i * 50} stroke={cA} />
              {i % 2 === 0 && (
                <T x={584} y={364 - i * 50} a="end" s={13} o={0.45}>
                  {i * 100}
                </T>
              )}
            </g>
          ))}
          <T x={598} y={30} a="end" s={13} o={0.45}>
            ALT KM
          </T>
          <path d={NOW_D} fill="none" stroke={cA} strokeWidth="1.5" strokeDasharray="4 7" />
          <path d="M560 60 Q 590 10 640 -20" fill="none" stroke={cA} strokeOpacity=".35" strokeDasharray="2 8" />
          <path
            d={NOW_D}
            fill="none"
            stroke={cB}
            strokeWidth="3"
            pathLength={1}
            strokeDasharray={`${NOW_LEN[sel]} 1`}
            style={{ transition: "stroke-dasharray 0.7s cubic-bezier(.3,.7,.2,1)" }}
            className="glow"
          />
          {NOW_T.map((t, i) => {
            const [x, y] = bez(t)
            const on = i === sel
            return (
              <Pick key={i} on={on} label={`${milestones[i].date}: ${milestones[i].short}`} onPick={() => setSel(i)}>
                <circle cx={x} cy={y} r="22" fill="transparent" className="hitring" stroke="transparent" />
                <circle cx={x} cy={y} r={on ? 7 : 5.5} fill={i <= sel ? cB : cC} opacity={on ? 1 : 0.75} />
                <circle cx={x} cy={y} r="12" fill="none" stroke={i <= sel ? cB : cA} strokeOpacity=".5" />
                <T x={NOW_LBL[i].x} y={NOW_LBL[i].y} a={NOW_LBL[i].a} c={on ? cB : cD} o={on ? 1 : 0.6}>
                  {milestones[i].date.toUpperCase()}
                </T>
              </Pick>
            )
          })}
          <g style={{ transform: `translate(${sx}px, ${sy}px)`, transition: ease }} pointerEvents="none">
            <Lock r={20} />
            <circle r="24" fill="none" stroke={cB} className="mc-ping" />
          </g>
        </Scene>
      }
    >
      <Hud tag={`log 0${sel + 1} | ${m.date}`} k={sel}>
        <div className={hT}>{m.title}</div>
        <p className={hP}>{m.text}</p>
      </Hud>
    </Stage>
  )
}

// ---------- Research: radar scope with one target per study
const TGT = [
  { a: 40, r: 120 },
  { a: 160, r: 85 },
  { a: 270, r: 140 },
]
const polar = (a: number, r: number) => [300 + r * Math.sin((a * Math.PI) / 180), 200 - r * Math.cos((a * Math.PI) / 180)]
function ResearchScreen() {
  const [open, setOpen] = useState(0)
  const p = research[open]
  const [tx, ty] = polar(TGT[open].a, TGT[open].r)
  return (
    <Stage
      flip
      title="Research scope"
      hint="Lock a target to view the study"
      scene={
        <Scene label="Research targets">
          <g transform="translate(300 200)">
            {[60, 120, 175].map((r) => (
              <circle key={r} r={r} fill="none" stroke={cA} strokeOpacity={r === 175 ? 0.8 : 0.4} />
            ))}
            <line x1="-185" y1="0" x2="185" y2="0" stroke={cA} strokeOpacity=".3" />
            <line x1="0" y1="-185" x2="0" y2="185" stroke={cA} strokeOpacity=".3" />
            {Array.from({ length: 36 }).map((_, i) => (
              <line key={i} x1="0" y1="-175" x2="0" y2={i % 9 === 0 ? -163 : -169} stroke={cA} transform={`rotate(${i * 10})`} />
            ))}
            {["000", "090", "180", "270"].map((l, i) => {
              const [x, y] = polar(i * 90, 190)
              return (
                <T key={l} x={x - 300} y={y - 200 + 4} a="middle" s={13} o={0.5}>
                  {l}
                </T>
              )
            })}
            <g className="mc-spin" style={{ animationDuration: "5s" }}>
              <path d="M0 0 L0 -175 A175 175 0 0 1 124 -124 Z" fill={cB} opacity=".1" />
              <line x1="0" y1="0" x2="0" y2="-175" stroke={cB} strokeOpacity=".6" />
            </g>
          </g>
          <line x1="300" y1="200" x2={tx} y2={ty} stroke={cB} strokeOpacity=".6" strokeDasharray="3 5" style={{ transition: "all 0.6s" }} />
          {TGT.map((t, k) => {
            const [x, y] = polar(t.a, t.r)
            const on = k === open
            return (
              <Pick key={k} on={on} label={`Target ${k + 1}: ${research[k].title}`} onPick={() => setOpen(k)}>
                <circle cx={x} cy={y} r="22" fill="transparent" className="hitring" stroke="transparent" />
                <circle cx={x} cy={y} r={on ? 6 : 5} fill={on ? cB : cC} className={on ? "glow" : "mc-blink"} />
                <T x={x + 14} y={y - 10} c={on ? cB : cD} o={on ? 1 : 0.6}>
                  TGT 0{k + 1}
                </T>
              </Pick>
            )
          })}
          <g style={{ transform: `translate(${tx}px, ${ty}px)`, transition: ease }} pointerEvents="none">
            <Lock r={17} />
            <g className="mc-spin">
              <circle r="28" fill="none" stroke={cB} strokeOpacity=".7" strokeDasharray="10 14" />
            </g>
          </g>
          <T x={12} y={392} s={13} o={0.5}>
            {`BRG ${String(TGT[open].a).padStart(3, "0")}° | RNG ${TGT[open].r}`}
          </T>
        </Scene>
      }
    >
      <Hud tag={`tgt 0${open + 1} | ${p.label} | ${p.when}`} k={open}>
        <div className={hT}>{p.title}</div>
        <p className={hP}>{p.text}</p>
        <p className="text-[11px] sm:text-xs text-[#e8957e]/85 mt-1">{p.where}</p>
      </Hud>
    </Stage>
  )
}

// ---------- Outreach: the SEDS network, with a camera feed
const NET = [
  { id: "hub", x: 250, y: 220, label: "SEDS PH", tag: "hub | founded apr 2021" },
  { id: "lead", x: 130, y: 120, label: "LEAD", tag: "node 01 | leadership" },
  { id: "partners", x: 420, y: 300, label: "PARTNERS", tag: "node 02 | partnerships" },
  { id: "programs", x: 110, y: 320, label: "PROGRAMS", tag: "node 03 | programs" },
]
const NET_TEXT: Record<string, { t: string; p: string }> = {
  hub: {
    t: "SEDS Philippines",
    p: "Founded the Philippines' first nationwide student space organization, encouraging hundreds of students across the Philippines to take up space in the space sector and creating opportunities for them.",
  },
  lead: { t: "Founder | Chairperson 2021 – 2024", p: "Led the organization as chairperson for three years before passing on the leadership to the next team." },
  partners: { t: "Partnerships", p: "Built partnerships with local and international space organizations." },
  programs: { t: "Programs and events", p: "Launched programs and events such as the Career and Space Talk and SEDSPH Upskill Groups." },
}
// small member nodes around each branch, for the network look
const NET_SAT: [number, number, number][] = [
  [1, 70, 70], [1, 190, 60], [1, 60, 170],
  [2, 500, 250], [2, 480, 360], [2, 380, 370], [2, 540, 320],
  [3, 50, 380], [3, 170, 380], [3, 40, 280],
]
function OutreachScreen() {
  const [sel, setSel] = useState("hub")
  const n = NET.find((x) => x.id === sel)!
  const txt = NET_TEXT[sel]
  const branchOn = (i: number) => sel === "hub" || NET[i].id === sel
  return (
    <Stage
      title="Community network"
      hint="Select a node to explore"
      scene={
        <Scene label="SEDS Philippines network">
          {NET_SAT.map(([b, x, y], i) => (
            <g key={i} opacity={branchOn(b) ? 1 : 0.25} style={{ transition: "opacity 0.35s" }}>
              <line x1={NET[b].x} y1={NET[b].y} x2={x} y2={y} stroke={cA} strokeOpacity=".5" />
              <circle cx={x} cy={y} r="3.5" fill={cA} className="mc-blink" style={{ animationDelay: `${i * 0.3}s` }} />
            </g>
          ))}
          {NET.slice(1).map((x, i) => (
            <line
              key={x.id}
              x1={NET[0].x}
              y1={NET[0].y}
              x2={x.x}
              y2={x.y}
              stroke={sel === x.id || sel === "hub" ? cB : cA}
              strokeWidth={sel === x.id ? 2.5 : 1.5}
              strokeOpacity={sel === x.id || sel === "hub" ? 0.8 : 0.3}
              strokeDasharray={sel === x.id ? undefined : "4 6"}
              className={sel === x.id ? "glow" : ""}
              style={{ transition: "all 0.35s" }}
            />
          ))}
          {NET.map((x, i) => {
            const on = x.id === sel
            return (
              <Pick key={x.id} on={on} label={x.label} onPick={() => setSel(x.id)}>
                <circle cx={x.x} cy={x.y} r="26" fill="transparent" className="hitring" stroke="transparent" />
                <circle cx={x.x} cy={x.y} r={i === 0 ? 13 : 9} fill={on ? cB : i === 0 ? cC : cA} className={on ? "glow" : ""} />
                {i === 0 && <circle cx={x.x} cy={x.y} r="24" fill="none" stroke={cB} className="mc-ping" />}
                <T x={x.x} y={x.y + (i === 0 ? 32 : 24)} a="middle" c={on ? cB : cD} o={on ? 1 : 0.65}>
                  {x.label}
                </T>
              </Pick>
            )
          })}
          <g style={{ transform: `translate(${n.x}px, ${n.y}px)`, transition: ease }} pointerEvents="none">
            <Lock r={sel === "hub" ? 22 : 17} />
          </g>
          {/* camera feed */}
          <g transform="translate(382 14)">
            <rect width="212" height="142" rx="6" fill="#0b0f2e" stroke={cA} strokeOpacity=".6" />
            <image href="/seds/seds-4.jpg" x="4" y="4" width="204" height="134" preserveAspectRatio="xMidYMid slice" opacity=".85" />
            <rect x="4" y="4" width="204" height="22" fill="#0b0f2e" opacity=".55" />
            <circle cx="15" cy="15" r="4" fill="#ff5a4e" className="mc-blink" />
            <T x={25} y={19} s={11} c="#fff" o={0.9}>
              CAM 01 | UPSKILL GROUPS
            </T>
          </g>
        </Scene>
      }
    >
      <Hud tag={n.tag} k={sel}>
        <div className={hT}>{txt.t}</div>
        <p className={hP}>{txt.p}</p>
        {sel === "hub" && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            <a href="https://www.instagram.com/seds.ph/" target="_blank" rel="noopener noreferrer" className={hudBtn}>
              <Instagram className="w-3.5 h-3.5" /> Instagram
            </a>
            <a href="https://www.linkedin.com/company/seds-philippines/" target="_blank" rel="noopener noreferrer" className={hudBtn}>
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>
        )}
      </Hud>
    </Stage>
  )
}

// ---------- Honours: a star system, one orbit per honour
const ORB = [
  [90, 34],
  [150, 56],
  [215, 80],
]
// orbit order, inner to outer: Angelo King, Magna Cum Laude, Gawad Tsanselor
const ORB_AWARD = [2, 1, 0]
function HonoursScreen() {
  const [sel, setSel] = useState(2)
  const a = awards[ORB_AWARD[sel]]
  return (
    <Stage
      flip
      title="Honours"
      hint="Select an orbit"
      scene={
        <Scene label="Honours orbits">
          {STARS_A.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.big ? 1.6 : 1} fill={cD} opacity=".35" className={st.blink ? "mc-blink" : ""} />
          ))}
          <g transform="translate(320 205) rotate(-16)">
            {ORB.map(([rx, ry], i) => {
              const on = sel === i
              return (
                <Pick key={i} on={on} label={awards[ORB_AWARD[i]].name} onPick={() => setSel(i)}>
                  <ellipse rx={rx} ry={ry} fill="none" stroke="transparent" strokeWidth="18" className="hitring" />
                  <ellipse
                    rx={rx}
                    ry={ry}
                    fill="none"
                    stroke={on ? cB : cA}
                    strokeWidth={on ? 2.5 : 1.2}
                    strokeOpacity={on ? 1 : 0.55}
                    strokeDasharray={on ? undefined : "3 6"}
                    className={on ? "glow" : ""}
                    style={{ transition: "all 0.35s" }}
                  />
                  <g>
                    <circle r={on ? 8 : 5} fill={on ? cB : cC} className={on ? "glow" : ""} />
                    {on && <circle r="16" fill="none" stroke={cB} className="mc-ping" />}
                    <animateMotion dur={`${10 + i * 6}s`} repeatCount="indefinite" path={`M${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0`} />
                  </g>
                </Pick>
              )
            })}
            <circle r="26" fill={cB} opacity=".18" />
            <path d="M0 -15 L4.5 -4.5 L15 -4.5 L6.5 3 L9.5 14 L0 7.5 L-9.5 14 L-6.5 3 L-15 -4.5 L-4.5 -4.5 Z" fill={cB} className="glow" transform="rotate(16)" />
          </g>
          {ORB.map(([rx], i) => (
            <T key={i} x={320 + rx * 0.96} y={205 - rx * 0.28 - 8} c={sel === i ? cB : cD} o={sel === i ? 1 : 0.55} s={14}>
              {`ORB 0${i + 1}`}
            </T>
          ))}
        </Scene>
      }
    >
      <Hud tag={`orb 0${sel + 1} | ${a.by}`} k={sel}>
        <div className={hT}>{a.name}</div>
        <p className={hP}>{a.text}</p>
      </Hud>
    </Stage>
  )
}

// ---------- Shop: products on the launch pad, with a countdown
const SHOP_D = "M300 330 C 305 230, 360 120, 560 40"
function ShopScreen() {
  // pad -> countdown -> flight -> done; the rocket is moved frame by frame along the trajectory path
  const [phase, setPhase] = useState<"pad" | "count" | "flight" | "done">("pad")
  const [count, setCount] = useState(3)
  const [pos, setPos] = useState({ x: 300, y: 330, a: 0 })
  const path = useRef<SVGPathElement>(null)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  useEffect(() => {
    if (phase !== "count") return
    if (count > 0) {
      const t = window.setTimeout(() => setCount(count - 1), 700)
      return () => window.clearTimeout(t)
    }
    // liftoff
    setPhase("flight")
    const el = path.current
    if (!el) return
    const L = el.getTotalLength()
    const t0 = performance.now()
    let lastA = 0
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 3600)
      const d = p * p * L // speeds up as it climbs
      const a = el.getPointAtLength(d)
      const b = el.getPointAtLength(Math.min(L, d + 2))
      if (d < L - 1) lastA = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90
      const ang = lastA
      setPos({ x: a.x, y: a.y, a: ang })
      if (p < 1) raf.current = requestAnimationFrame(step)
      else setPhase("done")
    }
    raf.current = requestAnimationFrame(step)
  }, [phase, count])
  const launch = () => {
    if (phase === "count" || phase === "flight") return
    cancelAnimationFrame(raf.current)
    setPos({ x: 300, y: 330, a: 0 })
    setCount(3)
    setPhase("count")
  }
  const flying = phase === "flight" || phase === "done"
  return (
    <Stage
      title="Launch pad"
      hint="Press launch"
      scene={
        <Scene label="Launch pad">
          <path ref={path} d={SHOP_D} fill="none" stroke={flying ? cB : cA} strokeWidth="1.5" strokeDasharray="5 7" opacity={flying ? 0.9 : 0.45} style={{ transition: "all 0.3s" }} />
          {/* tower */}
          <g stroke={cA} strokeOpacity=".7" fill="none">
            <path d="M240 340 V170 M262 340 V170 M240 170 H262" />
            {[190, 220, 250, 280, 310].map((y) => (
              <path key={y} d={`M240 ${y} L262 ${y + 30} M262 ${y} L240 ${y + 30}`} strokeOpacity=".35" />
            ))}
            <path d="M262 230 H285 M262 290 H285" />
          </g>
          {[170, 250].map((y, i) => (
            <circle key={y} cx="251" cy={y - 6} r="3" fill="#ff5a4e" className="mc-blink" style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
          {/* pad and ground */}
          <path d="M150 342 H460" stroke={cA} strokeOpacity=".6" />
          <path d="M270 342 L282 330 H318 L330 342" fill="none" stroke={cC} strokeWidth="2" />
          {phase === "flight" && pos.y > 300 && <ellipse cx="300" cy="336" rx="34" ry="8" fill={cB} opacity=".35" className="mc-blink" />}
          {/* rocket: drawn pointing up, rotated to follow the path */}
          <g transform={`translate(${pos.x} ${pos.y}) rotate(${pos.a})`}>
            <path d="M0 -34 C 7 -24 8 -10 8 0 L-8 0 C -8 -10 -7 -24 0 -34 Z" fill={cD} opacity=".9" />
            <path d="M-8 -6 L-14 4 L-8 2 Z M8 -6 L14 4 L8 2 Z" fill={cC} />
            <circle cy="-18" r="3" fill={cB} />
            {(phase === "count" || phase === "flight") && <path d="M-5 2 L0 20 L5 2 Z" fill={cB} className="mc-blink glow" />}
          </g>
          {/* countdown readout */}
          <g transform="translate(390 170)">
            <rect width="190" height="76" rx="6" fill="#0b0f2e" fillOpacity=".7" stroke={cA} strokeOpacity=".5" />
            <T x={12} y={22} s={13} o={0.55}>
              COUNTDOWN
            </T>
            <T x={12} y={60} s={30} c={cB} o={1}>
              {flying ? "LIFTOFF" : `T-00:0${count}`}
            </T>
          </g>
          {[0, 1, 2, 3].map((i) => (
            <T key={i} x={590} y={330 - i * 90} a="end" s={13} o={0.4}>
              {`${i * 25} KM`}
            </T>
          ))}
        </Scene>
      }
    >
      <Hud tag={flying ? "payload | digital downloads" : "status | on the pad"} k={flying ? "up" : "pad"}>
        <div className={hT}>Digital downloads</div>
        <p className={hP}>Templates, planners and guides I've made. The first products are on the launch pad.</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button onClick={launch} disabled={phase === "count" || phase === "flight"} className={`${hudBtn} disabled:opacity-60`}>
            {phase === "done" ? "Launch again" : phase === "count" ? `T-${count}` : phase === "flight" ? "In flight" : "Launch"}
          </button>
          <a href="/shop" className={hudGo}>
            Visit the shop <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </Hud>
    </Stage>
  )
}

// ---------- Tools: an object tracker; the comet is Cash Comet, the planet close to the Sun is the sky calendar
const TOOLS = [
  { code: "CC-01", tab: "Cash Comet", tag: "cc-01 | free tool", t: "Cash Comet budget planner", p: "Plan every pay, see when your savings goals are done, then project your investments. Your numbers stay on your device.", href: "/tools/cash-comet", cta: "Open Cash Comet" },
  { code: "SKY-27", tab: "Sky Calendar", tag: "sky-27 | free tool", t: "2027 Sky Calendar", p: "Pick your country to see which meteor showers, eclipses and planets are visible from there, and the best times to look.", href: "/tools/sky-calendar", cta: "Open the calendar" },
]
const COMET_ORB = { cx: 360, cy: 205, rx: 205, ry: 115, rot: (-14 * Math.PI) / 180 }
const SUN = [305, 220]
function ToolsScreen() {
  const [sel, setSel] = useState(0)
  const tool = TOOLS[sel]
  const [th, setTh] = useState(0.6)
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const step = (now: number) => {
      setTh(0.6 + ((now - t0) / 26000) * Math.PI * 2)
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])
  const ex = COMET_ORB.rx * Math.cos(th), ey = COMET_ORB.ry * Math.sin(th)
  const cx = COMET_ORB.cx + ex * Math.cos(COMET_ORB.rot) - ey * Math.sin(COMET_ORB.rot)
  const cy = COMET_ORB.cy + ex * Math.sin(COMET_ORB.rot) + ey * Math.cos(COMET_ORB.rot)
  const tail = (Math.atan2(cy - SUN[1], cx - SUN[0]) * 180) / Math.PI
  // Three laps for each lap of the comet, on a small circle round the Sun
  const px = SUN[0] + 66 * Math.cos(th * 3 + 2), py = SUN[1] + 66 * Math.sin(th * 3 + 2)
  return (
    <Stage
      title="Object tracker"
      hint="Select an object to track it"
      scene={
        <Scene label="Object tracker">
          {STARS_B.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.big ? 1.6 : 1} fill={cD} opacity=".35" className={st.blink ? "mc-blink" : ""} />
          ))}
          <ellipse cx="360" cy="205" rx="205" ry="115" fill="none" stroke={cA} strokeOpacity=".45" strokeDasharray="3 7" transform="rotate(-14 360 205)" />
          <circle cx={SUN[0]} cy={SUN[1]} r="14" fill={cB} opacity=".25" />
          <circle cx={SUN[0]} cy={SUN[1]} r="6" fill={cB} />
          <T x={305} y={250} a="middle" s={13} o={0.5}>
            SUN
          </T>
          <circle cx={SUN[0]} cy={SUN[1]} r="66" fill="none" stroke={cA} strokeOpacity=".45" strokeDasharray="3 7" />
          {/* grid of the tracking window */}
          {[1, 2, 3].map((i) => (
            <line key={i} x1={i * 150} y1="0" x2={i * 150} y2="400" stroke={cA} strokeOpacity=".12" />
          ))}
          {[1, 2].map((i) => (
            <line key={i} x1="0" y1={i * 133} x2="600" y2={i * 133} stroke={cA} strokeOpacity=".12" />
          ))}
          <Pick on={sel === 0} label="Cash Comet" onPick={() => setSel(0)}>
            <g transform={`translate(${cx} ${cy})`}>
              <g transform={`rotate(${tail})`}>
                <path d="M0 0 L70 0" stroke={cB} strokeWidth="8" strokeLinecap="round" opacity=".2" />
                <path d="M0 0 L44 0" stroke={cB} strokeWidth="5" strokeLinecap="round" opacity=".4" />
              </g>
              <circle r="28" fill="transparent" className="hitring" stroke="transparent" />
              <circle r="8" fill={cB} className="glow" />
              {sel === 0 && <Lock r={20} />}
              {sel === 0 && <circle r="26" fill="none" stroke={cB} className="mc-ping" />}
              <T x={22} y={-22} c={sel === 0 ? cB : cD} o={sel === 0 ? 1 : 0.7}>
                CC-01
              </T>
            </g>
          </Pick>
          <Pick on={sel === 1} label="2027 Sky Calendar" onPick={() => setSel(1)}>
            <g transform={`translate(${px} ${py})`}>
              <circle r="28" fill="transparent" className="hitring" stroke="transparent" />
              <circle r="8" fill={sel === 1 ? cB : cC} className={sel === 1 ? "glow" : ""} />
              <ellipse rx="15" ry="4.5" fill="none" stroke={sel === 1 ? cB : cC} strokeWidth="1.5" transform="rotate(-20)" />
              {sel === 1 && <Lock r={20} />}
              {sel === 1 && <circle r="26" fill="none" stroke={cB} className="mc-ping" />}
              <T x={22} y={-18} c={sel === 1 ? cB : cD} o={sel === 1 ? 1 : 0.7}>
                SKY-27
              </T>
            </g>
          </Pick>
          <T x={12} y={392} s={13} o={0.5}>
            {`TRACKING ${tool.code} | LOCK OK`}
          </T>
        </Scene>
      }
    >
      <Hud tag={tool.tag} k={sel}>
        <div className="mb-2 flex flex-wrap gap-1.5" role="group" aria-label="Choose a tool">
          {TOOLS.map((x, i) => (
            <button key={x.code} onClick={() => setSel(i)} aria-pressed={i === sel} className={`${hudBtn} ${i === sel ? "!ring-[#f2b64a] !text-[#f2b64a]" : ""}`}>
              {x.tab}
            </button>
          ))}
        </div>
        <div className={hT}>{tool.t}</div>
        <p className={hP}>{tool.p}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <a href={tool.href} className={hudGo}>
            {tool.cta} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href="/tools" className={hudBtn}>
            All tools
          </a>
        </div>
      </Hud>
    </Stage>
  )
}

// ---------- Comms: a ground antenna and one satellite per channel
const SATS = [
  { x: 470, y: 70, label: "LINKEDIN", tag: "sat 01 | linkedin", t: "Message me on LinkedIn", p: "The quickest way to reach me about the space industry, research or space education.", href: LINKEDIN, cta: "Open LinkedIn", ext: true },
  { x: 250, y: 50, label: "EMAIL", tag: "sat 02 | email", t: "Email me", p: "Prefer email? Send a note and I'll get back to you.", href: "mailto:lovelyandeo4@gmail.com", cta: "Write an email", ext: false },
  { x: 540, y: 220, label: "INSTAGRAM", tag: "sat 03 | instagram", t: "Instagram", p: "Everyday life, travel and the occasional space museum.", href: INSTAGRAM, cta: "Open Instagram", ext: true },
]
const ANT = [330, 330]
function CommsScreen() {
  const [sel, setSel] = useState(0)
  const s = SATS[sel]
  return (
    <Stage
      title="Comms"
      hint="Pick a satellite to open a channel"
      scene={
        <Scene label="Comms channels">
          <path d="M140 372 H560" stroke={cA} strokeOpacity=".5" />
          {SATS.map((x, i) => {
            const on = i === sel
            return (
              <g key={i}>
                <line x1={ANT[0]} y1={ANT[1] - 26} x2={x.x} y2={x.y} stroke={on ? cB : cA} strokeWidth={on ? 2.5 : 1} strokeOpacity={on ? 0.9 : 0.3} strokeDasharray="5 7" className={on ? "mc-dash glow" : ""} style={{ transition: "all 0.3s" }} />
                <Pick on={on} label={x.label} onPick={() => setSel(i)}>
                  <circle cx={x.x} cy={x.y} r="30" fill="transparent" className="hitring" stroke="transparent" />
                  <g transform={`translate(${x.x} ${x.y})`}>
                    <rect x="-8" y="-8" width="16" height="16" rx="2" fill={on ? cB : cC} className={on ? "glow" : ""} />
                    <rect x="-38" y="-5" width="26" height="10" fill="none" stroke={cA} />
                    <rect x="12" y="-5" width="26" height="10" fill="none" stroke={cA} />
                    <path d="M-38 0 H-12 M12 0 H38" stroke={cA} strokeOpacity=".5" />
                    {on && <Lock r={22} />}
                    <T x={0} y={34} a="middle" c={on ? cB : cD} o={on ? 1 : 0.6}>
                      {x.label}
                    </T>
                  </g>
                </Pick>
              </g>
            )
          })}
          {/* dish */}
          <g transform={`translate(${ANT[0]} ${ANT[1]})`}>
            <path d="M-12 42 L0 6 L12 42 M-7 28 H7" fill="none" stroke={cA} strokeWidth="2" />
            <path d="M-26 -10 A30 30 0 0 0 26 -10 Z" fill={cA} opacity=".2" stroke={cA} transform="rotate(-25)" />
            <line x1="0" y1="0" x2="10" y2="-26" stroke={cA} strokeWidth="2" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cy="-20" r="26" fill="none" stroke={cB} strokeWidth="2" className="mc-wave" style={{ animationDelay: `${i * 0.9}s` }} />
            ))}
          </g>
          <T x={12} y={392} s={13} o={0.5}>
            {`UPLINK ${s.label} | SIGNAL LOCKED`}
          </T>
        </Scene>
      }
    >
      <Hud tag={s.tag} k={sel}>
        <div className={hT}>{s.t}</div>
        <p className={hP}>{s.p}</p>
        <div className="mt-2">
          <a href={s.href} {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={hudGo}>
            {sel === 0 ? <Linkedin className="w-3.5 h-3.5" /> : sel === 1 ? <Mail className="w-3.5 h-3.5" /> : <Instagram className="w-3.5 h-3.5" />} {s.cta}
          </a>
        </div>
      </Hud>
    </Stage>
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

  // Menu links (#now, #research...) open the whole system and scroll to that section
  useEffect(() => {
    const ids = ["now", "research", "outreach", "recognition", "contact"]
    const apply = () => {
      const id = window.location.hash.slice(1)
      if (!ids.includes(id)) return
      setWhole(true)
      history.replaceState(null, "", window.location.pathname)
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80)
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
        <div className="max-w-[1240px] mx-auto relative">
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
              I'm a Strategy Analyst at Resonance, working on Space Insider. I analyze the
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
            <h3 className="font-display text-xl sm:text-3xl text-[#f6f1ea] mb-3">Cash Comet and the 2027 Sky Calendar</h3>
            <p className="text-[#c9cdea] leading-relaxed mb-6 flex-1">
              A budget planner that shows when your savings goals are done, with your numbers kept on your device. And a
              calendar of the meteor showers, eclipses and planets you can see from your country.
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
          <p className="font-display italic text-sm">Towards cosmic pursuits</p>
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
