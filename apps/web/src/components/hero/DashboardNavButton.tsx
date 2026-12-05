import type { Ref } from 'react'
import type { DashboardNavItem } from '../../content/dashboard'
import { classNames } from '../../lib/classNames'
import { DashboardIcon } from './DashboardIcon'

// DashboardNavButtonProps are the inputs for one sidebar entry.
interface DashboardNavButtonProps {
  item: DashboardNavItem
  isActive: boolean
  badgeCount: number
  onSelect: () => void
  ref?: Ref<HTMLButtonElement>
}

// DashboardNavButton draws one sidebar entry with its icon, label and count badge.
export function DashboardNavButton({ item, isActive, badgeCount, onSelect, ref }: DashboardNavButtonProps) {
  return (
    <button ref={ref} type="button" className={classNames('ni', isActive && 'on')} aria-current={isActive ? 'page' : undefined} onClick={onSelect}>
      <DashboardIcon name={item.icon} />
      <span>{item.label}</span>
      {item.initialBadge && badgeCount > 0 && <em className={item.isAlertBadge ? 'bad' : ''}>{badgeCount}</em>}
    </button>
  )
}
