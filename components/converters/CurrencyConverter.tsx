"use client"

import { useState, useEffect } from "react"
import { Banknote, Save, Coins, Search } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CurrencySchema, type CurrencyFormData } from "@/lib/validations"
import { currencyKeys, currencyFallbackRates, currencyInfo } from "@/lib/constants"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"

interface CurrencyConverterProps {
  addToHistory: (type: "currency", label: string, value: string) => void
}

export function CurrencyConverter({ addToHistory }: CurrencyConverterProps) {
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(currencyFallbackRates)
  const [currencyLoading, setCurrencyLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useForm<CurrencyFormData>({
    resolver: zodResolver(CurrencySchema),
    defaultValues: { amount: "1", from: "USD", to: "EUR" },
    mode: "onChange",
  })

  const values = watch()

  useEffect(() => {
    setCurrencyLoading(true)
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setExchangeRates(data.rates)
        }
      })
      .catch(console.error)
      .finally(() => setCurrencyLoading(false))
  }, [])

  const parsedAmount = parseFloat(values.amount) || 0
  const rateFrom = exchangeRates[values.from] || 1
  const rateTo = exchangeRates[values.to] || 1
  const convertedValue = (parsedAmount / rateFrom) * rateTo

  const fromInfo = currencyInfo[values.from]
  const toInfo = currencyInfo[values.to]

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Banknote className="h-5 w-5 text-primary" />
          <CardTitle>Currency Converter</CardTitle>
        </div>
        <CardDescription>Convert between global currencies.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Field invalid={!!errors.amount}>
          <FieldLabel>Amount</FieldLabel>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
              {fromInfo?.symbol}
            </div>
            <Input {...register("amount")} placeholder="e.g. 100" className="pl-9" />
          </div>
          <FieldError errors={[errors.amount]} />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field invalid={!!errors.from}>
            <FieldLabel>From</FieldLabel>
            <Controller
              control={control}
              name="from"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="From" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencyKeys.map((c) => (
                      <SelectItem key={c} value={c}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 text-center font-bold text-primary">{currencyInfo[c]?.symbol}</span>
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
          <Field invalid={!!errors.to}>
            <FieldLabel>To</FieldLabel>
            <Controller
              control={control}
              name="to"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="To" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencyKeys.map((c) => (
                      <SelectItem key={c} value={c}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 text-center font-bold text-primary">{currencyInfo[c]?.symbol}</span>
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

        <div className="mt-4 rounded-xl border border-border bg-muted/50 p-4 text-center">
          <div className="mb-1 text-sm text-muted-foreground flex items-center justify-center gap-1">
            {currencyLoading && <Spinner className="h-3 w-3" />}
            {currencyLoading ? "Fetching live rates..." : "Result"}
          </div>
          <div className="text-4xl font-semibold tracking-tight">
            {toInfo?.symbol}{convertedValue.toFixed(2)}
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {fromInfo?.symbol}1 = {toInfo?.symbol}{(rateTo / rateFrom).toFixed(4)}
          </div>
        </div>

        <Button
          className="w-full mt-2"
          variant="outline"
          disabled={isSaving}
          onClick={() => {
            setIsSaving(true)
            setTimeout(() => {
              addToHistory(
                "currency",
                `${values.amount} ${values.from} to ${values.to}`,
                `${convertedValue.toFixed(2)} ${values.to}`
              )
              setIsSaving(false)
            }, 600)
          }}
        >
          {isSaving ? (
            <Spinner className="mr-2 h-4 w-4" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {isSaving ? "Saving..." : "Save to History"}
        </Button>
      </CardContent>
    </Card>
  )
}
