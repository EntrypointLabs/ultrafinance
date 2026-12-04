import { SearchIcon, SegmentIcon } from './CopyIcons'
import type { TraderListModel } from './traderList'
import type { CopyActions } from './useCopyActions'

export function TraderSearchInput({ list, actions }: { list: TraderListModel; actions: CopyActions }) {
  return (
    <input
      type="text"
      placeholder="Search traders"
      aria-label="Search traders"
      enterKeyHint="search"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck="false"
      value={list.query}
      onChange={(event) => actions.setQuery(event.target.value)}
    />
  )
}

export function CopyListToolbar({ list, actions }: { list: TraderListModel; actions: CopyActions }) {
  return (
    <div className="cp-bar">
      <div className="ttg cp-tabs" role="tablist" aria-label="Copy trading">
        {list.tabs.map((entry) => {
          const isActive = entry.tab === list.tab
          return (
            <button
              key={entry.tab}
              type="button"
              role="tab"
              className={isActive ? 'is-active' : ''}
              aria-selected={isActive ? 'true' : 'false'}
              onClick={() => actions.selectTab(entry.tab)}
            >
              <SegmentIcon path={entry.icon} />
              <span>{entry.label}</span>
              <em className="cp-cnt num">{String(entry.count)}</em>
            </button>
          )
        })}
      </div>
      <label className="search cp-search">
        <SearchIcon strokeWidth="1.8" />
        <TraderSearchInput list={list} actions={actions} />
      </label>
    </div>
  )
}
