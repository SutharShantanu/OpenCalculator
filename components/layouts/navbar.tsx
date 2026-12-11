"use client"

import Link from "next/link"
import { Calculator } from "lucide-react"
import { ThemeSwitcher } from "@/components/theme-switcher"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl border-x border-b bg-background">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4"
      >
        <h1>
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight"
          >
            <Calculator />
            OpenCalculator
          </Link>
        </h1>
        <ThemeSwitcher />
      </nav>
    </header>
  )
}
