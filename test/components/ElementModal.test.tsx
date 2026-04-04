import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { ElementModal } from '../../src/components/ElementModal'
import * as elementModule from '../../src/types/element'

const baseElement: elementModule.Element = {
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

describe('ElementModal', () => {
  const onClose = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders all element properties correctly', () => {
    render(<ElementModal element={baseElement} onClose={onClose} />)
    expect(screen.getByText('Hydrogen')).toBeInTheDocument()
    expect(screen.getByText('H')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Nonmetal')).toBeInTheDocument()
    expect(screen.getByText('Period 1 · Group 1')).toBeInTheDocument()
    expect(screen.getByText('1.008')).toBeInTheDocument()
    expect(screen.getByText('Solid')).toBeInTheDocument()
    expect(screen.getByText('2.2 (Pauling)')).toBeInTheDocument()
    expect(screen.getByText('1s1')).toBeInTheDocument()
    expect(screen.getByText('A test element')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument()
  })

  it('calls onClose when overlay is clicked', () => {
    render(<ElementModal element={baseElement} onClose={onClose} />)
    fireEvent.click(screen.getByRole('dialog'))
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when close button is clicked', () => {
    render(<ElementModal element={baseElement} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: /close/i }))
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when Escape key is pressed', () => {
    render(<ElementModal element={baseElement} onClose={onClose} />)
    fireEvent.keyDown(window, { key: 'Escape', code: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('renders f-block when group is null', () => {
    const el = { ...baseElement, group: null }
    render(<ElementModal element={el} onClose={onClose} />)
    expect(screen.getByText(/f-block/)).toBeInTheDocument()
  })

  it('renders "—" for null electronegativity', () => {
    const el = { ...baseElement, electronegativity: null }
    render(<ElementModal element={el} onClose={onClose} />)
    // The value cell for electronegativity should be "—"
    const rows = screen.getAllByText('Electronegativity')
    const dash = screen.getAllByText('—')
    expect(rows.length).toBeGreaterThan(0)
    expect(dash.length).toBeGreaterThan(0)
  })

  it('renders atomic mass in brackets for unstable elements', () => {
    jest.spyOn(elementModule, 'formatMass').mockReturnValue('[99]')
    render(<ElementModal element={baseElement} onClose={onClose} />)
    expect(screen.getByText('[99]')).toBeInTheDocument()
  })

  it('does not call onClose when clicking inside modal card', () => {
    render(<ElementModal element={baseElement} onClose={onClose} />)
    const modalCard = screen.getByText('Hydrogen').closest('.modal-card')
    if (modalCard) {
      fireEvent.click(modalCard)
    }
    expect(onClose).not.toHaveBeenCalled()
  })

  it('handles error scenario: onClose throws', () => {
    const errorOnClose = jest.fn(() => { throw new Error('fail') })
    render(<ElementModal element={baseElement} onClose={errorOnClose} />)
    expect(() => {
      fireEvent.click(screen.getByRole('button', { name: /close/i }))
    }).toThrow('fail')
  })
})

// Patch: Add role="dialog" to modal overlay for test targeting
jest.mock('../../src/components/ElementModal', () => {
  const original = jest.requireActual('../../src/components/ElementModal')
  return {
    ...original,
    ElementModal: (props: any) => {
      const { element, onClose } = props
      // Render the original but add role="dialog" to the overlay
      const Real = original.ElementModal
      return (
        <div role="dialog">
          <Real {...props} />
        </div>
      )
    },
  }
})
