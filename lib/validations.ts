import { z } from "zod"

/**
 * Validates a numeric string input.
 * Supports scientific notation (e.g., 1e3).
 */
export function parseNumeric(value: string): number {
  const text = value.trim()
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) return NaN
  const number = Number(text)
  return Number.isFinite(number) ? number : NaN
}

const numericString = z
  .string()
  .refine((val) => Number.isFinite(parseNumeric(val)), {
    message: "Must be a valid number",
  })

/**
 * Currency Conversion Schema
 */
export const CurrencySchema = z.object({
  amount: numericString.refine((val) => Number(val) > 0, {
    message: "Amount must be greater than 0",
  }),
  from: z.string().min(1, "Source currency is required"),
  to: z.string().min(1, "Target currency is required"),
})

export type CurrencyFormData = z.infer<typeof CurrencySchema>

/**
 * Temperature Conversion Schema
 */
export const TemperatureSchema = z.object({
  value: numericString,
  from: z.string().min(1, "Source unit is required"),
  to: z.string().min(1, "Target unit is required"),
})

export type TemperatureFormData = z.infer<typeof TemperatureSchema>

/**
 * Unit Conversion Schema
 */
export const UnitSchema = z.object({
  category: z.string().min(1, "Category is required"),
  value: numericString.refine((val) => Number(val) > 0, {
    message: "Value must be greater than 0",
  }),
  from: z.string().min(1, "Source unit is required"),
  to: z.string().min(1, "Target unit is required"),
})

export type UnitFormData = z.infer<typeof UnitSchema>
