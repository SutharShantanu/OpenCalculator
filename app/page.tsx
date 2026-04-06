"use client"

import { useState, useCallback, useMemo, useEffect } from "react"
import { Calculator, Banknote, Thermometer, Ruler } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { toast } from "sonner"
import { MinimalCalculator } from "@/components/calculator/MinimalCalculator"
import { ToolPanel } from "@/components/calculator/ToolPanel"

import { CurrencyConverter } from "@/components/converters/CurrencyConverter"
import { TemperatureConverter } from "@/components/converters/TemperatureConverter"
import { UnitConverter } from "@/components/converters/UnitConverter"

export type TabValue = "calculator" | "currency" | "temperature" | "units"

export type HistoryEntry = {
  id: string
  type: TabValue
  label: string
  value: string
  timestamp: number
}

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabValue>("calculator")
  const [history, setHistory] = useState<HistoryEntry[]>([])

  const addToHistory = useCallback(
    (type: TabValue, label: string, value: string) => {
      setHistory((prev) => [
        {
          id: Math.random().toString(36).substring(7),
          type,
          label,
          value,
          timestamp: Date.now(),
        },
        ...prev,
      ])
      toast.success("Saved to history")
    },
    []
  )

  // Calculator State
  const [expression, setExpression] = useState("")
  const [calcResult, setCalcResult] = useState("0")

  const handleKeyPress = useCallback(
    (val: string) => {
      setExpression((prev) => {
        if (prev.includes("=")) {
          if (/[0-9\.\(\)]/.test(val)) {
            setTimeout(() => setCalcResult("0"), 0)
            return val
          } else if (val === "⌫") {
            return prev.slice(0, -1)
          } else if (val === "C" || val === "Escape") {
            setTimeout(() => setCalcResult("0"), 0)
            return ""
          } else if (val !== "=") {
            return calcResult + val
          } else {
            return prev
          }
        }

        if (val === "=") {
          try {
            if (!prev) return prev

            let parseable = prev.replace(/×/g, "*").replace(/÷/g, "/")
            parseable = parseable.replace(/(\d+)%/g, "($1/100)")

            const res = Function(`"use strict"; return (${parseable})`)()
            setTimeout(() => setCalcResult(String(res)), 0)
            return prev + "="
          } catch {
            setTimeout(() => setCalcResult("Error"), 0)
            return prev + "="
          }
        }
        if (val === "⌫") {
          return prev.slice(0, -1)
        }
        return prev + val
      })
    },
    [calcResult]
  )
  const handleReset = useCallback(() => {
    setExpression("")
    setCalcResult("0")
  }, [])

  const calcPrediction = useMemo(() => {
    if (!expression || expression.includes("=")) return null
    try {
      if (!/[0-9\)]$/.test(expression)) return null

      let parseable = expression.replace(/×/g, "*").replace(/÷/g, "/")
      parseable = parseable.replace(/(\d+)%/g, "($1/100)")

      const res = Function(`"use strict"; return (${parseable})`)()
      if (isNaN(res) || !isFinite(res)) return null
      return res
    } catch {
      return null
    }
  }, [expression])

  return (
    <div className="w-full">
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabValue)}
        className="w-full"
      >
        <ScrollArea className="w-full whitespace-nowrap" data-orientation="horizontal">
          <TabsList className="flex w-full items-center justify-start">
            <TabsTrigger value="calculator" aria-label="Calculator">
              <Calculator className="h-4 w-4" />
              Calculator
            </TabsTrigger>
            <TabsTrigger value="currency" aria-label="currency">
              <Banknote className="h-4 w-4" />
              Currency
            </TabsTrigger>
            <TabsTrigger value="temperature" aria-label="temperature">
              <Thermometer className="h-4 w-4" />
              Temperature
            </TabsTrigger>
            <TabsTrigger value="units" aria-label="units">
              <Ruler className="h-4 w-4" />
              Other Units
            </TabsTrigger>
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        <ScrollArea className="h-[calc(100vh-197px)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-1">
            <div className="space-y-6 md:col-span-2">
              <TabsContent value="calculator">
                <MinimalCalculator
                  expression={expression}
                  result={calcResult}
                  prediction={calcPrediction}
                  historyCount={
                    history.filter((h) => h.type === "calculator").length
                  }
                  onKeyPress={handleKeyPress}
                  onReset={handleReset}
                  onOpenHistory={() => {}}
                  className="w-full"
                />
              </TabsContent>

              <TabsContent value="currency">
                <CurrencyConverter addToHistory={addToHistory} />
              </TabsContent>

              <TabsContent value="temperature">
                <TemperatureConverter addToHistory={addToHistory} />
              </TabsContent>

              <TabsContent value="units">
                <UnitConverter addToHistory={addToHistory} />
              </TabsContent>
            </div>

            <div className="md:col-span-1">
              <ToolPanel
                activeView={activeTab}
                setActiveView={(v) => setActiveTab(v as TabValue)}
                history={history}
                className="w-full"
              />
            </div>
          </div>
          <ScrollBar orientation="vertical" />
        </ScrollArea>
      </Tabs>
    </div>
  )
}
