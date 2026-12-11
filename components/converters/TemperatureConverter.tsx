"use client"

import { Save } from "lucide-react"
import { useForm, useWatch, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  parseNumeric,
  TemperatureSchema,
  type TemperatureFormData,
} from "@/lib/validations"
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

interface TemperatureConverterProps {
  addToHistory: (type: "temperature", label: string, value: string) => void
}

export function TemperatureConverter({
  addToHistory,
}: TemperatureConverterProps) {
  const {
    register,
    control,
    setValue,

    formState: { errors },
  } = useForm<TemperatureFormData>({
    resolver: zodResolver(TemperatureSchema),
    defaultValues: { value: "22", from: "C", to: "F" },
    mode: "onChange",
  })

  const values = useWatch({ control }) as TemperatureFormData

  const parsedTemp = parseNumeric(values.value)
  let tempInC = parsedTemp
  if (values.from === "F") tempInC = ((parsedTemp - 32) * 5) / 9
  else if (values.from === "K") tempInC = parsedTemp - 273.15

  let convertedTemp = tempInC
  if (values.to === "F") convertedTemp = (tempInC * 9) / 5 + 32
  else if (values.to === "K") convertedTemp = tempInC + 273.15

  const valid = Number.isFinite(convertedTemp)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Temperature converter</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field data-invalid={!!errors.value}>
          <FieldLabel htmlFor="temperatureconverter-value">Value</FieldLabel>
          <div className="relative">
            <Input
              id="temperatureconverter-value"
              aria-invalid={!!errors.value}
              {...register("value")}
              placeholder="e.g. 22"
            />
          </div>
          <FieldError errors={[errors.value]} />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Field data-invalid={!!errors.from}>
            <FieldLabel htmlFor="temperatureconverter-from">From</FieldLabel>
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
                    id="temperatureconverter-from"
                    aria-invalid={!!errors.from}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["C", "F", "K"].map((u) => (
                      <SelectItem key={u} value={u}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 text-center font-bold text-primary dark:text-chart-1">
                            {u === "K" ? "K" : `°${u}`}
                          </span>
                          <span>
                            {u === "K"
                              ? "Kelvin"
                              : u === "C"
                                ? "Celsius"
                                : "Fahrenheit"}
                          </span>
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
            <FieldLabel htmlFor="temperatureconverter-to">To</FieldLabel>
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
                    id="temperatureconverter-to"
                    aria-invalid={!!errors.to}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["C", "F", "K"].map((u) => (
                      <SelectItem key={u} value={u}>
                        <div className="flex items-center gap-1">
                          <span className="text-center font-bold text-primary dark:text-chart-1">
                            {u === "K" ? "K" : `°${u}`}
                          </span>
                          <span>
                            {u === "K"
                              ? "Kelvin"
                              : u === "C"
                                ? "Celsius"
                                : "Fahrenheit"}
                          </span>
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
            <div className="mb-1 text-sm text-muted-foreground">Result</div>
            <div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {valid ? convertedTemp.toFixed(2) : "—"}
              {valid && (values.to === "K" ? " K" : `°${values.to}`)}
            </div>
          </ItemContent>
        </Item>

        <Button
          className="mt-2 w-full"
          variant="outline"
          disabled={!valid}
          onClick={() =>
            addToHistory(
              "temperature",
              `${values.value}°${values.from} to °${values.to}`,
              `${convertedTemp.toFixed(2)}°${values.to}`
            )
          }
        >
          <Save data-icon="inline-start" /> Save to history
        </Button>
      </CardContent>
    </Card>
  )
}
