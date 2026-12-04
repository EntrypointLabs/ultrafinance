import type { ReactNode } from 'react'

export function PanelHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="uh">
      <b>{title}</b>
      {children}
    </div>
  )
}

interface SegmentedToggleProps {
  id: string
  options: [string, string]
  selectedIndex: number
  onSelect: (index: number) => void
}

export function SegmentedToggle({ id, options, selectedIndex, onSelect }: SegmentedToggleProps) {
  return (
    <div className="seg2" id={id}>
      {options.map((option, index) => (
        <button key={option} type="button" className={index === selectedIndex ? 'on' : ''} onClick={() => onSelect(index)}>
          {option}
        </button>
      ))}
    </div>
  )
}
