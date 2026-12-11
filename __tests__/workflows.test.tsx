import { UnitConverter } from "../components/converters/UnitConverter"
import {
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react"
import Page from "../app/page"
import { TemperatureConverter } from "../components/converters/TemperatureConverter"
import { CurrencyConverter } from "../components/converters/CurrencyConverter"

it("calculates a decimal percentage through the keypad and records it once", () => {
  render(<Page />)
  for (const name of ["2", ".", "5", "Percent", "Calculate", "Calculate"]) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  const history = screen
    .getByText("Session history")
    .closest('[data-slot="card"]')!
  expect(within(history as HTMLElement).getByText("0.025")).toBeInTheDocument()
  expect(screen.getByText("1 entry")).toBeInTheDocument()
})

it("withholds an invalid temperature from session history", async () => {
  render(<TemperatureConverter addToHistory={jest.fn()} />)
  for (const value of ["", "12abc", "Infinity"]) {
    fireEvent.change(screen.getByLabelText("Value"), { target: { value } })
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /save/i })).toBeDisabled()
    )
    expect(screen.getByText("—")).toBeInTheDocument()
  }
})

it("blocks a currency conversion when the provider omits the target rate", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      base: "USD",
      date: "2026-12-11",
      rates: { USD: 1 },
    }),
  })
  render(<CurrencyConverter addToHistory={jest.fn()} />)
  expect(await screen.findByText("Rate unavailable")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /save/i })).toBeDisabled()
})

it("labels the offline currency estimate and saves it only once rates settle", async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error("offline"))
  const save = jest.fn()
  render(<CurrencyConverter addToHistory={save} />)
  const button = screen.getByRole("button", { name: /save/i })
  expect(button).toBeDisabled()
  expect(await screen.findByText(/offline estimates/i)).toBeInTheDocument()
  fireEvent.click(button)
  expect(save).toHaveBeenCalledWith("currency", "1 USD to EUR", "0.93 EUR")
})

it("saves a valid temperature after correcting the input", async () => {
  const save = jest.fn()
  render(<TemperatureConverter addToHistory={save} />)
  fireEvent.change(screen.getByLabelText("Value"), { target: { value: "-40" } })
  await waitFor(() => expect(screen.getByText("-40.00°F")).toBeInTheDocument())
  fireEvent.click(screen.getByRole("button", { name: /save/i }))
  expect(save).toHaveBeenCalledWith("temperature", "-40°C to °F", "-40.00°F")
})

it("saves a metre-to-kilometre conversion and rejects partial numeric input", async () => {
  const save = jest.fn()
  render(<UnitConverter addToHistory={save} />)
  const input = screen.getByLabelText("Value")
  fireEvent.change(input, { target: { value: "2000" } })
  const button = screen.getByRole("button", { name: /save/i })
  fireEvent.click(button)
  expect(save).toHaveBeenCalledWith("units", "2000m to km (length)", "2 km")
  fireEvent.change(input, { target: { value: "2e" } })
  await waitFor(() => expect(button).toBeDisabled())
})

it("remembers the selected tool on a return visit", () => {
  localStorage.clear()
  const view = render(<Page />)
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Temperature" }), {
    button: 0,
  })
  expect(screen.getByRole("tab", { name: "Temperature" })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  view.unmount()
  render(<Page />)
  expect(screen.getByRole("tab", { name: "Temperature" })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  localStorage.clear()
})

it("collapses and reopens session history", () => {
  render(<Page />)
  fireEvent.click(screen.getByRole("button", { name: "Collapse history" }))
  expect(
    screen.getByRole("button", { name: "Expand history" })
  ).toHaveAttribute("aria-expanded", "false")
  fireEvent.click(screen.getByRole("button", { name: "Expand history" }))
  expect(
    screen.getByRole("button", { name: "Collapse history" })
  ).toHaveAttribute("aria-expanded", "true")
})

it("remembers a collapsed session history and hides its border", () => {
  localStorage.clear()
  const view = render(<Page />)
  const panel = screen.getByLabelText("Session history panel")
  expect(panel).toHaveClass("border")
  fireEvent.click(screen.getByRole("button", { name: "Collapse history" }))
  expect(panel).not.toHaveClass("border")
  view.unmount()
  render(<Page />)
  expect(
    screen.getByRole("button", { name: "Expand history" })
  ).toBeInTheDocument()
  expect(screen.getByLabelText("Session history panel")).not.toHaveClass(
    "border"
  )
  localStorage.clear()
})

it("swaps temperature units in either direction and keeps the entered value", () => {
  render(<TemperatureConverter addToHistory={jest.fn()} />)
  const swap = screen.getByRole("button", { name: "Swap From and To" })
  fireEvent.click(swap)
  expect(screen.getByText("-5.56°C")).toBeInTheDocument()
  expect(screen.getByLabelText("Value")).toHaveValue("22")
  fireEvent.click(swap)
  expect(screen.getByText("71.60°F")).toBeInTheDocument()
})

it("opens session history in a drawer on phones", () => {
  const desktop = window.matchMedia
  window.matchMedia = (query) => ({ ...desktop(query), matches: true })
  try {
    render(<Page />)
    fireEvent.click(
      screen.getByRole("button", { name: "Open session history" })
    )
    const drawer = screen.getByRole("dialog", { name: "Session history" })
    expect(
      within(drawer).getByLabelText("Search session history")
    ).toHaveFocus()
    fireEvent.click(
      within(drawer).getByRole("button", { name: "Close history" })
    )
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  } finally {
    window.matchMedia = desktop
  }
})
