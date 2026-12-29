import type { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import { Led, Panel, screen, screenGrid, sub, tag } from "@/components/console"
import { ArrowRight, Eye, Lock, Sparkle } from "lucide-react"

export const metadata: Metadata = {
  title: "Tools | Lovely Andeo",
  description: "Free tools by Lovely Andeo, including Cash Comet, a budgeting and savings planner, and a 2027 sky calendar for your country.",
  openGraph: {
    title: "Tools | Lovely Andeo",
    description: "Free tools by Lovely Andeo, including Cash Comet, a budgeting and savings planner, and a 2027 sky calendar for your country.",
    type: "website",
  },
}

const tools = [
  {
    name: "Cash Comet",
    code: "CC-01",
    href: "/tools/cash-comet",
    kicker: "budget planner | personal finance",
    blurb:
      "Add your income and spending, see what's left to save, plan when your savings goals are done, then project your investments.",
    features: ["Weekly or monthly budgets", "Savings timeline by month", "Investing and FI projection", "Save your plan as a PDF"],
    note: "Your numbers stay on your device",
  },
  {
    name: "2027 Sky Calendar",
    code: "SKY-27",
    href: "/tools/sky-calendar",
    kicker: "stargazing | space events",
    blurb: "Pick your country to see the meteor showers, eclipses and planets visible from there in 2027, with the best times to look.",
    features: ["Visibility by country", "Best local times to look", "Add events to your calendar", "New and full Moon dates"],
    note: "No telescope needed for most",
  },
]

function CometArt() {
  return (
    <>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <ellipse cx="200" cy="140" rx="170" ry="80" fill="none" stroke="#9aa6ff" strokeOpacity=".45" strokeDasharray="3 7" transform="rotate(-12 200 140)" />
        <circle cx="160" cy="150" r="5" fill="#f2b64a" />
        <path d="M300 92 L230 112" stroke="#f2b64a" strokeWidth="7" strokeLinecap="round" opacity=".25" />
        <path d="M300 92 L255 105" stroke="#f2b64a" strokeWidth="4" strokeLinecap="round" opacity=".5" />
        <circle cx="300" cy="92" r="6" fill="#f2b64a" />
        <path d="M284 76 V70 H290 M310 70 H316 V76 M316 108 V114 H310 M290 114 H284 V108" fill="none" stroke="#f2b64a" strokeWidth="1.5" />
      </svg>
      <img
        src="/tools/cash-comet/icon-192.png"
        alt=""
        className="absolute left-5 top-5 w-14 h-14 sm:w-16 sm:h-16 rounded-[22%] ring-1 ring-[#f6f1ea]/20"
      />
    </>
  )
}

// The year as rings, like the calendar's own dial, with a meteor crossing it
function SkyArt() {
  const dots = [[200, 50, "#9aa6ff"], [262, 78, "#f2b64a"], [276, 158, "#9aa6ff"], [146, 170, "#e8957e"], [124, 104, "#f2b64a"], [226, 176, "#7fd1c0"]] as const
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
      {[80, 58, 36].map((r) => (
        <circle key={r} cx="200" cy="130" r={r} fill="none" stroke="#9aa6ff" strokeOpacity=".45" strokeDasharray="3 7" />
      ))}
      <circle cx="200" cy="130" r="12" fill="#f2b64a" />
      {dots.map(([x, y, c]) => (
        <circle key={x} cx={x} cy={y} r="5" fill={c} />
      ))}
      <path d="M352 34 L306 62" stroke="#f6f1ea" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
      <circle cx="306" cy="62" r="3" fill="#f6f1ea" />
    </svg>
  )
}

export default function ToolsPage() {
  return (
    <div className="orbital min-h-screen bg-desk text-[#141a4d] font-body flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-6 sm:pt-10 pb-14 sm:pb-20">
        <Panel
          label="tools"
          status={`${tools.length} online`}
          title="Tools"
          intro="Small, free tools I've built, for your money and for the night sky."
        >
          <div className="grid gap-5">
            {tools.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                className={`group ${sub} grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden hover:ring-[#f2b64a] transition-colors`}
              >
                {/* Tracker screen: the tool as an object in orbit */}
                <div className={`${screen} m-3 sm:m-4 min-h-[190px] sm:min-h-[250px]`} style={screenGrid}>
                  {tool.code === "CC-01" ? <CometArt /> : <SkyArt />}
                  <div className="absolute left-5 bottom-4 right-5 flex items-center justify-between font-mono-x text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#8f97cf]">
                    <span>
                      obj <span className="text-[#f2b64a]">{tool.code}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <Led on blink /> tracking
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-8 md:pl-4">
                  <div className="font-mono-x text-xs sm:text-sm text-[#e8957e] mb-2">{tool.kicker}</div>
                  <h2 className="font-display text-2xl sm:text-4xl text-[#f6f1ea] mb-2 sm:mb-3">{tool.name}</h2>
                  <p className="text-[#c9cdea] text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">{tool.blurb}</p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 sm:gap-y-2 mb-5 sm:mb-7 text-sm sm:text-base text-[#e1e4f5]">
                    {tool.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Sparkle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f2b64a] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-2 bg-[#c78b22] group-hover:bg-[#b37b1b] text-[#1f1400] text-sm sm:text-base px-5 py-2.5 sm:px-6 sm:py-3 rounded-full transition-colors">
                      Open {tool.name}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className={`${tag} inline-flex items-center gap-1.5 text-xs sm:text-sm`}>
                      {tool.code === "CC-01" ? <Lock className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {tool.note}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Panel>
      </main>

      <footer className="bg-[#0d1238] text-[#9aa1cf] py-6 sm:py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="font-mono-x text-xs">For planning and education only, not financial advice.</p>
        </div>
      </footer>
    </div>
  )
}
