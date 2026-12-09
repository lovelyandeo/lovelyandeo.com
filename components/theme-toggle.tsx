"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

// Night/light switch. The choice is saved as "la-theme" and shared with the planner.
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  const flip = () => {
    const next = !dark
    setDark(next)
    const root = document.documentElement
    root.classList.toggle("dark", next)
    root.style.colorScheme = next ? "dark" : "light"
    try {
      localStorage.setItem("la-theme", next ? "dark" : "light")
    } catch {}
  }

  return (
    <button
      onClick={flip}
      aria-label={dark ? "Switch to light mode" : "Switch to night mode"}
      title={dark ? "Light mode" : "Night mode"}
      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#141a4d] ring-1 ring-[#2a3170] text-[#f2b64a] hover:bg-[#1b2260] flex items-center justify-center transition-colors"
    >
      {dark === null ? <span className="w-4 h-4" /> : dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}
