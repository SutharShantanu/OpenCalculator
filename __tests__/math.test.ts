import { calculate } from "../lib/calculation"

describe("calculator", () => {
  it.each([
    ["2+2", 4],
    ["50%", 0.5],
    ["0.5%", 0.005],
    ["2.5%", 0.025],
    ["(2+3)%", 0.05],
    ["2×(3+4)", 14],
    ["1÷0", null],
    ["1+", null],
  ])("evaluates %s", (expression, expected) => {
    expect(calculate(String(expression))).toBe(expected)
  })
})

import { formatCalculator } from "../lib/format-calculator"

it("groups calculator operands and answers while preserving decimal and exponent digits", () => {
  expect(formatCalculator("702000÷12=")).toBe("7,02,000÷12=")
  expect(formatCalculator(58500)).toBe("58,500")
  expect(formatCalculator("-12345678.00400")).toBe("-1,23,45,678.00400")
  expect(formatCalculator(".123456+12000.")).toBe(".123456+12,000.")
  expect(formatCalculator("1.23456e-10")).toBe("1.23456e-10")
})

it("rounds float noise and rejects a dangling exponent", () => {
  expect(calculate("0.1+0.2")).toBe(0.3)
  expect(calculate("1.1×3")).toBe(3.3)
  expect(calculate("2e")).toBeNull()
  expect(calculate("1e-7×2")).toBe(2e-7)
})
