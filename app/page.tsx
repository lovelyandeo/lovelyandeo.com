"use client"

import { useState, useEffect } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronUp,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkle,
  Users,
  Wallet,
  X,
} from "lucide-react"

// Orbital editorial palette
// paper #f6f1ea · paper-2 #efe7dc · card #fffdf9 · line #e4dccf · ink #141a4d · ink-soft #4a5080
// royal #2d3aa6 · salmon #e8957e · salmon text #a84a2a · gold #c78b22 · gold text #8a5d0f

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

const navItems = [
  { label: "Now", href: "#now" },
  { label: "Research", href: "#research" },
  { label: "Leadership", href: "#leadership" },
  { label: "Recognition", href: "#recognition" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "#contact" },
]

const facts = [
  ["MASc", "Aerospace, University of Toronto"],
  ["Magna Cum Laude", "BS Physics, UP Diliman"],
  ["1,000+", "students reached by SEDS Philippines"],
  ["Gawad Tsanselor", "UP Diliman's highest student award"],
]

const milestones = [
  { date: "Nov 2026", text: "Joined Resonance as a Space Market Intelligence Analyst" },
  { date: "Oct 2026", text: "Completed my MASc in Aerospace Science and Engineering, University of Toronto" },
  { date: "Jun 2024", text: "BS Physics, Magna Cum Laude, and the Gawad Tsanselor award, UP Diliman" },
  { date: "Apr 2021", text: "Founded SEDS Philippines, the country's first nationwide student space organization" },
]

const research = [
  {
    title: "Anomaly detection for space robotic inspection",
    where: "Toronto Robotics and AI Laboratory (TRAILab), University of Toronto",
    when: "2024 – 2026",
    label: "Master's research",
    text: "Built an anomaly detection pipeline for space robotic inspection, specifically for Canadarm3, supervised by Prof. Steven Waslander.",
    tags: ["Deep learning", "Computer vision", "Space robotics"],
  },
  {
    title: "Tracking resident space objects with event-based vision",
    where: "Data and Computation Research Group, UP Diliman",
    when: "2024",
    label: "Undergraduate research",
    text: "Simulated resident space object tracking for space situational awareness using neuromorphic, event-based vision sensors.",
    tags: ["Event-based vision", "Space situational awareness"],
  },
  {
    title: "Mapping household wealth from satellite data",
    where: "Data and Computation Research Group, UP Diliman",
    when: "2023",
    label: "Undergraduate research",
    text: "Used machine learning on MOSAIKS satellite features to predict wealth indices of Philippine household clusters.",
    tags: ["Machine learning", "Remote sensing", "Social impact"],
  },
]

const awards = [
  {
    name: "Gawad Tsanselor para sa Natatanging Mag-aaral",
    by: "University of the Philippines Diliman · 2024",
    text: "The university's highest honour for students, recognising academic excellence, leadership and service.",
  },
  {
    name: "Magna Cum Laude, BS Physics",
    by: "University of the Philippines Diliman · 2024",
    text: "Graduated with high honours from the National Institute of Physics.",
  },
  {
    name: "Angelo King Scholarship",
    by: "Angelo King Foundation · 2021",
    text: "Merit scholarship supporting my undergraduate studies.",
  },
]

function SectionHeader({ n, kicker, title, intro }: { n: string; kicker: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 md:mb-14 max-w-3xl">
      <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-3 flex items-center gap-3">
        <span>{n}</span>
        <span className="h-px w-10 bg-[#e8957e]" />
        <span>{kicker}</span>
      </div>
      <h2 className="font-display text-4xl sm:text-5xl text-[#141a4d] mb-4">{title}</h2>
      {intro && <p className="text-base sm:text-lg text-[#4a5080] leading-relaxed">{intro}</p>}
    </div>
  )
}

function OrbitPortrait() {
  return (
    <div className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px]">
      <svg viewBox="0 0 420 420" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <ellipse cx="210" cy="210" rx="205" ry="88" fill="none" stroke="#e8957e" strokeWidth="1.2" transform="rotate(-24 210 210)" />
        <circle cx="210" cy="210" r="196" fill="none" stroke="#141a4d" strokeOpacity="0.12" strokeDasharray="2 7" />
        <g className="animate-orbit">
          <circle cx="210" cy="14" r="9" fill="#c78b22" />
        </g>
        <g className="animate-orbit-slow">
          <circle cx="406" cy="210" r="6" fill="#2d3aa6" />
          <circle cx="40" cy="300" r="4" fill="#e8957e" />
        </g>
      </svg>
      <div className="absolute inset-[18%] rounded-full overflow-hidden ring-[6px] ring-[#fffdf9] shadow-[0_20px_50px_-20px_rgba(20,26,77,0.45)]">
        <img
          src="/lovely-graduation.jpg"
          alt="Lovely Andeo holding her University of Toronto Master of Applied Science diploma"
          className="w-full h-full object-cover object-[60%_38%] scale-[1.6] origin-[60%_38%]"
        />
      </div>
    </div>
  )
}

