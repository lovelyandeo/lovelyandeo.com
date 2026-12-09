import type React from "react"
import type { Metadata } from "next"
import { Crimson_Text, Playfair_Display, Fraunces, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  variable: "--font-crimson",
  weight: ["400", "600"],
  display: "swap",
})

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz", "SOFT"], display: "swap" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", weight: ["400", "500"], display: "swap" })

export const metadata: Metadata = {
  title: "Lovely Andeo | Space market intelligence, aerospace and outreach",
  description:
    "Lovely Andeo is a Space Market Intelligence Analyst at Resonance, a University of Toronto aerospace MASc graduate, and founder of SEDS Philippines.",
  keywords: "space industry, market intelligence, aerospace engineering, AI, space robotics, Canadarm3, SEDS Philippines",
  authors: [{ name: "Lovely Andeo" }],
  openGraph: {
    title: "Lovely Andeo | Space market intelligence, aerospace and outreach",
    description:
      "Space market intelligence analyst, aerospace MASc graduate and founder of SEDS Philippines.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${crimsonText.variable} ${playfairDisplay.variable} ${fraunces.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        {/* Apply the saved or device theme before the page paints */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('la-theme');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var r=document.documentElement;if(t==='dark')r.classList.add('dark');r.style.colorScheme=t}catch(e){}})()",
          }}
        />
        {/* Vercel Web Analytics: page views only, no cookies */}
        <script dangerouslySetInnerHTML={{ __html: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};" }} />
        <script defer src="/_vercel/insights/script.js" />
      </head>
      <body className="font-crimson antialiased">{children}</body>
    </html>
  )
}
