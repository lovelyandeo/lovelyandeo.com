import type { SkyEvent } from "@/lib/sky-2027"

// What each place can see, calculated ahead of time for the capital, plus the main city of each other time zone in big
// countries. s: y visible, l low or weak, p only from parts of the country. 0: not visible.
export type Vis = {
  s: "y" | "l" | "p"
  a?: number; b?: number // best window, minutes since 1 Jan 2027 UTC
  k?: number // 1 when the Moon is out of the way
  q?: "d" | "l" // Quadrantids: the peak itself is missed, in daylight (d) or with the source too low (l)
  w?: 1 | 2 // Geminids: 1 the night of the 14th is best, 2 both nights are about equal
  d?: "n" | "s" // which end of the country
  m?: number // most of the Sun covered anywhere in the country, %
  o?: number; t?: number // % covered in this city, and when
  u?: "r" | "s"; g?: "r" | "s" // u: under way at sunrise or sunset. g: only the edge of it, at sunrise or sunset
  c?: number; f?: number; md?: number // full eclipse in this city, somewhere in the country, longest in seconds
}
export type City = { cap: string; tz: string; v: Record<string, Vis | 0> }
export type Country = { c: string; n: string; z: City[] }
export type Places = { places: Country[]; zones: Record<string, string[]> }
export type Place = City & { c: string; n: string }

export const placeAt = (p: Country | undefined, i: number): Place | undefined =>
  p && { c: p.c, n: p.n, ...(p.z[i] ?? p.z[0]) }

// The city in this country whose clock matches a time zone
const clock = (timeZone: string, iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso))
export function cityFor(p: Country, zone: string) {
  const same = (tz: string, isos: string[]) => isos.every((t) => clock(tz, t) === clock(zone, t))
  const both = p.z.findIndex((z) => same(z.tz, ["2027-01-15T12:00Z", "2027-07-15T12:00Z"]))
  return Math.max(0, both >= 0 ? both : p.z.findIndex((z) => same(z.tz, ["2027-01-15T12:00Z"])))
}

const THE = new Set(["US", "GB", "PH", "NL", "AE", "DO", "BS", "GM", "MV", "CF", "CD", "CG", "CZ", "SC", "SB", "MH", "KM", "FK", "KY", "CK", "FO", "TC", "VG", "VI", "MP"])
export const placeName = (p: { c: string; n: string }) => (THE.has(p.c) ? `the ${p.n}` : p.n)

