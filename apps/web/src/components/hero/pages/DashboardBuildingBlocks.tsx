import type { CSSProperties, ReactNode } from 'react'

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="ph">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

export function PageActionButton({ label, isPrimary }: { label: string; isPrimary?: boolean }) {
  return (
    <button className={isPrimary ? 'mini pri' : 'mini'} type="button">
      {label}
    </button>
  )
}

interface KpiCardProps {
  label: string
  value: string
  change?: string
  isDecline?: boolean
  comparison?: string
}

export function KpiCard({ label, value, change, isDecline, comparison }: KpiCardProps) {
  return (
    <div className="card kpi">
      <small>{label}</small>
      <b className="num">{value}</b>
      {change !== undefined && (
        <span>
          <i className={isDecline ? 'dn' : ''}>{change}</i> {comparison || 'vs yesterday'}
        </span>
      )}
    </div>
  )
}

export function TableRow({ columns, minHeight, isHeader, children }: { columns: string; minHeight?: number; isHeader?: boolean; children: ReactNode }) {
  const style: CSSProperties = minHeight ? { gridTemplateColumns: columns, minHeight } : { gridTemplateColumns: columns }
  return (
    <div className={isHeader ? 'tr h' : 'tr'} style={style}>
      {children}
    </div>
  )
}

export function PrimaryWithSecondary({ primary, secondary }: { primary: ReactNode; secondary: ReactNode }) {
  return (
    <span>
      <b>{primary}</b>
      <small>{secondary}</small>
    </span>
  )
}

export function ApprovalActions({ decision, gap, onDecide }: { decision: string; gap: number; onDecide: (decision: 'Approved' | 'Rejected') => void }) {
  return (
    <span style={{ display: 'flex', gap, justifyContent: 'flex-end' }}>
      {decision ? (
        <span className={decision === 'Approved' ? 'ok' : 'bad'}>{decision}</span>
      ) : (
        <>
          <button className="mini red" type="button" onClick={() => onDecide('Rejected')}>
            Reject
          </button>
          <button className="mini pri" type="button" onClick={() => onDecide('Approved')}>
            Approve
          </button>
        </>
      )}
    </span>
  )
}

export function AvatarIdentity({ avatar, primary, secondary }: { avatar: string; primary: string; secondary: string }) {
  return (
    <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <img className="av" src={avatar} alt="" />
      <PrimaryWithSecondary primary={primary} secondary={secondary} />
    </span>
  )
}
