"use client"

import { useState, useEffect } from "react"
import MissionControl from "@/components/mission-control"
import SiteHeader from "@/components/site-header"
import { Led, Panel, meta, screen, screenGrid, sub, tag } from "@/components/console"
import { ArrowUpRight, Award, ChevronUp, ExternalLink, GraduationCap, Instagram, Linkedin, Mail, Sparkle, Users } from "lucide-react"

// Mission control palette
// paper #f6f1ea · console #141a4d · module #1b2260 · screen #0b0f2e · rim #222a68 · line #2a3170 / #3a4290
// text #f6f1ea / #c9cdea / #8f97cf · salmon #e8957e · gold #c78b22 / glow #f2b64a · lavender #9aa6ff

const LINKEDIN = "https://www.linkedin.com/in/lovely-a-17b889206/"
const INSTAGRAM = "https://www.instagram.com/thlvely/"

const milestones = [
  { date: "Apr 2021", text: "Founded SEDS Philippines, the country's first nationwide student space organization" },
  { date: "Jun 2024", text: "BS Physics, Magna Cum Laude, UP Diliman" },
  { date: "Oct 2026", text: "Completed my MASc in Aerospace Science and Engineering, University of Toronto" },
  { date: "Nov 2026", text: "Joined Resonance as a Space Market Intelligence Analyst" },
]

const education = [
  {
    school: "University of Toronto",
    degree: "Master of Applied Science, Aerospace Science and Engineering",
    when: "Sep 2024 – Oct 2026",
    badge: "MASc",
    text: "Research at the Toronto Robotics and AI Laboratory (TRAILab), supervised by Prof. Steven Waslander, on anomaly detection for space robotic inspection.",
  },
  {
    school: "University of the Philippines Diliman",
    degree: "Bachelor of Science in Physics",
    when: "Sep 2020 – Jun 2024",
    badge: "Magna Cum Laude",
    text: "National Institute of Physics. Gawad Tsanselor awardee and Angelo King scholar, with undergraduate research in machine learning and space situational awareness.",
  },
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
    by: "University of the Philippines Diliman | 2024",
    text: "The university's highest honour for students, recognising academic excellence, leadership and service.",
  },
  {
    name: "Magna Cum Laude, BS Physics",
    by: "University of the Philippines Diliman | 2024",
    text: "Graduated with high honours from the National Institute of Physics.",
  },
  {
    name: "Angelo King Scholarship",
    by: "Angelo King Foundation | 2021",
    text: "Merit scholarship supporting my undergraduate studies.",
  },
]

