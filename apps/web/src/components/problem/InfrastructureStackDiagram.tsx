import { useRef } from 'react'
import { useIsInView } from '../../hooks/useIsInView'
import { classNames } from '../../lib/classNames'

const STACK_LAYERS = [
  { name: 'Order books', burden: 'To build' },
  { name: 'Wallets and keys', burden: 'To secure' },
  { name: 'RPC endpoints', burden: 'To keep up' },
  { name: 'Nodes', burden: 'To run' },
]

export function InfrastructureStackDiagram() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useIsInView(ref, 0.25)

  return (
    <div ref={ref} className={classNames('dg2', isInView && 'play')} id="dg2">
      {STACK_LAYERS.map((layer, index) => (
        <div key={layer.name} className="st" style={{ top: 28 + index * 54, left: 24 + index * 10, right: 24 + index * 10 }}>
          <span>{layer.name}</span>
          <em>{layer.burden}</em>
        </div>
      ))}
      <span className="n app" style={{ left: '50%', bottom: 28, transform: 'translateX(-50%)' }}>
        Your app
      </span>
    </div>
  )
}
