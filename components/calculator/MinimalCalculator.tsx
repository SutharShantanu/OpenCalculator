"use client"

import { formatCalculator } from "@/lib/format-calculator"

import * as React from "react"
import {
  History,
  Delete,
  Divide,
  X,
  Minus,
  Plus,
  Percent,
  Equal,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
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
  const keypadRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey) return
      const inKeypad =
        e.target instanceof Node && keypadRef.current?.contains(e.target)
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.closest("select, [role=combobox], [role=dialog]") ||
          (!inKeypad &&
            e.key === "Enter" &&
            e.target.closest("button, a, [role=button]")))
      )
        return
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
    <Card className={className}>
      <CardHeader>
        <CardTitle>Calculator</CardTitle>
        <CardAction>
          <Badge variant="outline" asChild>
            <button
              type="button"
              onClick={onOpenHistory}
              aria-label={`Open history, ${historyCount} entries`}
              title="Open history"
            >
              <History data-icon="inline-start" />
              {historyCount} {historyCount === 1 ? "entry" : "entries"}
            </button>
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent ref={keypadRef}>
        <div className="flex min-h-28 flex-col justify-end rounded-lg border border-border/60 bg-muted/30 p-3 text-right tabular-nums inset-shadow-sm sm:p-4 dark:border-border dark:bg-muted/20">
          <div
            className={cn(
              "wrap-break-word",
              expression.includes("=")
                ? "text-xs text-muted-foreground"
                : "text-xl font-medium text-foreground"
            )}
          >
            {formatCalculator(expression || "0")}
          </div>

          <div
            aria-live="polite"
            className={cn(
              "font-semibold wrap-break-word",
              expression.includes("=") || !expression
                ? "text-3xl text-foreground"
                : "text-lg text-muted-foreground"
            )}
          >
            {expression
              ? expression.includes("=")
                ? formatCalculator(result)
                : prediction !== null
                  ? formatCalculator(prediction)
                  : ""
              : formatCalculator(result)}
          </div>
        </div>

        <div className="mt-3 grid gap-1 tabular-nums sm:gap-1.5">
          {keys.map((row: readonly string[], rowIndex: number) => (
            <div key={rowIndex} className={`grid grid-cols-4 gap-1 sm:gap-1.5`}>
              {row.map((key) => (
                <Button
                  key={key}
                  aria-label={
                    (
                      {
                        "⌫": "Backspace",
                        "÷": "Divide",
                        "×": "Multiply",
                        "-": "Subtract",
                        "+": "Add",
                        "%": "Percent",
                        C: "Clear",
                      } as Record<string, string>
                    )[key]
                  }
                  variant={
                    key === "C"
                      ? "destructive"
                      : key === "="
                        ? "default"
                        : /\d|\./.test(key)
                          ? "secondary"
                          : "outline"
                  }
                  onClick={() => {
                    if (key === "C") {
                      onReset()
                      return
                    }
                    onKeyPress(key)
                  }}
                  size="lg"
                  className={cn(
                    key === "=" && "col-span-4",
                    "÷×-+%".includes(key) &&
                      "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary dark:bg-primary/20 dark:text-primary-foreground"
                  )}
                >
                  {key === "⌫" ? (
                    <Delete />
                  ) : key === "÷" ? (
                    <Divide />
                  ) : key === "×" ? (
                    <X />
                  ) : key === "-" ? (
                    <Minus />
                  ) : key === "+" ? (
                    <Plus />
                  ) : key === "%" ? (
                    <Percent />
                  ) : key === "=" ? (
                    <>
                      <Equal data-icon="inline-start" /> Calculate
                    </>
                  ) : (
                    key
                  )}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
