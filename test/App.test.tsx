import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../src/App'
import * as useElementStoreModule from '../src/store/useElementStore'
import { Element } from '../src/types/element'

jest.mock('../src/components/FilterBar', () => ({
  FilterBar: () => <div data-testid="filter-bar" />,
}))
jest.mock('../src/components/PeriodicTable', () => ({
  PeriodicTable: () => <div data-testid="periodic-table" />,
}))
jest.mock('../src/components/ElementModal', () => ({
  ElementModal: ({ element, onClose }: { element: Element; onClose: () => void }) => (
    <div data-testid="element-modal">
      <span>{element.name}</span>
      <button onClick={onClose}>Close</button>
    </div>
  ),
}))

describe('App', () => {
  const mockClearSelection = jest.fn()
  const sampleElement: Element = {
    number: 1,
    symbol: 'H',
    name: 'Hydrogen',
    mass: 1.008,
    category: 'nonmetal',
    xpos: 1,
    ypos: 1,
    period: 1,
    group: 1,
    electronegativity: 2.2,
    electronConfig: '1s1',
    phase: 'Solid',
    summary: 'A test element',
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders header, FilterBar, and PeriodicTable', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: null,
      clearSelection: mockClearSelection,
    } as any)

    render(<App />)
    expect(screen.getByText('Periodic Table of Elements')).toBeInTheDocument()
    expect(screen.getByText(/Click any element to explore/i)).toBeInTheDocument()
    expect(screen.getByTestId('filter-bar')).toBeInTheDocument()
    expect(screen.getByTestId('periodic-table')).toBeInTheDocument()
    expect(screen.queryByTestId('element-modal')).not.toBeInTheDocument()
  })

  it('renders ElementModal when selectedElement is present', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: sampleElement,
      clearSelection: mockClearSelection,
    } as any)

    render(<App />)
    expect(screen.getByTestId('element-modal')).toBeInTheDocument()
    expect(screen.getByText('Hydrogen')).toBeInTheDocument()
  })

  it('calls clearSelection when ElementModal close button is clicked', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: sampleElement,
      clearSelection: mockClearSelection,
    } as any)

    render(<App />)
    fireEvent.click(screen.getByText('Close'))
    expect(mockClearSelection).toHaveBeenCalled()
  })

  it('does not render ElementModal when selectedElement is null', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: null,
      clearSelection: mockClearSelection,
    } as any)

    render(<App />)
    expect(screen.queryByTestId('element-modal')).not.toBeInTheDocument()
  })

  it('handles edge case: selectedElement is undefined', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: undefined,
      clearSelection: mockClearSelection,
    } as any)

    render(<App />)
    expect(screen.queryByTestId('element-modal')).not.toBeInTheDocument()
  })

  it('handles error scenario: clearSelection throws', () => {
    jest.spyOn(useElementStoreModule, 'useElementStore').mockReturnValue({
      selectedElement: sampleElement,
      clearSelection: () => {
        throw new Error('Failed to clear selection')
      },
    } as any)

    render(<App />)
    expect(screen.getByTestId('element-modal')).toBeInTheDocument()
    expect(() => {
      fireEvent.click(screen.getByText('Close'))
    }).toThrow('Failed to clear selection')
  })
})