export const T0 = Date.UTC(2027, 0, 1)
const at = (min: number) => new Date(T0 + min * 6e4)
const day = (d: Date, timeZone?: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone }).format(d)
const hour = (d: Date, timeZone?: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(d)
export const localTime = (iso: string, tz?: string) => `${day(new Date(iso), tz)}, ${hour(new Date(iso), tz)}`

function span(v: Vis, tz: string) {
  const a = at(v.a!), b = at(v.b!)
  const [da, db] = [day(a, tz), day(b, tz)]
  return `${da}, ${hour(a, tz)} to ${da === db ? "" : db + ", "}${hour(b, tz)}`
}
const minutes = (s: number) => (s < 60 ? "less than a minute" : s < 120 ? "over a minute" : `over ${Math.floor(s / 60)} minutes`)
const round = (m: number) => (m > 5 ? Math.min(95, Math.round(m / 5) * 5) : m)

export type Note = { visible: boolean; text: string }

export function noteFor(e: SkyEvent, p: Place): Note {
  const v = p.v[e.id]
  const name = placeName(p)
  if (v === undefined) return { visible: true, text: "" } // the same everywhere
  if (v === 0) {
    const why =
      e.kind === "meteors" ? "These meteors come from a part of the sky that stays too low, or it doesn't get dark enough."
      : e.id === "penumbral" ? "It happens while the Moon is below your horizon or the sky is bright."
      : e.kind === "eclipse" ? "The Moon's shadow doesn't reach you."
      : e.id === "venus-morning" ? "Venus is too close to the horizon, or the sky is too bright."
      : "The planets are too close to the horizon by the time the sky is dark enough."
    return { visible: false, text: why }
  }
  if (e.id === "penumbral")
    return {
      visible: true,
      text: v.s === "p" ? `Only from parts of ${name}, where the sky is dark and the Moon is up.` : `Middle of the eclipse in ${p.cap}: ${localTime(e.at!, p.tz)}.`,
    }
  if (e.kind === "eclipse") {
    const full = e.id === "annular" ? "The full ring" : "Totality"
    const here = v.t !== undefined ? `${day(at(v.t), p.tz)}, ${hour(at(v.t), p.tz)}` : ""
    if (v.c) return { visible: true, text: `${full} is visible from ${p.cap}, around ${here}. It lasts ${minutes(v.md!)} at its longest in ${name}.` }
    const edge = v.u === "r" ? " It's already under way at sunrise." : v.u === "s" ? " The Sun sets before it's over." : ""
    const partial =
      v.o !== undefined ? ` ${p.cap} sees a partial eclipse: ${v.o < 1 ? "under 1" : v.o}% of the Sun covered, deepest at ${here}.${edge}`
      : v.g ? ` ${p.cap} only catches the ${v.g === "r" ? "end of it, right after sunrise" : "start of it, just before sunset"}.`
      : ""
    if (v.f) return { visible: true, text: `${full} is visible from parts of ${name}, for ${minutes(v.md!)} at its longest.${partial}` }
    const canada = p.c === "CA" && e.id === "total-eclipse" && p.cap !== "St. John's" ? " St. John's gets the best view, and the eclipse is already under way there at sunrise." : ""
    if (partial) return { visible: true, text: `Partial only.${partial}${v.m! > (v.o ?? 0) + 4 ? ` Up to about ${round(v.m!)}% elsewhere in ${name}.` : ""}${canada}` }
    return { visible: true, text: v.m! <= 1 ? `Only a tiny bite out of the Sun, from the edge of ${name}. Nothing from ${p.cap}.` : `Partial, and only from parts of ${name}, with about ${round(v.m!)}% of the Sun covered at most. Nothing from ${p.cap}.${canada}` }
  }
  if (v.s === "p") return { visible: true, text: `Only from the far ${v.d === "n" ? "north" : "south"} of ${name}, and only a few meteors.` }
  const low = v.s === "l" ? (e.kind === "meteors" ? " The shower stays low from there, so expect only a few." : " It's very low, so find a flat, clear horizon.") : ""
  if (e.id === "leonids") return { visible: true, text: `Best time in ${p.cap}: about ${hour(at(v.a!), p.tz)} to ${hour(at(v.b!), p.tz)}, on any of these nights.${low}` }
  const moon = e.kind === "meteors" && v.k === 0 ? " The Moon is up too." : ""
  const missed = v.q ? ` The peak itself is at ${hour(new Date(e.at!), p.tz)} on ${day(new Date(e.at!), p.tz)}, ${v.q === "d" ? "in daylight" : "while the meteors' part of the sky is still low"}, so expect far fewer than 80 an hour.` : ""
  const nights = v.w === 2 ? " The next night is about as good." : ""
  return { visible: true, text: `Best time in ${p.cap}: ${span(v, p.tz)}.${nights}${missed}${moon}${low}` }
}

// The short version for a closed card: just when to look
export function timeFor(e: SkyEvent, p?: Place): string {
  const v = p?.v[e.id]
  if (!p || !v) return e.time
  const parts = `parts of ${placeName(p)}`
  if (e.id === "penumbral") return v.s === "p" ? `Only from ${parts}` : `Deepest on ${localTime(e.at!, p.tz)}`
  if (e.kind === "eclipse") {
    const when = v.t !== undefined ? hour(at(v.t), p.tz) : ""
    if (v.c) return `${e.id === "annular" ? "Full ring" : "Total"} in ${p.cap} at ${when}`
    if (v.f) return `${e.id === "annular" ? "Full ring" : "Total"} from ${parts}`
    if (when) return `Partial in ${p.cap}, deepest at ${when}`
    if (v.g) return `Partial, only right ${v.g === "r" ? "after sunrise" : "before sunset"}`
    return `Partial, only from ${parts}`
  }
  if (v.a === undefined) return `Only from ${parts}`
  if (e.id === "leonids") return `${hour(at(v.a), p.tz)} to ${hour(at(v.b!), p.tz)}, any of these nights`
  return span(v, p.tz)
}
