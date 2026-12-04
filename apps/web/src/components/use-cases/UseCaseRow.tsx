import type { ReactNode } from 'react'

export function UseCaseRow({ lead, trail }: { lead: ReactNode; trail: ReactNode }) {
  return (
    <div className="ur">
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', minWidth: 0 }}>{lead}</div>
      <div className="ur-r">{trail}</div>
    </div>
  )
}

export function ShareBar({ percent }: { percent: number }) {
  return (
    <span className="shr">
      <i style={{ width: `${percent}%` }} />
    </span>
  )
}