function Sparkles() {
  const pts = [
    [8, 22, 3], [18, 70, 2], [32, 12, 2], [46, 84, 3], [58, 30, 2], [92, 18, 2], [88, 76, 3], [70, 92, 2],
  ]
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill={i % 3 === 0 ? "#c78b22" : "#141a4d"} opacity={i % 3 === 0 ? 0.7 : 0.18} />
      ))}
    </svg>
  )
}

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const top = document.documentElement.scrollTop
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(h > 0 ? (top / h) * 100 : 0)
      setScrolled(top > 40)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const year = new Date().getFullYear()

  return (
    <div className="orbital min-h-screen bg-[#f6f1ea] text-[#141a4d] font-body">
      {/* Progress line */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-50">
        <div className="h-full bg-[#e8957e] transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-[3px] left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled || mobileMenuOpen ? "bg-[#f6f1ea]/90 backdrop-blur-md border-b border-[#e4dccf]" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#" className="flex items-center gap-3" aria-label="Lovely Andeo, home">
              <span className="relative w-10 h-10 rounded-full bg-[#141a4d] flex items-center justify-center">
                <span className="font-display text-[#f6f1ea] text-lg">LA</span>
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#c78b22] ring-2 ring-[#f6f1ea]" />
              </span>
              <span className="hidden sm:block font-display text-lg">Lovely Andeo</span>
            </a>

            <div className="hidden lg:flex items-center gap-7">
              {navItems.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className={`text-[15px] transition-colors ${
                    label === "Tools"
                      ? "px-4 py-1.5 rounded-full border border-[#2d3aa6] text-[#2d3aa6] hover:bg-[#2d3aa6] hover:text-white"
                      : "text-[#4a5080] hover:text-[#141a4d]"
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-[#141a4d]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pb-4">
              {navItems.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="block py-3 text-lg border-t border-[#e4dccf] text-[#141a4d]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <Sparkles />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-5">space economy · aerospace · outreach</div>
              <h1 className="font-display text-5xl sm:text-7xl leading-[1.02] text-[#141a4d] mb-5">
                Hi, I'm <span className="italic text-[#2d3aa6]">Lovely</span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#4a5080] mb-6">
                <span className="text-lg">Space Market Intelligence Analyst at Resonance</span>
                <span className="flex items-center gap-1.5 text-sm">
                  <MapPin className="w-4 h-4 text-[#e8957e]" />
                  Toronto, Canada
                </span>
              </div>
              <p className="text-lg leading-relaxed text-[#2e3566] mb-8 max-w-xl">
                I track where the space industry is heading. Before that, I built AI for Canadarm3 inspection during my
                Master's at the University of Toronto, and I founded SEDS Philippines to open space careers to students
                across the country.
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a
                  href="#now"
                  className="inline-flex items-center gap-2 bg-[#2d3aa6] hover:bg-[#232e8a] text-white px-6 py-3 rounded-full transition-colors"
                >
                  See my work <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[#141a4d]/25 hover:border-[#141a4d] px-6 py-3 rounded-full transition-colors"
                >
                  Get in touch
                </a>
              </div>
              <div className="flex gap-2">
                {[
                  { label: "LinkedIn", href: LINKEDIN, icon: Linkedin },
                  { label: "Instagram", href: INSTAGRAM, icon: Instagram },
                ].map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#e4dccf] bg-[#fffdf9] flex items-center justify-center text-[#4a5080] hover:text-[#2d3aa6] hover:border-[#2d3aa6] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <OrbitPortrait />
            </div>
          </div>
        </div>
      </section>

      {/* Credentials strip */}
      <section className="px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-y border-[#e4dccf]">
          {facts.map(([big, small], i) => (
            <div
              key={i}
              className={`py-6 px-4 border-[#e4dccf] ${i % 2 ? "border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${
                i > 1 ? "border-t lg:border-t-0" : ""
              }`}
            >
              <div className="font-display text-2xl sm:text-3xl text-[#2d3aa6] leading-tight">{big}</div>
              <div className="text-sm text-[#4a5080] mt-1">{small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Now */}
      <section id="now" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full border border-dashed border-[#e8957e]" aria-hidden="true" />
            <img
              src="/lovely-aviation.jpg"
              alt="Lovely Andeo at an aerospace museum, in front of a Canadian delta-wing aircraft"
              className="relative w-full max-w-md mx-auto lg:mx-0 aspect-[4/5] object-cover object-[50%_45%] rounded-2xl"
            />
          </div>
          <div>
            <SectionHeader n="01" kicker="now" title="Making sense of the space economy" />
            <p className="text-lg text-[#2e3566] leading-relaxed mb-5">
              I'm a Space Market Intelligence Analyst at Resonance, working on Space Insider. I research the companies,
              funding rounds and partnerships shaping the space industry, and turn them into analysis people can act on.
            </p>
            <p className="text-lg text-[#2e3566] leading-relaxed mb-10">
              My background spans physics, AI and space robotics, so I like getting into the technical detail behind
              the headlines.
            </p>
            <ol className="relative border-l border-dashed border-[#e8957e] ml-2 space-y-6">
              {milestones.map((m, i) => (
                <li key={i} className="pl-7 relative">
                  <span
                    className={`absolute -left-[8px] top-1 w-[15px] h-[15px] rounded-full border-2 border-[#2d3aa6] ${
                      i === 0 ? "bg-[#2d3aa6] animate-pulse-dot" : "bg-[#f6f1ea]"
                    }`}
                  />
                  <div className="font-mono-x text-sm text-[#a84a2a] mb-0.5">{m.date}</div>
                  <div className="text-[#141a4d] leading-snug">{m.text}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#efe7dc] scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            n="02"
            kicker="research"
            title="Research"
            intro="AI and space technology, from robotic inspection in orbit to reading the Earth from satellite data."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {research.map((p, i) => (
              <article
                key={i}
                className={`bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 sm:p-7 flex flex-col hover:border-[#2d3aa6]/40 transition-colors ${
                  i === 0 ? "lg:col-span-2 lg:p-10" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      i === 0 ? "bg-[#2d3aa6] text-white" : "bg-[#141a4d]/[0.07] text-[#141a4d]"
                    }`}
                  >
                    {p.label}
                  </span>
                  <span className="font-mono-x text-sm text-[#4a5080]">{p.when}</span>
                </div>
                <h3 className={`font-display text-[#141a4d] mb-3 leading-snug ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                  {p.title}
                </h3>
                <p className={`text-[#4a5080] leading-relaxed mb-4 ${i === 0 ? "text-lg max-w-3xl" : ""}`}>{p.text}</p>
                <div className="text-sm text-[#a84a2a] mb-5">{p.where}</div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-sm rounded-full border border-[#e4dccf] text-[#2e3566]">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            n="03"
            kicker="leadership"
            title="Building space communities"
            intro="I believe more people should get a shot at space careers, so I build the programs that make that possible."
          />
          <article className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] bg-[#fffdf9] border border-[#e4dccf] rounded-2xl overflow-hidden mb-6">
            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-2 text-sm text-[#a84a2a] mb-3">
                <Users className="w-4 h-4" />
                Founder · Chairperson 2021 – 2024
              </div>
              <h3 className="font-display text-3xl text-[#141a4d] mb-1 leading-snug">SEDS Philippines</h3>
              <div className="font-mono-x text-sm text-[#4a5080] mb-5">Apr 2021 – present</div>
              <p className="text-[#4a5080] leading-relaxed mb-6 text-lg">
                Founded the Philippines' first nationwide student space organization, giving 1,000+ students across 15
                universities a way into the space sector.
              </p>
              <ul className="space-y-2.5 mb-7">
                {[
                  "Led the organization as chairperson for three years",
                  "Built partnerships with local and international space organizations",
                  "Created the SEDSPH Upskill Groups program",
                ].map((t, j) => (
                  <li key={j} className="flex items-start gap-3 text-[#2e3566]">
                    <Sparkle className="w-4 h-4 text-[#c78b22] mt-1 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Instagram", href: "https://www.instagram.com/seds.ph/", icon: Instagram },
                  { label: "LinkedIn", href: "https://www.linkedin.com/company/seds-philippines/", icon: Linkedin },
                ].map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border border-[#e4dccf] text-[#2e3566] hover:border-[#2d3aa6] hover:text-[#2d3aa6] transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="relative min-h-[260px] bg-[#141a4d]">
              <img src="/sedsph.JPG" alt="SEDS Philippines members" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </article>
          <article className="flex flex-col sm:flex-row gap-5 sm:items-center bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 sm:p-8">
            <img src="/sgac.png" alt="Space Generation Advisory Council logo" className="w-20 h-20 rounded-xl object-cover border border-[#e4dccf]" />
            <div className="flex-1">
              <div className="font-mono-x text-sm text-[#4a5080] mb-1">Feb – Nov 2024</div>
              <h3 className="font-display text-2xl text-[#141a4d] mb-1">Space Generation Advisory Council</h3>
              <p className="text-[#4a5080] leading-relaxed">
                ACHIEVED Academy Students Manager: ran a virtual program for 60 students worldwide, covering systems
                engineering and launch operations.
              </p>
            </div>
            <a
              href="https://spacegeneration.org/epd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border border-[#e4dccf] text-[#2e3566] hover:border-[#2d3aa6] hover:text-[#2d3aa6] transition-colors self-start sm:self-center"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Website
            </a>
          </article>
        </div>
      </section>

      {/* Recognition */}
      <section id="recognition" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#efe7dc] scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader n="04" kicker="recognition" title="Honours and awards" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {awards.map((a, i) => (
              <div key={i} className="bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 sm:p-7">
                <div className="relative w-14 h-14 mb-5">
                  <span className="absolute inset-0 rounded-full bg-[#c78b22]/15" />
                  <span className="absolute -inset-1.5 rounded-full border border-dashed border-[#c78b22]/60" />
                  <Award className="absolute inset-0 m-auto w-6 h-6 text-[#8a5d0f]" />
                </div>
                <h3 className="font-display text-xl text-[#141a4d] mb-1.5 leading-snug">{a.name}</h3>
                <div className="font-mono-x text-xs text-[#a84a2a] mb-3">{a.by}</div>
                <p className="text-[15px] text-[#4a5080] leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools teaser */}
      <section className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <a
            href="/tools"
            className="group grid md:grid-cols-[1fr_auto] gap-6 items-center bg-[#fffdf9] border border-[#e4dccf] rounded-2xl p-6 sm:p-10 hover:border-[#2d3aa6] transition-colors"
          >
            <div>
              <div className="font-mono-x text-xs sm:text-sm text-[#a84a2a] mb-3">05 · tools</div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#141a4d] mb-3">Free tools I've built</h2>
              <p className="text-[#4a5080] leading-relaxed max-w-2xl">
                Start with the Budget, Save, Invest planner: plan every pay, see when your savings goals are done, then
                project your investments. It runs in your browser, so your numbers stay on your device.
              </p>
            </div>
            <span className="flex items-center gap-4">
              <span className="w-14 h-14 rounded-full bg-[#c78b22]/15 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-[#8a5d0f]" />
              </span>
              <span className="inline-flex items-center gap-2 bg-[#2d3aa6] group-hover:bg-[#232e8a] text-white px-5 py-3 rounded-full transition-colors">
                Open tools <ArrowUpRight className="w-4 h-4" />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-20 sm:py-24 px-5 sm:px-8 bg-[#141a4d] text-[#f6f1ea] overflow-hidden scroll-mt-16">
        <svg className="absolute -right-40 -top-40 w-[560px] h-[560px] opacity-60 pointer-events-none" viewBox="0 0 560 560" aria-hidden="true">
          <circle cx="280" cy="280" r="270" fill="none" stroke="#2d3aa6" strokeWidth="1" />
          <circle cx="280" cy="280" r="190" fill="none" stroke="#2d3aa6" strokeWidth="1" strokeDasharray="3 8" />
          <g className="animate-orbit">
            <circle cx="280" cy="10" r="8" fill="#c78b22" />
          </g>
        </svg>
        <div className="max-w-6xl mx-auto relative">
          <div className="font-mono-x text-xs sm:text-sm text-[#e8957e] mb-3">06 · contact</div>
          <h2 className="font-display text-4xl sm:text-6xl mb-5">Let's connect</h2>
          <p className="text-lg text-[#c9cdea] leading-relaxed mb-10 max-w-xl">
            Want to talk about the space industry, research, or space education? I'd love to hear from you.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] px-6 py-3 rounded-full transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              Message me on LinkedIn
            </a>
            <a
              href="mailto:lovely.andeo@mail.utoronto.ca"
              className="inline-flex items-center gap-2 border border-[#f6f1ea]/30 hover:border-[#f6f1ea] px-6 py-3 rounded-full transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email me
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d1238] text-[#9aa1cf] py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {year} Lovely Andeo</p>
          <p className="font-mono-x text-xs">Bridging cultures, building communities, reaching for the stars.</p>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#141a4d] text-white flex items-center justify-center shadow-lg transition-opacity ${
          scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  )
}
