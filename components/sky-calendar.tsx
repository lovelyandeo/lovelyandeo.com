"use client"

import { useEffect, useState } from "react"
import { CalendarPlus, MapPin } from "lucide-react"
import { screen, sub } from "@/components/console"
import { dayAfter, details, events, type Kind, type SkyEvent } from "@/lib/sky-2027"
import { localTime, noteFor, placeName, type Place, type Places } from "@/lib/sky-visibility"

const kinds: { key: Kind; label: string; color: string; r: number }[] = [
  { key: "meteors", label: "Meteor showers", color: "#9aa6ff", r: 166 },
  { key: "planets", label: "Planets", color: "#f2b64a", r: 134 },
  { key: "eclipse", label: "Eclipses", color: "#e8957e", r: 102 },
  { key: "moon", label: "Moon", color: "#f6f1ea", r: 74 },
  { key: "seasons", label: "Seasons", color: "#7fd1c0", r: 74 },
]
const kindOf = (k: Kind) => kinds.find((x) => x.key === k)!
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

// Day of the year to a point on the ring: January at the top, clockwise. Rounded so server and browser agree.
const angle = (iso: string) => ((Date.parse(iso + "T00:00:00Z") - Date.UTC(2027, 0, 1)) / 864e5 / 365) * 360 - 90
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [+(220 + r * Math.cos(a)).toFixed(1), +(220 + r * Math.sin(a)).toFixed(1)]
}

