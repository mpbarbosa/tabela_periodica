import type { Element } from '../types/element'
import { CATEGORY_COLORS, formatMass } from '../types/element'
import { useElementStore } from '../store/useElementStore'

interface Props {
  element: Element
  dimmed: boolean
}

export function ElementTile({ element, dimmed }: Props) {
  const selectElement = useElementStore((s) => s.selectElement)
  const bg = CATEGORY_COLORS[element.category]

  return (
    <div
      className="element-tile rounded select-none"
      style={{
        gridColumn: element.xpos,
        gridRow: element.ypos,
        backgroundColor: bg,
        opacity: dimmed ? 0.15 : 1,
        width: '58px',
        height: '58px',
        padding: '3px',
        display: 'flex',
        flexDirection: 'column',
      }}
      onClick={() => !dimmed && selectElement(element)}
      title={element.name}
    >
      <span style={{ fontSize: '8px', lineHeight: 1, color: 'rgba(255,255,255,0.8)' }}>
        {element.number}
      </span>
      <span
        style={{
          fontSize: '18px',
          fontWeight: 700,
          lineHeight: 1,
          textAlign: 'center',
          color: '#fff',
          marginTop: '1px',
        }}
      >
        {element.symbol}
      </span>
      <span
        style={{
          fontSize: '7px',
          lineHeight: 1,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.85)',
          marginTop: '2px',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {element.name}
      </span>
      <span
        style={{
          fontSize: '7px',
          lineHeight: 1,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.7)',
          marginTop: '1px',
        }}
      >
        {formatMass(element)}
      </span>
    </div>
  )
}
