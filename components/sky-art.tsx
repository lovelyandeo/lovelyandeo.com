// A small picture of what each event looks like. Drawn on a 120 by 120 square of sky.
// The number of meteors follows how busy the shower is; planets and eclipses are simplified, not to scale.

const STARS = [[12, 20, 0.9], [30, 9, 0.7], [52, 24, 0.6], [88, 12, 0.9], [108, 30, 0.7], [16, 62, 0.6], [104, 66, 0.9], [38, 98, 0.8], [74, 106, 0.6], [98, 96, 0.7], [8, 104, 0.8], [62, 6, 0.6]]

// [x, y, length] of each streak; all of them point away from one spot, as in a real shower
const STREAKS = [[78, 46, 34], [36, 60, 30], [60, 82, 32], [94, 74, 24], [24, 36, 20], [44, 28, 16], [88, 26, 18], [18, 84, 22], [80, 98, 18]]
const COUNT: Record<string, number> = { quadrantids: 8, perseids: 9, geminids: 9, "eta-aquariids": 6, "delta-aquariids": 4, orionids: 3, lyrids: 3, leonids: 4 }
const FROM = [58, -6]

function Meteors({ id }: { id: string }) {
  const moon = ["lyrids", "orionids", "leonids", "geminids"].includes(id)
  return (
    <>
      {/* mirrored for some showers, so they do not all look the same */}
      {moon && <circle cx="96" cy="22" r="22" fill="#fff6da" opacity=".12" />}
      {moon && <circle cx="96" cy="22" r="11" fill="#fff6da" opacity=".9" />}
      <g transform={["perseids", "delta-aquariids", "leonids"].includes(id) ? "translate(120 0) scale(-1 1)" : undefined}>
      {STREAKS.slice(0, COUNT[id] ?? 5).map(([x, y, l], i) => {
        const dx = x - FROM[0], dy = y - FROM[1], d = Math.hypot(dx, dy)
        const tx = +(x - (dx / d) * l).toFixed(1), ty = +(y - (dy / d) * l).toFixed(1)
        return (
          <g key={i} opacity={moon ? 0.75 : 1}>
            {/* a trail that widens towards the head */}
            <path d={`M${tx} ${ty} L${(x - (dy / d) * 1.5).toFixed(1)} ${(y + (dx / d) * 1.5).toFixed(1)} L${(x + (dy / d) * 1.5).toFixed(1)} ${(y - (dx / d) * 1.5).toFixed(1)} Z`} fill="#dcdfff" opacity=".85" />
            <circle cx={x} cy={y} r="1.9" fill="#fff" />
          </g>
        )
      })}
      </g>
    </>
  )
}

