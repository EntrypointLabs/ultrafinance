import { eyeIconPath, PathIcon, StrokeIcon } from './CopyIcons'
import type { CopyListTab } from './copyState'
import { TraderDetail } from './TraderDetail'
import type { TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'
import type { CopyBook } from './useCopyBook'

function WatchEyeButton({ row, actions }: { row: TraderRowModel; actions: CopyActions }) {
  const label = row.isWatched ? 'Remove from Watching' : 'Add to Watching'
  return (
    <button
      type="button"
      className={`mini mini-ic cp-eye ${row.isWatched}`}
      aria-pressed={row.isWatched ? 'true' : 'false'}
      aria-label={label}
      title={label}
      onClick={() => actions.toggleWatch(row.trader.id, row.isWatched)}
    >
      <PathIcon size={14} path={eyeIconPath} />
    </button>
  )
}

function RowMainAction({ row, tab, actions }: { row: TraderRowModel; tab: CopyListTab; actions: CopyActions }) {
  const traderId = row.trader.id
  const onClick =
    tab !== 'following'
      ? () => actions.previewTrader(traderId)
      : row.mainActionLabel === 'Review'
        ? () => actions.toggleTraderOpen(traderId)
        : () => actions.togglePause(traderId, row.follow!)
  return (
    <button type="button" className="mini" onClick={onClick}>
      {row.mainActionLabel}
    </button>
  )
}

export function TraderTableRow({
  row,
  book,
  tab,
  actions,
}: {
  row: TraderRowModel
  book: CopyBook
  tab: CopyListTab
  actions: CopyActions
}) {
  const [firstCell, secondCell, thirdCell, fourthCell] = row.cells
  return (
    <div className={`wt-group cp-g ${row.isOpen ? 'is-open' : ''}`} role="rowgroup">
      <div className="cp-row" role="row">
        <div role="cell">
          <button
            type="button"
            className="wasset"
            aria-expanded={row.isOpen}
            onClick={() => actions.toggleTraderOpen(row.trader.id)}
          >
            <StrokeIcon className="wchev" size={14}>
              <path d="m9 6 6 6-6 6" />
            </StrokeIcon>
            <img className={`cp-av ${row.ring}`} src={row.avatar} alt="" width="36" height="36" />
            <span className="wname">
              <b>{row.trader.id}</b>
              <small>
                {row.trader.tag}
                {row.status ? <em className={'cp-st ' + row.statusTone}>{row.status}</em> : null}
              </small>
            </span>
          </button>
        </div>
        <div role="cell" className={firstCell.className}>
          {firstCell.text}
        </div>
        <div role="cell" className={`cp-c2 ${secondCell.className}`}>
          {secondCell.text}
          <small className="cp-msub">{thirdCell.text}</small>
        </div>
        <div role="cell" className={thirdCell.className}>
          {thirdCell.text}
        </div>
        <div role="cell" className={fourthCell.className}>
          {fourthCell.text}
        </div>
        <div role="cell">
          <svg className="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
            <path
              d={row.sparkPath}
              strokeWidth="1.6"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              style={{ fill: 'none', stroke: row.sparkColor }}
            />
          </svg>
        </div>
        <div role="cell" className="cp-act">
          {tab !== 'following' ? <WatchEyeButton row={row} actions={actions} /> : null}
          <RowMainAction row={row} tab={tab} actions={actions} />
        </div>
      </div>
      {row.isOpen ? <TraderDetail row={row} book={book} actions={actions} /> : null}
    </div>
  )
}
