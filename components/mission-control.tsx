"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { ChevronLeft, Instagram, Linkedin, MapPin } from "lucide-react"
import { Led, Screw } from "@/components/console"

// A playful mission control desk. Each control flashes its section onto the main screen.
// With the whole system shown, controls scroll to the section instead (the original behaviour).

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

function go(target: string) {
  window.setTimeout(() => {
    if (target.startsWith("/")) window.location.href = target
    else {
      const el = document.querySelector(target)
      if (!el) return
      el.scrollIntoView({ behavior: "smooth" })
      // Light up the border of the section you picked
      const box = (el.firstElementChild as HTMLElement | null) ?? (el as HTMLElement)
      document.querySelectorAll(".panel-lit").forEach((b) => b.classList.remove("panel-lit"))
      void box.offsetWidth
      box.classList.add("panel-lit")
      window.setTimeout(() => box.classList.remove("panel-lit"), 3200)
    }
  }, 450)
}

function Toggle({ label, section, on, onFlip }: { label: string; section?: string; on: boolean; onFlip: () => void }) {
  return (
    <button
      onClick={onFlip}
      className="group flex flex-col items-center gap-2 focus-visible:outline-[#f2b64a]"
      aria-label={`Go to ${section ?? label}`}
    >
      <Led on={on} />
      <span className="relative w-8 h-14 sm:w-9 sm:h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] shadow-inner">
        <span
          className={`absolute left-1 right-1 h-6 sm:h-7 rounded-full bg-[#f6f1ea] knob shadow-[0_2px_0_#c9c0b2] transition-all duration-300 ${
            on ? "top-[calc(100%-1.75rem)] sm:top-[calc(100%-2rem)]" : "top-1"
          } group-hover:bg-white`}
        />
      </span>
      <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">{label}</span>
    </button>
  )
}

// Ground tracks for the screen backdrop: sine waves like a satellite's path over a flat map
function track(amp: number, phase: number, mid = 280, w = 1000) {
  const pts: string[] = []
  for (let x = 0; x <= w; x += 20) {
    const y = mid + amp * Math.sin((x / w) * Math.PI * 2 * 1.5 + phase)
    pts.push(`${x},${y.toFixed(1)}`)
  }
  return "M" + pts.join(" L")
}
const TRACKS = [
  { d: track(150, 0), c: "#9aa6ff", o: 0.55, dash: "" },
  { d: track(150, 1.3), c: "#9aa6ff", o: 0.28, dash: "4 6" },
  { d: track(100, 2.6, 300), c: "#e8957e", o: 0.35, dash: "2 6" },
]

function Backdrop() {
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mc-earth" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#1b2260" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9aa6ff" stopOpacity="0.35" />
        </radialGradient>
        <linearGradient id="mc-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f2b64a" stopOpacity="0" />
          <stop offset="100%" stopColor="#f2b64a" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* map frame: equator and meridians */}
      <g stroke="#9aa6ff" strokeOpacity="0.18" strokeWidth="1">
        <line x1="0" y1="280" x2="1000" y2="280" strokeDasharray="1 5" />
        {[125, 250, 375, 500, 625, 750, 875].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="560" strokeDasharray="1 7" />
        ))}
      </g>

      {/* ground tracks */}
      {TRACKS.map((t, i) => (
        <path key={i} id={`mc-trk-${i}`} d={t.d} fill="none" stroke={t.c} strokeOpacity={t.o} strokeWidth="1.5" strokeDasharray={t.dash || undefined} />
      ))}
      {/* satellite on the main track */}
      <g>
        <circle r="9" fill="#f2b64a" opacity="0.18" />
        <circle r="3.5" fill="#f2b64a" />
        <animateMotion dur="26s" repeatCount="indefinite" rotate="auto">
          <mpath href="#mc-trk-0" />
        </animateMotion>
      </g>
      <g>
        <circle r="2.5" fill="#e8957e" />
        <animateMotion dur="34s" repeatCount="indefinite">
          <mpath href="#mc-trk-2" />
        </animateMotion>
      </g>

      {/* ground station */}
      <g transform="translate(470 470)" opacity="0.7" className="hidden sm:block">
        <path d="M-6 6 L0 -6 L6 6 Z" fill="none" stroke="#e8957e" strokeWidth="1.5" />
        <circle r="16" fill="none" stroke="#e8957e" strokeOpacity="0.4" strokeDasharray="2 4" />
      </g>

      {/* radar, top right */}
      <g transform="translate(880 140)">
        {[22, 44, 66].map((r) => (
          <circle key={r} r={r} fill="none" stroke="#9aa6ff" strokeOpacity="0.25" />
        ))}
        <line x1="-70" y1="0" x2="70" y2="0" stroke="#9aa6ff" strokeOpacity="0.2" />
        <line x1="0" y1="-70" x2="0" y2="70" stroke="#9aa6ff" strokeOpacity="0.2" />
        <g>
          <path d="M0 0 L66 0 A66 66 0 0 0 46.7 -46.7 Z" fill="url(#mc-sweep)" />
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" />
        </g>
        <circle cx="30" cy="-22" r="2.5" fill="#f2b64a" />
        <circle cx="-38" cy="18" r="2" fill="#e8957e" />
      </g>

      {/* earth limb and orbit, bottom right */}
      <g>
        <circle cx="940" cy="660" r="190" fill="url(#mc-earth)" stroke="#9aa6ff" strokeOpacity="0.5" />
        <ellipse cx="940" cy="660" rx="270" ry="115" fill="none" stroke="#f2b64a" strokeOpacity="0.45" strokeDasharray="3 5" />
        <path d="M720 520 Q 600 400 700 280" fill="none" stroke="#e8957e" strokeOpacity="0.45" strokeDasharray="6 6" />
        <g>
          <circle r="3" fill="#f6f1ea" />
          <animateMotion dur="14s" repeatCount="indefinite" path="M1210 660 A270 115 0 1 0 670 660 A270 115 0 1 0 1210 660" />
        </g>
      </g>

      {/* corner brackets */}
      <g stroke="#9aa6ff" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
        <path d="M14 34 V14 H34" />
        <path d="M966 546 H986 V526" />
      </g>
    </svg>
  )
}

