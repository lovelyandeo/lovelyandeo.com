"use client"

import { useEffect, useState } from "react"
import { CalendarPlus, ChevronDown, MapPin, ShieldAlert } from "lucide-react"
import { screen, sub } from "@/components/console"
import { dayAfter, details, events, type Kind, type SkyEvent } from "@/lib/sky-2027"
import { cityFor, localTime, noteFor, placeAt, placeName, T0, type Country, type Places } from "@/lib/sky-visibility"

const kinds: { key: Kind; label: string; color: string; r: number }[] = [
  { key: "meteors", label: "Meteor showers", color: "#9aa6ff", r: 166 },
  { key: "planets", label: "Planets", color: "#f2b64a", r: 134 },
  { key: "eclipse", label: "Eclipses", color: "#e8957e", r: 102 },
  { key: "moon", label: "Moon", color: "#f6f1ea", r: 74 },
  { key: "seasons", label: "Seasons", color: "#7fd1c0", r: 74 },
]
const kindOf = (k: Kind) => kinds.find((x) => x.key === k)!
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const monthOf = (e: SkyEvent) => +e.start.slice(5, 7) - 1

// Day of the year to a point on the ring: January at the top, clockwise. Rounded so server and browser agree.
const angle = (iso: string) => ((Date.parse(iso + "T00:00:00Z") - T0) / 864e5 / 365) * 360 - 90
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [+(220 + r * Math.cos(a)).toFixed(1), +(220 + r * Math.sin(a)).toFixed(1)]
}
const wedge = (i: number) => {
  const a = i * 30 - 90
  const [x1, y1] = pt(a, 40), [x2, y2] = pt(a, 216), [x3, y3] = pt(a + 30, 216), [x4, y4] = pt(a + 30, 40)
  return `M${x1} ${y1} L${x2} ${y2} A216 216 0 0 1 ${x3} ${y3} L${x4} ${y4} A40 40 0 0 0 ${x1} ${y1} Z`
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
const badge = "px-2.5 py-0.5 rounded-full text-sm whitespace-nowrap"
const select =
  "w-full min-h-[48px] rounded-xl bg-[#0b0f2e] text-[#f6f1ea] text-base px-4 ring-1 ring-[#6b76c9] focus:ring-2 focus:ring-[#f2b64a]"

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

function countdown(ms: number) {
  const m = Math.max(1, Math.round(ms / 6e4))
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), min = m % 60
  const part = (n: number, w: string) => (n ? `${n} ${w}${n > 1 ? "s" : ""}` : "")
  return (d ? [part(d, "day"), part(h, "hour")] : [part(h, "hour"), part(min, "minute")]).filter(Boolean).join(", ")
}

function Safety({ total }: { total: boolean }) {
  return (
    <div className="mt-4 rounded-xl bg-[#e8957e]/10 ring-1 ring-[#e8957e]/60 p-4">
      <h4 className="flex items-center gap-2 text-[#f6f1ea] font-medium mb-2">
        <ShieldAlert className="w-5 h-5 text-[#e8957e]" aria-hidden="true" /> Protect your eyes
      </h4>
      <ul className="space-y-2 text-[#e1e4f5] leading-relaxed list-disc pl-5 marker:text-[#e8957e]">
        <li>Never look at the Sun without eclipse glasses marked ISO 12312-2. Sunglasses are not enough.</li>
        <li>
          {total
            ? "Take them off only during totality, when the Sun is completely covered. If you're seeing a partial eclipse, that moment never comes."
            : "Keep them on the whole time. In a ring of fire or partial eclipse, the Sun is never completely covered."}
        </li>
        <li>Never look through a camera, binoculars or a telescope without a proper solar filter on the front, even with eclipse glasses on.</li>
      </ul>
      <a className="inline-block mt-2 py-1.5 text-[#f2b64a] underline underline-offset-4" href="https://science.nasa.gov/eclipses/safety/" target="_blank" rel="noopener noreferrer">
        NASA's eclipse safety guide
      </a>
    </div>
  )
}

