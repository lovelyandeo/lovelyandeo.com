// The 2027 sky calendar. One list feeds the page and the calendar file.
// Dates checked 29 Dec 2026: meteor showers from the IMO 2027 Meteor Shower Calendar (cross-checked with the
// American Meteor Society), eclipses from NASA and EclipseWise, seasons from
// the US Naval Observatory, planets and Moon calculated with astronomy-engine.

export type Kind = "meteors" | "planets" | "moon" | "eclipse" | "seasons"
export type Rating = "Must see" | "Great" | "Good" | "Tricky this year"

export type SkyEvent = {
  id: string
  start: string // first local date, YYYY-MM-DD
  end: string // last local date, inclusive
  when: string
  title: string
  kind: Kind
  rating?: Rating
  at?: string // exact moment, UTC
  atLabel?: string
  time: string // short answer to "when do I look", before a country is picked
  line: string // the one line shown on the closed card
  day?: boolean // happens in daylight or before dawn, so "today", not "tonight"
  what: string
  look: string
  where: string
  gear: "Just your eyes" | "Eclipse glasses" | "Small telescope for the rings"
  pick?: string // short line for the top picks
}

export const events: SkyEvent[] = [
  {
    id: "quadrantids", start: "2027-01-03", end: "2027-01-04", when: "Night of 3 to 4 January",
    title: "Quadrantid meteor shower", kind: "meteors", rating: "Great", at: "2027-01-04T03:25:00Z", atLabel: "Peak",
    time: "After midnight until dawn",
    line: "The year's first meteor shower, with almost no Moon",
    what: "The first meteor shower of the year, and a strong one: around 80 meteors an hour at its peak, in a perfect dark sky. The peak only lasts a few hours, so far from it you'll see fewer. The Moon is a thin crescent, so it barely gets in the way.",
    look: "After midnight until dawn. Go somewhere dark and give your eyes 20 minutes to adjust.",
    where: "Northern Hemisphere. The peak is timed best for Europe and western Asia.", gear: "Just your eyes",
    pick: "Go somewhere dark after midnight and give your eyes 20 minutes.",
  },
  {
    id: "venus-morning", start: "2027-01-03", end: "2027-01-03", when: "Around 3 January",
    title: "Venus, the bright morning star", kind: "planets", rating: "Great",
    time: "Two hours before sunrise",
    line: "Brilliant before sunrise, for most of January", day: true,
    what: "Venus is as far from the Sun in the sky as it gets this year on the morning side, so it's up well before sunrise. It's the brightest thing in the sky after the Sun and Moon.",
    look: "In the last two hours before sunrise, looking southeast from the north or east from the south. Any clear morning in January works.",
    where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "supermoon", start: "2027-01-22", end: "2027-01-22", when: "22 January",
    title: "The closest full Moon of the year", kind: "moon", rating: "Good", at: "2027-01-22T12:17:00Z", atLabel: "Full Moon",
    time: "Around sunset, at moonrise",
    line: "A supermoon, slightly bigger and brighter than usual",
    what: "A supermoon: the Moon is full while it's near its closest point to Earth, about 357,600 km away. It looks slightly bigger and brighter than usual.",
    look: "At moonrise, around sunset, when it sits low behind buildings or trees.",
    where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "mercury", start: "2027-02-03", end: "2027-02-03", when: "Around 3 February",
    title: "Mercury in the evening sky", kind: "planets", rating: "Good",
    time: "Half an hour after sunset",
    line: "The hardest bright planet to catch, low after sunset",
    what: "Mercury is the hardest bright planet to catch because it stays close to the Sun. For the Northern Hemisphere, this is one of its better evenings of the year.",
    look: "Low in the west, from about half an hour after sunset until it sinks too low. Wait until the Sun has fully set.",
    where: "Everywhere, easiest from the Northern Hemisphere", gear: "Just your eyes",
  },
  {
    id: "annular", start: "2027-02-06", end: "2027-02-06", when: "6 February",
    title: "Ring of fire solar eclipse", kind: "eclipse", rating: "Must see", at: "2027-02-06T15:59:00Z", atLabel: "Middle of the eclipse",
    time: "In the daytime",
    line: "The Sun becomes a bright ring. Eclipse glasses needed.", day: true,
    what: "An annular eclipse: the Moon is too far away to cover the whole Sun, so a bright ring is left around it. The ring lasts nearly 8 minutes at its longest.",
    look: "Daytime in South America, late in the day in West Africa. You need eclipse glasses the whole time.",
    where: "Ring: parts of Chile, Argentina, Uruguay, southern Brazil, Ivory Coast, Ghana, Togo, Benin and Nigeria. Partial: much of South America and Africa.",
    gear: "Eclipse glasses",
  },
  {
    id: "jupiter", start: "2027-02-10", end: "2027-02-11", when: "10 to 11 February",
    title: "Jupiter at its brightest", kind: "planets", rating: "Great",
    time: "All night",
    line: "Up all night, and brighter than any star",
    what: "Jupiter is opposite the Sun, so it's up all night and at its brightest of the year. Binoculars held steady will show up to four of its moons.",
    look: "Any time after dark. It rises in the east at sunset and is highest around midnight. It stays bright for weeks.",
    where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "mars", start: "2027-02-19", end: "2027-02-19", when: "19 February",
    title: "Mars at opposition", kind: "planets", rating: "Must see",
    time: "All night",
    line: "A steady orange point, up all night, near Jupiter",
    what: "Mars is directly opposite the Sun, so it's up all night and at its brightest for the year. Look for a steady orange point with bright Jupiter nearby, both in the constellation Leo.",
    look: "Any time after dark, highest around midnight. The whole of February works.",
    where: "Everywhere", gear: "Just your eyes",
    pick: "Up all night and at its brightest for the year.",
  },
  {
    id: "penumbral", start: "2027-02-20", end: "2027-02-21", when: "Night of 20 to 21 February",
    title: "Faint lunar eclipse", kind: "eclipse", rating: "Good", at: "2027-02-20T23:12:00Z", atLabel: "Middle of the eclipse",
    time: "Evening and night",
    line: "One side of the full Moon looks slightly darker",
    what: "The full Moon passes through the outer part of Earth's shadow. It's subtle: one side of the Moon looks a little darker, as if it's slightly smudged.",
    look: "Around the time below, if it's dark where you are and the Moon is up.",
    where: "Europe and Africa are best placed. Also parts of the Americas and Asia.", gear: "Just your eyes",
  },
  {
    id: "march-equinox", start: "2027-03-20", end: "2027-03-20", when: "20 March",
    title: "March equinox", kind: "seasons", at: "2027-03-20T20:25:00Z", atLabel: "Equinox",
    time: "At sunset",
    line: "Day and night are close to equal", day: true,
    what: "Day and night are close to equal everywhere. It's the start of spring in the north and autumn in the south.",
    look: "Watch where the Sun sets: it's almost exactly due west.", where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "lyrids", start: "2027-04-22", end: "2027-04-23", when: "Night of 22 to 23 April",
    title: "Lyrid meteor shower", kind: "meteors", rating: "Tricky this year", at: "2027-04-23T01:40:00Z", atLabel: "Peak",
    time: "After midnight until dawn",
    line: "A bright Moon hides all but the brightest",
    what: "Usually around 18 meteors an hour, but the Moon was full only two days before, so expect to see just the brightest ones.",
    look: "After midnight, facing away from the Moon.", where: "Best from the Northern Hemisphere", gear: "Just your eyes",
  },
  {
    id: "eta-aquariids", start: "2027-05-05", end: "2027-05-06", when: "Night of 5 to 6 May",
    title: "Eta Aquariid meteor shower", kind: "meteors", rating: "Great", at: "2027-05-06T09:00:00Z", atLabel: "Peak",
    time: "Last two hours before dawn",
    line: "Dust from Halley's Comet, in a properly dark sky",
    what: "Fast meteors made of dust from Halley's Comet, up to about 50 an hour in ideal conditions. It's new Moon, so the sky is properly dark.",
    look: "The last two hours before dawn.",
    where: "Best from the tropics and the Southern Hemisphere, including the Philippines and Australia. Fewer from the north.", gear: "Just your eyes",
  },
  {
    id: "venus-saturn", start: "2027-05-07", end: "2027-05-08", when: "7 to 8 May",
    title: "Venus meets Saturn", kind: "planets", rating: "Good",
    time: "The hour before sunrise",
    line: "Two planets side by side before sunrise", day: true,
    what: "The two planets sit just over one Moon's width apart. Venus is the very bright one.",
    look: "Low in the east, in the last hour or so before sunrise. Stop looking before the Sun comes up. The morning of 8 May is the best one.",
    where: "Everywhere, easiest from the tropics and the Southern Hemisphere", gear: "Just your eyes",
  },
  {
    id: "june-solstice", start: "2027-06-21", end: "2027-06-21", when: "21 June",
    title: "June solstice", kind: "seasons", at: "2027-06-21T14:11:00Z", atLabel: "Solstice",
    time: "At sunset",
    line: "Longest day in the north, shortest in the south", day: true,
    what: "The longest day of the year in the north and the shortest in the south.",
    look: "Watch the sunset: it's at its farthest point north along the horizon.", where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "delta-aquariids", start: "2027-07-30", end: "2027-07-31", when: "Night of 30 to 31 July",
    title: "Southern Delta Aquariid meteor shower", kind: "meteors", rating: "Good",
    time: "Midnight until dawn",
    line: "A gentle shower in a dark sky",
    what: "A gentle shower of about 25 meteors an hour at best, spread over a few nights. The Moon is a thin crescent, so the sky stays dark.",
    look: "From midnight until dawn.", where: "Best from the tropics and the Southern Hemisphere", gear: "Just your eyes",
  },
  {
    id: "total-eclipse", start: "2027-08-02", end: "2027-08-02", when: "2 August",
    title: "Total solar eclipse", kind: "eclipse", rating: "Must see", at: "2027-08-02T10:07:00Z", atLabel: "Middle of the eclipse",
    time: "Morning to early afternoon",
    line: "Day turns to twilight. Eclipse glasses needed.", day: true,
    what: "The big one. The Moon covers the whole Sun and day turns to twilight. Totality lasts up to 6 minutes 23 seconds in Egypt, one of the longest of this century.",
    look: "Morning in Spain and Morocco, around midday or early afternoon in Egypt. Keep your eclipse glasses on until the Sun is completely covered, and put them back on the moment it reappears.",
    where: "Total: southern Spain, Gibraltar, Morocco, Algeria, Tunisia, Libya, Egypt, the far northeast of Sudan, Saudi Arabia, Yemen and Somalia. Partial: most of Europe, much of Africa, the Middle East and South Asia. Also the far east of Canada, at sunrise.",
    gear: "Eclipse glasses",
    pick: "Southern Spain, North Africa and Egypt go dark, for over six minutes at its longest.",
  },
  {
    id: "perseids", start: "2027-08-12", end: "2027-08-13", when: "Night of 12 to 13 August",
    title: "Perseid meteor shower", kind: "meteors", rating: "Good", at: "2027-08-13T09:00:00Z", atLabel: "Peak, roughly",
    time: "After the Moon sets",
    line: "Wait for the Moon to set, then watch until dawn",
    what: "One of the year's most reliable showers, over 100 meteors an hour in ideal conditions. A bright Moon washes out the evening, then it sets and leaves a dark window before dawn.",
    look: "After the Moon sets, roughly 1 to 2:30 am in much of the north, until dawn.",
    where: "Best from the Northern Hemisphere", gear: "Just your eyes",
    pick: "Wait for the Moon to set, then watch until dawn.",
  },
  {
    id: "september-equinox", start: "2027-09-23", end: "2027-09-23", when: "23 September",
    title: "September equinox", kind: "seasons", at: "2027-09-23T06:02:00Z", atLabel: "Equinox",
    time: "At sunrise",
    line: "Day and night are close to equal again", day: true,
    what: "Day and night are close to equal again. It's the start of autumn in the north and spring in the south.",
    look: "Watch where the Sun rises: it's almost exactly due east.", where: "Everywhere", gear: "Just your eyes",
  },
  {
    id: "saturn", start: "2027-10-17", end: "2027-10-18", when: "17 to 18 October",
    title: "Saturn at its brightest", kind: "planets", rating: "Great",
    time: "All night",
    line: "Up all night. A small telescope shows the rings.",
    what: "Saturn is opposite the Sun, up all night and at its best of the year. You can see the planet with your eyes. To see the rings, you need a small telescope.",
    look: "Any time after dark, highest around midnight. It stays good for weeks.",
    where: "Everywhere", gear: "Small telescope for the rings",
  },
  {
    id: "orionids", start: "2027-10-21", end: "2027-10-22", when: "Night of 21 to 22 October",
    title: "Orionid meteor shower", kind: "meteors", rating: "Tricky this year",
    time: "After midnight until dawn",
    line: "More dust from Halley's Comet, but a bright Moon",
    what: "More dust from Halley's Comet, about 20 meteors an hour at best. This year a bright Moon is up at the same time.",
    look: "After midnight, facing away from the Moon.", where: "Both hemispheres", gear: "Just your eyes",
  },
  {
    id: "leonids", start: "2027-11-17", end: "2027-11-20", when: "17 to 20 November",
    title: "A possible Leonid meteor boost", kind: "meteors", rating: "Tricky this year",
    time: "After midnight until dawn",
    line: "Could be stronger than usual, but nobody is sure",
    what: "The Leonids usually give about 15 meteors an hour. In 2027 Earth may cross some old comet dust, and forecasts suggest it could briefly reach 40 to 50. It's uncertain, and a bright Moon is up too, so treat it as a bonus.",
    look: "After midnight until dawn, facing away from the Moon.",
    where: "Both hemispheres, better from the north", gear: "Just your eyes",
  },
  {
    id: "venus-mars", start: "2027-11-24", end: "2027-11-25", when: "24 to 25 November",
    title: "Venus meets Mars", kind: "planets", rating: "Great",
    time: "Half an hour after sunset",
    line: "Closer together than the full Moon is wide",
    what: "The two planets sit closer together than the width of the full Moon. Venus is dazzling. Mars is the faint one beside it, so binoculars help.",
    look: "Low in the west, from about half an hour after sunset until they sink too low. In much of the north that's an hour or so after sunset. In the tropics you get longer.",
    where: "Everywhere with a clear western horizon", gear: "Just your eyes",
  },
  {
    id: "geminids", start: "2027-12-13", end: "2027-12-15", when: "Nights of 13 to 14 and 14 to 15 December",
    title: "Geminid meteor shower", kind: "meteors", rating: "Tricky this year", at: "2027-12-14T20:00:00Z", atLabel: "Peak, roughly",
    time: "Late evening onwards",
    line: "The strongest shower, but under a full Moon",
    what: "Normally the best shower of the year, up to 150 meteors an hour. In 2027 it lands right on the full Moon, so you'll only see the bright ones. The Geminids make plenty of those, so it's still worth ten minutes.",
    look: "From late evening onwards, with the Moon behind you. In Europe, Africa, Asia and Australia, pick the night of the 14th to 15th. In the Americas both nights are about equal.", where: "Both hemispheres, better from the north", gear: "Just your eyes",
  },
  {
    id: "december-solstice", start: "2027-12-21", end: "2027-12-22", when: "21 to 22 December",
    title: "December solstice", kind: "seasons", at: "2027-12-22T02:42:00Z", atLabel: "Solstice",
    time: "The longest nights in the north",
    line: "Shortest day in the north, longest in the south", day: true,
    what: "The shortest day of the year in the north and the longest in the south.",
    look: "Long nights in the north make this a good week for stargazing.", where: "Everywhere", gear: "Just your eyes",
  },
]

// Moon phases, UTC
export const moons: { month: string; dark: string; full: string }[] = [
  { month: "January", dark: "7", full: "22" },
  { month: "February", dark: "6", full: "20" },
  { month: "March", dark: "8", full: "22" },
  { month: "April", dark: "6", full: "20" },
  { month: "May", dark: "6", full: "20" },
  { month: "June", dark: "4", full: "19" },
  { month: "July", dark: "4", full: "18" },
  { month: "August", dark: "2, 31", full: "17" },
  { month: "September", dark: "30", full: "15" },
  { month: "October", dark: "29", full: "15" },
  { month: "November", dark: "28", full: "14" },
  { month: "December", dark: "27", full: "13" },
]

export const dayAfter = (iso: string) => {
  const d = new Date(iso + "T00:00:00Z")
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}
export const details = (e: SkyEvent) => `${e.what}\n\nWhen to look: ${e.look}\nWhere: ${e.where}\nYou need: ${e.gear}`
export const PAGE_URL = "https://www.lovelyandeo.com/tools/sky-calendar"