// Scene art for each screen, anchored bottom right so it shows on phones too
const A = { stroke: "var(--art-a)" }
const G = { stroke: "var(--art-b)" }
const C = { stroke: "var(--art-c)" }
const FA = { fill: "var(--art-a)" }
const FG = { fill: "var(--art-b)" }
const FC = { fill: "var(--art-c)" }

function ScreenArt({ view }: { view: string }) {
  let g: ReactNode = null
  if (view === "now") {
    // a rising trajectory with a marker for each milestone
    const d = "M560 560 C 700 545, 860 470, 975 120"
    g = (
      <>
        <path id="art-now" d={d} fill="none" style={A} strokeWidth="2" className="mc-draw" />
        <path d="M600 560 C 740 548, 890 480, 1000 190" fill="none" style={A} strokeOpacity=".35" strokeDasharray="3 7" />
        {[
          [655, 549],
          [795, 506],
          [905, 400],
          [962, 190],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 3 ? 7 : 5} style={i === 3 ? FG : FC} />
            {i === 3 && <circle cx={x} cy={y} r="16" fill="none" style={G} className="mc-ping" />}
            <line x1={x} y1={y} x2={x - 26} y2={y} style={A} strokeOpacity=".5" />
          </g>
        ))}
      </>
    )
  } else if (view === "research") {
    // target reticle locking on
    g = (
      <g transform="translate(850 400)">
        {[40, 80, 125].map((r, i) => (
          <circle key={r} r={r} fill="none" style={A} strokeOpacity={0.7 - i * 0.18} strokeDasharray={i === 2 ? "4 8" : undefined} />
        ))}
        <g className="mc-spin">
          <circle r="100" fill="none" style={G} strokeOpacity=".7" strokeDasharray="30 50" strokeWidth="2" />
        </g>
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="0" y1="-150" x2="0" y2="-132" style={A} strokeWidth="2" transform={`rotate(${a})`} />
        ))}
        <line x1="-160" y1="0" x2="160" y2="0" style={A} strokeOpacity=".3" />
        <line x1="0" y1="-160" x2="0" y2="160" style={A} strokeOpacity=".3" />
        <g style={C} strokeWidth="2" fill="none">
          <path d="M-22 -10 V-22 H-10 M10 -22 H22 V-10 M22 10 V22 H10 M-10 22 H-22 V10" />
        </g>
        <circle r="4" style={FG} className="mc-blink" />
      </g>
    )
  } else if (view === "outreach") {
    // a growing network of people
    const n = [
      [700, 470], [780, 400], [870, 450], [940, 360], [820, 300], [930, 250], [760, 520], [890, 530], [980, 460],
    ]
    const e = [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [3, 5], [0, 6], [6, 7], [2, 7], [7, 8], [3, 8], [2, 4]]
    g = (
      <>
        {e.map(([a, b], i) => (
          <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} style={A} strokeOpacity=".45" className="mc-draw" />
        ))}
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 8 : 4.5} style={i === 2 ? FG : i % 3 ? FA : FC} className={i === 2 ? "mc-blink" : undefined} />
        ))}
        <circle cx="870" cy="450" r="22" fill="none" style={G} className="mc-ping" />
      </>
    )
  } else if (view === "recognition") {
    // three orbits around a star, one per honour
    g = (
      <g transform="translate(860 410)">
        {[
          [70, 26, -18],
          [115, 42, -18],
          [160, 58, -18],
        ].map(([rx, ry, rot], i) => (
          <g key={i} transform={`rotate(${rot})`}>
            <ellipse rx={rx} ry={ry} fill="none" style={i === 1 ? G : A} strokeOpacity=".6" strokeDasharray={i === 2 ? "3 6" : undefined} />
            <circle r="4.5" style={i === 1 ? FC : FG}>
              <animateMotion dur={`${9 + i * 5}s`} repeatCount="indefinite" path={`M${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0`} />
            </circle>
          </g>
        ))}
        <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" style={FG} />
      </g>
    )
  } else if (view === "shop") {
    // launch pad and ascent trajectory
    const d = "M760 540 C 770 420, 830 290, 990 170"
    g = (
      <>
        <path id="art-shop" d={d} fill="none" style={G} strokeWidth="2" strokeDasharray="6 7" />
        {[480, 420, 360, 300, 240].map((y) => (
          <g key={y}>
            <line x1="700" y1={y} x2="712" y2={y} style={A} />
          </g>
        ))}
        <line x1="706" y1="230" x2="706" y2="540" style={A} strokeOpacity=".4" />
        <path d="M735 540 H785 M745 540 L760 515 L775 540" fill="none" style={C} strokeWidth="2" />
        <g>
          <path d="M0 -9 L5 6 L0 3 L-5 6 Z" style={FG} />
          <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#art-shop" />
          </animateMotion>
        </g>
      </>
    )
  } else if (view === "tools") {
    // a comet streaking across
    g = (
      <>
        <defs>
          <linearGradient id="art-tail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--art-b)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--art-b)" stopOpacity=".8" />
          </linearGradient>
        </defs>
        <path d="M640 540 Q 820 470 930 300" fill="none" stroke="url(#art-tail)" strokeWidth="10" strokeLinecap="round" className="mc-draw" />
        <path d="M670 555 Q 840 480 935 320" fill="none" style={A} strokeOpacity=".35" strokeDasharray="2 8" />
        <circle cx="932" cy="298" r="11" style={FG} />
        <circle cx="932" cy="298" r="26" fill="none" style={G} className="mc-ping" />
        {[
          [980, 220], [870, 230], [990, 400], [800, 380],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" style={FA} className="mc-blink" />
        ))}
      </>
    )
  } else if (view === "contact") {
    // ground antenna sending waves up to a satellite
    g = (
      <>
        <g transform="translate(880 490)">
          <path d="M-14 30 L0 0 L14 30 M-8 18 H8" fill="none" style={A} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <circle key={i} r="30" fill="none" strokeWidth="2" className="mc-wave" style={{ ...G, animationDelay: `${i * 0.9}s` }} />
          ))}
        </g>
        <path d="M880 470 L975 120" style={C} strokeOpacity=".6" strokeDasharray="4 7" className="mc-dash" />
        <g transform="translate(975 110)">
          <rect x="-6" y="-6" width="12" height="12" style={FG} />
          <rect x="-30" y="-3" width="20" height="6" style={FA} />
          <rect x="10" y="-3" width="20" height="6" style={FA} />
        </g>
      </>
    )
  }
  if (!g) return null
  return (
    <svg
      key={view}
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMaxYMax slice"
      className="mc-art absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {g}
    </svg>
  )
}