export default function SkyCalendar() {
  const [filter, setFilter] = useState<Kind | "all">("all")
  const [places, setPlaces] = useState<Country[]>([])
  const [code, setCode] = useState("ALL")
  const [city, setCity] = useState(0)
  const [now, setNow] = useState<Date | null>(null) // set in the browser only
  const [zone, setZone] = useState("UTC")
  const [current, setCurrent] = useState(-1) // month on screen

  useEffect(() => {
    const own = Intl.DateTimeFormat().resolvedOptions().timeZone
    setZone(own)
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 30000)
    // Country list and what each one can see. Pick from the link, then last time's choice, then this device's time zone.
    import("@/lib/sky-2027-places.json").then((m) => {
      const data = m.default as unknown as Places
      let saved: string[] = []
      try {
        saved = (localStorage.getItem("sky-country") ?? "").split(":")
      } catch {}
      const asked = new URLSearchParams(location.search).get("c")?.toUpperCase()
      const known = (c?: string | null) => (c === "ALL" || data.places.some((p) => p.c === c) ? c : undefined)
      const c = known(asked) ?? known(saved[0]) ?? known(Object.keys(data.zones).find((k) => data.zones[k].includes(own))) ?? "ALL"
      const country = data.places.find((p) => p.c === c)
      setPlaces(data.places)
      setCode(c)
      if (country) setCity(c === saved[0] && saved[1] ? Math.min(+saved[1] || 0, country.z.length - 1) : cityFor(country, own))
      if (location.hash.length > 1) setTimeout(() => show(location.hash.slice(1)), 100)
    })
    return () => clearInterval(timer)
  }, [])

  const country = places.find((p) => p.c === code)
  const place = placeAt(country, city)
  const notes = Object.fromEntries(events.map((e) => [e.id, place ? noteFor(e, place) : { visible: true, text: "" }]))
  const visible = events.filter((e) => notes[e.id].visible)
  const hidden = events.filter((e) => !notes[e.id].visible)
  const shown = visible.filter((e) => filter === "all" || e.kind === filter)

  // Best window here, when there is one
  const windowOf = (e: SkyEvent) => {
    const v = place?.v[e.id]
    return v && v.a !== undefined && e.id !== "leonids" ? { a: T0 + v.a * 6e4, b: T0 + v.b! * 6e4 } : undefined
  }
  const endOf = (e: SkyEvent) => {
    const night = e.start !== e.end
    // Two good nights, or no exact window: run to the last morning, or to the end of the day
    return (e.id !== "geminids" && windowOf(e)?.b) || new Date(`${e.end}T${night ? "09:00" : "23:59"}:00`).getTime()
  }
  const isPast = (e: SkyEvent) => !!now && endOf(e) < now.getTime()
  const next = now ? visible.find((e) => !isPast(e)) : undefined

  const choose = (c: string, z?: number) => {
    const p = places.find((x) => x.c === c)
    const i = z ?? (p ? cityFor(p, zone) : 0)
    setCode(c)
    setCity(i)
    try {
      localStorage.setItem("sky-country", `${c}:${i}`)
    } catch {}
  }

  // Open the card and go to it
  function show(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    const box = el.closest("details")
    if (box) box.open = true
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
  }
  const go = (id: string) => (ev: React.MouseEvent) => {
    ev.preventDefault()
    setFilter("all") // make sure it isn't filtered out
    history.replaceState(null, "", `#${id}`)
    requestAnimationFrame(() => requestAnimationFrame(() => show(id)))
  }

  // Which month is on screen, for the month bar
  useEffect(() => {
    const seen = new IntersectionObserver(
      (list) => list.forEach((x) => x.isIntersecting && setCurrent(+x.target.id.slice(2))),
      { rootMargin: "-25% 0px -65% 0px" },
    )
    document.querySelectorAll("[id^='m-']").forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [filter, code, city])
  useEffect(() => {
    const bar = document.getElementById("month-bar"), b = bar?.children[current] as HTMLElement | undefined
    if (bar && b) bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" })
  }, [current])

  const query = place ? `c=${place.c}&z=${city}` : ""
  const addButtons = (e: SkyEvent, main = false) => (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4">
      <a
        href={`/tools/sky-calendar/calendar.ics?e=${e.id}${query && "&" + query}`}
        aria-label={`Add ${e.title} to my calendar`}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full transition-colors ${
          main ? "bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] font-medium" : "ring-1 ring-[#f2b64a] text-[#f2b64a] hover:bg-[#f2b64a]/10"
        }`}
      >
        <CalendarPlus className="w-4 h-4" aria-hidden="true" /> Add to calendar
      </a>
      <a
        href={gcal(e, notes[e.id].text)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Add ${e.title} to Google Calendar`}
        className="inline-flex items-center min-h-[44px] text-[#f2b64a] underline underline-offset-4 decoration-[#f2b64a]/40"
      >
        Google Calendar
      </a>
    </div>
  )

  const nextCard = () => {
    if (!now) return <div className={`${sub} p-5 sm:p-6 min-h-[250px]`} aria-hidden="true" />
    if (!next)
      return (
        <div className={`${sub} p-5 sm:p-6`}>
          <h2 className="font-display text-2xl text-[#f6f1ea]">That's all for 2027</h2>
          <p className="mt-2 text-[#c9cdea]">Every event in this calendar has passed.</p>
        </div>
      )
    const w = windowOf(next)
    const days = Math.round((Date.parse(next.start) - Date.parse(ymd(now))) / 864e5)
    const when = days <= 0 ? (next.day ? "Today" : "Tonight") : days === 1 ? (next.day ? "Tomorrow" : "Tomorrow night") : `In ${days} days`
    const v = place?.v[next.id]
    const start = w?.a ?? (v && v.t !== undefined ? T0 + v.t * 6e4 : next.at ? Date.parse(next.at) : undefined)
    const live = w && now.getTime() >= w.a && now.getTime() < w.b
    return (
      <div className={`${sub} p-5 sm:p-6 !ring-[#f2b64a]/70`}>
        <p className="text-[#f2b64a] font-medium">Next up: {when}</p>
        <h2 className="font-display text-[26px] leading-tight sm:text-3xl text-[#f6f1ea] mt-1">{next.title}</h2>
        <p className="text-[#c9cdea] mt-1">{next.when}</p>
        {live ? (
          <p className="mt-3 text-[#f6f1ea] font-medium">This is the best time to look. Go outside now.</p>
        ) : (
          start !== undefined &&
          start > now.getTime() && (
            <p className="mt-3 text-[#c9cdea]">
              {w ? "Best time starts in" : `${v && v.t !== undefined ? "Deepest point" : next.atLabel} in`}{" "}
              <span className="text-[#f6f1ea] font-medium">{countdown(start - now.getTime())}</span>
            </p>
          )
        )}
        <p className="mt-1.5 text-[#e1e4f5] leading-relaxed">{notes[next.id].text || next.look}</p>
        {next.kind === "eclipse" && next.gear === "Eclipse glasses" && <p className="mt-2 text-[#e8957e]">You need eclipse glasses.</p>}
        {addButtons(next, true)}
      </div>
    )
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5 items-stretch">
        {nextCard()}
        <div className={`${sub} p-5 sm:p-6`}>
          <label htmlFor="sky-country" className="font-display text-xl sm:text-2xl text-[#f6f1ea] flex items-center gap-2.5 mb-3">
            <MapPin className="w-5 h-5 text-[#f2b64a] shrink-0" aria-hidden="true" /> Watching from
          </label>
          <select id="sky-country" value={code} onChange={(ev) => choose(ev.target.value)} className={select}>
            <option value="ALL">Everywhere</option>
            {places.map((p) => (
              <option key={p.c} value={p.c}>{p.n}</option>
            ))}
          </select>
          {country && country.z.length > 1 && (
            <select aria-label="Nearest city on your clock" value={city} onChange={(ev) => choose(code, +ev.target.value)} className={`${select} mt-2.5`}>
              {country.z.map((z, i) => (
                <option key={z.cap} value={i}>{`${z.cap} time`}</option>
              ))}
            </select>
          )}
          <p className="text-[#c9cdea] leading-relaxed mt-3" aria-live="polite">
            {place
              ? `${visible.length} of these ${events.length} events are visible from ${placeName(place)}. Best times are for ${place.cap}, on its local clock.`
              : "Pick your country to see what's visible from there. Until then, times are on your own clock."}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-5">
        {/* The year as an orbit. The dots show where events fall; each month is one big button. */}
        <div className={`${screen} m-1.5 p-3 sm:p-5 flex flex-col justify-center`}>
          <svg viewBox="0 0 440 440" className="w-full max-w-[520px] mx-auto block" role="group" aria-label="The year as a ring, January at the top. Choose a month to jump to it.">
            {[166, 134, 102, 74].map((r) => (
              <circle key={r} cx="220" cy="220" r={r} fill="none" stroke="#9aa6ff" strokeOpacity=".22" strokeDasharray="2 6" />
            ))}
            {months.map((m, i) => {
              const start = i * 30 - 90
              const [x1, y1] = pt(start, 56)
              const [x2, y2] = pt(start, 184)
              const [tx, ty] = pt(start + 15, 200)
              const n = visible.filter((e) => monthOf(e) === i).length
              const inside = (
                <>
                  <path d={wedge(i)} fill="#9aa6ff" fillOpacity="0" className={n ? "group-hover:[fill-opacity:.12] group-focus-visible:[fill-opacity:.2] transition-all" : ""} />
                  <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fontSize="16" fill="#c9cdea" opacity={n ? 1 : 0.4}>
                    {m.slice(0, 3)}
                  </text>
                </>
              )
              return (
                <g key={m}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9aa6ff" strokeOpacity=".14" />
                  {n ? (
                    <a href={`#m-${i}`} onClick={go(`m-${i}`)} aria-label={`${m}, ${n} event${n > 1 ? "s" : ""}`} className="group outline-none">
                      {inside}
                    </a>
                  ) : (
                    inside
                  )}
                </g>
              )
            })}
            <g className="pointer-events-none" aria-hidden="true">
              <circle cx="220" cy="220" r="34" fill="#f2b64a" opacity=".12" />
              <circle cx="220" cy="220" r="21" fill="#f2b64a" />
              {events.map((e) => {
                const k = kindOf(e.kind)
                // Months are drawn as equal slices, so place each day inside its own slice
                const i = monthOf(e)
                const size = new Date(Date.UTC(2027, i + 1, 0)).getUTCDate()
                const [x, y] = pt(i * 30 - 90 + ((+e.start.slice(8) - 0.5) / size) * 30, k.r)
                const big = e.rating === "Must see"
                const off = (filter !== "all" && filter !== e.kind) || !notes[e.id].visible
                return (
                  <g key={e.id} opacity={off ? 0.2 : 1}>
                    {(big || next?.id === e.id) && <circle cx={x} cy={y} r="11" fill="none" stroke={k.color} strokeOpacity=".7" />}
                    <circle cx={x} cy={y} r={big ? 7 : 5.5} fill={k.color} />
                  </g>
                )
              })}
            </g>
          </svg>
          <p className="text-center text-sm text-[#aab0dd] mt-1">Tap a month to jump to it</p>
        </div>

        <div className={`${sub} p-5 sm:p-7 flex flex-col`}>
          <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-2">If you only watch a few</h2>
          <ul className="divide-y divide-[#2f3777] flex-1">
            {events.filter((e) => e.pick).map((e) => (
              <li key={e.id}>
                <a href={`#${e.id}`} onClick={go(e.id)} className="group block py-3">
                  <span className="block text-sm" style={{ color: kindOf(e.kind).color }}>{e.when}</span>
                  <span className="block font-display text-xl text-[#f6f1ea] group-hover:underline underline-offset-4">{e.title}</span>
                  {place && !notes[e.id].visible && <span className="block text-sm text-[#e8957e] mt-0.5">Not visible from {placeName(place)}</span>}
                </a>
              </li>
            ))}
            <li>
              <a href="#iss" className="group block py-3">
                <span className="block text-sm text-[#7fd1c0]">All year</span>
                <span className="block font-display text-xl text-[#f6f1ea] group-hover:underline underline-offset-4">The space station flying over</span>
              </a>
            </li>
          </ul>
          <a
            href={`/tools/sky-calendar/calendar.ics${query && "?" + query}`}
            className="mt-4 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] font-medium px-6 py-3 rounded-full transition-colors"
          >
            <CalendarPlus className="w-5 h-5" aria-hidden="true" /> Add all {visible.length} to my calendar
          </a>
          <p className="mt-2.5 text-sm text-[#aab0dd] leading-relaxed">
            For Apple Calendar and Outlook. If nothing happens inside Instagram or TikTok, open this page in Safari or Chrome.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-7 sm:mt-9 mb-3 px-1" role="group" aria-label="Show">
        {[{ key: "all" as const, label: "Everything", color: "" }, ...kinds].map((k) => (
          <button
            key={k.key}
            onClick={() => setFilter(k.key)}
            aria-pressed={filter === k.key}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-sm sm:text-base transition-colors ${
              filter === k.key ? "bg-[#f6f1ea] text-[#0b0f2e]" : "ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a]"
            }`}
          >
            {k.color && <span className="w-2.5 h-2.5 rounded-full ring-1 ring-black/20" style={{ background: k.color }} aria-hidden="true" />}
            {k.label}
          </button>
        ))}
      </div>

      <div>
        <nav aria-label="Months" className="sticky top-[56px] sm:top-[64px] z-20 -mx-3 sm:-mx-6 lg:-mx-8 bg-[#141a4d] border-y border-[#2f3777]">
          <div id="month-bar" className="relative flex gap-1 overflow-x-auto px-3 sm:px-6 lg:px-8 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {months.map((m, i) => {
              const any = shown.some((e) => monthOf(e) === i)
              return (
                <button
                  key={m}
                  disabled={!any}
                  onClick={() => show(`m-${i}`)}
                  aria-label={m}
                  aria-current={current === i ? "true" : undefined}
                  className={`shrink-0 flex-1 min-w-[52px] min-h-[44px] rounded-full text-sm sm:text-base transition-colors disabled:opacity-35 ${
                    current === i && any ? "bg-[#f6f1ea] text-[#0b0f2e]" : "text-[#c9cdea] hover:text-[#f2b64a]"
                  }`}
                >
                  {m.slice(0, 3)}
                </button>
              )
            })}
          </div>
        </nav>

        {months.map((m, i) => {
          const list = shown.filter((e) => monthOf(e) === i)
          if (!list.length) return null
          return (
            <section key={m} id={`m-${i}`} className="pt-5 sm:pt-7 scroll-mt-[112px] sm:scroll-mt-[120px]" aria-label={m}>
              <h2 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-2.5 px-1">{m}</h2>
              <div className="grid lg:grid-cols-2 gap-2.5 sm:gap-3 items-start">
                {list.map((e) => {
                  const past = isPast(e)
                  const color = kindOf(e.kind).color
                  return (
                    <details key={e.id} id={e.id} className={`group ${sub} scroll-mt-[124px] ${past ? "opacity-60" : ""}`}>
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden p-4 sm:p-5 flex items-start gap-3 rounded-2xl">
                        <span className="flex-1 min-w-0">
                          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[15px]">
                            <span className="font-medium" style={{ color }}>{e.when}</span>
                            <span className="flex items-center gap-1.5">
                            {e.rating && <span className={`${badge} ${ratingStyle[e.rating]}`}>{e.rating}</span>}
                            {next?.id === e.id && <span className={`${badge} bg-[#f6f1ea] text-[#0b0f2e]`}>Next up</span>}
                            {past && <span className={`${badge} ring-1 ring-[#3a4290] text-[#c9cdea]`}>Passed</span>}
                            </span>
                          </span>
                          <span role="heading" aria-level={3} className="block font-display text-xl text-[#f6f1ea] mt-1">{e.title}</span>
                          <span className="block text-[#c9cdea] text-[15px] leading-snug mt-0.5">{e.line}</span>
                        </span>
                        <ChevronDown className="w-5 h-5 mt-1 shrink-0 text-[#8f97cf] transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <div className="px-4 sm:px-5 pb-5">
                        {notes[e.id].text && (
                          <p className="mb-4 flex gap-2.5 rounded-xl bg-[#141a4d] ring-1 ring-[#3a4290] px-4 py-3 text-[#f6f1ea] leading-relaxed">
                            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#f2b64a]" aria-hidden="true" />
                            <span>{notes[e.id].text}</span>
                          </p>
                        )}
                        <p className="text-[#c9cdea] leading-relaxed">{e.what}</p>
                        <dl className="mt-4 text-[#e1e4f5] leading-relaxed space-y-3">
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
                              <dd>{place ? `${localTime(e.at, place.tz)} in ${place.cap}` : now ? `${localTime(e.at, zone)} your time` : `${localTime(e.at, "UTC")} UTC`}</dd>
                            </div>
                          )}
                        </dl>
                        {e.gear === "Eclipse glasses" && <Safety total={e.id === "total-eclipse"} />}
                        {addButtons(e)}
                      </div>
                    </details>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {shown.length === 0 && <p className="mt-6 px-1 text-[#c9cdea]">Nothing of this kind is visible from there in 2027.</p>}

      {place && hidden.length > 0 && (
        <details className={`${sub} mt-6 p-4 sm:p-6`}>
          <summary className="cursor-pointer font-display text-xl text-[#f6f1ea] min-h-[44px] content-center">
            Not visible from {placeName(place)} ({hidden.length})
          </summary>
          <ul className="mt-3 divide-y divide-[#2f3777]">
            {hidden.map((e) => (
              <li key={e.id} id={e.id} className="py-4 scroll-mt-[124px]">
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
