import {
  Element,
  Phase,
  ElementCategory,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  formatMass,
} from '../../src/types/element'

describe('Element types and constants', () => {
  it('CATEGORY_LABELS should have correct labels for all categories', () => {
    const expected: Record<ElementCategory, string> = {
      'alkali-metal': 'Alkali Metal',
      'alkaline-earth-metal': 'Alkaline Earth Metal',
      'transition-metal': 'Transition Metal',
      'post-transition-metal': 'Post-transition Metal',
      'metalloid': 'Metalloid',
      'nonmetal': 'Nonmetal',
      'halogen': 'Halogen',
      'noble-gas': 'Noble Gas',
      'lanthanide': 'Lanthanide',
      'actinide': 'Actinide',
      'unknown': 'Unknown',
    }
    expect(CATEGORY_LABELS).toEqual(expected)
  })

  it('CATEGORY_COLORS should have correct colors for all categories', () => {
    const expected: Record<ElementCategory, string> = {
      'alkali-metal': '#ef4444',
      'alkaline-earth-metal': '#f97316',
      'transition-metal': '#eab308',
      'post-transition-metal': '#22c55e',
      'metalloid': '#06b6d4',
      'nonmetal': '#3b82f6',
      'halogen': '#a855f7',
      'noble-gas': '#ec4899',
      'lanthanide': '#6366f1',
      'actinide': '#8b5cf6',
      'unknown': '#6b7280',
    }
    expect(CATEGORY_COLORS).toEqual(expected)
  })
})

describe('formatMass', () => {
  const baseElement: Omit<Element, 'number' | 'mass'> = {
    symbol: 'Xx',
    name: 'Xenonium',
    category: 'unknown',
    xpos: 1,
    ypos: 1,
    period: 1,
    group: null,
    electronegativity: null,
    electronConfig: '[Xx]',
    phase: 'Unknown' as Phase,
    summary: 'Test element',
  }

  it('should return mass as string for stable elements', () => {
    const el: Element = { ...baseElement, number: 1, mass: 1.008 }
    expect(formatMass(el)).toBe('1.008')
  })

  it('should return mass in brackets for unstable elements', () => {
    const el: Element = { ...baseElement, number: 43, mass: 99 }
    expect(formatMass(el)).toBe('[99]')
  })

  it('should handle edge case: highest unstable element', () => {
    const el: Element = { ...baseElement, number: 118, mass: 294 }
    expect(formatMass(el)).toBe('[294]')
  })

  it('should handle edge case: lowest unstable element', () => {
    const el: Element = { ...baseElement, number: 43, mass: 99 }
    expect(formatMass(el)).toBe('[99]')
  })

  it('should handle null group and electronegativity', () => {
    const el: Element = { ...baseElement, number: 6, mass: 12.011, group: null, electronegativity: null }
    expect(formatMass(el)).toBe('12.011')
  })

  it('should handle negative mass (nonsensical but possible)', () => {
    const el: Element = { ...baseElement, number: 1, mass: -1 }
    expect(formatMass(el)).toBe('-1')
  })

  it('should handle zero mass', () => {
    const el: Element = { ...baseElement, number: 1, mass: 0 }
    expect(formatMass(el)).toBe('0')
  })

  it('should handle mass as integer', () => {
    const el: Element = { ...baseElement, number: 2, mass: 4 }
    expect(formatMass(el)).toBe('4')
  })
})

describe('ElementCategory and Phase types', () => {
  it('should allow all valid ElementCategory values', () => {
    const categories: ElementCategory[] = [
      'alkali-metal',
      'alkaline-earth-metal',
      'transition-metal',
      'post-transition-metal',
      'metalloid',
      'nonmetal',
      'halogen',
      'noble-gas',
      'lanthanide',
      'actinide',
      'unknown',
    ]
    expect(categories).toHaveLength(11)
  })

  it('should allow all valid Phase values', () => {
    const phases: Phase[] = ['Solid', 'Liquid', 'Gas', 'Unknown']
    expect(phases).toContain('Solid')
    expect(phases).toContain('Liquid')
    expect(phases).toContain('Gas')
    expect(phases).toContain('Unknown')
  })
})
