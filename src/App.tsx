import { FilterBar } from './components/FilterBar'
import { PeriodicTable } from './components/PeriodicTable'
import { ElementModal } from './components/ElementModal'
import { useElementStore } from './store/useElementStore'

export default function App() {
  const { selectedElement, clearSelection } = useElementStore()

  return (
    <div className="min-h-screen bg-slate-900 text-white px-4 py-6">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Periodic Table of Elements</h1>
        <p className="text-slate-400 mt-1 text-sm">
          Click any element to explore its properties · Filter by category, phase, or search
        </p>
      </header>

      <FilterBar />

      <PeriodicTable />

      {selectedElement && (
        <ElementModal element={selectedElement} onClose={clearSelection} />
      )}
    </div>
  )
}
