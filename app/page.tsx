"use client"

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

// ---- Desk screens: compact versions of each section, flashed onto the main screen
const sT = "font-display text-xl sm:text-3xl text-[#f6f1ea] leading-tight mb-2"
const sP = "text-[13px] sm:text-sm text-[#f6f1ea]/70 leading-relaxed"
const sBtn =
  "inline-flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-full ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] transition-colors"
const sGo =
  "inline-flex items-center gap-1.5 text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] transition-colors"

function NowScreen() {
  const [sel, setSel] = useState(milestones.length - 1)
  const m = milestones[sel]
  return (
    <div>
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
      <div className="relative mt-2.5">
        <span
          className="absolute -top-[7px] w-3 h-3 rotate-45 bg-[#25202c] border-l border-t border-[#c78b22]/60 transition-[left] duration-300"
          style={{ left: `calc(${(sel + 0.5) * 25}% - 6px)` }}
          aria-hidden="true"
        />
        <div key={sel} className="rounded-xl bg-[#25202c] ring-1 ring-[#c78b22]/60 px-3.5 py-2.5 animate-[fadeUp_0.3s_ease-out]">
          <div className="text-[13px] sm:text-sm text-[#f2b64a] font-medium leading-snug">{m.title}</div>
          <p className="text-xs sm:text-[13px] text-[#f6f1ea]/75 leading-relaxed mt-0.5 max-w-2xl">{m.text}</p>
        </div>
      </div>
    </div>
  )
}

function ResearchScreen() {
  const [open, setOpen] = useState(0)
  return (
    <div>
      <h2 className={sT}>Research</h2>
      <ul className="space-y-1.5">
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
                {p.label} | {p.when}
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
  )
}

function OutreachScreen() {
  return (
    <div className="grid sm:grid-cols-[minmax(0,1fr)_200px] gap-4 items-start">
      <div>
        <h2 className={sT}>SEDS Philippines</h2>
        <div className="font-mono-x text-[10px] sm:text-[11px] text-[#e8957e]/80 -mt-1 mb-2">Founder | Chairperson 2021 – 2024</div>
        <p className={sP}>
          Founded the Philippines' first nationwide student space organization, encouraging hundreds of students across the
          Philippines to take up space in the space sector and creating opportunities for them.
        </p>
        <ul className="mt-3 space-y-1.5">
          {[
            "Led the organization as chairperson for three years",
            "Built partnerships with local and international space organizations",
            "Launched the Career and Space Talk and SEDSPH Upskill Groups",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2 text-[13px] sm:text-sm text-[#f6f1ea]/85">
              <Sparkle className="w-3.5 h-3.5 text-[#f2b64a] mt-0.5 shrink-0" />
              <span>{t}</span>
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
  )
}

function HonoursScreen() {
  return (
    <div>
      <h2 className={sT}>Honours and awards</h2>
      <ul className="space-y-2.5">
        {awards.map((a) => (
          <li key={a.name} className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-[#c78b22]/25 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#f2b64a]" />
            </span>
            <span>
              <span className="block text-sm sm:text-base text-[#f6f1ea] leading-snug">{a.name}</span>
              <span className="block font-mono-x text-[10px] sm:text-[11px] text-[#e8957e]/80 mt-0.5">{a.by}</span>
              <span className={`block ${sP} mt-0.5`}>{a.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const deskScreens: Screens = {
  now: { label: "now", node: <NowScreen /> },
  research: { label: "research", node: <ResearchScreen /> },
  outreach: { label: "outreach", node: <OutreachScreen /> },
  recognition: { label: "honours", node: <HonoursScreen /> },
  shop: {
    label: "shop",
    node: (
      <div>
        <h2 className={sT}>Digital downloads</h2>
        <p className={`${sP} max-w-xl`}>Templates, planners and guides I've made. The first products are on the launch pad.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/shop" className={sGo}>
            Visit the shop <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    ),
  },
  tools: {
    label: "tools",
    node: (
      <div>
        <h2 className={sT}>Cash Comet budget planner</h2>
        <p className={`${sP} max-w-xl`}>
          Plan every pay, see when your savings goals are done, then project your investments. It runs in your browser, so your
          numbers stay on your device.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/tools/cash-comet" className={sGo}>
            Open Cash Comet <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href="/tools" className={sBtn}>
            All tools
          </a>
        </div>
      </div>
    ),
  },
  contact: {
    label: "comms",
    node: (
      <div>
        <h2 className={sT}>Let's connect</h2>
        <p className={`${sP} max-w-xl`}>
          Want to talk about the space industry, research, or space education? I'd love to hear from you.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={sGo}>
            <Linkedin className="w-3.5 h-3.5" /> Message me on LinkedIn
          </a>
          <a href="mailto:lovelyandeo4@gmail.com" className={sBtn}>
            <Mail className="w-3.5 h-3.5" /> Email me
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={sBtn}>
            <Instagram className="w-3.5 h-3.5" /> Instagram
          </a>
        </div>
      </div>
    ),
  },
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
