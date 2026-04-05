"use client"

import { Thermometer, Save } from "lucide-react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TemperatureSchema, type TemperatureFormData } from "@/lib/validations"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"

interface TemperatureConverterProps {
  addToHistory: (type: "temperature", label: string, value: string) => void
}

export function TemperatureConverter({ addToHistory }: TemperatureConverterProps) {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useForm<TemperatureFormData>({
    resolver: zodResolver(TemperatureSchema),
    defaultValues: { value: "22", from: "C", to: "F" },
    mode: "onChange",
  })

  const values = watch()

  const parsedTemp = parseFloat(values.value) || 0
  let tempInC = parsedTemp
  if (values.from === "F") tempInC = ((parsedTemp - 32) * 5) / 9
  else if (values.from === "K") tempInC = parsedTemp - 273.15
  
  let convertedTemp = tempInC
  if (values.to === "F") convertedTemp = (tempInC * 9) / 5 + 32
  else if (values.to === "K") convertedTemp = tempInC + 273.15

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Thermometer className="h-5 w-5 text-primary" />
          <CardTitle>Temperature Converter</CardTitle>
        </div>
        <CardDescription>Convert temperatures easily.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Field invalid={!!errors.value}>
          <FieldLabel>Value</FieldLabel>
          <div className="relative">
            <Thermometer className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input {...register("value")} placeholder="e.g. 22" className="pl-8" />
          </div>
          <FieldError errors={[errors.value]} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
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
                    {["C", "F", "K"].map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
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
                    {["C", "F", "K"].map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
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
            {convertedTemp.toFixed(2)} {values.to}
          </div>
        </div>

        <Button
          className="w-full mt-2"
          variant="outline"
          onClick={() =>
            addToHistory(
              "temperature",
              `${values.value}°${values.from} to °${values.to}`,
              `${convertedTemp.toFixed(2)}°${values.to}`
            )
          }
        >
          <Save className="mr-2 h-4 w-4" />
          Save to History
        </Button>
      </CardContent>
    </Card>
  )
}
