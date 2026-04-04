import { useEffect } from 'react'
import type { Element } from '../types/element'
import { CATEGORY_COLORS, CATEGORY_LABELS, formatMass } from '../types/element'

interface Props {
  element: Element
  onClose: () => void
}

interface PropertyRowProps {
  label: string
  value: string | number | null
}

function PropertyRow({ label, value }: PropertyRowProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-slate-400 uppercase tracking-wide">{label}</span>
      <span className="text-sm text-white font-medium">
        {value !== null && value !== undefined ? String(value) : '—'}
      </span>
    </div>
  )
}

export function ElementModal({ element, onClose }: Props) {
  const bg = CATEGORY_COLORS[element.category]

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
      onClick={onClose}
    >
      <div
        className="modal-card w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center gap-5 p-6"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-col items-center justify-center rounded-xl bg-black/20 w-24 h-24 shrink-0">
            <span className="text-white/70 text-sm">{element.number}</span>
            <span className="text-white font-bold text-5xl leading-none">{element.symbol}</span>
          </div>
          <div>
            <h2 className="text-white text-2xl font-bold">{element.name}</h2>
            <span
              className="inline-block mt-1 rounded-full px-3 py-0.5 text-xs font-semibold text-white"
              style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}
            >
              {CATEGORY_LABELS[element.category]}
            </span>
            <p className="text-white/80 text-sm mt-2">
              Period {element.period}
              {element.group !== null ? ` · Group ${element.group}` : ' · f-block'}
            </p>
          </div>
        </div>

        {/* Properties grid */}
        <div className="p-6 grid grid-cols-2 gap-4">
          <PropertyRow label="Atomic Mass"          value={formatMass(element)} />
          <PropertyRow label="Phase at STP"         value={element.phase} />
          <PropertyRow label="Electronegativity"    value={element.electronegativity !== null ? `${element.electronegativity} (Pauling)` : null} />
          <PropertyRow label="Electron Config"      value={element.electronConfig} />
        </div>

        {/* Summary */}
        <div className="px-6 pb-6">
          <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-700 pt-4">
            {element.summary}
          </p>
        </div>

        {/* Close */}
        <div className="px-6 pb-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors hover:brightness-110"
            style={{ backgroundColor: bg }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
