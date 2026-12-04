import type { CSSProperties } from 'react'
import type { VenueId } from '../../content/venues'

export function Sprite({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style}>
      <use href={`#${id}`} />
    </svg>
  )
}

export function VenueLogo({ venue, sizePx }: { venue: VenueId; sizePx?: number }) {
  return <Sprite id={`v-${venue}`} className="vlogo" style={sizePx ? { width: sizePx, height: sizePx } : undefined} />
}
