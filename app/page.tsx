"use client"

import { useState, useCallback, useEffect, useMemo } from "react"
import {
  Globe2,
  Sparkles,
  ArrowRight,
  ArrowDownUp,
  Activity,
  Calculator,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { MinimalCalculator } from "@/components/calculator/MinimalCalculator"
import { ToolPanel } from "@/components/calculator/ToolPanel"
import { ThemeSwitcher } from "@/components/theme-switcher"

const currencyKeys = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD", "CNY"]

const currencyFallbackRates: Record<string, number> = {
  USD: 1,
  EUR: 0.93,
  GBP: 0.82,
  INR: 83.3,
  JPY: 152.3,
  AUD: 1.58,
  CAD: 1.38,
  CNY: 7.22,
}

const unitCategories = {
  length: {
    label: "Length",
    units: {
      m: { label: "Meter", factor: 1 },
      km: { label: "Kilometer", factor: 1000 },
      mi: { label: "Mile", factor: 1609.344 },
      yd: { label: "Yard", factor: 0.9144 },
      ft: { label: "Foot", factor: 0.3048 },
      in: { label: "Inch", factor: 0.0254 },
    },
  },
  weight: {
    label: "Weight",
    units: {
      g: { label: "Gram", factor: 0.001 },
      kg: { label: "Kilogram", factor: 1 },
      lb: { label: "Pound", factor: 0.45359237 },
      oz: { label: "Ounce", factor: 0.0283495231 },
    },
  },
  volume: {
    label: "Volume",
    units: {
      L: { label: "Liter", factor: 1 },
      mL: { label: "Milliliter", factor: 0.001 },
      gal: { label: "Gallon", factor: 3.78541 },
      cup: { label: "Cup", factor: 0.236588 },
    },
  },
  area: {
    label: "Area",
    units: {
      m2: { label: "Square Meter", factor: 1 },
      km2: { label: "Square Kilometer", factor: 1_000_000 },
      mi2: { label: "Square Mile", factor: 2_589_988.110336 },
      ft2: { label: "Square Foot", factor: 0.092903 },
    },
  },
  data: {
    label: "Data",
    units: {
      B: { label: "Byte", factor: 1 },
      KB: { label: "Kilobyte", factor: 1024 },
      MB: { label: "Megabyte", factor: 1_048_576 },
      GB: { label: "Gigabyte", factor: 1_073_741_824 },
    },
  },
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("calculator")
  const [currencyFrom, setCurrencyFrom] = useState("USD")
  const [currencyTo, setCurrencyTo] = useState("EUR")
  const [currencyAmount, setCurrencyAmount] = useState("1")

  const [temperatureFrom, setTemperatureFrom] = useState("C")
  const [temperatureTo, setTemperatureTo] = useState("F")
  const [temperatureValue, setTemperatureValue] = useState("22")

  const [unitCategory, setUnitCategory] =
    useState<keyof typeof unitCategories>("length")
  const [unitFrom, setUnitFrom] = useState("m")
  const [unitTo, setUnitTo] = useState("km")
  const [unitValue, setUnitValue] = useState("1")

  // Calculator State
  const [expression, setExpression] = useState("")
  const [calcResult, setCalcResult] = useState("0")

  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(
    currencyFallbackRates
  )
  const [currencyLoading, setCurrencyLoading] = useState(false)

  useEffect(() => {
    setCurrencyLoading(true)
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setExchangeRates(data.rates)
        }
      })
      .catch(console.error)
      .finally(() => setCurrencyLoading(false))
  }, [])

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

  const activeUnitCategory = unitCategories[unitCategory]

  const calcPrediction = useMemo(() => {
    if (!expression || expression.includes("=")) return null
    try {
      // Only predict if expression ends with a number or closing parenthesis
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

  // Calculations
  const parsedCurrencyAmount = parseFloat(currencyAmount) || 0
  const rateFrom = exchangeRates[currencyFrom] || 1
  const rateTo = exchangeRates[currencyTo] || 1
  const convertedCurrency = (parsedCurrencyAmount / rateFrom) * rateTo

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-center bg-background p-6 text-foreground md:p-12">
      <div className="mb-4 flex w-full justify-end">
        <ThemeSwitcher />
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 md:w-auto">
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
          <TabsTrigger value="currency">Currency</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
          <TabsTrigger value="units">Other Units</TabsTrigger>
        </TabsList>

        <TabsContent
          value="calculator"
          className="flex flex-col gap-2 md:flex-row"
        >
          <MinimalCalculator
            expression={expression}
            result={calcResult}
            prediction={calcPrediction}
            historyCount={0}
            onKeyPress={handleKeyPress}
            onReset={handleReset}
            onOpenConverter={() => setActiveTab("currency")}
            onOpenHistory={() => {}}
            className="w-2/3"
          />

          <ToolPanel
            activeView={activeTab as any}
            setActiveView={(v) => setActiveTab(v)}
            className="w-1/3"
          />
        </TabsContent>

        <TabsContent value="currency" className="flex justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Currency Converter</CardTitle>
              <CardDescription>
                Convert between global currencies.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input
                  value={currencyAmount}
                  onChange={(e) => setCurrencyAmount(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From</Label>
                  <Select value={currencyFrom} onValueChange={setCurrencyFrom}>
                    <SelectTrigger>
                      <SelectValue placeholder="From" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencyKeys.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Select value={currencyTo} onValueChange={setCurrencyTo}>
                    <SelectTrigger>
                      <SelectValue placeholder="To" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencyKeys.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-border bg-muted/50 p-4 text-center">
                <div className="mb-1 text-sm text-muted-foreground">
                  {currencyLoading ? "Fetching live rates..." : "Result"}
                </div>
                <div className="text-4xl font-semibold tracking-tight">
                  {convertedCurrency.toFixed(2)} {currencyTo}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  1 {currencyFrom} = {(rateTo / rateFrom).toFixed(4)}{" "}
                  {currencyTo}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="temperature" className="flex justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Temperature Converter</CardTitle>
              <CardDescription>Convert temperatures easily.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Value</Label>
                <Input
                  value={temperatureValue}
                  onChange={(e) => setTemperatureValue(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From</Label>
                  <Select
                    value={temperatureFrom}
                    onValueChange={setTemperatureFrom}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["C", "F", "K"].map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Select
                    value={temperatureTo}
                    onValueChange={setTemperatureTo}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["C", "F", "K"].map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="units" className="flex justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Unit Converter</CardTitle>
              <CardDescription>
                Length, weight, volume, area, and Data.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={unitCategory}
                  onValueChange={(val) => {
                    const cat = val as keyof typeof unitCategories
                    setUnitCategory(cat)
                    const units = Object.keys(unitCategories[cat].units)
                    setUnitFrom(units[0])
                    setUnitTo(units[1])
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(unitCategories).map(([key, val]) => (
                      <SelectItem key={key} value={key}>
                        {val.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Value</Label>
                <Input
                  value={unitValue}
                  onChange={(e) => setUnitValue(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From</Label>
                  <Select value={unitFrom} onValueChange={setUnitFrom}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(activeUnitCategory.units).map(
                        ([k, v]) => (
                          <SelectItem key={k} value={k}>
                            {v.label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Select value={unitTo} onValueChange={setUnitTo}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(activeUnitCategory.units).map(
                        ([k, v]) => (
                          <SelectItem key={k} value={k}>
                            {v.label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
