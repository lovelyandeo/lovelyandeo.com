import type { SkyEvent } from "@/lib/sky-2027"

// What each country can see, calculated ahead of time for its capital (and across the country for eclipses).
// s: y visible, l low or weak, p only from parts of the country. 0: not visible.
export type Vis = {
  s: "y" | "l" | "p"
  a?: number; b?: number // best window, minutes since 1 Jan 2027 UTC
  k?: number // 1 when the Moon is out of the way
  d?: "n" | "s" // which end of the country
  m?: number // most of the Sun covered anywhere in the country, %
  o?: number; t?: number // % covered at the capital, and when
  c?: number; f?: number; md?: number // full eclipse at the capital, somewhere in the country, longest in seconds
}
export type Place = { c: string; n: string; cap: string; tz: string; v: Record<string, Vis | 0> }
export type Places = { places: Place[]; zones: Record<string, string[]> }

const THE = new Set(["US", "GB", "PH", "NL", "AE", "DO", "BS", "GM", "MV", "CF", "CD", "CG", "CZ", "SC", "SB", "MH", "KM", "FK", "KY", "CK", "FO", "TC", "VG", "VI", "MP"])
export const placeName = (p: Place) => (THE.has(p.c) ? `the ${p.n}` : p.n)

const at = (min: number) => new Date(Date.UTC(2027, 0, 1) + min * 6e4)
const day = (d: Date, timeZone: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone }).format(d)
const hour = (d: Date, timeZone: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(d)

function span(v: Vis, tz: string) {
  const a = at(v.a!), b = at(v.b!)
  const [da, db] = [day(a, tz), day(b, tz)]
  return `${da}, ${hour(a, tz)} to ${da === db ? "" : db + ", "}${hour(b, tz)}`
}
const minutes = (s: number) => (s < 60 ? "less than a minute" : s < 120 ? "over a minute" : `over ${Math.floor(s / 60)} minutes`)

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
      : "The planets are too close to the horizon by the time the sky is dark enough."
    return { visible: false, text: why }
  }
  if (e.id === "penumbral")
    return {
      visible: true,
      text: v.s === "p" ? `Only from parts of ${name}, where the sky is dark and the Moon is up.` : `Middle of the eclipse: ${day(new Date(e.at!), p.tz)}, ${hour(new Date(e.at!), p.tz)} in ${p.cap}.`,
    }
  if (e.kind === "eclipse") {
    const full = e.id === "annular" ? "The full ring" : "Totality"
    const here = v.t !== undefined ? `${day(at(v.t), p.tz)}, ${hour(at(v.t), p.tz)}` : ""
    if (v.c) return { visible: true, text: `${full} is visible from ${p.cap}, around ${here}. It lasts ${minutes(v.md!)} at its longest in ${name}.` }
    const partial = v.o !== undefined ? ` ${p.cap} sees a partial eclipse: ${v.o < 1 ? "under 1" : v.o}% of the Sun covered, deepest at ${here}.` : ""
    if (v.f) return { visible: true, text: `${full} is visible from parts of ${name}, for ${minutes(v.md!)} at its longest.${partial}` }
    if (partial) return { visible: true, text: `Partial only.${partial}${v.m! > v.o! + 4 ? ` Up to ${v.m}% elsewhere in ${name}.` : ""}` }
    return { visible: true, text: v.m! <= 1 ? `Only a tiny bite out of the Sun, from the edge of ${name}. Nothing from ${p.cap}.` : `Partial, and only from parts of ${name}, with up to ${v.m}% of the Sun covered. Nothing from ${p.cap}.` }
  }
  if (v.s === "p") return { visible: true, text: `Only from the far ${v.d === "n" ? "north" : "south"} of ${name}, and only a few meteors.` }
  const low = v.s === "l" ? (e.kind === "meteors" ? " The shower stays low from there, so expect only a few." : " It's very low, so find a flat, clear horizon.") : ""
  const moon = e.kind === "meteors" && v.k === 0 ? " The Moon is up too." : ""
  return { visible: true, text: `Best time in ${p.cap}: ${span(v, p.tz)}.${moon}${low}` }
}

export const localTime = (iso: string, tz: string) => `${day(new Date(iso), tz)}, ${hour(new Date(iso), tz)}`
