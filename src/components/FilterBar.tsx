import type { ElementCategory, Phase } from '../types/element'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../types/element'
import { useElementStore } from '../store/useElementStore'

const CATEGORIES = Object.keys(CATEGORY_COLORS) as ElementCategory[]
const PHASES: Phase[] = ['Solid', 'Liquid', 'Gas', 'Unknown']

export function FilterBar() {
  const { activeCategory, activePhase, searchTerm, setCategory, setPhase, setSearchTerm, clearFilters } =
    useElementStore()

  const hasFilter = activeCategory !== null || activePhase !== null || searchTerm !== ''

  return (
    <div className="flex flex-col gap-3 mb-2">
      {/* Search */}
      <div className="flex items-center gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search by name, symbol or number…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-400 outline-none focus:border-slate-400 w-72"
        />

        {/* Phase filter */}
        <div className="flex items-center gap-1">
          {PHASES.map((phase) => (
            <button
              key={phase}
              onClick={() => setPhase(activePhase === phase ? null : phase)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                activePhase === phase
                  ? 'bg-white text-slate-900 border-white'
                  : 'bg-transparent text-slate-300 border-slate-600 hover:border-slate-400'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>

        {hasFilter && (
          <button
            onClick={clearFilters}
            className="px-3 py-1 rounded-full text-xs font-semibold text-slate-400 border border-slate-600 hover:text-white hover:border-slate-400 transition-colors"
          >
            ✕ Clear
          </button>
        )}
      </div>

      {/* Category legend / filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(activeCategory === cat ? null : cat)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all"
            style={{
              backgroundColor: activeCategory === cat ? CATEGORY_COLORS[cat] : 'transparent',
              borderColor: CATEGORY_COLORS[cat],
              color: activeCategory === cat ? '#fff' : CATEGORY_COLORS[cat],
              opacity: activeCategory !== null && activeCategory !== cat ? 0.45 : 1,
            }}
          >
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: CATEGORY_COLORS[cat] }}
            />
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>
    </div>
  )
}