export type Screens = Record<string, { label: string; node: ReactNode }>

export default function MissionControl({
  view = "home",
  onView = () => {},
  screens = {},
  whole = true,
}: {
  view?: string
  onView?: (k: string) => void
  screens?: Screens
  whole?: boolean
}) {
  const [active, setActive] = useState<string | null>(null)
  const flashes = useRef(0)
  const scrRef = useRef<HTMLDivElement>(null)
  const lastView = useRef(view)
  if (lastView.current !== view) {
    flashes.current += 1
    lastView.current = view
  }
  const [dial, setDial] = useState(-45)
  const [pressed, setPressed] = useState<string | null>(null)
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19))
    tick()
    const t = window.setInterval(tick, 1000)
    return () => window.clearInterval(t)
  }, [])

  const show = (key: string) => {
    onView(view === key ? "home" : key)
    // On phones the controls sit under the screen: bring the screen back into view if it scrolled off
    const el = scrRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  const flip = (key: string, target: string) => {
    if (!whole && screens[key]) return show(key)
    setActive(key)
    go(target)
  }
  const press = (key: string, target: string) => {
    setPressed(key)
    window.setTimeout(() => setPressed(null), 300)
    if (!whole && screens[key]) return show(key)
    go(target)
  }
  const isOn = (key: string) => (whole ? active === key : view === key)
  const scr = view !== "home" ? screens[view] : undefined
  const keys = Object.keys(screens)

  return (
    <div className="relative rounded-[28px] bg-[#141a4d] p-3 sm:p-6 lg:p-7 metal ring-1 ring-[#2a3170]">
      <Screw className="left-3 top-3" />
      <Screw className="right-3 top-3" />
      <Screw className="left-3 bottom-3" />
      <Screw className="right-3 bottom-3" />

      {/* Panel label */}
      <div className="flex items-center justify-between px-5 sm:px-4 mb-4 font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#8f97cf]">
        <span>LA-01 | mission control</span>
        <span className="hidden sm:flex items-center gap-2">
          <Led on blink /> systems nominal
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[170px_minmax(0,1fr)_190px] gap-4 lg:gap-5">
        {/* Main screen */}
        <div ref={scrRef} className="order-1 lg:order-2 scroll-mt-3 relative rounded-2xl bg-[#0b0f2e] ring-[6px] ring-[#222a68] overflow-hidden glass mc-screen">
          <div
            className="mc-grid absolute inset-0 opacity-[0.25] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(125,140,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(125,140,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
            aria-hidden="true"
          />
          <Backdrop />
          <div className="relative h-full min-h-[380px] sm:min-h-[400px] flex flex-col">
          {scr && <span className="mc-dim absolute inset-0 pointer-events-none" aria-hidden="true" />}
          <ScreenArt view={scr ? view : ""} />
          {flashes.current > 0 && (
            <span key={`f${flashes.current}`} className="crt-flash absolute inset-0 z-20 bg-[#f6f1ea] pointer-events-none" aria-hidden="true" />
          )}
          <div className="relative flex items-center justify-between px-5 sm:px-6 pt-4 font-mono-x text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8f97cf]">
            <span>
              {scr ? (
                <>
                  ch {String(keys.indexOf(view) + 1).padStart(2, "0")} | <span className="text-[#f2b64a]">{scr.label}</span>
                </>
              ) : (
                "trk | ground track"
              )}
            </span>
            {scr ? (
              <button
                onClick={() => onView("home")}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] normal-case tracking-normal"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Home screen
              </button>
            ) : (
              <span className="hidden sm:inline">orbit 03 | leo</span>
            )}
          </div>
          <div key={view} className={`relative flex-1 crt-on ${scr ? "px-5 sm:px-8 py-4 sm:py-5" : "grid sm:grid-cols-[auto_minmax(0,1fr)] gap-6 items-center px-6 sm:px-8 py-5 sm:py-6"}`}>
            {scr ? scr.node : (<>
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
            <div className="relative text-center sm:text-left">
              <span className="mc-halo absolute -inset-x-6 -inset-y-5 rounded-[40px] bg-[#0b0f2e]/85 blur-xl -z-0" aria-hidden="true" />
              <div className="relative">
              <div className="font-mono-x text-xs text-[#e8957e] mb-3">incoming transmission</div>
              <h1 className="font-display text-4xl sm:text-6xl leading-[1.02] text-[#f6f1ea] mb-3">
                Hi, I'm <span className="italic text-[#9aa6ff]">Lovely</span>
              </h1>
              <p className="flex items-center justify-center sm:justify-start gap-1.5 text-sm text-[#8f97cf] mb-4">
                <MapPin className="w-4 h-4 text-[#e8957e]" /> Montreal, Canada
              </p>
              <p className="text-[#c9cdea] leading-relaxed max-w-lg mx-auto sm:mx-0">
                I track where the space industry is heading. On the side, I like to create systems that make everyday life better.
              </p>
              </div>
            </div>
            </>)}
          </div>
          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-1 px-5 sm:px-6 pb-4 font-mono-x text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#8f97cf]">
            <span>alt <span className="text-[#c9cdea]">408 km</span></span>
            <span>vel <span className="text-[#c9cdea]">7.66 km/s</span></span>
            <span>inc <span className="text-[#c9cdea]">51.6°</span></span>
            <span className="hidden sm:inline">signal <span className="text-[#f2b64a]">locked</span></span>
          </div>
          </div>
        </div>

        {/* Left: switches */}
        <div className="order-2 lg:order-1 rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] metal-sub p-4 sm:p-5 flex flex-col">
          <div className="font-mono-x text-[11px] uppercase tracking-[0.14em] text-[#8f97cf] mb-4">explore</div>
          <div className="flex lg:flex-col justify-around lg:justify-between flex-1 gap-4">
            <Toggle label="Now" on={isOn("now")} onFlip={() => flip("now", "#now")} />
            <Toggle label="Research" on={isOn("research")} onFlip={() => flip("research", "#research")} />
            <Toggle label="Outreach" on={isOn("outreach")} onFlip={() => flip("outreach", "#outreach")} />
            <Toggle label="Honours" section="honours" on={isOn("recognition")} onFlip={() => flip("recognition", "#recognition")} />
          </div>
        </div>

        {/* Right: dial, launch button, comms */}
        <div className="order-3 grid grid-cols-3 lg:grid-cols-1 gap-4">
          <button
            onClick={() => {
              setDial((d) => d + 90)
              if (!whole && screens.shop) show("shop")
              else go("/shop")
            }}
            className="group rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] metal-sub p-3 sm:p-4 flex flex-col items-center gap-2"
            aria-label="Show the shop"
          >
            <span className="relative w-12 h-12 sm:w-16 sm:h-16 [--tick:-19px] sm:[--tick:-26px] rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <span
                  key={a}
                  className="absolute w-[2px] h-1.5 bg-[#3a4290]"
                  style={{ transform: `rotate(${a}deg) translateY(var(--tick))` }}
                />
              ))}
              <span
                className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#c78b22] cap shadow-[inset_0_-3px_0_rgba(0,0,0,0.25)] transition-transform duration-500 relative"
                style={{ transform: `rotate(${dial}deg)` }}
              >
                <span className="absolute left-1/2 top-1 w-1 h-2.5 sm:h-3.5 -translate-x-1/2 rounded-full bg-[#141a4d]" />
              </span>
            </span>
            <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">Shop</span>
          </button>

          <button
            onClick={() => press("tools", "/tools")}
            className="rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] metal-sub p-3 sm:p-4 flex flex-col items-center gap-2"
            aria-label="Show free tools"
          >
            <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              <span
                className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#e8957e] cap transition-all duration-150 ${
                  pressed === "tools" || isOn("tools")
                    ? "translate-y-0.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.35)]"
                    : "shadow-[0_4px_0_#a84a2a]"
                }`}
              />
            </span>
            <span className="font-mono-x text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#c9cdea]">Tools</span>
          </button>

          <button
            onClick={() => press("contact", "#contact")}
            className="rounded-2xl bg-[#1b2260] ring-1 ring-[#2a3170] metal-sub p-3 sm:p-4 flex flex-col items-center gap-2"
            aria-label="Show contact"
          >
            <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-9 sm:h-9" aria-hidden="true">
                <path d="M20 22 L20 36" stroke="#9aa6ff" strokeWidth="2" strokeLinecap="round" />
                <circle cx="20" cy="20" r="3" fill="#f6f1ea" />
                <path
                  d="M12 12 a11 11 0 0 0 0 16 M28 12 a11 11 0 0 1 0 16"
                  fill="none"
                  stroke={pressed === "comms" || isOn("contact") ? "#f2b64a" : "#9aa6ff"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 7 a18 18 0 0 0 0 26 M33 7 a18 18 0 0 1 0 26"
                  fill="none"
                  stroke={pressed === "comms" || isOn("contact") ? "#f2b64a" : "#5a64b8"}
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
      <div className="mc-strip mt-4 rounded-xl bg-[#0b0f2e] ring-1 ring-[#222a68] px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-x text-[11px] sm:text-xs text-[#8f97cf]">
        <span className="text-[#f6f1ea] tabular-nums">{time || "--:--:--"} UTC</span>
        <span>45.50° N | 73.57° W</span>
        <span className="flex items-center gap-2">
          <Led on blink /> more updates coming soon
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
