import type { Ref } from 'react'
import type { DashboardNavItem } from '../../content/dashboard'
import { classNames } from '../../lib/classNames'
import { DashboardIcon } from './DashboardIcon'

interface DashboardNavButtonProps {
  item: DashboardNavItem
  isActive: boolean
  badgeCount: number
  onSelect: () => void
  ref?: Ref<HTMLButtonElement>
}

export function DashboardNavButton({ item, isActive, badgeCount, onSelect, ref }: DashboardNavButtonProps) {
  return (
    <button ref={ref} type="button" className={classNames('ni', isActive && 'on')} onClick={onSelect}>
      <DashboardIcon name={item.icon} />
      {item.label}
      {item.initialBadge && (
        <em className={item.isAlertBadge ? 'bad' : ''} style={badgeCount ? undefined : { display: 'none' }}>
          {badgeCount || ''}
        </em>
      )}
    </button>
  )
}
