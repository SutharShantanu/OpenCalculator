export const currencyKeys = [
  "USD",
  "EUR",
  "GBP",
  "INR",
  "JPY",
  "AUD",
  "CAD",
  "CNY",
]

export const currencyInfo: Record<string, { label: string; symbol: string }> = {
  USD: { label: "US Dollar", symbol: "$" },
  EUR: { label: "Euro", symbol: "€" },
  GBP: { label: "British Pound", symbol: "£" },
  INR: { label: "Indian Rupee", symbol: "₹" },
  JPY: { label: "Japanese Yen", symbol: "¥" },
  AUD: { label: "Australian Dollar", symbol: "A$" },
  CAD: { label: "Canadian Dollar", symbol: "C$" },
  CNY: { label: "Chinese Yuan", symbol: "¥" },
}

export const currencyFallbackRates: Record<string, number> = {
  USD: 1,
  EUR: 0.93,
  GBP: 0.82,
  INR: 83.3,
  JPY: 152.3,
  AUD: 1.58,
  CAD: 1.38,
  CNY: 7.22,
}

export const unitCategories = {
  length: {
    label: "Length",
    units: {
      m: { label: "Meter", symbol: "m", factor: 1 },
      km: { label: "Kilometer", symbol: "km", factor: 1000 },
      mi: { label: "Mile", symbol: "mi", factor: 1609.344 },
      yd: { label: "Yard", symbol: "yd", factor: 0.9144 },
      ft: { label: "Foot", symbol: "ft", factor: 0.3048 },
      in: { label: "Inch", symbol: "in", factor: 0.0254 },
    },
  },
  weight: {
    label: "Weight",
    units: {
      g: { label: "Gram", symbol: "g", factor: 0.001 },
      kg: { label: "Kilogram", symbol: "kg", factor: 1 },
      lb: { label: "Pound", symbol: "lb", factor: 0.45359237 },
      oz: { label: "Ounce", symbol: "oz", factor: 0.0283495231 },
    },
  },
  volume: {
    label: "Volume",
    units: {
      L: { label: "Liter", symbol: "L", factor: 1 },
      mL: { label: "Milliliter", symbol: "mL", factor: 0.001 },
      gal: { label: "Gallon", symbol: "gal", factor: 3.78541 },
      cup: { label: "Cup", symbol: "cup", factor: 0.236588 },
    },
  },
  area: {
    label: "Area",
    units: {
      m2: { label: "Square Meter", symbol: "m²", factor: 1 },
      km2: { label: "Square Kilometer", symbol: "km²", factor: 1_000_000 },
      mi2: { label: "Square Mile", symbol: "mi²", factor: 2_589_988.110336 },
      ft2: { label: "Square Foot", symbol: "ft²", factor: 0.092903 },
    },
  },
  data: {
    label: "Data",
    units: {
      B: { label: "Byte", symbol: "B", factor: 1 },
      KB: { label: "Kilobyte", symbol: "KB", factor: 1024 },
      MB: { label: "Megabyte", symbol: "MB", factor: 1_048_576 },
      GB: { label: "Gigabyte", symbol: "GB", factor: 1_073_741_824 },
    },
  },
}
