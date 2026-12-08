import type { Metadata } from "next"
import { ArrowRight, Lock, Sparkle } from "lucide-react"

export const metadata: Metadata = {
  title: "Tools | Lovely Andeo",
  description: "Free tools by Lovely Andeo, starting with a budgeting, savings and investing planner.",
  openGraph: {
    title: "Tools | Lovely Andeo",
    description: "Free tools by Lovely Andeo, starting with a budgeting, savings and investing planner.",
    type: "website",
  },
}

const tools = [
  {
    name: "Budget, Save, Invest",
    href: "/tools/money-plan",
    kicker: "personal finance",
    blurb:
      "Add your income and spending, see what's left to save, plan when your savings goals are done, then project your investments.",
    features: ["Weekly or monthly budgets", "Savings timeline by month", "Investing and FI projection", "Save your plan as a PDF"],
  },
]

export default function ToolsPage() {
  return (
    <div className="orbital min-h-screen bg-[#f6f1ea] text-[#141a4d] font-body flex flex-col">
      <nav className="border-b border-[#e4dccf]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3" aria-label="Lovely Andeo, home">
            <span className="relative w-10 h-10 rounded-full bg-[#141a4d] flex items-center justify-center">
              <span className="font-display text-[#f6f1ea] text-lg">LA</span>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#c78b22] ring-2 ring-[#f6f1ea]" />
            </span>
            <span className="hidden sm:block font-display text-lg">Lovely Andeo</span>
          </a>
          <div className="flex items-center gap-5 sm:gap-6">
            <a href="/" className="text-[15px] text-[#4a5080] hover:text-[#141a4d] transition-colors">
              Home
            </a>
            <a href="/shop" className="text-[15px] text-[#4a5080] hover:text-[#141a4d] transition-colors">
              Shop
            </a>
            <a href="/tools" className="text-[15px] px-4 py-1.5 rounded-full border border-[#2d3aa6] text-[#2d3aa6]">
              Tools
            </a>
          </div>
        </div>
      </nav>

      <header className="relative px-5 sm:px-8 pt-16 sm:pt-20 pb-12 overflow-hidden">
        <svg className="absolute -right-32 -top-40 w-[460px] h-[460px] pointer-events-none" viewBox="0 0 460 460" aria-hidden="true">
          <circle cx="230" cy="230" r="220" fill="none" stroke="#e8957e" strokeWidth="1.2" />
          <circle cx="230" cy="230" r="150" fill="none" stroke="#141a4d" strokeOpacity="0.12" strokeDasharray="2 7" />
          <g className="animate-orbit">
            <circle cx="230" cy="10" r="9" fill="#c78b22" />
          </g>
        </svg>
        <div className="max-w-6xl mx-auto relative">
          <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-3 flex items-center gap-3">
            free to use
          </div>
          <h1 className="font-display text-5xl sm:text-6xl text-[#141a4d] mb-4">Tools</h1>
          <p className="text-lg text-[#4a5080] leading-relaxed max-w-2xl">
            Small, free tools I&apos;ve built for everyday decisions. Everything runs in your browser, and nothing you
            type is sent anywhere.
          </p>
        </div>
      </header>

      <main className="px-5 sm:px-8 pb-20 flex-1">
        <div className="max-w-6xl mx-auto grid gap-6">
          {tools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className="group grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-2xl border border-[#e4dccf] bg-[#fffdf9] hover:border-[#2d3aa6] transition-colors"
            >
              {/* Preview tile in the planner's own colours */}
              <div className="relative min-h-[220px] bg-[#141a4d] overflow-hidden">
                <svg className="absolute -right-24 -top-24 w-[300px] h-[300px]" viewBox="0 0 300 300" aria-hidden="true">
                  <circle cx="150" cy="150" r="145" fill="none" stroke="#2d3aa6" strokeWidth="1" />
                  <circle cx="150" cy="150" r="100" fill="none" stroke="#2d3aa6" strokeWidth="1" strokeDasharray="3 7" />
                </svg>
                <span className="absolute left-8 top-8 w-14 h-14 rounded-full bg-[#c78b22]" />
                <span className="absolute left-[6.25rem] top-[3rem] w-5 h-5 rounded-full bg-[#f6f1ea]" />
                <div className="absolute left-8 bottom-8 right-8 flex items-end gap-2 h-20" aria-hidden="true">
                  {[30, 42, 38, 55, 64, 72, 86, 100].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t"
                      style={{ height: `${h}%`, background: i > 5 ? "#e8957e" : "#f6f1ea", opacity: 0.35 + i * 0.08 }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="font-mono-x text-sm text-[#a84a2a] mb-2">{tool.kicker}</div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#141a4d] mb-3">{tool.name}</h2>
                <p className="text-[#4a5080] text-lg leading-relaxed mb-5">{tool.blurb}</p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-7 text-[#2e3566]">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Sparkle className="w-4 h-4 text-[#c78b22] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 bg-[#2d3aa6] group-hover:bg-[#232e8a] text-white px-6 py-3 rounded-full transition-colors">
                    Open the planner
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-[#4a5080]">
                    <Lock className="w-3.5 h-3.5" />
                    Your numbers stay on your device
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>

      <footer className="bg-[#0d1238] text-[#9aa1cf] py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="font-mono-x text-xs">For planning and education only, not financial advice.</p>
        </div>
      </footer>
    </div>
  )
}
