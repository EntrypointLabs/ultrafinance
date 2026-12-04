import type { ReactNode } from 'react'
import type { DashboardIconName } from '../../content/dashboard'

const ICON_SHAPES: Record<DashboardIconName, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.3.6 4 2.8 4 6" />
    </>
  ),
  bank: <path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M12 3l9 5H3z" />,
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  bot: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="2" />
      <path d="M12 4v4M9 13h.01M15 13h.01" />
    </>
  ),
  plug: <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" />,
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l3 3M14 9l2 2" />
    </>
  ),
  hook: (
    <>
      <path d="M18 16.5a3 3 0 1 1-2.6 4.5H9" />
      <path d="M6 16.5a3 3 0 1 1 2.6-4.5L12 6" />
      <circle cx="12" cy="5" r="3" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      <path d="M17 11h5M19.5 8.5v5" />
    </>
  ),
}

export function DashboardIcon({ name }: { name: DashboardIconName }) {
  return (
    <svg className="ic" viewBox="0 0 24 24">
      {ICON_SHAPES[name]}
    </svg>
  )
}