const Glow = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <>
    <circle cx={x} cy={y} r={r * 2.4} fill={c} opacity=".1" />
    <circle cx={x} cy={y} r={r * 1.6} fill={c} opacity=".18" />
    <circle cx={x} cy={y} r={r} fill={c} />
  </>
)
const Hills = () => <path d="M0 120 V98 C20 88 34 96 52 92 C74 87 88 96 120 86 V120 Z" fill="#0c0b22" />
const Dusk = () => <rect y="30" width="120" height="90" fill="url(#sky-dusk-glow)" />
const Saturn = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-18)`}>
    <ellipse rx={r * 2} ry={r * 0.55} fill="none" stroke="#d9c08c" strokeWidth={r * 0.26} />
    <circle r={r} fill="#f0d9a4" />
    <path d={`M${-r} ${r * 0.1} A${r} ${r} 0 0 0 ${r} ${r * 0.1} Z`} fill="#dbbd84" />
    <path d={`M${-r * 2} 0 A${r * 2} ${r * 0.55} 0 0 0 ${r * 2} 0`} fill="none" stroke="#ecd6a6" strokeWidth={r * 0.26} />
  </g>
)
const Moon = ({ shade = false }: { shade?: boolean }) => (
  <>
    <circle cx="60" cy="58" r="46" fill="#fff6da" opacity=".1" />
    <circle cx="60" cy="58" r="33" fill="#fbf1d6" />
    <g fill="#d9cdb4">
      <circle cx="50" cy="46" r="9" />
      <circle cx="68" cy="54" r="7" />
      <circle cx="54" cy="68" r="6" />
      <circle cx="74" cy="72" r="4" />
      <circle cx="42" cy="62" r="3.5" />
    </g>
    {shade && <path d="M60 25 A33 33 0 0 1 60 91 A54 54 0 0 0 60 25 Z" fill="#2a2450" opacity=".2" />}
  </>
)

function Scene({ id }: { id: string }) {
  switch (id) {
    case "supermoon":
      return <Moon />
    case "penumbral":
      return <Moon shade />
    case "annular":
      return (
        <>
          <circle cx="60" cy="58" r="46" fill="#ffb45e" opacity=".16" />
          <circle cx="60" cy="58" r="33" fill="#ffc55c" />
          <circle cx="60" cy="58" r="28" fill="#15123a" />
        </>
      )
    case "total-eclipse":
      return (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d="M56 34 L60 8 L64 34 Z" fill="#fff" opacity={i % 2 ? 0.12 : 0.26} transform={`rotate(${i * 22.5} 60 58)`} />
          ))}
          <circle cx="60" cy="58" r="36" fill="#fff" opacity=".28" />
          <circle cx="60" cy="58" r="31" fill="#fff" />
          <circle cx="60" cy="58" r="29" fill="#0b0920" />
          <circle cx="80" cy="37" r="4" fill="#fff" />
          <circle cx="80" cy="37" r="9" fill="#fff" opacity=".25" />
        </>
      )
    case "jupiter":
      return (
        <>
          <Glow x={60} y={58} r={26} c="#ecd0a8" />
          <path d="M36 48 H84 M34.5 56 H85.5 M36 67 H84" stroke="#bd8a62" strokeWidth="4" opacity=".75" />
          <ellipse cx="70" cy="67" rx="6" ry="3.6" fill="#b8573f" />
          {[14, 24, 98, 110].map((x) => (
            <circle key={x} cx={x} cy="58" r="1.8" fill="#fff" />
          ))}
        </>
      )
    case "mars":
      return (
        <>
          <Glow x={60} y={58} r={24} c="#e8754a" />
          <path d="M44 50 C54 44 62 56 74 48 M42 64 C54 70 66 60 78 66" stroke="#a84527" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
          <ellipse cx="60" cy="36.5" rx="8" ry="2.6" fill="#ffe9dc" />
        </>
      )
    case "saturn":
      return <Saturn x={60} y={58} r={21} />
    case "mercury":
      return (
        <>
          <Dusk />
          <Glow x={70} y={66} r={5} c="#fff1dc" />
          <Hills />
        </>
      )
    case "venus-morning":
      return (
        <>
          <Dusk />
          <Glow x={56} y={42} r={10} c="#fffbe8" />
          <path d="M56 18 V66 M32 42 H80" stroke="#fffbe8" strokeWidth="1.4" opacity=".7" />
          <Hills />
        </>
      )
    case "venus-saturn":
      return (
        <>
          <Dusk />
          <Glow x={48} y={50} r={9} c="#fffbe8" />
          <Saturn x={78} y={62} r={6} />
          <Hills />
        </>
      )
    case "venus-mars":
      return (
        <>
          <Dusk />
          <Glow x={52} y={54} r={9} c="#fffbe8" />
          <Glow x={74} y={46} r={4} c="#ff8a5c" />
          <Hills />
        </>
      )
    case "iss":
      return (
        <>
          <path d="M-4 96 Q52 4 126 34" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" strokeDasharray="2 5" />
          <Glow x={74} y={35} r={4.5} c="#fff" />
          <Hills />
        </>
      )
    case "march-equinox":
    case "september-equinox":
    case "june-solstice":
    case "december-solstice": {
      const y = id === "june-solstice" ? 34 : id === "december-solstice" ? 74 : 56
      return (
        <>
          <Dusk />
          <path d={`M4 94 Q60 ${y * 2 - 94} 116 94`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="2 5" />
          <Glow x={60} y={y} r={11} c="#ffd27a" />
          <Hills />
        </>
      )
    }
    default:
      return <Meteors id={id} />
  }
}

export default function SkyArt({ id, className = "" }: { id: string; className?: string }) {
  const g = `sky-${id}`
  return (
    <svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15123a" />
          <stop offset="1" stopColor="#4a408f" />
        </linearGradient>
        <linearGradient id="sky-dusk-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e58f9b" stopOpacity="0" />
          <stop offset=".45" stopColor="#e58f9b" stopOpacity=".55" />
          <stop offset=".75" stopColor="#ffc38a" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#${g})`} />
      {STARS.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity=".7" />
      ))}
      <Scene id={id} />
    </svg>
  )
}
