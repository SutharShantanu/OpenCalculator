import { evaluate } from 'mathjs'

describe('Math Evaluator', () => {
  it('correctly evaluates simple math expressions', () => {
    expect(evaluate('2 + 2')).toBe(4)
    expect(evaluate('10 * (2 + 3)')).toBe(50)
    expect(evaluate('100 / 4')).toBe(25)
  })

  it('correctly evaluates percentage conversions', () => {
    // Mimicking the replace logic in page.tsx
    const expr = '50%'.replace(/(\d+)%/g, "($1/100)")
    expect(evaluate(expr)).toBe(0.5)
  })

  it('throws an error for invalid math syntax', () => {
    expect(() => evaluate('2 + * 2')).toThrow()
  })
})