const pill =
  "inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full ring-1 ring-[#3a4290] text-[#c9cdea] hover:ring-[#f2b64a] hover:text-[#f6f1ea] transition-colors"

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
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const top = document.documentElement.scrollTop
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(h > 0 ? (top / h) * 100 : 0)
      setScrolled(top > 300)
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

      <SiteHeader home />

      {/* Hero: mission control */}
      <section className="relative pt-6 sm:pt-10 pb-8 px-4 sm:px-8 overflow-hidden">
        <Sparkles />
        <div className="max-w-6xl mx-auto relative">
          <MissionControl />
          <p className="mt-5 text-center font-mono-x text-xs sm:text-sm text-[#4a5080]">
            Flip a switch, turn the dial or press a button to explore.
          </p>
        </div>
      </section>

      {/* Now */}
      <Panel id="now" label="now" status="transmitting" title="Making sense of the space economy">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-5 items-stretch">
          <div className={screen}>
            <img
              src="/lovely-aviation.jpg"
              alt="Lovely Andeo at an aerospace museum, in front of a Canadian delta-wing aircraft"
              className="w-full h-full min-h-[300px] max-h-[460px] object-cover object-[50%_60%]"
            />
          </div>
          <div className={`${sub} p-6 sm:p-8 flex flex-col justify-center`}>
            <p className="text-lg text-[#e1e4f5] leading-relaxed mb-5">
              I'm a Space Market Intelligence Analyst at Resonance, working on Space Insider. I research the companies,
              funding rounds and partnerships shaping the space industry, and turn them into analysis people can act on.
            </p>
            <p className="text-lg text-[#c9cdea] leading-relaxed">
              My background spans physics, AI and space robotics, so I like getting into the technical detail behind
              the headlines.
            </p>
          </div>
        </div>

        <div className={`${sub} mt-5 p-5 sm:p-7`}>
          <div className={`${meta} uppercase tracking-[0.14em] text-[11px] sm:text-xs mb-5`}>mission timeline</div>
          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 ml-1 lg:ml-0 border-l lg:border-l-0 border-dashed border-[#3a4290]">
            <span className="hidden lg:block absolute left-0 right-0 top-[5px] border-t border-dashed border-[#3a4290]" aria-hidden="true" />
            {milestones.map((m, i) => {
              const latest = i === milestones.length - 1
              return (
                <li key={m.date} className="relative pl-6 lg:pl-0 lg:pt-7">
                  <span className="absolute -left-[6px] top-1 lg:left-0 lg:top-0">
                    <Led on={latest} blink={latest} />
                  </span>
                  <div className="font-mono-x text-sm text-[#e8957e] mb-1">{m.date}</div>
                  <div className="text-[#e1e4f5] leading-snug lg:pr-4">{m.text}</div>
                </li>
              )
            })}
          </ol>
        </div>
      </Panel>

      {/* Education */}
      <Panel id="education" label="education" status="2 degrees" title="Education">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((e) => (
            <article key={e.school} className={`${sub} p-6 sm:p-8 flex flex-col`}>
              <div className="flex items-start justify-between gap-4 mb-5">
                <span className="w-14 h-14 rounded-full bg-[#0b0f2e] ring-1 ring-[#3a4290] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#9aa6ff]" />
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-[#c78b22] text-[#1f1400]">{e.badge}</span>
              </div>
              <div className={`${meta} mb-2`}>{e.when}</div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] leading-snug mb-1">{e.school}</h3>
              <div className="text-[#e8957e] mb-4">{e.degree}</div>
              <p className="text-[#c9cdea] leading-relaxed">{e.text}</p>
            </article>
          ))}
        </div>
      </Panel>

      {/* Research */}
      <Panel
        id="research"
        label="research"
        status="3 projects"
        title="Research"
        intro="AI and space technology, from robotic inspection in orbit to reading the Earth from satellite data."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {research.map((p, i) => (
            <article
              key={p.title}
              className={`${i === 0 ? `${screen} lg:col-span-2 p-6 sm:p-10` : `${sub} p-6 sm:p-7`} flex flex-col`}
              style={i === 0 ? screenGrid : undefined}
            >
              <div className="relative flex flex-wrap items-center gap-3 mb-4">
                <span className={`text-xs px-3 py-1 rounded-full ${i === 0 ? "bg-[#9aa6ff] text-[#0b0f2e]" : "bg-[#0b0f2e] text-[#c9cdea]"}`}>
                  {p.label}
                </span>
                <span className={meta}>{p.when}</span>
              </div>
              <h3 className={`relative font-display text-[#f6f1ea] mb-3 leading-snug ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                {p.title}
              </h3>
              <p className={`relative text-[#c9cdea] leading-relaxed mb-4 ${i === 0 ? "text-lg max-w-3xl" : ""}`}>{p.text}</p>
              <div className="relative text-sm text-[#e8957e] mb-5">{p.where}</div>
              <div className="relative flex flex-wrap gap-2 mt-auto">
                {p.tags.map((t) => (
                  <span key={t} className={tag}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Panel>

      {/* Outreach */}
      <Panel
        id="outreach"
        label="outreach"
        status="active"
        title="Building space communities"
        intro="I want Filipino students to take up space in the space sector, so I build communities and programs that create opportunities for them."
      >
        <article className={`${sub} grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] overflow-hidden mb-5`}>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm text-[#e8957e] mb-3">
              <Users className="w-4 h-4" />
              Founder | Chairperson 2021 – 2024
            </div>
            <h3 className="font-display text-3xl text-[#f6f1ea] mb-1 leading-snug">SEDS Philippines</h3>
            <div className={`${meta} mb-5`}>Apr 2021 – present</div>
            <p className="text-[#c9cdea] leading-relaxed mb-6 text-lg">
              Founded the Philippines' first nationwide student space organization, encouraging hundreds of students
              across the Philippines to take up space in the space sector and creating opportunities for them.
            </p>
            <ul className="space-y-2.5 mb-7">
              {[
                "Led the organization as chairperson for three years",
                "Built partnerships with local and international space organizations",
                "Created the SEDSPH Upskill Groups program",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[#e1e4f5]">
                  <Sparkle className="w-4 h-4 text-[#f2b64a] mt-1 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              <a href="https://www.instagram.com/seds.ph/" target="_blank" rel="noopener noreferrer" className={pill}>
                <Instagram className="w-3.5 h-3.5" /> Instagram
              </a>
              <a href="https://www.linkedin.com/company/seds-philippines/" target="_blank" rel="noopener noreferrer" className={pill}>
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="relative min-h-[260px] lg:m-4 lg:rounded-xl overflow-hidden ring-[6px] ring-[#222a68]">
            <img src="/sedsph.JPG" alt="SEDS Philippines members" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </article>
        <article className={`${sub} flex flex-col sm:flex-row gap-5 sm:items-center p-6 sm:p-8`}>
          <img src="/sgac.png" alt="Space Generation Advisory Council logo" className="w-20 h-20 rounded-xl object-cover bg-white" />
          <div className="flex-1">
            <div className={`${meta} mb-1`}>Feb – Nov 2024</div>
            <h3 className="font-display text-2xl text-[#f6f1ea] mb-1">Space Generation Advisory Council</h3>
            <p className="text-[#c9cdea] leading-relaxed">
              ACHIEVED Academy Students Manager: ran a virtual program for 60 students worldwide, covering systems
              engineering and launch operations.
            </p>
          </div>
          <a href="https://spacegeneration.org/" target="_blank" rel="noopener noreferrer" className={`${pill} self-start sm:self-center`}>
            <ExternalLink className="w-3.5 h-3.5" /> Website
          </a>
        </article>
      </Panel>

      {/* Recognition */}
      <Panel id="recognition" label="recognition" status="3 honours" title="Honours and awards">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {awards.map((a) => (
            <div key={a.name} className={`${sub} p-6 sm:p-7`}>
              <div className="relative w-14 h-14 mb-5">
                <span className="absolute inset-0 rounded-full bg-[#c78b22]/20" />
                <span className="absolute -inset-1.5 rounded-full border border-dashed border-[#c78b22]/60" />
                <Award className="absolute inset-0 m-auto w-6 h-6 text-[#f2b64a]" />
              </div>
              <h3 className="font-display text-xl text-[#f6f1ea] mb-1.5 leading-snug">{a.name}</h3>
              <div className="font-mono-x text-xs text-[#e8957e] mb-3">{a.by}</div>
              <p className="text-[15px] text-[#c9cdea] leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      {/* Tools and shop */}
      <Panel label="tools and shop" status="online" title="Things I've built">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a href="/tools" className={`group ${sub} p-6 sm:p-8 hover:ring-[#f2b64a] transition-colors flex flex-col`}>
            <div className={`${meta} mb-2`}>free tools</div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-3">Budget, Save, Invest planner</h3>
            <p className="text-[#c9cdea] leading-relaxed mb-6 flex-1">
              Plan every pay, see when your savings goals are done, then project your investments. It runs in your
              browser, so your numbers stay on your device.
            </p>
            <span className="inline-flex items-center gap-2 text-[#f2b64a]">
              Open tools <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
          <a href="/shop" className={`group ${sub} p-6 sm:p-8 hover:ring-[#f2b64a] transition-colors flex flex-col`}>
            <div className={`${meta} mb-2 flex items-center gap-2`}>
              <Led blink /> shop
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#f6f1ea] mb-3">Digital downloads</h3>
            <p className="text-[#c9cdea] leading-relaxed mb-6 flex-1">
              Templates, planners and guides I've made. The first products are on the launch pad.
            </p>
            <span className="inline-flex items-center gap-2 text-[#f2b64a]">
              Visit the shop <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
        </div>
      </Panel>

      {/* Contact */}
      <Panel id="contact" label="comms" status="channel open" title="Let's connect">
        <div className={`${screen} p-6 sm:p-10`} style={screenGrid}>
          <div className="relative">
            <p className="text-lg text-[#c9cdea] leading-relaxed mb-8 max-w-xl">
              Want to talk about the space industry, research, or space education? I'd love to hear from you.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#c78b22] hover:bg-[#b37b1b] text-[#1f1400] px-6 py-3 rounded-full transition-colors"
              >
                <Linkedin className="w-4 h-4" /> Message me on LinkedIn
              </a>
              <a
                href="mailto:lovely.andeo@mail.utoronto.ca"
                className="inline-flex items-center gap-2 ring-1 ring-[#3a4290] hover:ring-[#f6f1ea] text-[#f6f1ea] px-6 py-3 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" /> Email me
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 ring-1 ring-[#3a4290] hover:ring-[#f6f1ea] text-[#f6f1ea] px-6 py-3 rounded-full transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </Panel>

      {/* Footer */}
      <footer className="mt-8 bg-[#0d1238] text-[#9aa1cf] py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <p>© {year} Lovely Andeo</p>
          <p className="font-mono-x text-xs">Bridging cultures, building communities, reaching for the stars.</p>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#141a4d] ring-1 ring-[#3a4290] text-white flex items-center justify-center shadow-lg transition-opacity ${
          scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  )
}
