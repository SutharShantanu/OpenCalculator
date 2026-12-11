"use client"

import { useState, useEffect } from "react"
import { Spinner } from "@/components/ui/spinner"
import { Save } from "lucide-react"

import { useForm, useWatch, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  parseNumeric,
  CurrencySchema,
  type CurrencyFormData,
} from "@/lib/validations"
import {
  currencyKeys,
  currencyFallbackRates,
  currencyInfo,
} from "@/lib/constants"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SwapButton } from "./SwapButton"
import { Item, ItemContent } from "@/components/ui/item"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"

interface CurrencyConverterProps {
  addToHistory: (type: "currency", label: string, value: string) => void
}

export function CurrencyConverter({ addToHistory }: CurrencyConverterProps) {
  const [rateSource, setRateSource] = useState("Loading rates…")
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(
    currencyFallbackRates
  )
  const [currencyLoading, setCurrencyLoading] = useState(true)

  const {
    register,
    control,
    setValue,

    formState: { errors },
  } = useForm<CurrencyFormData>({
    resolver: zodResolver(CurrencySchema),
    defaultValues: { amount: "1", from: "USD", to: "EUR" },
    mode: "onChange",
  })

  const values = useWatch({ control }) as CurrencyFormData

  useEffect(() => {
    const abort = new AbortController()
    async function load() {
      try {
        const response = await fetch("/api/rates", { signal: abort.signal })
        if (!response.ok) throw new Error()
        const data = await response.json()
        if (data.base !== "USD" || !data.rates || typeof data.date !== "string")
          throw new Error()
        setExchangeRates(data.rates)
        setRateSource("Provider rates · " + data.date)
      } catch {
        if (!abort.signal.aborted)
          setRateSource("Offline estimates · date unknown")
      } finally {
        if (!abort.signal.aborted) setCurrencyLoading(false)
      }
    }
    void load()
    return () => abort.abort()
  }, [])

  const parsedAmount = parseNumeric(values.amount)
  const rateFrom = exchangeRates[values.from]
  const rateTo = exchangeRates[values.to]
  const convertedValue =
    Number.isFinite(rateFrom) &&
    rateFrom > 0 &&
    Number.isFinite(rateTo) &&
    rateTo > 0
      ? (parsedAmount / rateFrom) * rateTo
      : NaN

  const fromInfo = currencyInfo[values.from]
  const toInfo = currencyInfo[values.to]

  const valid =
    Number.isFinite(convertedValue) && parsedAmount > 0 && !currencyLoading

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Currency converter</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field data-invalid={!!errors.amount}>
          <FieldLabel htmlFor="currencyconverter-amount">Amount</FieldLabel>
          <div className="relative">
            <div className="absolute top-1/2 left-3 -translate-y-1/2 text-sm font-bold text-muted-foreground">
              {fromInfo?.symbol}
            </div>
            <Input
              id="currencyconverter-amount"
              aria-invalid={!!errors.amount}
              {...register("amount")}
              placeholder="e.g. 100"
              className="pl-9"
            />
          </div>
          <FieldError errors={[errors.amount]} />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Field data-invalid={!!errors.from}>
            <FieldLabel htmlFor="currencyconverter-from">From</FieldLabel>
            <Controller
              control={control}
              name="from"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(next) => {
                    if (next === values.to) setValue("to", field.value)
                    field.onChange(next)
                  }}
                >
                  <SelectTrigger
                    id="currencyconverter-from"
                    aria-invalid={!!errors.from}
                  >
                    <SelectValue placeholder="From" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencyKeys.map((c) => (
                      <SelectItem key={c} value={c}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 text-center font-bold text-primary dark:text-chart-1">
                            {currencyInfo[c]?.symbol}
                          </span>
                          <span>{currencyInfo[c]?.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError errors={[errors.from]} />
          </Field>
          <SwapButton
            onClick={() => {
              const { from, to } = values
              setValue("from", to)
              setValue("to", from)
            }}
          />
          <Field data-invalid={!!errors.to}>
            <FieldLabel htmlFor="currencyconverter-to">To</FieldLabel>
            <Controller
              control={control}
              name="to"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(next) => {
                    if (next === values.from) setValue("from", field.value)
                    field.onChange(next)
                  }}
                >
                  <SelectTrigger
                    id="currencyconverter-to"
                    aria-invalid={!!errors.to}
                  >
                    <SelectValue placeholder="To" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencyKeys.map((c) => (
                      <SelectItem key={c} value={c}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 text-center font-bold text-primary dark:text-chart-1">
                            {currencyInfo[c]?.symbol}
                          </span>
                          <span>{currencyInfo[c]?.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError errors={[errors.to]} />
          </Field>
        </div>

        <Item variant="muted">
          <ItemContent className="text-center">
            <div className="mb-1 flex items-center justify-center gap-1 text-sm text-muted-foreground">
              {currencyLoading && <Spinner className="h-3 w-3" />}
              {rateSource}
            </div>
            <div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {valid ? toInfo?.symbol + convertedValue.toFixed(2) : "—"}
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {valid
                ? `1 ${values.from} = ${(rateTo / rateFrom).toFixed(4)} ${values.to}`
                : !currencyLoading &&
                    !Number.isFinite(convertedValue) &&
                    parsedAmount > 0
                  ? "Rate unavailable"
                  : ""}
            </div>
          </ItemContent>
        </Item>

        <Button
          className="mt-2 w-full"
          variant="outline"
          disabled={!valid}
          onClick={() =>
            addToHistory(
              "currency",
              `${values.amount} ${values.from} to ${values.to}`,
              `${convertedValue.toFixed(2)} ${values.to}`
            )
          }
        >
          <Save data-icon="inline-start" /> Save to history
        </Button>
      </CardContent>
    </Card>
  )
}
