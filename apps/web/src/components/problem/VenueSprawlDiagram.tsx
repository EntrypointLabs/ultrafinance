import { useRef } from 'react'
import { VENUES, type Venue } from '../../content/venues'
import { useIsInView } from '../../hooks/useIsInView'
import { classNames } from '../../lib/classNames'
import { VenueLogo } from '../common/Sprite'
import { ConnectorWires, type Wire } from './ConnectorWires'
import { boxRelativeTo, useConnectorLayout } from './useConnectorLayout'

const PULSE_DURATION_SECONDS = 2.4
const PULSE_STAGGER_SECONDS = 0.4
const TOP_ROW_SIZE = 3

function routeVenuesToApp(container: HTMLElement, containerRect: DOMRect): Wire[] {
  const app = boxRelativeTo(container.querySelector('.app')!, containerRect)
  return [...container.querySelectorAll<HTMLElement>('.n[data-i]')].map((node) => {
    const venueIndex = Number(node.dataset.i)
    const venue = boxRelativeTo(node, containerRect)
    const isTopRow = venueIndex < TOP_ROW_SIZE
    const startY = isTopRow ? venue.bottom : venue.top
    const endY = isTopRow ? app.top : app.bottom
    const midY = (startY + endY) / 2
    return {
      path: `M${venue.centerX} ${startY} C ${venue.centerX} ${midY}, ${app.centerX} ${midY}, ${app.centerX} ${endY}`,
      isDashed: true,
      isFlowing: true,
      pulse: { durationSeconds: PULSE_DURATION_SECONDS, delaySeconds: venueIndex * PULSE_STAGGER_SECONDS },
    }
  })
}

function VenueNode({ venue, index }: { venue: Venue; index: number }) {
  return (
    <span className="n" data-i={index}>
      <VenueLogo venue={venue.id} />
      <span className="nm">{venue.name}</span>
    </span>
  )
}

export function VenueSprawlDiagram() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useIsInView(ref, 0.25)
  const { isCompact, canvas } = useConnectorLayout(ref, 400, routeVenuesToApp)

  return (
    <div ref={ref} className={classNames('dg2', isCompact && 'compact', isInView && 'play')} id="dg1">
      {canvas && <ConnectorWires canvas={canvas} />}
      <div className="vr1">
        {VENUES.slice(0, TOP_ROW_SIZE).map((venue, index) => (
          <VenueNode key={venue.id} venue={venue} index={index} />
        ))}
      </div>
      <span className="n app" style={{ left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
        Your app
      </span>
      <div className="vr1 bot">
        {VENUES.slice(TOP_ROW_SIZE).map((venue, index) => (
          <VenueNode key={venue.id} venue={venue} index={index + TOP_ROW_SIZE} />
        ))}
      </div>
    </div>
  )
}
