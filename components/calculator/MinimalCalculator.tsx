"use client"

import * as React from "react"
import { Calculator, History, Delete, Divide, X, Minus, Plus, Percent, Equal } from "lucide-react"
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
  onOpenHistory: () => void
  className?: string
}

function keyStyle(label: string) {
  if (label === "C") {
    return "shadow-sm hover:shadow-md transition-all active:scale-95 border-destructive/30 dark:border-destructive/40 text-destructive dark:text-red-400 bg-destructive/5 hover:bg-destructive/10"
  }
  if (label === "=") {
    return "col-span-4 shadow-md hover:shadow-lg transition-all active:scale-95 bg-primary hover:bg-primary/95 text-primary-foreground font-bold"
  }
  if (["÷", "×", "-", "+", "%"].includes(label)) {
    return "bg-secondary/80 text-secondary-foreground hover:bg-secondary dark:bg-muted/40 dark:text-orange-400 dark:hover:bg-muted/60 border-2 border-transparent shadow-sm font-medium text-lg"
  }
  if (label === "⌫" || label === "(" || label === ")") {
    return "bg-muted/50 text-foreground hover:bg-muted dark:bg-muted/30 dark:text-primary dark:hover:bg-muted/50 border-transparent shadow-none"
  }
  return "bg-card text-foreground hover:bg-accent border-2 border-muted/50 shadow-sm hover:border-primary/30 transition-all dark:bg-card dark:hover:bg-accent dark:border-border/50 font-semibold"
}

export function MinimalCalculator({
  expression,
  result,
  prediction,
  historyCount,
  onKeyPress,
  onReset,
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
      <CardHeader className="h-12 px-6 py-0 flex flex-row items-center justify-between border-b bg-muted/30 shrink-0">
        <div className="flex items-baseline gap-2">
          <CardTitle className="text-base font-bold">Calculator</CardTitle>
          <CardDescription className="hidden sm:inline text-xs">Material inspired</CardDescription>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-background/50 px-2.5 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border">
          <History size={12} className="opacity-70" /> {historyCount} entries
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="relative rounded-[1.25rem] bg-muted/80 px-4 py-3 flex flex-col justify-end text-right shadow-inner h-24">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenHistory}
            className="absolute top-1.5 left-1.5 h-7 w-7 text-muted-foreground hover:text-foreground rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            title="History"
          >
            <History className="h-3.5 w-3.5" />
          </Button>
          
          <div className={cn(
            "tracking-wide transition-all duration-200 wrap-break-word",
            expression.includes("=") 
               ? "text-xs text-muted-foreground"
               : "text-xl text-foreground font-medium"
          )}>
            {expression || "0"}
          </div>
          
          <div className={cn(
            "font-bold tracking-tight transition-all duration-300 ease-in-out wrap-break-word",
            expression.includes("=") || (!expression)
               ? "text-3xl text-foreground"
               : "text-lg text-muted-foreground"
          )}>
            {expression ? (expression.includes("=") ? result : (prediction !== null ? prediction : "")) : result}
          </div>
        </div>

        <div className="mt-3 grid gap-1 sm:gap-1.5 font-mono">
          {keys.map((row: readonly string[], rowIndex: number) => (
            <div
              key={rowIndex}
              className={`grid gap-1 sm:gap-1.5 grid-cols-4`}
            >
              {row.map((key) => (
                <Button
                  key={key}
                  variant={key === "C" ? "destructive" : key === "=" ? "default" : "outline"}
                  onClick={() => {
                    if (key === "C") {
                      onReset()
                      return
                    }
                    onKeyPress(key)
                  }}
                  className={cn(
                    "h-11 sm:h-12 rounded-xl px-0 text-base font-bold transition-all shadow-sm",
                    key === "=" ? "mt-2 h-12 sm:h-14" : "",
                    keyStyle(key)
                  )}
                >
                  {key === "⌫" ? (
                    <Delete className="h-5 w-5" />
                  ) : key === "÷" ? (
                    <Divide className="h-5 w-5" />
                  ) : key === "×" ? (
                    <X className="h-5 w-5" />
                  ) : key === "-" ? (
                    <Minus className="h-5 w-5" />
                  ) : key === "+" ? (
                    <Plus className="h-5 w-5" />
                  ) : key === "%" ? (
                    <Percent className="h-5 w-5" />
                  ) : key === "=" ? (
                    <div className="flex items-center gap-2">
                      <Equal className="h-6 w-6" />
                      <span className="text-lg">Calculate</span>
                    </div>
                  ) : (
                    key
                  )}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="hidden" />
    </Card>
  )
}
