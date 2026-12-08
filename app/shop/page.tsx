import type { Metadata } from "next"
import { ArrowRight, Instagram, Linkedin } from "lucide-react"

export const metadata: Metadata = {
  title: "Shop | Lovely Andeo",
  description: "Digital downloads by Lovely Andeo. The first products are coming soon.",
  openGraph: {
    title: "Shop | Lovely Andeo",
    description: "Digital downloads by Lovely Andeo. The first products are coming soon.",
    type: "website",
  },
}

// Add products here when they're ready. Each one links to its checkout page.
type Product = { name: string; blurb: string; price: string; href: string; tag?: string }
const products: Product[] = []

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

export default function ShopPage() {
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
            <a href="/shop" className="text-[15px] px-4 py-1.5 rounded-full border border-[#2d3aa6] text-[#2d3aa6]">
              Shop
            </a>
            <a href="/tools" className="text-[15px] text-[#4a5080] hover:text-[#141a4d] transition-colors">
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
          <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-3">digital downloads</div>
          <h1 className="font-display text-5xl sm:text-6xl text-[#141a4d] mb-4">Shop</h1>
          <p className="text-lg text-[#4a5080] leading-relaxed max-w-2xl">
            Templates, planners and guides I&apos;ve made, ready to download.
          </p>
        </div>
      </header>

      <main className="px-5 sm:px-8 pb-20 flex-1">
        <div className="max-w-6xl mx-auto grid gap-6">
          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="group bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 hover:border-[#2d3aa6] transition-colors flex flex-col"
                >
                  {p.tag && <div className="font-mono-x text-xs text-[#a84a2a] mb-2">{p.tag}</div>}
                  <h2 className="font-display text-2xl text-[#141a4d] mb-2">{p.name}</h2>
                  <p className="text-[#4a5080] leading-relaxed mb-5 flex-1">{p.blurb}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl text-[#2d3aa6]">{p.price}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#2d3aa6]">
                      Get it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <section className="relative overflow-hidden rounded-2xl bg-[#141a4d] text-[#f6f1ea] p-7 sm:p-10">
              <svg className="absolute -right-24 -bottom-28 w-[340px] h-[340px] pointer-events-none" viewBox="0 0 340 340" aria-hidden="true">
                <circle cx="170" cy="170" r="165" fill="none" stroke="#2d3aa6" strokeWidth="1" />
                <circle cx="170" cy="170" r="115" fill="none" stroke="#2d3aa6" strokeWidth="1" strokeDasharray="3 8" />
              </svg>
              <div className="relative">
                <div className="flex items-center gap-2 font-mono-x text-xs sm:text-sm text-[#e8957e] mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f2b64a] shadow-[0_0_8px_2px_rgba(242,182,74,0.7)] animate-pulse" />
                  launch status | in preparation
                </div>
                <h2 className="font-display text-3xl sm:text-4xl mb-3">The first products are on the launch pad</h2>
                <p className="text-[#c9cdea] text-lg leading-relaxed max-w-2xl mb-7">
                  Follow along on Instagram or LinkedIn to hear when the first drop goes live.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] px-5 py-3 rounded-full transition-colors"
                  >
                    <Instagram className="w-4 h-4" /> Follow on Instagram
                  </a>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#f6f1ea]/30 hover:border-[#f6f1ea] px-5 py-3 rounded-full transition-colors"
                  >
                    <Linkedin className="w-4 h-4" /> Follow on LinkedIn
                  </a>
                </div>
              </div>
            </section>
          )}

          <a
            href="/tools/money-plan"
            className="group grid md:grid-cols-[1fr_auto] gap-5 items-center bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 sm:p-8 hover:border-[#2d3aa6] transition-colors"
          >
            <div>
              <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-2">free | while you wait</div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#141a4d] mb-2">Budget, Save, Invest planner</h2>
              <p className="text-[#4a5080] leading-relaxed max-w-2xl">
                Plan every pay, see when your savings goals are done, then project your investments.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 bg-[#2d3aa6] group-hover:bg-[#232e8a] text-white px-5 py-3 rounded-full transition-colors justify-self-start">
              Open the planner <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </main>

      <footer className="bg-[#0d1238] text-[#9aa1cf] py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="font-mono-x text-xs">Bridging cultures, building communities, reaching for the stars.</p>
        </div>
      </footer>
    </div>
  )
}
