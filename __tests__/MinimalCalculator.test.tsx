import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { MinimalCalculator } from '../components/calculator/MinimalCalculator'

describe('MinimalCalculator', () => {
  it('renders correctly and displays expression', () => {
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
    expect(screen.getByText('2+2')).toBeInTheDocument()
    
    // Should display result/prediction
    const resultElements = screen.getAllByText('4')
    expect(resultElements.length).toBeGreaterThanOrEqual(1)
  })
})
