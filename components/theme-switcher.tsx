"use client"

import * as React from "react"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-10 w-32 opacity-0" />
  }

  // To prevent Next.js themes failing pre-hydration, guarantee accurate string maps
  const activeTheme = theme === "system" ? "system" : theme === "dark" ? "dark" : "light"

  return (
    <div className="relative inline-flex h-10 w-32 items-center rounded-full bg-muted p-1">
      {/* Sliding Active Pill */}
      <div
        className={cn(
          "absolute left-1 top-1 h-8 w-10 rounded-full bg-background shadow-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          activeTheme === "light" && "translate-x-0",
          activeTheme === "system" && "translate-x-full",
          activeTheme === "dark" && "translate-x-[200%]"
        )}
      />

      <button
        onClick={() => setTheme("light")}
        className={cn(
          "relative z-10 flex flex-1 items-center justify-center h-full transition-colors duration-200",
          activeTheme === "light" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Sun className="h-[18px] w-[18px]" />
        <span className="sr-only">Light</span>
      </button>

      <button
        onClick={() => setTheme("system")}
        className={cn(
          "relative z-10 flex flex-1 items-center justify-center h-full transition-colors duration-200",
          activeTheme === "system" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Monitor className="h-[18px] w-[18px]" />
        <span className="sr-only">System</span>
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={cn(
          "relative z-10 flex flex-1 items-center justify-center h-full transition-colors duration-200",
          activeTheme === "dark" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Moon className="h-[18px] w-[18px]" />
        <span className="sr-only">Dark</span>
      </button>
    </div>
  )
}
