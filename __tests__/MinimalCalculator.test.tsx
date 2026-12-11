import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { MinimalCalculator } from "../components/calculator/MinimalCalculator"

describe("MinimalCalculator", () => {
  it("renders correctly and displays expression", () => {
    const mockKeyPress = jest.fn()
    const mockReset = jest.fn()
    const mockOpenHistory = jest.fn()

    render(
      <MinimalCalculator
        expression="2+2"
        result="4"
        prediction={4}
        historyCount={0}
        onKeyPress={mockKeyPress}
        onReset={mockReset}
        onOpenHistory={mockOpenHistory}
      />
    )

    // Should display the expression
    expect(screen.getByText("2+2")).toBeInTheDocument()

    // Should display result/prediction
    const resultElements = screen.getAllByText("4")
    expect(resultElements.length).toBeGreaterThanOrEqual(1)
  })
})

const noop = () => {}

function renderCalculator(
  overrides: Partial<React.ComponentProps<typeof MinimalCalculator>> = {}
) {
  return render(
    <MinimalCalculator
      expression=""
      result="0"
      prediction={null}
      historyCount={0}
      onKeyPress={noop}
      onReset={noop}
      onOpenHistory={noop}
      {...overrides}
    />
  )
}

it("always calculates on Enter, even when a keypad button has focus", () => {
  const press = jest.fn()
  renderCalculator({ onKeyPress: press })
  const digit = screen.getByRole("button", { name: "2" })
  digit.focus()
  fireEvent.keyDown(digit, { key: "Enter" })
  expect(press).toHaveBeenCalledWith("=")
})

it("leaves Enter alone on controls outside the keypad", () => {
  const press = jest.fn()
  renderCalculator({ onKeyPress: press })
  fireEvent.keyDown(screen.getByRole("button", { name: /open history/i }), {
    key: "Enter",
  })
  expect(press).not.toHaveBeenCalled()
})

it("leaves Enter alone in text inputs", () => {
  const press = jest.fn()
  render(
    <>
      <MinimalCalculator
        expression=""
        result="0"
        prediction={null}
        historyCount={0}
        onKeyPress={press}
        onReset={noop}
        onOpenHistory={noop}
      />
      <input aria-label="Unrelated search" />
    </>
  )
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Unrelated search" }), {
    key: "Enter",
  })
  expect(press).not.toHaveBeenCalled()
})
