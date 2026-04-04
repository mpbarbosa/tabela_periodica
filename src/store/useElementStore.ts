import { create } from 'zustand'
import type { Element, ElementCategory, Phase } from '../types/element'

interface ElementStore {
  selectedElement: Element | null
  activeCategory: ElementCategory | null
  activePhase: Phase | null
  searchTerm: string
  selectElement: (el: Element) => void
  clearSelection: () => void
  setCategory: (cat: ElementCategory | null) => void
  setPhase: (phase: Phase | null) => void
  setSearchTerm: (term: string) => void
  clearFilters: () => void
}

export const useElementStore = create<ElementStore>((set) => ({
  selectedElement: null,
  activeCategory: null,
  activePhase: null,
  searchTerm: '',
  selectElement: (el) => set({ selectedElement: el }),
  clearSelection: () => set({ selectedElement: null }),
  setCategory: (cat) => set({ activeCategory: cat }),
  setPhase: (phase) => set({ activePhase: phase }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  clearFilters: () => set({ activeCategory: null, activePhase: null, searchTerm: '' }),
}))
