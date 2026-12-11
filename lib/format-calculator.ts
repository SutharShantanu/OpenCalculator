// Group only integer digits so typing a decimal point or trailing zeros stays visible.
export function formatCalculator(value: string | number): string {
  return String(value).replace(
    /(\d*)(\.\d*)?([eE][+-]?\d+)?/g,
    (token, integer: string) => {
      if (integer.length <= 3) return token
      const leading = integer.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ",")
      return leading + "," + integer.slice(-3) + token.slice(integer.length)
    }
  )
}
