import { columnTitles, type TraderListModel } from './traderList'
import { TraderTableRow } from './TraderTableRow'
import type { CopyActions } from './useCopyActions'
import type { CopyBook } from './useCopyBook'

function TraderTableHead({ list, actions }: { list: TraderListModel; actions: CopyActions }) {
  return (
    <div className="cp-row cp-head" role="row">
      <div role="columnheader">Trader</div>
      {columnTitles[list.tab].map((title, column) => {
        const isSorted = list.sort.k === column
        return (
          <div key={title} role="columnheader">
            <button
              type="button"
              className={'sort-btn' + (isSorted ? ' is-active' : '')}
              onClick={() => actions.sortByColumn(list.tab, column, isSorted ? -list.sort.d : -1)}
            >
              {title}
              <i className="cp-arr" aria-hidden="true">
                {isSorted ? (list.sort.d < 0 ? '↓' : '↑') : ''}
              </i>
            </button>
          </div>
        )
      })}
      <div role="columnheader" />
      <div role="columnheader" />
    </div>
  )
}

function EmptyTraderList({ list, actions }: { list: TraderListModel; actions: CopyActions }) {
  const offersDiscover = !list.normalizedQuery && list.tab !== 'discover'
  return (
    <div className="pt-empty">
      {list.emptyTitle}
      {offersDiscover ? (
        <>
          {' '}
          <button type="button" className="mini cp-find" onClick={actions.findTraders}>
            Find Traders
          </button>
        </>
      ) : null}
    </div>
  )
}

export function TraderTable({ book, list, actions }: { book: CopyBook; list: TraderListModel; actions: CopyActions }) {
  return (
    <div className="cp-t num" role="table" aria-label="Traders">
      <TraderTableHead list={list} actions={actions} />
      {/* Keyed by position so rows reuse their DOM nodes across re-sorts and tab switches, which keeps the
          browser's scroll anchoring on the same element. */}
      {list.rows.map((row, position) => (
        <TraderTableRow key={position} row={row} book={book} tab={list.tab} actions={actions} />
      ))}
      {list.rows.length === 0 ? <EmptyTraderList list={list} actions={actions} /> : null}
    </div>
  )
}
