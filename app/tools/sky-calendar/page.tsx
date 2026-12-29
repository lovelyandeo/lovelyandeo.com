import type { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import SkyCalendar from "@/components/sky-calendar"
import { Panel, sub } from "@/components/console"
import { moons, PAGE_URL } from "@/lib/sky-2027"
import { Instagram } from "lucide-react"

const title = "2027 Sky Calendar: what you can see from Earth | Lovely Andeo"
const description =
  "Meteor showers, eclipses, planets and the space station in 2027, with dates, the best times to look and where each one is visible. Most need no telescope."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { title, description, url: PAGE_URL, type: "website", images: [{ url: "https://www.lovelyandeo.com/tools/sky-calendar-og.png", width: 1200, height: 630, alt: "2027 Sky Calendar" }] },
  twitter: { card: "summary_large_image", title, description, images: ["https://www.lovelyandeo.com/tools/sky-calendar-og.png"] },
}

const link = "text-[#f2b64a] underline underline-offset-4 decoration-[#f2b64a]/40 hover:decoration-[#f2b64a]"

export default function SkyPage() {
  return (
    <div className="orbital min-h-screen bg-desk text-[#141a4d] font-body flex flex-col">
      <SiteHeader />
      <main className="flex-1 pt-6 sm:pt-10 pb-14 sm:pb-20">
        <Panel
          label="sky watch"
          status="2027"
          title="2027 Sky Calendar"
          intro="The space events you can see from Earth in 2027, with dates and the best times to look. You don't need a telescope for most of them."
        >
          <SkyCalendar />

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-5 mt-4 sm:mt-5">
            <section id="iss" className={`${sub} p-5 sm:p-7 scroll-mt-24`}>
              <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-3">All year: the space station</h2>
              <p className="text-[#c9cdea] leading-relaxed mb-3">
                The International Space Station looks like a very bright star moving steadily across the sky, with no blinking lights. A pass
                lasts a few minutes at most.
              </p>
              <p className="text-[#c9cdea] leading-relaxed mb-3">
                You can only see it in the few hours after sunset or before sunrise, when your sky is dark but the station is still in
                sunlight. It doesn't pass over every night, so check the times for your city first.
              </p>
              <a className={link} href="https://www.nasa.gov/spot-the-station/" target="_blank" rel="noopener noreferrer">
                Get pass times from NASA's Spot the Station app
              </a>
            </section>

            <section id="safety" className={`${sub} p-5 sm:p-7 scroll-mt-24`}>
              <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-3">Before you look at an eclipse</h2>
              <ul className="space-y-2.5 text-[#c9cdea] leading-relaxed list-disc pl-5 marker:text-[#f2b64a]">
                <li>Never look at the Sun without eclipse glasses marked ISO 12312-2. Sunglasses are not enough.</li>
                <li>Take them off only during totality, when the Sun is completely covered. In a ring of fire or partial eclipse, that moment never comes.</li>
                <li>Never look through a camera, binoculars or a telescope without a proper solar filter on the front, even with eclipse glasses on.</li>
              </ul>
              <a className={`${link} inline-block mt-3`} href="https://science.nasa.gov/eclipses/safety/" target="_blank" rel="noopener noreferrer">
                NASA's eclipse safety guide
              </a>
            </section>
          </div>

          <section id="moon" className={`${sub} p-5 sm:p-7 mt-4 sm:mt-5 scroll-mt-24`}>
            <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-2">Darkest and brightest nights</h2>
            <p className="text-[#c9cdea] leading-relaxed mb-5 max-w-3xl">
              Plan stargazing around the new Moon, when the sky is darkest. Dates are in UTC, so they can shift by a day where you live.
            </p>
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
              {moons.map((m) => (
                <div key={m.month} className="rounded-xl bg-[#141a4d] ring-1 ring-[#2a3170] p-3 sm:p-4">
                  <dt className="text-[#f6f1ea] font-medium mb-1.5">{m.month}</dt>
                  <dd className="flex items-center gap-2 text-sm text-[#c9cdea]">
                    <span className="w-3 h-3 rounded-full ring-1 ring-[#8f97cf]" aria-hidden="true" /> New: {m.dark}
                  </dd>
                  <dd className="flex items-center gap-2 text-sm text-[#c9cdea] mt-1">
                    <span className="w-3 h-3 rounded-full bg-[#f6f1ea]" aria-hidden="true" /> Full: {m.full}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-6 sm:mt-8 px-2 sm:px-3 text-sm text-[#aab0dd] leading-relaxed max-w-3xl">
            <p>
              Meteor counts are for a perfect dark sky with the shower overhead, so expect fewer in real life. Sources: the{" "}
              <a className={link} href="https://www.imo.net/resources/calendar/" target="_blank" rel="noopener noreferrer">International Meteor Organization</a>,{" "}
              <a className={link} href="https://www.amsmeteors.org/calendar/" target="_blank" rel="noopener noreferrer">American Meteor Society</a>,{" "}
              <a className={link} href="https://science.nasa.gov/eclipses/future-eclipses/" target="_blank" rel="noopener noreferrer">NASA</a> and{" "}
              <a className={link} href="https://eclipsewise.com/solar/SEprime/2001-2100/SE2027Aug02Tprime.html" target="_blank" rel="noopener noreferrer">EclipseWise</a>.
              Planet, Moon and season times, and what each country can see, are calculated for its capital city.
            </p>
            <a className={`${link} inline-flex items-center gap-2 mt-4 text-base`} href="https://www.instagram.com/lovelyinorbit/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-4 h-4" /> Follow @lovelyinorbit for more space
            </a>
          </div>
        </Panel>
      </main>
      <footer className="bg-[#0d1238] text-[#9aa1cf] py-6 sm:py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {new Date().getFullYear()} Lovely Andeo</p>
          <p className="font-display italic">Towards cosmic pursuits</p>
        </div>
      </footer>
    </div>
  )
}
