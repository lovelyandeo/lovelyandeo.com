import type { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import { Cable, Led, Panel, screen, screenGrid, sub } from "@/components/console"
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
    <div className="orbital min-h-screen bg-desk text-[#141a4d] font-body flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-6 sm:pt-10 pb-14 sm:pb-20">
        <Panel
          label="shop"
          status={products.length ? `${products.length} available` : "in preparation"}
          title="Shop"
          intro="Templates, planners and guides I've made, ready to download."
        >
          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p) => (
                <a key={p.href} href={p.href} className={`group ${sub} p-6 hover:ring-[#f2b64a] transition-colors flex flex-col`} style={screenGrid}>
                  {p.tag && <div className="font-mono-x text-xs text-[#e8957e] mb-2">{p.tag}</div>}
                  <h2 className="font-display text-2xl text-[#f6f1ea] mb-2">{p.name}</h2>
                  <p className="text-[#c9cdea] leading-relaxed mb-5 flex-1">{p.blurb}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl text-[#f2b64a]">{p.price}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#f2b64a]">
                      Get it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <section className={`${screen} p-5 sm:p-10`} style={screenGrid}>
              {/* launch pad scene */}
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMaxYMax meet" className="absolute right-0 bottom-0 w-[55%] sm:w-[40%] h-full opacity-80 pointer-events-none" aria-hidden="true">
                <path d="M200 270 C 204 190, 250 110, 390 40" fill="none" stroke="#f2b64a" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="5 7" />
                <g stroke="#9aa6ff" strokeOpacity=".6" fill="none">
                  <path d="M150 280 V140 M168 280 V140 M150 140 H168" />
                  {[160, 190, 220, 250].map((y) => (
                    <path key={y} d={`M150 ${y} L168 ${y + 30} M168 ${y} L150 ${y + 30}`} strokeOpacity=".35" />
                  ))}
                </g>
                <circle cx="159" cy="134" r="2.5" fill="#ff5a4e" className="animate-pulse" />
                <path d="M80 282 H360" stroke="#9aa6ff" strokeOpacity=".5" />
                <path d="M180 282 L190 272 H210 L220 282" fill="none" stroke="#e8957e" strokeWidth="1.5" />
                <g transform="translate(200 272)">
                  <path d="M0 -30 C 6 -21 7 -9 7 0 L-7 0 C -7 -9 -6 -21 0 -30 Z" fill="#f6f1ea" opacity=".9" />
                  <path d="M-7 -5 L-12 4 L-7 2 Z M7 -5 L12 4 L7 2 Z" fill="#e8957e" />
                  <circle cy="-16" r="2.5" fill="#f2b64a" />
                </g>
              </svg>
              <div className="relative max-w-xl">
                <div className="flex items-center gap-2 font-mono-x text-xs sm:text-sm text-[#e8957e] mb-4">
                  <Led on blink /> launch status | in preparation
                </div>
                <h2 className="font-display text-2xl sm:text-4xl text-[#f6f1ea] mb-2 sm:mb-3">The first products are on the launch pad</h2>
                <p className="text-[#c9cdea] text-base sm:text-lg leading-relaxed mb-5 sm:mb-7">
                  Follow along on Instagram or LinkedIn to hear when the first drop goes live.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] text-sm sm:text-base px-4 py-2.5 sm:px-5 sm:py-3 rounded-full transition-colors"
                  >
                    <Instagram className="w-4 h-4" /> Follow on Instagram
                  </a>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 ring-1 ring-[#3a4290] hover:ring-[#f6f1ea] text-[#f6f1ea] text-sm sm:text-base px-4 py-2.5 sm:px-5 sm:py-3 rounded-full transition-colors"
                  >
                    <Linkedin className="w-4 h-4" /> Follow on LinkedIn
                  </a>
                </div>
              </div>
            </section>
          )}
        </Panel>

        <Cable />

        <Panel label="while you wait" status="free">
          <a href="/tools/cash-comet" className={`group ${sub} grid md:grid-cols-[1fr_auto] gap-5 items-center p-5 sm:p-8 hover:ring-[#f2b64a] transition-colors`} style={screenGrid}>
            <div className="relative">
              <div className="font-mono-x text-xs sm:text-sm text-[#e8957e] mb-2">free tool | cc-01</div>
              <h2 className="font-display text-xl sm:text-3xl text-[#f6f1ea] mb-2">Cash Comet budget planner</h2>
              <p className="text-[#c9cdea] leading-relaxed max-w-2xl">
                Plan every pay, see when your savings goals are done, then project your investments.
              </p>
            </div>
            <span className="relative inline-flex items-center gap-2 bg-[#c78b22] group-hover:bg-[#b37b1b] text-[#1f1400] text-sm sm:text-base px-4 py-2.5 sm:px-5 sm:py-3 rounded-full transition-colors justify-self-start">
              Open Cash Comet <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </Panel>
      </main>

      <footer className="bg-[#0d1238] text-[#9aa1cf] py-6 sm:py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="font-display italic text-sm">Towards cosmic pursuits</p>
        </div>
      </footer>
    </div>
  )
}
