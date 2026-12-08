import type { Metadata } from "next"
import { ArrowLeft, ArrowRight, Lock, PiggyBank } from "lucide-react"

export const metadata: Metadata = {
  title: "Tools · Lovely Andeo",
  description: "Free tools by Lovely Andeo, starting with a budgeting, savings and investing planner.",
  openGraph: {
    title: "Tools · Lovely Andeo",
    description: "Free tools by Lovely Andeo, starting with a budgeting, savings and investing planner.",
    type: "website",
  },
}

const tools = [
  {
    name: "Budget, Save, Invest",
    href: "/tools/money-plan",
    blurb:
      "Add your income and spending, see what's left to save, plan when your savings goals are done, then project your investments.",
    features: ["Weekly or monthly budgets", "Savings timeline by month", "Investing and FI projection", "Save your plan as a PDF"],
  },
]

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-[#FEFCF9]">
      <nav className="bg-[#2C3E50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group" aria-label="Lovely Andeo home">
            <span className="w-10 h-10 bg-[#8B5A3C] rounded-full flex items-center justify-center text-white font-playfair font-bold text-lg">
              LA
            </span>
          </a>
          <a
            href="/"
            className="flex items-center gap-2 text-[#FEFCF9] hover:text-[#8B5A3C] transition-colors duration-200 font-crimson"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </a>
        </div>
      </nav>

      <header className="px-4 sm:px-6 lg:px-8 pt-16 pb-10 bg-gradient-to-br from-[#F5F1EB] via-[#F0EBE3] to-[#EBE4DB]">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2C3E50] font-playfair mb-4">Tools</h1>
          <p className="text-lg text-[#4B5563] font-crimson max-w-2xl">
            Small, free tools I&apos;ve built for everyday decisions. Everything runs in your browser, and nothing you
            type is sent anywhere.
          </p>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto grid gap-8">
          {tools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className="group grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-2xl border border-[#8B5A3C]/20 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Preview tile in the planner's own colours */}
              <div className="relative min-h-[200px] bg-[#2d3aa6] overflow-hidden">
                <span className="absolute left-8 top-8 w-16 h-16 rounded-full bg-[#c78b22]" />
                <span className="absolute left-[7.5rem] top-[3.25rem] w-6 h-6 rounded-full bg-white/90" />
                <span className="absolute -right-10 -bottom-12 w-48 h-48 rounded-full bg-[#f0dde0]/25" />
                <span className="absolute right-16 -top-8 w-24 h-24 rounded-full bg-[#e8957e]/40" />
                <div className="absolute left-8 bottom-8 right-8 flex items-end gap-2 h-16" aria-hidden="true">
                  {[30, 42, 38, 55, 64, 72, 86, 100].map((h, i) => (
                    <span key={i} className="flex-1 rounded-t bg-white/80" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 text-[#8B5A3C] font-crimson text-sm mb-2">
                  <PiggyBank className="w-4 h-4" />
                  Personal finance
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#2C3E50] font-playfair mb-3">{tool.name}</h2>
                <p className="text-[#4B5563] font-crimson text-lg mb-4">{tool.blurb}</p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 mb-6 font-crimson text-[#4B5563]">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B5A3C]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 bg-[#8B5A3C] group-hover:bg-[#7A4F35] text-white font-crimson px-5 py-2.5 rounded-md transition-colors">
                    Open the planner
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-[#6B7280] font-crimson">
                    <Lock className="w-3.5 h-3.5" />
                    Your numbers stay on your device
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>

      <footer className="bg-[#2C3E50] text-[#D1D5DB] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-crimson mb-1">© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="text-xs opacity-75 font-crimson">
            For planning and education only, not financial advice.
          </p>
        </div>
      </footer>
    </div>
  )
}
