import type { MouseEvent, ReactNode } from 'react'

const strokeStyle = { fill: 'none', stroke: 'currentColor' }

interface StrokeIconProps {
  size: number
  strokeWidth?: string
  /** Round line joins; info and search glyphs use the default miter join. */
  roundJoins?: boolean
  /** Hidden from assistive tech unless the parent already is. */
  decorative?: boolean
  className?: string
  children: ReactNode
}

export function StrokeIcon({
  size,
  strokeWidth = '2',
  roundJoins = true,
  decorative = true,
  className,
  children,
}: StrokeIconProps) {
  return (
    <svg
      className={className}
      width={String(size)}
      height={String(size)}
      viewBox="0 0 24 24"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin={roundJoins ? 'round' : undefined}
      aria-hidden={decorative ? 'true' : undefined}
      style={strokeStyle}
    >
      {children}
    </svg>
  )
}

export function PathIcon({ size, path, strokeWidth }: { size: number; path: string; strokeWidth?: string }) {
  return (
    <StrokeIcon size={size} strokeWidth={strokeWidth}>
      <path d={path} />
    </StrokeIcon>
  )
}

/** Icon inside a segmented-control option; the option's `ms-ic` wrapper is already aria-hidden. */
export function SegmentIcon({ path }: { path: string }) {
  return (
    <span className="ms-ic" aria-hidden="true">
      <StrokeIcon size={15} decorative={false}>
        <path d={path} />
      </StrokeIcon>
    </span>
  )
}

export function InfoTip({ text }: { text: string }) {
  return (
    <button type="button" className="ib" aria-label={text} data-tip={text}>
      <StrokeIcon size={14} roundJoins={false}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </StrokeIcon>
    </button>
  )
}

export function SearchIcon({ strokeWidth }: { strokeWidth: string }) {
  return (
    <StrokeIcon size={18} strokeWidth={strokeWidth} roundJoins={false}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </StrokeIcon>
  )
}

export const eyeIconPath = 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'
export const heartIconPath = 'M12 21s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z'
export const closeIconPath = 'M6 6l12 12M18 6 6 18'

export function SnapshotButton({ onSave }: { onSave: (event: MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <button
      type="button"
      className="snap-btn"
      aria-label="Save a 4K snapshot"
      title="Save a 4K snapshot"
      onClick={onSave}
    >
      <StrokeIcon size={15}>
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <rect x="9" y="10" width="6" height="6" rx="1" />
      </StrokeIcon>
      <span>Snapshot</span>
    </button>
  )
}
