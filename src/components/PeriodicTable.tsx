import { ElementTile } from './ElementTile'
import { elements } from '../data/elements'
import { useElementStore } from '../store/useElementStore'

function isVisible(
  el: { number: number; symbol: string; name: string; phase: string; category: string },
  activeCategory: string | null,
  activePhase: string | null,
  searchTerm: string,
): boolean {
  if (activeCategory && el.category !== activeCategory) return false
  if (activePhase && el.phase !== activePhase) return false
  if (searchTerm) {
    const t = searchTerm.toLowerCase()
    if (
      !el.name.toLowerCase().includes(t) &&
      !el.symbol.toLowerCase().includes(t) &&
      !String(el.number).includes(t)
    )
      return false
  }
  return true
}

const GRID_STYLE: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(18, 58px)',
  // rows 1–7 main table | 10px visual gap row | rows 9–10 f-block
  gridTemplateRows: 'repeat(7, 58px) 10px repeat(2, 58px)',
  gap: '2px',
}

export function PeriodicTable() {
  const { activeCategory, activePhase, searchTerm } = useElementStore()
  const hasFilter = activeCategory !== null || activePhase !== null || searchTerm !== ''

  return (
    <div style={{ overflowX: 'auto', paddingBottom: '8px' }}>
      <div style={GRID_STYLE}>
        {/* ── placeholder tiles for f-block rows ───────────────────────── */}
        <div
          style={{
            gridColumn: 3,
            gridRow: 6,
            width: '58px',
            height: '58px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#312e81',
            borderRadius: '4px',
            fontSize: '9px',
            color: '#c7d2fe',
            textAlign: 'center',
            lineHeight: 1.3,
            fontWeight: 600,
          }}
        >
          57–71
        </div>
        <div
          style={{
            gridColumn: 3,
            gridRow: 7,
            width: '58px',
            height: '58px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#3b0764',
            borderRadius: '4px',
            fontSize: '9px',
            color: '#ddd6fe',
            textAlign: 'center',
            lineHeight: 1.3,
            fontWeight: 600,
          }}
        >
          89–103
        </div>

        {/* ── f-block row labels ────────────────────────────────────────── */}
        <div
          style={{
            gridColumn: '1 / span 2',
            gridRow: 9,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: '4px',
          }}
        >
          <span style={{ fontSize: '9px', color: '#818cf8', fontWeight: 600, writingMode: 'horizontal-tb' }}>
            Lanthanides
          </span>
        </div>
        <div
          style={{
            gridColumn: '1 / span 2',
            gridRow: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: '4px',
          }}
        >
          <span style={{ fontSize: '9px', color: '#a78bfa', fontWeight: 600 }}>
            Actinides
          </span>
        </div>

        {/* ── Element tiles ─────────────────────────────────────────────── */}
        {elements.map((el) => {
          const visible = isVisible(el, activeCategory, activePhase, searchTerm)
          return (
            <ElementTile
              key={el.number}
              element={el}
              dimmed={hasFilter && !visible}
            />
          )
        })}
      </div>
    </div>
  )
}
