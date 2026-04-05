export const currencyKeys = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD", "CNY"]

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
      m: { label: "Meter", factor: 1 },
      km: { label: "Kilometer", factor: 1000 },
      mi: { label: "Mile", factor: 1609.344 },
      yd: { label: "Yard", factor: 0.9144 },
      ft: { label: "Foot", factor: 0.3048 },
      in: { label: "Inch", factor: 0.0254 },
    },
  },
  weight: {
    label: "Weight",
    units: {
      g: { label: "Gram", factor: 0.001 },
      kg: { label: "Kilogram", factor: 1 },
      lb: { label: "Pound", factor: 0.45359237 },
      oz: { label: "Ounce", factor: 0.0283495231 },
    },
  },
  volume: {
    label: "Volume",
    units: {
      L: { label: "Liter", factor: 1 },
      mL: { label: "Milliliter", factor: 0.001 },
      gal: { label: "Gallon", factor: 3.78541 },
      cup: { label: "Cup", factor: 0.236588 },
    },
  },
  area: {
    label: "Area",
    units: {
      m2: { label: "Square Meter", factor: 1 },
      km2: { label: "Square Kilometer", factor: 1_000_000 },
      mi2: { label: "Square Mile", factor: 2_589_988.110336 },
      ft2: { label: "Square Foot", factor: 0.092903 },
    },
  },
  data: {
    label: "Data",
    units: {
      B: { label: "Byte", factor: 1 },
      KB: { label: "Kilobyte", factor: 1024 },
      MB: { label: "Megabyte", factor: 1_048_576 },
      GB: { label: "Gigabyte", factor: 1_073_741_824 },
    },
  },
}
