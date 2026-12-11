import { evaluate } from "mathjs"

export function calculate(expression: string): number | null {
  if (
    !expression ||
    !/^(?:\d*\.?\d+(?:e[+-]?\d+)?|\d+\.|[+×÷()%\-])+$/i.test(expression)
  )
    return null
  try {
    const value = evaluate(expression.replaceAll("×", "*").replaceAll("÷", "/"))
    // Round off binary float noise such as 0.1 + 0.2 = 0.30000000000000004.
    return Number.isFinite(value) ? Number(value.toPrecision(12)) : null
  } catch {
    return null
  }
}
