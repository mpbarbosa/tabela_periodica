export interface Element {
  number: number
  symbol: string
  name: string
  mass: number
  category: ElementCategory
  xpos: number   // grid-column (1–18)
  ypos: number   // grid-row  (1–7 main table, 9 lanthanides, 10 actinides)
  period: number
  group: number | null
  electronegativity: number | null
  electronConfig: string
  phase: Phase
  summary: string
}

export type Phase = 'Solid' | 'Liquid' | 'Gas' | 'Unknown'

export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown'

export const CATEGORY_LABELS: Record<ElementCategory, string> = {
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

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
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

const UNSTABLE = new Set([
  43, 61, 84, 85, 86, 87, 88, 89,
  93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103,
  104, 105, 106, 107, 108, 109, 110, 111, 112,
  113, 114, 115, 116, 117, 118,
])

export function formatMass(el: Element): string {
  return UNSTABLE.has(el.number) ? `[${el.mass}]` : String(el.mass)
}