const gcal = (e: SkyEvent, note: string) =>
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${e.start.replace(/-/g, "")}/${dayAfter(e.end).replace(/-/g, "")}`,
    details: (note ? note + "\n\n" : "") + details(e),
  }).toString()

const ratingStyle: Record<string, string> = {
  "Must see": "bg-[#f2b64a] text-[#1f1400]",
  Great: "ring-1 ring-[#f2b64a] text-[#f2b64a]",
  Good: "ring-1 ring-[#6b76c9] text-[#c9cdea]",
  "Tricky this year": "ring-1 ring-[#3a4290] text-[#aab0dd]",
}

export default function SkyCalendar() {
  const [filter, setFilter] = useState<Kind | "all">("all")
  const [places, setPlaces] = useState<Place[]>([])
  const [code, setCode] = useState("ALL")
  const [today, setToday] = useState<string | null>(null) // set in the browser only

  useEffect(() => {
    const d = new Date()
    // Country list and what each one can see. Pick from the link, then last time's choice, then this device's time zone.
    import("@/lib/sky-2027-places.json").then((m) => {
      const data = m.default as unknown as Places
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
      let saved: string | null = null
      try {
        saved = localStorage.getItem("sky-country")
      } catch {}
      const asked = new URLSearchParams(location.search).get("c")?.toUpperCase()
      const known = (c?: string | null) => (c === "ALL" || data.places.some((p) => p.c === c) ? c : undefined)
      setPlaces(data.places)
      setCode(known(asked) ?? known(saved) ?? known(Object.keys(data.zones).find((c) => data.zones[c].includes(zone))) ?? "ALL")
    })
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`)
  }, [])

  const place = places.find((p) => p.c === code)
  const notes = Object.fromEntries(events.map((e) => [e.id, place ? noteFor(e, place) : { visible: true, text: "" }]))
  const visible = events.filter((e) => notes[e.id].visible)
  const hidden = events.filter((e) => !notes[e.id].visible)
  const next = today ? visible.find((e) => e.end >= today) : undefined
  const shown = visible.filter((e) => filter === "all" || e.kind === filter)
  const choose = (c: string) => {
    setCode(c)
    try {
      localStorage.setItem("sky-country", c)
    } catch {}
  }
  const picks = events.filter((e) => e.pick)

  // From the ring or the picks: make sure the card isn't filtered out, then go to it
  const go = (id: string) => (ev: React.MouseEvent) => {
    ev.preventDefault()
    setFilter("all")
    history.replaceState(null, "", `#${id}`)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        const box = el?.closest("details")
        if (box) box.open = true
        el?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
        el?.focus({ preventScroll: true })
      }),
    )
  }

  return (
    <>
      <div className={`${sub} p-5 sm:p-6 mb-4 sm:mb-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6`}>
        <label htmlFor="sky-country" className="font-display text-xl sm:text-2xl text-[#f6f1ea] flex items-center gap-2.5 shrink-0">
          <MapPin className="w-5 h-5 text-[#f2b64a]" aria-hidden="true" /> Where are you watching from?
        </label>
        <select
          id="sky-country"
          value={code}
          onChange={(ev) => choose(ev.target.value)}
          className="w-full lg:w-72 lg:shrink-0 min-h-[48px] rounded-xl bg-[#0b0f2e] text-[#f6f1ea] text-base px-4 ring-1 ring-[#6b76c9] focus:ring-2 focus:ring-[#f2b64a]"
        >
          <option value="ALL">Everywhere</option>
          {places.map((p) => (
            <option key={p.c} value={p.c}>{p.n}</option>
          ))}
        </select>
        <p className="text-[#c9cdea] leading-relaxed" aria-live="polite">
          {place
            ? `You can see ${visible.length} of these ${events.length} events from ${placeName(place)}. Times are for ${place.cap}, so they can differ in other parts of the country.`
            : "Pick your country to see what's visible from there, with local times."}
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 sm:gap-5">
        {/* The year as an orbit */}
        <div className={`${screen} m-1.5 p-3 sm:p-5 flex flex-col justify-center`}>
          <svg viewBox="0 0 440 440" className="w-full max-w-[520px] mx-auto block" role="group" aria-label="The year as a ring, January at the top. Each dot is an event.">
            {[166, 134, 102, 74].map((r) => (
              <circle key={r} cx="220" cy="220" r={r} fill="none" stroke="#9aa6ff" strokeOpacity=".22" strokeDasharray="2 6" />
            ))}
            {months.map((m, i) => {
              const start = angle(`2027-${String(i + 1).padStart(2, "0")}-01`)
              const [x1, y1] = pt(start, 56)
              const [x2, y2] = pt(start, 184)
              const [tx, ty] = pt(start + 15, 202)
              return (
                <g key={m}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9aa6ff" strokeOpacity=".14" />
                  <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fontSize="14" fill="#c9cdea">
                    {m.slice(0, 3)}
                  </text>
                </g>
              )
            })}
            <circle cx="220" cy="220" r="34" fill="#f2b64a" opacity=".12" />
            <circle cx="220" cy="220" r="21" fill="#f2b64a" />
            {events.map((e) => {
              const k = kindOf(e.kind)
              const [x, y] = pt(angle(e.start), k.r)
              const big = e.rating === "Must see"
              const off = (filter !== "all" && filter !== e.kind) || !notes[e.id].visible
              return (
                <a key={e.id} href={`#${e.id}`} onClick={go(e.id)} aria-label={`${e.title}, ${e.when}`} className={`group ${off ? "opacity-20" : ""}`}>
                  <title>{`${e.title}, ${e.when}`}</title>
                  <circle cx={x} cy={y} r="14" fill="transparent" />
                  {(big || next?.id === e.id) && <circle cx={x} cy={y} r="11" fill="none" stroke={k.color} strokeOpacity=".7" />}
                  <circle cx={x} cy={y} r={big ? 7 : 5.5} fill={k.color} className="group-hover:stroke-white" strokeWidth="2" />
                </a>
              )
            })}
          </svg>
          <p className="text-center text-sm text-[#aab0dd] mt-1">Tap a dot to jump to that night</p>
        </div>

        <div className={`${sub} p-5 sm:p-7 flex flex-col`}>
          <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-4">If you only watch a few</h2>
          <ul className="divide-y divide-[#2f3777] flex-1">
            {picks.map((e) => (
              <li key={e.id}>
                <a href={`#${e.id}`} onClick={go(e.id)} className="group block py-3.5">
                  <span className="block text-sm" style={{ color: kindOf(e.kind).color }}>{e.when}</span>
                  <span className="block font-display text-xl text-[#f6f1ea] group-hover:underline underline-offset-4">{e.title}</span>
                  <span className="block text-[#c9cdea] leading-relaxed">{e.pick}</span>
                  {place && !notes[e.id].visible && <span className="block text-sm text-[#e8957e] mt-0.5">Not visible from {placeName(place)}</span>}
                </a>
              </li>
            ))}
            <li>
              <a href="#iss" className="group block py-3.5">
                <span className="block text-sm text-[#7fd1c0]">All year</span>
                <span className="block font-display text-xl text-[#f6f1ea] group-hover:underline underline-offset-4">The space station flying over</span>
                <span className="block text-[#c9cdea] leading-relaxed">A bright star moving steadily, with no blinking lights.</span>
              </a>
            </li>
          </ul>
          <a
            href={place ? `/tools/sky-calendar/calendar.ics?c=${place.c}` : "/tools/sky-calendar/calendar.ics"}
            className="mt-4 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] font-medium px-6 py-3 rounded-full transition-colors"
          >
            <CalendarPlus className="w-5 h-5" /> Add all {visible.length} to my calendar
          </a>
          <p className="mt-2.5 text-sm text-[#aab0dd] leading-relaxed">
            Works with Apple Calendar and Outlook. If nothing happens inside Instagram or TikTok, open this page in Safari or Chrome. For
            Google Calendar, use the link on each event.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-7 sm:mt-9 mb-2 px-1" role="group" aria-label="Show">
        {[{ key: "all" as const, label: "Everything", color: "" }, ...kinds].map((k) => (
          <button
            key={k.key}
            onClick={() => setFilter(k.key)}
            aria-pressed={filter === k.key}
            className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full text-sm sm:text-base transition-colors ${
              filter === k.key ? "bg-[#f6f1ea] text-[#0b0f2e]" : "ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a]"
            }`}
          >
            {k.color && <span className="w-2.5 h-2.5 rounded-full ring-1 ring-black/20" style={{ background: k.color }} aria-hidden="true" />}
            {k.label}
          </button>
        ))}
      </div>

      {months.map((m, i) => {
        const list = shown.filter((e) => +e.start.slice(5, 7) === i + 1)
        if (!list.length) return null
        return (
          <section key={m} className="mt-6 sm:mt-8" aria-label={m}>
            <h2 className="font-display text-2xl sm:text-4xl text-[#f6f1ea] mb-3 px-1">{m}</h2>
            <div className="grid gap-3 sm:gap-4">
              {list.map((e) => {
                const past = !!today && e.end < today
                return (
                  <article
                    key={e.id}
                    id={e.id}
                    tabIndex={-1}
                    className={`${sub} scroll-mt-24 p-5 sm:p-7 grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-8 gap-y-4 target:ring-[#f2b64a] ${past ? "opacity-60" : ""}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                        <span className="inline-flex items-center gap-2 font-medium" style={{ color: kindOf(e.kind).color }}>
                          <span className="w-2.5 h-2.5 rounded-full" style={{ background: kindOf(e.kind).color }} aria-hidden="true" />
                          {e.when}
                        </span>
                        {e.rating && <span className={`px-2.5 py-0.5 rounded-full text-sm ${ratingStyle[e.rating]}`}>{e.rating}</span>}
                        {next?.id === e.id && <span className="text-sm text-[#f6f1ea]">Next up</span>}
                        {past && <span className="text-sm text-[#c9cdea]">Passed</span>}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#f6f1ea] mb-2">{e.title}</h3>
                      <p className="text-[#c9cdea] leading-relaxed">{e.what}</p>
                      {notes[e.id].text && (
                        <p className="mt-3 flex gap-2.5 rounded-xl bg-[#141a4d] ring-1 ring-[#3a4290] px-4 py-3 text-[#f6f1ea] leading-relaxed">
                          <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#f2b64a]" aria-hidden="true" />
                          <span>{notes[e.id].text}</span>
                        </p>
                      )}
                      <a
                        href={gcal(e, notes[e.id].text)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Add ${e.title} to Google Calendar`}
                        className="inline-flex items-center gap-2 mt-3 py-1.5 text-[#f2b64a] hover:underline underline-offset-4"
                      >
                        <CalendarPlus className="w-4 h-4" /> Google Calendar
                      </a>
                    </div>
                    <dl className="text-[#e1e4f5] leading-relaxed space-y-3 md:border-l md:border-[#2f3777] md:pl-7">
                      <div>
                        <dt className="text-sm text-[#aab0dd]">When to look</dt>
                        <dd>{e.look}</dd>
                      </div>
                      {/* With a country picked, its own note answers this. Eclipses keep the full list. */}
                      {(!notes[e.id].text || e.kind === "eclipse") && (
                        <div>
                          <dt className="text-sm text-[#aab0dd]">Where</dt>
                          <dd>{e.where}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-sm text-[#aab0dd]">You need</dt>
                        <dd>{e.gear}</dd>
                      </div>
                      {e.at && !notes[e.id].text && (
                        <div>
                          <dt className="text-sm text-[#aab0dd]">{e.atLabel}</dt>
                          <dd>
                            {place ? `${localTime(e.at, place.tz)} in ${place.cap}` : `${localTime(e.at, "UTC")} UTC`}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}

      {shown.length === 0 && <p className="mt-6 px-1 text-[#c9cdea]">Nothing of this kind is visible from there in 2027.</p>}

      {place && hidden.length > 0 && (
        <details className={`${sub} mt-8 p-5 sm:p-7 group/d`}>
          <summary className="cursor-pointer font-display text-xl sm:text-2xl text-[#f6f1ea]">
            Not visible from {placeName(place)} ({hidden.length})
          </summary>
          <ul className="mt-4 divide-y divide-[#2f3777]">
            {hidden.map((e) => (
              <li key={e.id} id={e.id} tabIndex={-1} className="py-4 scroll-mt-24">
                <p className="text-[#f6f1ea] font-medium">{e.title}</p>
                <p className="text-sm text-[#aab0dd] mb-1">{e.when}</p>
                <p className="text-[#c9cdea] leading-relaxed">{notes[e.id].text}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  )
}
