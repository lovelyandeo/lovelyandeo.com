import type { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import SkyCalendar from "@/components/sky-calendar"
import SkyArt from "@/components/sky-art"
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

const link = "text-[var(--accent)] underline underline-offset-4 hover:no-underline"

export default function SkyPage() {
  return (
    <div className="orbital sky min-h-screen font-body flex flex-col">
      <SiteHeader />
      <main className="flex-1 pb-14 sm:pb-20">
        <SkyCalendar />

        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <section id="iss" className="mt-12 sm:mt-20 grid sm:grid-cols-[240px_minmax(0,1fr)] gap-5 sm:gap-10 items-center scroll-mt-24">
            <SkyArt id="iss" className="w-full aspect-[4/3] sm:aspect-square rounded-3xl" />
            <div>
              <h2 className="font-display text-[28px] leading-tight sm:text-4xl">Any time of year: the space station</h2>
              <p className="mt-3 leading-relaxed">
                It looks like a very bright star moving steadily across the sky, with no blinking lights. A pass lasts a few minutes at
                most, in the few hours after sunset or before sunrise.
              </p>
              <p className="mt-2 leading-relaxed">It doesn't fly over every night, so check the times for your city first.</p>
              <a className={`${link} inline-block mt-2 py-1.5`} href="https://www.nasa.gov/spot-the-station/" target="_blank" rel="noopener noreferrer">
                Get pass times from NASA's Spot the Station app
              </a>
            </div>
          </section>

          <section id="moon" className="mt-12 sm:mt-20 scroll-mt-24">
            <h2 className="font-display text-[28px] sm:text-4xl">Darkest and brightest nights</h2>
            <p className="mt-1.5 text-[var(--soft)] leading-relaxed max-w-3xl">
              For stargazing, go near a new Moon, when the sky is darkest. Dates are in UTC, so some fall a day earlier in the Americas.
            </p>
            <table className="mt-4 w-full max-w-xl text-left">
              <thead className="text-[15px] text-[var(--soft)]">
                <tr>
                  <th scope="col" className="font-normal py-2">Month</th>
                  <th scope="col" className="font-normal py-2">
                    <span className="inline-block align-[-2px] w-3.5 h-3.5 mr-2 rounded-full bg-[#1a1740] ring-1 ring-[var(--soft)]" aria-hidden="true" />
                    New, darkest
                  </th>
                  <th scope="col" className="font-normal py-2">
                    <span className="inline-block align-[-2px] w-3.5 h-3.5 mr-2 rounded-full bg-[#ffe9ae] ring-1 ring-[#c9a94f]" aria-hidden="true" />
                    Full, brightest
                  </th>
                </tr>
              </thead>
              <tbody>
                {moons.map((m) => (
                  <tr key={m.month} className="border-t border-[var(--line)]">
                    <th scope="row" className="font-normal py-2.5">{m.month}</th>
                    <td className="py-2.5 font-medium">{m.dark.replace(", ", " and ")}</td>
                    <td className="py-2.5 font-medium">{m.full}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="mt-12 pt-6 border-t border-[var(--line)] text-[15px] text-[var(--soft)] leading-relaxed max-w-3xl">
            <p>
              Meteor counts are for a perfect dark sky with the shower overhead, so expect fewer in real life. Sources: the{" "}
              <a className={link} href="https://www.imo.net/resources/calendar/" target="_blank" rel="noopener noreferrer">International Meteor Organization</a>,{" "}
              <a className={link} href="https://www.amsmeteors.org/calendar/" target="_blank" rel="noopener noreferrer">American Meteor Society</a>,{" "}
              <a className={link} href="https://aa.usno.navy.mil/data/Earth_Seasons" target="_blank" rel="noopener noreferrer">US Naval Observatory</a>,{" "}
              <a className={link} href="https://science.nasa.gov/eclipses/future-eclipses/" target="_blank" rel="noopener noreferrer">NASA</a> and{" "}
              <a className={link} href="https://eclipsewise.com/solar/SEprime/2001-2100/SE2027Aug02Tprime.html" target="_blank" rel="noopener noreferrer">EclipseWise</a>.
              Planet and Moon times, and what each country can see, are calculated for its capital, plus one main city per time zone in larger countries.
            </p>
            <a className={`${link} inline-flex items-center gap-2 mt-4 text-base`} href="https://www.instagram.com/lovelyinorbit/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-4 h-4" /> Follow @lovelyinorbit for more space
            </a>
          </div>
        </div>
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
