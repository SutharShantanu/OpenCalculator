import type { Metadata, Viewport } from "next"

import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import Navbar from "@/components/layouts/navbar"
import Footer from "@/components/layouts/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "OpenCalculator — Free Online Calculator & Unit Converter",
  description:
    "A fast, accessible online calculator with currency, temperature, and unit converters, session history, and dark mode.",
  applicationName: "OpenCalculator",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c090c" },
  ],
}

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <div className="flex min-h-dvh flex-col gap-6">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
