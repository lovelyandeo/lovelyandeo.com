"use client"

import { useEffect, useState } from "react"
import { CalendarPlus, ChevronDown, Clock, Eye, MapPin, ShieldAlert, Telescope } from "lucide-react"
import SkyArt from "@/components/sky-art"
import { dayAfter, details, events, type Kind, type SkyEvent } from "@/lib/sky-2027"
import { cityFor, localTime, noteFor, placeAt, placeName, T0, timeFor, type Country, type Places } from "@/lib/sky-visibility"

type Filter = Kind | "all"
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "meteors", label: "Meteor showers" },
  { key: "planets", label: "Planets" },
  { key: "eclipse", label: "Eclipses" },
  { key: "moon", label: "Moon and seasons" },
]
const matches = (e: SkyEvent, f: Filter) => f === "all" || e.kind === f || (f === "moon" && e.kind === "seasons")
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const monthOf = (e: SkyEvent) => +e.start.slice(5, 7) - 1
const weekday = (e: SkyEvent) =>
  // Several nights in a row: say where it ends instead
  e.id === "leonids" || e.id === "geminids" ? `to ${+e.end.slice(8)}` : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(e.start + "T00:00:00Z").getUTCDay()]

const gcal = (e: SkyEvent, note: string) =>
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${e.start.replace(/-/g, "")}/${dayAfter(e.end).replace(/-/g, "")}`,
    details: (note ? note + "\n\n" : "") + details(e),
  }).toString()

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

function countdown(ms: number) {
  const m = Math.max(1, Math.round(ms / 6e4))
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), min = m % 60
  const part = (n: number, w: string) => (n ? `${n} ${w}${n > 1 ? "s" : ""}` : "")
  return (d ? [part(d, "day"), part(h, "hour")] : [part(h, "hour"), part(min, "minute")]).filter(Boolean).join(", ")
}

const badge = "inline-block px-2.5 py-0.5 rounded-full text-[13px] font-medium whitespace-nowrap"
const pill =
  "min-h-[44px] max-w-full rounded-full bg-white/10 text-white text-base pl-4 pr-2 ring-1 ring-white/35 focus:ring-2 focus:ring-[#ffd27a] [&>option]:text-black"

function Safety({ total }: { total: boolean }) {
  return (
    <div className="mt-5 rounded-2xl bg-[var(--warn-bg)] p-4 sm:p-5">
      <h4 className="flex items-center gap-2 font-medium text-[var(--warn)] mb-2">
        <ShieldAlert className="w-5 h-5" aria-hidden="true" /> Protect your eyes
      </h4>
      <ul className="space-y-1.5 leading-relaxed list-disc pl-5 marker:text-[var(--warn)]">
        <li>Never look at the Sun without eclipse glasses marked ISO 12312-2. Sunglasses are not enough.</li>
        <li>
          {total
            ? "Take them off only during totality, when the Sun is completely covered. If you're seeing a partial eclipse, that moment never comes."
            : "Keep them on the whole time. In a ring of fire or partial eclipse, the Sun is never completely covered."}
        </li>
        <li>Never look through a camera, binoculars or a telescope without a proper solar filter on the front, even with eclipse glasses on.</li>
      </ul>
      <a className="inline-block mt-1.5 py-1.5 text-[var(--accent)] underline underline-offset-4" href="https://science.nasa.gov/eclipses/safety/" target="_blank" rel="noopener noreferrer">
        NASA's eclipse safety guide
      </a>
    </div>
  )
}

export default function SkyCalendar() {
  const [filter, setFilter] = useState<Filter>("all")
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
  const shown = visible.filter((e) => matches(e, filter))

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
  const addButtons = (e: SkyEvent, onSky = false) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-5">
      <a
        href={`/tools/sky-calendar/calendar.ics?e=${e.id}${query && "&" + query}`}
        aria-label={`Add ${e.title} to my calendar`}
        className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full font-medium transition-opacity hover:opacity-85 ${
          onSky ? "bg-[#ffd27a] text-[#1a1740]" : "bg-[var(--accent)] text-[var(--card)]"
        }`}
      >
        <CalendarPlus className="w-4 h-4" aria-hidden="true" /> Add to calendar
      </a>
      <a
        href={gcal(e, notes[e.id].text)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Add ${e.title} to Google Calendar`}
        className={`inline-flex items-center min-h-[44px] underline underline-offset-4 ${onSky ? "text-white" : "text-[var(--accent)]"}`}
      >
        Google Calendar
      </a>
    </div>
  )

  const nextUp = () => {
    if (!now) return <div className="min-h-[300px]" aria-hidden="true" />
    if (!next) return <h2 className="font-display text-3xl py-10">That's all for 2027. Every event has passed.</h2>
    const w = windowOf(next)
    const days = Math.round((Date.parse(next.start) - Date.parse(ymd(now))) / 864e5)
    const when = days <= 0 ? (next.day ? "Today" : "Tonight") : days === 1 ? (next.day ? "Tomorrow" : "Tomorrow night") : `In ${days} days`
    const v = place?.v[next.id]
    const start = w?.a ?? (v && v.t !== undefined ? T0 + v.t * 6e4 : next.at ? Date.parse(next.at) : undefined)
    const live = w && now.getTime() >= w.a && now.getTime() < w.b
    const missed = v && v.q
    return (
      <div className="grid grid-cols-[minmax(0,1fr)_92px] sm:grid-cols-[minmax(0,1fr)_240px] gap-x-4 sm:gap-x-10 items-start rounded-3xl bg-[#15123a]/70 ring-1 ring-white/20 p-5 sm:p-8 backdrop-blur-sm">
        <div>
          <p className="text-[#ffd27a] font-medium text-lg">Next up: {when}</p>
          <h2 className="font-display text-[28px] leading-[1.12] sm:text-5xl mt-1.5">{next.title}</h2>
        </div>
        <SkyArt id={next.id} className="w-full aspect-square rounded-2xl ring-1 ring-white/20 sm:row-span-2" />
        <div className="col-span-2 sm:col-span-1 mt-4">
          <p className="flex items-start gap-2.5 text-lg sm:text-xl font-medium">
            <Clock className="w-5 h-5 mt-1 shrink-0 text-[#ffd27a]" aria-hidden="true" />
            <span>
              {timeFor(next, place)}
              {live ? (
                <span className="block text-base font-normal text-[#ffd27a]">That's now. Go outside and look up.</span>
              ) : (
                start !== undefined && start > now.getTime() && <span className="block text-base font-normal text-white/80">{w ? "Starts" : v && v.t !== undefined ? "Deepest point" : next.atLabel} in {countdown(start - now.getTime())}</span>
              )}
            </span>
          </p>
          <p className="mt-3 text-white/90 leading-relaxed max-w-xl">
            {next.kind === "eclipse" && notes[next.id].text ? notes[next.id].text : next.look}
            {missed && " The peak itself comes at a bad time for you, so expect fewer meteors than the headlines say."}
          </p>
          {next.gear === "Eclipse glasses" && <p className="mt-2 font-medium text-[#ffb399]">You need eclipse glasses.</p>}
          {addButtons(next, true)}
        </div>
      </div>
    )
  }

  // One event: the short answer when closed, everything else when opened
  function row(e: SkyEvent) {
    const past = isPast(e)
    const v = place?.v[e.id]
    const partialOnly = e.gear === "Eclipse glasses" && !!v && !v.f && !v.c
    const must = e.rating === "Must see" && !partialOnly
    const facts = [
      { icon: Clock, label: "When to look", text: e.look },
      ...(!notes[e.id].text || e.kind === "eclipse" ? [{ icon: MapPin, label: "Where", text: e.where }] : []),
      { icon: e.gear.startsWith("Small") ? Telescope : Eye, label: "You need", text: e.gear },
    ]
    return (
      <details key={e.id} id={e.id} className={`group rounded-2xl bg-[var(--card)] ring-1 ring-[var(--line)] scroll-mt-[124px] lg:scroll-mt-[84px] ${past ? "opacity-60" : ""}`}>
        <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-2xl p-3 sm:p-4 grid grid-cols-[44px_minmax(0,1fr)_72px] sm:grid-cols-[60px_minmax(0,1fr)_96px_20px] gap-3 sm:gap-5 items-center">
          <span className="text-center self-start sm:self-center pt-0.5">
            <span className="block font-display text-[30px] sm:text-4xl leading-none">{+e.start.slice(8)}</span>
            <span className="block text-sm text-[var(--soft)] mt-1">{weekday(e)}</span>
          </span>
          <span className="min-w-0">
            <span role="heading" aria-level={4} className="block font-medium text-[17px] sm:text-xl leading-snug">{e.title}</span>
            <span className="block text-[15px] sm:text-base text-[var(--accent)] font-medium leading-snug mt-0.5">{timeFor(e, place)}</span>
            <span className="block text-[15px] sm:text-base text-[var(--soft)] leading-snug mt-0.5">{partialOnly ? "The Moon takes a bite out of the Sun. Eclipse glasses needed." : e.line}</span>
            {(next?.id === e.id || past || must || e.rating === "Tricky this year") && (
              <span className="flex flex-wrap gap-1.5 mt-2">
                {next?.id === e.id && <span className={`${badge} bg-[var(--ink)] text-[var(--page)]`}>Next up</span>}
                {past && <span className={`${badge} ring-1 ring-[var(--line)] text-[var(--soft)]`}>Passed</span>}
                {must && <span className={`${badge} bg-[var(--gold-bg)] text-[#1a1740]`}>Must see</span>}
                {e.rating === "Tricky this year" && <span className={`${badge} bg-[var(--wash)] text-[var(--soft)]`}>Hard to see this year</span>}
              </span>
            )}
          </span>
          <SkyArt id={e.id} className="w-full aspect-square rounded-xl" />
          <ChevronDown className="hidden sm:block w-5 h-5 text-[var(--soft)] transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 sm:pl-[96px]">
          <p className="leading-relaxed">{e.what}</p>
          {notes[e.id].text && (
            <p className="mt-4 rounded-2xl bg-[var(--wash)] px-4 py-3 leading-relaxed">{notes[e.id].text}</p>
          )}
          <dl className="mt-4 space-y-3.5">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3">
                <f.icon className="w-5 h-5 mt-0.5 text-[var(--accent)]" aria-hidden="true" />
                <div>
                  <dt className="text-[15px] text-[var(--soft)]">{f.label}</dt>
                  <dd className="leading-relaxed">{f.text}</dd>
                </div>
              </div>
            ))}
            {e.at && !notes[e.id].text && (
              <div className="pl-8">
                <dt className="text-[15px] text-[var(--soft)]">{e.atLabel}</dt>
                <dd>{place ? `${localTime(e.at, place.tz)} in ${place.cap}` : now ? `${localTime(e.at, zone)} your time` : `${localTime(e.at, "UTC")} UTC`}</dd>
              </div>
            )}
          </dl>
          {e.gear === "Eclipse glasses" && <Safety total={e.id === "total-eclipse"} />}
          {addButtons(e)}
        </div>
      </details>
    )
  }

  const picks = events.filter((e) => e.pick)

  return (
    <>
      <section className="sky-dusk relative overflow-hidden text-white">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
          {Array.from({ length: 70 }, (_, i) => (
            <circle key={i} cx={(i * 397) % 1200} cy={(i * i * 31 + i * 53) % 380} r={i % 9 === 0 ? 1.8 : 1} fill="#fff" opacity={i % 3 ? 0.4 : 0.8} />
          ))}
          <path className="sky-streak" d="M880 20 L560 230" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-7 sm:pt-14 pb-24 sm:pb-36">
          <h1 className="font-display text-[34px] leading-tight sm:text-6xl">2027 Sky Calendar</h1>
          <div className="flex sm:flex-wrap items-center gap-2 sm:gap-2.5 mt-3 sm:mt-5 mb-5 sm:mb-8">
            <label htmlFor="sky-country" className="flex items-center gap-1.5 text-white/90">
              <MapPin className="w-5 h-5 text-[#ffd27a]" aria-hidden="true" /> <span className="sr-only sm:not-sr-only">The sky from</span>
            </label>
            <select id="sky-country" value={code} onChange={(ev) => choose(ev.target.value)} className={`${pill} min-w-0 flex-1 sm:flex-none sm:w-[190px]`}>
              <option value="ALL">Everywhere</option>
              {places.map((p) => (
                <option key={p.c} value={p.c}>{p.n}</option>
              ))}
            </select>
            {country && country.z.length > 1 && (
              <select aria-label="Nearest city on your clock" value={city} onChange={(ev) => choose(code, +ev.target.value)} className={`${pill} min-w-0 flex-1 sm:flex-none sm:w-[190px]`}>
                {country.z.map((z, i) => (
                  <option key={z.cap} value={i}>{`${z.cap} time`}</option>
                ))}
              </select>
            )}
          </div>
          {nextUp()}
        </div>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-[-1px] inset-x-0 w-full h-16 sm:h-28" aria-hidden="true">
          <path d="M0 70 C160 10 300 60 470 44 C660 24 780 78 930 48 C1040 26 1120 40 1200 20 V120 H0 Z" fill="#3a3078" opacity=".55" />
          <path d="M0 96 C180 50 330 104 540 82 C760 58 900 110 1200 66 V120 H0 Z" fill="var(--page)" />
        </svg>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <section aria-labelledby="big" className="pt-4 sm:pt-6">
          <h2 id="big" className="font-display text-[28px] sm:text-4xl">The ones worth planning for</h2>
          <ul className="flex gap-3 sm:gap-4 mt-4 overflow-x-auto snap-x scroll-pl-4 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-5 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[...picks.map((e) => ({ id: e.id, date: e.when.replace("Night of ", ""), title: e.title, no: !!place && !notes[e.id].visible })), { id: "iss", date: "All year", title: "The space station flying over", no: false }].map((x) => (
              <li key={x.id} className="snap-start shrink-0 w-[158px] sm:w-auto">
                <a href={`#${x.id}`} onClick={x.id === "iss" ? undefined : go(x.id)} className="group block">
                  <SkyArt id={x.id} className={`w-full aspect-square rounded-2xl transition-transform group-hover:-translate-y-1 ${x.no ? "opacity-45" : ""}`} />
                  <span className="block mt-2.5 text-[15px] text-[var(--soft)]">{x.date}</span>
                  <span className="block font-medium text-[17px] leading-snug group-hover:underline underline-offset-4">{x.title}</span>
                  {x.no && place && <span className="block text-sm text-[var(--warn)] mt-0.5">Not visible from {placeName(place)}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="year" className="pt-10 sm:pt-16">
          <h2 id="year" className="font-display text-[28px] sm:text-4xl">The whole year</h2>
          <p className="mt-1.5 text-[var(--soft)] leading-relaxed" aria-live="polite">
            {place
              ? `${visible.length} of ${events.length} events are visible from ${placeName(place)}. Times are for ${place.cap}. Tap one for details.`
              : "Pick your country at the top to see what's visible from there. Tap an event for details."}
          </p>
          <div className="flex gap-2 mt-4 overflow-x-auto -mx-4 px-4 py-1 sm:mx-0 sm:px-0.5 sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Show">
            {filters.map((k) => (
              <button
                key={k.key}
                onClick={() => setFilter(k.key)}
                aria-pressed={filter === k.key}
                className={`shrink-0 min-h-[44px] px-4 rounded-full transition-colors ${
                  filter === k.key ? "bg-[var(--ink)] text-[var(--page)]" : "bg-[var(--card)] ring-1 ring-[var(--line)] hover:ring-[var(--accent)]"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <div className="lg:grid lg:grid-cols-[112px_minmax(0,1fr)] lg:gap-10 mt-3 lg:mt-6">
            <nav aria-label="Months" className="sticky top-[56px] sm:top-[64px] lg:top-[88px] z-20 self-start -mx-4 sm:mx-0 bg-[var(--page)] border-b border-[var(--line)] lg:border-0">
              <div id="month-bar" className="relative flex lg:flex-col gap-0.5 overflow-x-auto px-3 sm:px-0 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {months.map((m, i) => {
                  const any = shown.some((e) => monthOf(e) === i)
                  return (
                    <button
                      key={m}
                      disabled={!any}
                      onClick={() => show(`m-${i}`)}
                      aria-label={m}
                      aria-current={current === i ? "true" : undefined}
                      className={`shrink-0 flex-1 lg:flex-none lg:text-left lg:px-4 min-w-[52px] min-h-[44px] rounded-full transition-colors disabled:opacity-35 ${
                        current === i && any ? "bg-[var(--wash)] text-[var(--accent)] font-medium" : "text-[var(--soft)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span className="lg:hidden">{m.slice(0, 3)}</span>
                      <span className="hidden lg:inline">{m}</span>
                    </button>
                  )
                })}
              </div>
            </nav>

            <div>
              {months.map((m, i) => {
                const list = shown.filter((e) => monthOf(e) === i)
                if (!list.length) return null
                return (
                  <section key={m} id={`m-${i}`} className="pt-6 lg:first:pt-1 lg:pt-9 scroll-mt-[108px] sm:scroll-mt-[118px] lg:scroll-mt-[64px]" aria-label={m}>
                    <h3 className="font-display text-2xl sm:text-3xl mb-3">{m}</h3>
                    <div className="grid gap-2.5 sm:gap-3">{list.map(row)}</div>
                  </section>
                )
              })}
              {shown.length === 0 && <p className="py-10 text-[var(--soft)]">Nothing of this kind is visible from there in 2027.</p>}

              {place && hidden.length > 0 && (
                <details className="group mt-8 rounded-2xl ring-1 ring-[var(--line)] px-4 sm:px-6 py-2">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden min-h-[48px] flex items-center justify-between gap-3 text-[var(--soft)]">
                    {hidden.length} not visible from {placeName(place)}
                    <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="divide-y divide-[var(--line)]">
                    {hidden.map((e) => (
                      <li key={e.id} id={e.id} className="py-4 scroll-mt-[124px]">
                        <p className="font-medium">{e.title}</p>
                        <p className="text-[15px] text-[var(--soft)] mb-1">{e.when}</p>
                        <p className="leading-relaxed">{notes[e.id].text}</p>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              <div className="mt-8 rounded-3xl bg-[var(--wash)] p-5 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl">Save the whole year</h3>
                <p className="mt-1.5 text-[var(--soft)] leading-relaxed">
                  For Apple Calendar and Outlook. If nothing happens inside Instagram or TikTok, open this page in Safari or Chrome.
                </p>
                <a
                  href={`/tools/sky-calendar/calendar.ics${query && "?" + query}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[var(--accent)] text-[var(--card)] font-medium hover:opacity-85 transition-opacity"
                >
                  <CalendarPlus className="w-5 h-5" aria-hidden="true" /> Add all {visible.length} events
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
