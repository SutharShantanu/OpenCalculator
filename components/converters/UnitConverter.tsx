"use client"

import { useState } from "react"
import { Ruler, Save, Filter, Weight, Droplet, Square, Database } from "lucide-react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { UnitSchema, type UnitFormData } from "@/lib/validations"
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
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

interface Unit {
  label: string
  symbol: string
  factor: number
}

interface UnitConverterProps {
  addToHistory: (type: "units", label: string, value: string) => void
}

export function UnitConverter({ addToHistory }: UnitConverterProps) {
  const [isSaving, setIsSaving] = useState(false)
  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<UnitFormData>({
    resolver: zodResolver(UnitSchema),
    defaultValues: { category: "length", value: "1", from: "m", to: "km" },
    mode: "onChange",
  })

  const values = watch()

  // Ensure activeCategory always has a valid fallback
  const activeCategory =
    unitCategories[values.category as keyof typeof unitCategories] ||
    unitCategories["length"]

  const parsedValue = parseFloat(values.value) || 0
  const uUnits = activeCategory.units as Record<string, Unit>
  const unitFactorFrom = uUnits[values.from]?.factor || 1
  const unitFactorTo = uUnits[values.to]?.factor || 1
  const convertedValue = (parsedValue * unitFactorFrom) / unitFactorTo

  const getCategoryIcon = (catKey: string) => {
    return (
      {
        length: Ruler,
        weight: Weight,
        volume: Droplet,
        area: Square,
        data: Database,
      }[catKey] || Filter
    )
  }

  const ActiveCategoryIcon = getCategoryIcon(values.category)

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Ruler className="h-5 w-5 text-primary" />
          <CardTitle>Unit Converter</CardTitle>
        </div>
        <CardDescription>
          Length, weight, volume, area, and Data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Field invalid={!!errors.category}>
          <FieldLabel>Category</FieldLabel>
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
                <SelectTrigger className="relative ">
                  {/* <ActiveCategoryIcon className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" /> */}
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(unitCategories).map(([key, val]) => {
                    const Icon = {
                      length: Ruler,
                      weight: Weight,
                      volume: Droplet,
                      area: Square,
                      data: Database,
                    }[key] || Filter

                    return (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-primary" />
                          <span>{val.label}</span>
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.category]} />
        </Field>

        <Field invalid={!!errors.value}>
          <FieldLabel>Value</FieldLabel>
          <div className="relative">
            <ActiveCategoryIcon className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              {...register("value")}
              placeholder="e.g. 1"
              className="pl-8"
            />
          </div>
          <FieldError errors={[errors.value]} />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field invalid={!!errors.from}>
            <FieldLabel>From</FieldLabel>
            <Controller
              control={control}
              name="from"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(uUnits).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 font-bold text-primary">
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

          <Field invalid={!!errors.to}>
            <FieldLabel>To</FieldLabel>
            <Controller
              control={control}
              name="to"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(uUnits).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        <div className="flex items-center gap-1">
                          <span className="w-6 font-bold text-primary">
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

        <div className="mt-4 rounded-xl border border-border bg-muted/50 p-4 text-center">
          <div className="mb-1 text-sm text-muted-foreground">Result</div>
          <div className="text-4xl font-semibold tracking-tight">
            {convertedValue.toPrecision(6).replace(/\.0+$/, "")}{" "}
            {uUnits[values.to]?.symbol}
          </div>
        </div>

        <Button
          className="mt-2 w-full"
          variant="outline"
          disabled={isSaving}
          onClick={() => {
            setIsSaving(true)
            setTimeout(() => {
              addToHistory(
                "units",
                `${values.value}${values.from} to ${values.to} (${values.category})`,
                `${convertedValue.toPrecision(6).replace(/\.0+$/, "")} ${values.to}`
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
