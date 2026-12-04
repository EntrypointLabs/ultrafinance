import { usePlatformState } from '../../app/platformStore'
import { PathIcon, StrokeIcon } from './CopyIcons'
import { columnTitles, withoutUnit, type TraderListModel } from './traderList'
import type { CopyActions } from './useCopyActions'

const highestFirstIcon = 'M12 5v14M6 13l6 6 6-6'
const lowestFirstIcon = 'M12 19V5M6 11l6-6 6 6'

const sortDirections: { direction: number; label: string; icon: string }[] = [
  { direction: -1, label: 'Highest first', icon: highestFirstIcon },
  { direction: 1, label: 'Lowest first', icon: lowestFirstIcon },
]

export function TraderSortMenu({ list, actions }: { list: TraderListModel; actions: CopyActions }) {
  const isOpen = !!usePlatformState().cpSortOpen
  const titles = columnTitles[list.tab]
  const sortLabel = withoutUnit(titles[list.sort.k])
  return (
    <div className="hm-sortwrap">
      <button
        type="button"
        className="hm-sort"
        aria-haspopup="listbox"
        aria-expanded={isOpen ? 'true' : 'false'}
        aria-label={`Sort by ${sortLabel}`}
        onClick={actions.toggleSortMenu}
      >
        <span>{sortLabel}</span>
        <PathIcon size={15} strokeWidth="2.2" path={list.sort.d < 0 ? highestFirstIcon : lowestFirstIcon} />
      </button>
      {isOpen ? (
        <>
          <button type="button" className="hm-scrim" aria-label="Close sort options" onClick={actions.toggleSortMenu} />
          <div className="hm-menu" role="listbox" aria-label="Sort traders">
            {titles.map((title, column) => (
              <div key={title} className="hm-mgroup">
                <span className="hm-mtitle">{withoutUnit(title)}</span>
                {sortDirections.map((option) => {
                  const isSelected = list.sort.k === column && list.sort.d === option.direction
                  return (
                    <button
                      key={option.direction}
                      type="button"
                      role="option"
                      className={'hm-opt' + (isSelected ? ' is-on' : '')}
                      aria-selected={isSelected ? 'true' : 'false'}
                      onClick={() => actions.pickSortOption(list.tab, column, option.direction)}
                    >
                      <PathIcon size={14} path={option.icon} />
                      {option.label}
                      {isSelected ? (
                        <StrokeIcon className="hm-check" size={14} strokeWidth="1.9">
                          <path d="m5 12 5 5 9-10" />
                        </StrokeIcon>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
