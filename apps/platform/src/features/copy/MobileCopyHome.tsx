import { navigateToScreen } from '../../app/actions/navigation'
import type { SetPlatformState } from '../../app/platformState'
import { useLiveAccountSummary, usePlatformState, useSetPlatformState } from '../../app/platformStore'
import { logos } from '../../domain/logos'
import { PathIcon, SearchIcon } from './CopyIcons'
import { TraderSearchInput } from './CopyListToolbar'
import { formatSignedFixed, splitDollarsAndCents, trendClass } from './copyFormat'
import { TraderSortMenu } from './TraderSortMenu'
import type { TraderListModel, TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'
import type { CopyBook } from './useCopyBook'

const brandMarkPath =
  'M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z'

function openFundsFlow(setState: SetPlatformState, flow: 'deposit' | 'withdraw') {
  const patch = { fund: flow, fundStep: null, fundToast: null, copied: false, profile: false }
  setState(patch)
}

function MobileCopyHeader({ book }: { book: CopyBook }) {
  const state = usePlatformState()
  const setState = useSetPlatformState()
  const { equity } = useLiveAccountSummary()
  const [equityDollars, equityCents] = splitDollarsAndCents(equity)
  let totalCopyPnl = 0
  book.followedIds.forEach((traderId) => {
    totalCopyPnl += book.copyResults[traderId].pnl
  })
  const followedCount = book.followedIds.length
  return (
    <div className="hm-top">
      <header className="hm-head">
        <span className="hm-brand">
          <span className="bmark" aria-hidden="true">
            <svg width="26" height="26" viewBox="-6 -6 112 112">
              <path className="bmark-g" fillRule="evenodd" d={brandMarkPath} />
            </svg>
          </span>
          <b>OpenFutures</b>
        </span>
        <span className="hm-head-r">
          <button
            type="button"
            className="hm-ibtn hm-av"
            aria-label="Profile"
            onClick={() => navigateToScreen(setState, 'profile')}
          >
            <img src={state.avatar || logos.pfp} alt="" />
          </button>
        </span>
      </header>
      <div className="hm-bal">
        <div className="hm-bal-top">
          <span>Equity</span>
        </div>
        <p className="hm-eq num">
          <span className="hm-cur">$</span>
          {equityDollars}
          <span className="hm-cents">.{equityCents}</span>
        </p>
        <p className="hm-sub num">
          <b className={trendClass(totalCopyPnl)}>{formatSignedFixed(totalCopyPnl, 2)}</b>
          {' from copying, '}
          {followedCount + (followedCount === 1 ? ' trader' : ' traders')}
        </p>
        <div className="hm-money">
          <button type="button" className="hm-mbtn primary" onClick={() => openFundsFlow(setState, 'deposit')}>
            <PathIcon size={16} path="M12 5v14M6 13l6 6 6-6" />
            Deposit
          </button>
          <button type="button" className="hm-mbtn" onClick={() => openFundsFlow(setState, 'withdraw')}>
            <PathIcon size={16} path="M12 19V5M6 11l6-6 6 6" />
            Withdraw
          </button>
        </div>
      </div>
    </div>
  )
}

function MobileTraderRow({ row, actions }: { row: TraderRowModel; actions: CopyActions }) {
  return (
    <button type="button" className="hm-row" onClick={() => actions.toggleTraderOpen(row.trader.id)}>
      <span className="av">
        <img className="logo cpm-av" src={row.avatar} alt="" />
        <span className="av-badges">
          {row.venues.map((venue) => (
            <img
              key={venue.name}
              className="av-badge"
              src={venue.logo}
              data-venue="1"
              alt={venue.name}
              title={venue.name}
            />
          ))}
        </span>
      </span>
      <span className="hm-id">
        <b className="hm-t2">
          <span className="hm-tk">{row.trader.id}</span>
          <span className="lev">{row.leverage}</span>
        </b>
        <small className="num">
          <span className="hm-vol">{row.subtitle}</span>
        </small>
      </span>
      <span className="hm-px num">
        <b>
          {row.balanceDollars}
          <span className="hm-dim">{row.balanceCents}</span>
        </b>
        <small className={row.changeDirection}>{row.changeText}</small>
      </span>
    </button>
  )
}

export function MobileCopyHome({
  book,
  list,
  actions,
}: {
  book: CopyBook
  list: TraderListModel
  actions: CopyActions
}) {
  return (
    <div className="cpm hm">
      <MobileCopyHeader book={book} />
      <div className="hm-band" role="tablist" aria-label="Copy">
        {list.tabs.map((entry) => {
          const isActive = entry.tab === list.tab
          return (
            <button
              key={entry.tab}
              type="button"
              role="tab"
              className={'hb-pill' + (isActive ? ' is-on' : '')}
              aria-selected={isActive ? 'true' : 'false'}
              onClick={() => actions.selectTab(entry.tab)}
            >
              <span className="hb-ic">
                <PathIcon size={16} path={entry.icon} />
              </span>
              {entry.label}
              <span className="num hb-n">{String(entry.count)}</span>
            </button>
          )
        })}
      </div>
      <div className="hm-searchrow">
        <div className="hm-tools hm-tools-top">
          <label className="search hm-search">
            <SearchIcon strokeWidth="2" />
            <TraderSearchInput list={list} actions={actions} />
          </label>
          <TraderSortMenu list={list} actions={actions} />
        </div>
      </div>
      <div className="hm-sheet">
        <span className="hm-grab" aria-hidden="true" />
        <section className="hm-markets" aria-label="Traders">
          <div className="pills hm-pills" role="group" aria-label="Filter traders">
            {list.styleFilters.map((option) => {
              const isActive = option.filter === list.styleFilter
              return (
                <button
                  key={option.filter}
                  type="button"
                  className={isActive ? 'pill is-active' : 'pill'}
                  aria-pressed={isActive ? 'true' : 'false'}
                  onClick={() => actions.setStyleFilter(option.filter)}
                >
                  {option.label}
                  <span className="pill-count">{String(option.count)}</span>
                </button>
              )
            })}
          </div>
          <div className="hm-list pc-list">
            {list.rows.map((row, position) => (
              <MobileTraderRow key={position} row={row} actions={actions} />
            ))}
            {list.rows.length === 0 ? (
              <div className="dock-empty">
                <b>{list.emptyTitle}</b>
                <span>{list.emptyHint}</span>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  )
}
