"use client"

import {
  useState,
  useCallback,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react"
import {
  Calculator,
  Banknote,
  Thermometer,
  Ruler,
  History,
  PanelRightClose,
  PanelRightOpen,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { useIsMobile } from "@/hooks/use-mobile"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MinimalCalculator } from "@/components/calculator/MinimalCalculator"
import { ToolPanel } from "@/components/calculator/ToolPanel"
import { calculate } from "@/lib/calculation"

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

const tools = [
  { value: "calculator", label: "Calculator", icon: Calculator },
  { value: "currency", label: "Currency", icon: Banknote },
  { value: "temperature", label: "Temperature", icon: Thermometer },
  { value: "units", label: "Other units", icon: Ruler },
] as const

const tabPreference = "opencalculator.activeTab"

function isTab(value: string | null): value is TabValue {
  return (
    value === "calculator" ||
    value === "currency" ||
    value === "temperature" ||
    value === "units"
  )
}

function readTab(): TabValue {
  try {
    const value = localStorage.getItem(tabPreference)
    if (isTab(value)) return value
  } catch {
    // Storage can be disabled by browser settings.
  }
  return "calculator"
}

function subscribeTab(listener: () => void) {
  window.addEventListener("storage", listener)
  return () => window.removeEventListener("storage", listener)
}

const historyPreference = "opencalculator.historyOpen"

function readHistoryOpen(): boolean {
  try {
    return localStorage.getItem(historyPreference) !== "false"
  } catch {
    // Storage can be disabled by browser settings.
    return true
  }
}

function subscribeHistory(listener: () => void) {
  window.addEventListener("storage", listener)
  return () => window.removeEventListener("storage", listener)
}

export default function Page() {
  const savedTab = useSyncExternalStore(
    subscribeTab,
    readTab,
    () => "calculator" as const
  )
  const [sessionTab, setSessionTab] = useState<TabValue | null>(null)
  const activeTab = sessionTab ?? savedTab

  function chooseTab(value: string) {
    if (!isTab(value)) return
    try {
      localStorage.setItem(tabPreference, value)
      window.dispatchEvent(new Event("storage"))
      setSessionTab(null)
    } catch {
      setSessionTab(value)
    }
  }
  const [history, setHistory] = useState<HistoryEntry[]>([])

  const addToHistory = useCallback(
    (type: TabValue, label: string, value: string) => {
      setHistory((prev) => [
        {
          id: crypto.randomUUID(),
          type,
          label,
          value,
          timestamp: Date.now(),
        },
        ...prev,
      ])
    },
    []
  )

  // Calculator State
  const [expression, setExpression] = useState("")
  const [calcResult, setCalcResult] = useState("0")

  const savedHistoryOpen = useSyncExternalStore(
    subscribeHistory,
    readHistoryOpen,
    () => true
  )
  const [sessionHistoryOpen, setSessionHistoryOpen] = useState<boolean | null>(
    null
  )
  const historyOpen = sessionHistoryOpen ?? savedHistoryOpen

  function chooseHistoryOpen(open: boolean) {
    try {
      localStorage.setItem(historyPreference, String(open))
      window.dispatchEvent(new Event("storage"))
      setSessionHistoryOpen(null)
    } catch {
      setSessionHistoryOpen(open)
    }
  }

  const isMobile = useIsMobile()
  const [drawerOpen, setDrawerOpen] = useState(false)
  // Close the phone drawer once the layout switches to desktop, so it does not reopen on shrink.
  if (!isMobile && drawerOpen) setDrawerOpen(false)
  const drawerSearch = useRef<HTMLInputElement>(null)
  const expandHistory = useRef<HTMLButtonElement>(null)
  const historySearch = useRef<HTMLInputElement>(null)
  const handleKeyPress = useCallback(
    (key: string) => {
      const complete = expression.endsWith("=")
      if (key === "=") {
        if (!expression || complete) return
        const value = calculate(expression)
        setCalcResult(value === null ? "Error" : String(value))
        setExpression(expression + "=")
        if (value !== null)
          addToHistory("calculator", expression, String(value))
      } else if (key === "⌫") {
        setExpression(expression.slice(0, -1))
        setCalcResult("0")
      } else {
        const prefix = complete
          ? /^[+×÷%\-]$/.test(key) && calcResult !== "Error"
            ? calcResult
            : ""
          : expression
        setExpression(prefix + key)
        setCalcResult("0")
      }
    },
    [expression, calcResult, addToHistory]
  )
  const handleReset = useCallback(() => {
    setExpression("")
    setCalcResult("0")
  }, [])
  const calcPrediction = useMemo(() => calculate(expression), [expression])

  return (
    <div className="w-full">
      <Tabs value={activeTab} onValueChange={chooseTab} className="w-full">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 md:hidden">
          <div className="grid gap-2">
            <Label htmlFor="tool-picker">Tool</Label>
            <Select value={activeTab} onValueChange={chooseTab}>
              <SelectTrigger id="tool-picker" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {tools.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label="Open session history"
            title="Open session history"
            onClick={() => setDrawerOpen(true)}
          >
            <History />
          </Button>
        </div>
        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="w-[85%] gap-0 p-0"
            onOpenAutoFocus={(e) => {
              e.preventDefault()
              drawerSearch.current?.focus()
            }}
          >
            <SheetTitle className="sr-only">Session history</SheetTitle>
            <SheetDescription className="sr-only">
              Results saved in this session for the current tool.
            </SheetDescription>
            <ToolPanel
              className="h-full rounded-none border-0 ring-0"
              activeView={activeTab}
              searchRef={drawerSearch}
              history={history}
              action={
                <SheetClose asChild>
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    aria-label="Close history"
                    title="Close history"
                  >
                    <X />
                  </Button>
                </SheetClose>
              }
            />
          </SheetContent>
        </Sheet>
        <TabsList aria-label="Tools" className="hidden w-full md:flex">
          {tools.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value}>
              <Icon />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div>
          <div
            className={cn(
              "grid grid-cols-1 gap-4 p-1 transition-[grid-template-columns] duration-300 ease-in-out motion-reduce:transition-none",
              historyOpen
                ? "md:grid-cols-[minmax(0,1fr)_32%]"
                : "md:grid-cols-[minmax(0,1fr)_2.5rem]"
            )}
          >
            <div className="min-w-0">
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
                  onOpenHistory={() => {
                    if (isMobile) return setDrawerOpen(true)
                    chooseHistoryOpen(true)
                    requestAnimationFrame(() => historySearch.current?.focus())
                  }}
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

            <aside
              aria-label="Session history panel"
              className={cn(
                "relative hidden min-h-10 min-w-0 md:block",
                historyOpen && "border"
              )}
            >
              {!historyOpen && (
                <Button
                  ref={expandHistory}
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-controls="session-history"
                  aria-expanded={false}
                  aria-label="Expand history"
                  title="Expand history"
                  onClick={() => {
                    chooseHistoryOpen(true)
                    requestAnimationFrame(() => historySearch.current?.focus())
                  }}
                >
                  <PanelRightOpen />
                </Button>
              )}
              <div
                id="session-history"
                inert={!historyOpen}
                className={cn(
                  "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none",
                  historyOpen
                    ? "h-full grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="h-full min-h-0 overflow-hidden">
                  <ToolPanel
                    className="h-full"
                    action={
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-controls="session-history"
                        aria-expanded={historyOpen}
                        aria-label="Collapse history"
                        title="Collapse history"
                        onClick={() => {
                          chooseHistoryOpen(false)
                          requestAnimationFrame(() =>
                            expandHistory.current?.focus()
                          )
                        }}
                      >
                        <PanelRightClose />
                      </Button>
                    }
                    activeView={activeTab}
                    searchRef={historySearch}
                    history={history}
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Tabs>
    </div>
  )
}
