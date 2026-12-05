import type { CSSProperties, ReactNode } from 'react'
import { VENUE_LOGO_IMAGES } from '../../../content/venueLogos'
import type { VenueLogoId } from '../../../content/dashboard'
import { classNames } from '../../../lib/classNames'
import { Sprite } from '../../common/Sprite'

// InfoMark draws the small circled "i" the console puts after headings.
export function InfoMark() {
  return (
    <svg className="inf" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  )
}

// PageHeader draws a page title with its info mark and any action buttons.
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="ph">
      <h4>
        {title}
        <InfoMark />
      </h4>
      {children && <span className="ph-a">{children}</span>}
    </div>
  )
}

// CardHeader draws a card's title row with an optional info mark and right side.
export function CardHeader({ title, hasInfo = true, children }: { title: ReactNode; hasInfo?: boolean; children?: ReactNode }) {
  return (
    <div className="ch">
      <span className="ch-t">
        {title}
        {hasInfo && <InfoMark />}
      </span>
      {children}
    </div>
  )
}

// PageActionButton draws a small console button, filled when it is the main action.
export function PageActionButton({ label, isPrimary, onClick }: { label: string; isPrimary?: boolean; onClick?: () => void }) {
  return (
    <button className={isPrimary ? 'mini pri' : 'mini'} type="button" onClick={onClick}>
      {label}
    </button>
  )
}

// KpiCardProps are the label, figure and change line of one summary card.
interface KpiCardProps {
  label: string
  value: string
  change?: string
  isDecline?: boolean
  comparison?: string
  note?: string
  children?: ReactNode
}

// KpiCard draws one summary figure with its change or note underneath.
export function KpiCard({ label, value, change, isDecline, comparison, note, children }: KpiCardProps) {
  return (
    <div className="card kpi">
      <small>
        {label}
        <InfoMark />
      </small>
      <b className="num">{value}</b>
      {change !== undefined && (
        <span>
          <i className={isDecline ? 'dn' : ''}>
            {isDecline ? '↓' : '↑'}
            {change}
          </i>{' '}
          {comparison || 'vs yesterday'}
        </span>
      )}
      {note && <span>{note}</span>}
      {children}
    </div>
  )
}

// TableRow draws one grid row of a console table, or its header row.
export function TableRow({ columns, minHeight, isHeader, isMuted, children }: { columns: string; minHeight?: number; isHeader?: boolean; isMuted?: boolean; children: ReactNode }) {
  const style: CSSProperties = minHeight ? { gridTemplateColumns: columns, minHeight } : { gridTemplateColumns: columns }
  return (
    <div className={classNames('tr', isHeader && 'h', isMuted && 'muted')} style={style}>
      {children}
    </div>
  )
}

// PrimaryWithSecondary stacks a bold line over a grey line.
export function PrimaryWithSecondary({ primary, secondary }: { primary: ReactNode; secondary: ReactNode }) {
  return (
    <span>
      <b>{primary}</b>
      <small>{secondary}</small>
    </span>
  )
}

// ApprovalActions shows Reject and Approve, or the decision once one is made.
export function ApprovalActions({ decision, canApprove = true, onDecide }: { decision: string; canApprove?: boolean; onDecide: (decision: 'Approved' | 'Rejected') => void }) {
  return (
    <span className="acts">
      {decision ? (
        <span className={decision === 'Approved' ? 'ok' : 'bad'}>{decision}</span>
      ) : (
        <>
          <button className="mini" type="button" onClick={() => onDecide('Rejected')}>
            Reject
          </button>
          {canApprove ? (
            <button className="mini pri" type="button" onClick={() => onDecide('Approved')}>
              Approve
            </button>
          ) : (
            <span className="pend">
              Needs another approver
              <InfoMark />
            </span>
          )}
        </>
      )}
    </span>
  )
}

// AvatarIdentity shows an avatar beside a name and a grey second line.
export function AvatarIdentity({ avatar, primary, secondary }: { avatar: string; primary: ReactNode; secondary: ReactNode }) {
  return (
    <span className="idn">
      <img className="av" src={avatar} alt="" />
      <PrimaryWithSecondary primary={primary} secondary={secondary} />
    </span>
  )
}

// Segments draws a row of segment buttons with one of them selected.
export function Segments({ options, selected, onSelect }: { options: string[]; selected: string; onSelect?: (option: string) => void }) {
  return (
    <span className="seg">
      {options.map((option) => (
        <button key={option} type="button" className={classNames(option === selected && 'on')} aria-pressed={option === selected} onClick={() => onSelect?.(option)}>
          {option}
        </button>
      ))}
    </span>
  )
}

// Switch draws an on or off toggle.
export function Switch({ isOn, label, onToggle }: { isOn: boolean; label: string; onToggle?: () => void }) {
  return (
    <button type="button" className={classNames('sw', isOn && 'on')} role="switch" aria-checked={isOn} aria-label={label} onClick={onToggle}>
      <i />
    </button>
  )
}

// StatusDot shows a status word after a coloured dot.
export function StatusDot({ label, tone }: { label: string; tone: 'active' | 'review' | 'bad' | 'off' }) {
  return <span className={classNames('st', tone)}>{label}</span>
}

// VenueLogos draws a row of venue logos.
export function VenueLogos({ venues, extra }: { venues: VenueLogoId[]; extra?: string }) {
  return (
    <span className="vlogos">
      {venues.map((venue) => {
        const image = VENUE_LOGO_IMAGES[venue]
        return image ? <img key={venue} src={image} alt="" /> : <Sprite key={venue} id={`v-${venue}`} />
      })}
      {extra && <small>{extra}</small>}
    </span>
  )
}
