"use client"

import { Save } from "lucide-react"
import { useForm, useWatch, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { parseNumeric, UnitSchema, type UnitFormData } from "@/lib/validations"
import { unitCategories } from "@/lib/constants"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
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

interface Unit {
  label: string
  symbol: string
  factor: number
}

interface UnitConverterProps {
  addToHistory: (type: "units", label: string, value: string) => void
}

export function UnitConverter({ addToHistory }: UnitConverterProps) {
  const {
    register,
    control,

    setValue,
    formState: { errors },
  } = useForm<UnitFormData>({
    resolver: zodResolver(UnitSchema),
    defaultValues: { category: "length", value: "1", from: "m", to: "km" },
    mode: "onChange",
  })

  const values = useWatch({ control }) as UnitFormData

  // Ensure activeCategory always has a valid fallback
  const activeCategory =
    unitCategories[values.category as keyof typeof unitCategories] ||
    unitCategories["length"]

  const parsedValue = parseNumeric(values.value)
  const uUnits = activeCategory.units as Record<string, Unit>
  const unitFactorFrom = uUnits[values.from]?.factor || 1
  const unitFactorTo = uUnits[values.to]?.factor || 1
  const convertedValue = (parsedValue * unitFactorFrom) / unitFactorTo

  const valid = Number.isFinite(convertedValue) && parsedValue > 0

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Unit converter</CardTitle>
        <CardDescription>
          Length, weight, volume, area, and data.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field data-invalid={!!errors.category}>
          <FieldLabel htmlFor="unitconverter-category">Category</FieldLabel>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(val) => {
                  field.onChange(val)
                  const cat = val as keyof typeof unitCategories
                  const unitsObj = unitCategories[cat].units as Record<
                    string,
                    { label: string }
                  >
                  const unitsKeys = Object.keys(unitsObj)
                  setValue("from", unitsKeys[0])
                  setValue("to", unitsKeys[1])
                }}
              >
                <SelectTrigger
                  id="unitconverter-category"
                  aria-invalid={!!errors.category}
                  className="relative"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(unitCategories).map(([key, category]) => (
                    <SelectItem key={key} value={key}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.category]} />
        </Field>

        <Field data-invalid={!!errors.value}>
          <FieldLabel htmlFor="unitconverter-value">Value</FieldLabel>
          <div className="relative">
            <Input
              id="unitconverter-value"
              aria-invalid={!!errors.value}
              {...register("value")}
              placeholder="e.g. 1"
            />
          </div>
          <FieldError errors={[errors.value]} />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Field data-invalid={!!errors.from}>
            <FieldLabel htmlFor="unitconverter-from">From</FieldLabel>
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
                    id="unitconverter-from"
                    aria-invalid={!!errors.from}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(uUnits).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 font-bold text-primary dark:text-chart-1">
                            {v.symbol}
                          </span>
                          <span>{v.label}</span>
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
            <FieldLabel htmlFor="unitconverter-to">To</FieldLabel>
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
                    id="unitconverter-to"
                    aria-invalid={!!errors.to}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(uUnits).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 font-bold text-primary dark:text-chart-1">
                            {v.symbol}
                          </span>
                          <span>{v.label}</span>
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
              {valid ? String(Number(convertedValue.toPrecision(6))) : "—"}{" "}
              {valid && uUnits[values.to]?.symbol}
            </div>
          </ItemContent>
        </Item>

        <Button
          className="mt-2 w-full"
          variant="outline"
          disabled={!valid}
          onClick={() =>
            addToHistory(
              "units",
              `${values.value}${values.from} to ${values.to} (${values.category})`,
              `${String(Number(convertedValue.toPrecision(6)))} ${values.to}`
            )
          }
        >
          <Save data-icon="inline-start" /> Save to history
        </Button>
      </CardContent>
    </Card>
  )
}
