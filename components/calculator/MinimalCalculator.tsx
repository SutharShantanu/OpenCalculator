"use client"

import * as React from "react"
import { Calculator, History } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const keys = [
  ["C", "(", ")", "⌫"],
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "×"],
  ["1", "2", "3", "-"],
  ["0", ".", "%", "+"],
  ["="],
] as const

type KeyRow = readonly string[]

type MinimalCalculatorProps = {
  expression: string
  result: string
  prediction: number | null
  historyCount: number
  onKeyPress: (value: string) => void
  onReset: () => void
  onOpenConverter: () => void
  onOpenHistory: () => void
  className?: string
}

function keyStyle(label: string) {
  if (label === "C") {
    return "bg-destructive text-destructive-foreground hover:bg-destructive/90"
  }
  if (label === "=") {
    return "col-span-4 bg-primary text-primary-foreground hover:bg-primary/90"
  }
  if (["÷", "×", "-", "+", "%"].includes(label)) {
    return "bg-secondary text-secondary-foreground hover:bg-secondary/80"
  }
  if (label === "⌫") {
    return "bg-muted text-foreground hover:bg-muted/80"
  }
  if (label === "(" || label === ")") {
    return "bg-muted text-foreground hover:bg-muted/80"
  }
  return "bg-muted/50 text-foreground hover:bg-muted/80"
}

export function MinimalCalculator({
  expression,
  result,
  prediction,
  historyCount,
  onKeyPress,
  onReset,
  onOpenConverter,
  onOpenHistory,
  className,
}: MinimalCalculatorProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      const key = e.key
      if (/^[0-9\.\(\)]$/.test(key)) {
        onKeyPress(key)
      } else if (key === "+" || key === "-" || key === "%") {
        onKeyPress(key)
      } else if (key === "*") {
        onKeyPress("×")
      } else if (key === "/") {
        e.preventDefault()
        onKeyPress("÷")
      } else if (key === "Enter" || key === "=") {
        e.preventDefault()
        onKeyPress("=")
      } else if (key === "Backspace") {
        onKeyPress("⌫")
      } else if (key === "Escape" || key === "Delete") {
        onReset()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onKeyPress, onReset])

  return (
    <Card className={cn("h-full overflow-hidden", className)}>
      <CardHeader className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>
              Minimal view inspired by the new Material aesthetic.
            </CardDescription>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
            <Calculator size={16} /> {historyCount} items
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-6 pt-4 pb-6">
        <div className="relative rounded-[2rem] bg-muted px-6 py-5 flex flex-col justify-end text-right shadow-inner min-h-36">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenHistory}
            className="absolute top-4 left-4 h-10 w-10 text-muted-foreground hover:text-foreground rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            title="History"
          >
            <History className="h-5 w-5" />
          </Button>
          
          <div className={cn(
            "tracking-wide transition-all duration-200 wrap-break-word",
            expression.includes("=") 
               ? "text-lg text-muted-foreground"
               : "text-4xl text-foreground font-medium"
          )}>
            {expression || ""}
          </div>
          
          <div className={cn(
            "mt-1 font-semibold tracking-tight transition-all duration-300 ease-in-out wrap-break-word min-h-14",
            expression.includes("=") || (!expression)
               ? "text-5xl text-foreground"
               : "text-2xl text-muted-foreground"
          )}>
            {expression ? (expression.includes("=") ? result : (prediction !== null ? prediction : "")) : result}
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {keys.map((row: readonly string[], rowIndex: number) => (
            <div
              key={rowIndex}
              className={`grid gap-3 ${row[0] === "=" ? "grid-cols-4" : "grid-cols-4"}`}
            >
              {row.map((key) => (
                <Button
                  key={key}
                  variant="outline"
                  onClick={() => {
                    if (key === "C") {
                      onReset()
                      return
                    }
                    onKeyPress(key)
                  }}
                  className={cn(
                    "min-h-14 rounded-4xl px-0 text-lg font-semibold transition shadow-sm",
                    keyStyle(key),
                    key === "=" ? "col-span-4" : ""
                  )}
                >
                  {key}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-3 px-6 pt-2 pb-6">
        <Button
          variant="secondary"
          onClick={onOpenConverter}
          className="rounded-full px-5 py-3 text-sm font-semibold"
        >
          Converters
        </Button>
        <Button
          variant="secondary"
          onClick={onOpenHistory}
          className="rounded-full px-5 py-3 text-sm font-semibold"
        >
          History
        </Button>
      </CardFooter>
    </Card>
  )
}
