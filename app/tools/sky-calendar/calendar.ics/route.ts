import data from "@/lib/sky-2027-places.json"
import { noteFor, placeAt, placeName, type Places } from "@/lib/sky-visibility"
import { dayAfter, details, events, PAGE_URL } from "@/lib/sky-2027"

// /tools/sky-calendar/calendar.ics is everything. ?c=PH keeps what that country can see, with its local times.
// &z=1 picks another city in that country, and &e=perseids gives a single event.

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n")
// Calendar files fold long lines at 75 bytes. City names can have accents, so count bytes and never split a character.
const fold = (s: string) => {
  let out = "", n = 0
  for (const ch of s) {
    const b = Buffer.byteLength(ch)
    if (n + b > 74) { out += "\r\n "; n = 1 }
    out += ch
    n += b
  }
  return out
}

export function GET(req: Request) {
  const q = new URL(req.url).searchParams
  const only = events.find((e) => e.id === q.get("e"))
  const place = placeAt((data as unknown as Places).places.find((p) => p.c === q.get("c")), Number(q.get("z")) || 0)
  const list = (only ? [only] : events).map((e) => ({ e, note: place ? noteFor(e, place) : null })).filter((x) => only || !x.note || x.note.visible)
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lovely Andeo//2027 Sky Calendar//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(place ? `2027 Sky Calendar from ${placeName(place)}` : "2027 Sky Calendar")}`,
    ...list.flatMap(({ e, note }) => [
      "BEGIN:VEVENT",
      `UID:${e.id}-2027@lovelyandeo.com`,
      "DTSTAMP:20261229T000000Z",
      `DTSTART;VALUE=DATE:${e.start.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${dayAfter(e.end).replace(/-/g, "")}`,
      `SUMMARY:${esc(e.title)}`,
      `DESCRIPTION:${esc((note?.text ? note.text + "\n\n" : "") + details(e))}`,
      `URL:${PAGE_URL}#${e.id}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ]
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="' + (only ? only.id + "-2027" : "2027-sky-calendar") + '.ics"' },
  })
}
