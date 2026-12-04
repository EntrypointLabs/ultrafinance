import { SegmentIcon } from './CopyIcons'
import type { CopyActions } from './useCopyActions'

const calendarIconPath = 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z'

const chartRanges: { days: string; label: string }[] = [
  { days: '7', label: '1W' },
  { days: '30', label: '1M' },
  { days: '90', label: '3M' },
]

interface RangeTabsProps {
  rangeDays: number
  actions: CopyActions
  withIcons: boolean
}

export function RangeTabs({ rangeDays, actions, withIcons }: RangeTabsProps) {
  return chartRanges.map((range) => {
    const isActive = String(rangeDays) === range.days
    return (
      <button
        key={range.days}
        type="button"
        role="tab"
        className={isActive ? 'is-active' : ''}
        aria-selected={isActive ? 'true' : 'false'}
        onClick={() => actions.selectRange(range.days)}
      >
        {withIcons ? (
          <>
            <SegmentIcon path={calendarIconPath} />
            <span>{range.label}</span>
          </>
        ) : (
          range.label
        )}
      </button>
    )
  })
}
