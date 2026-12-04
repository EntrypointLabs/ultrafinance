import { usePlatformState } from '../../app/platformStore'
import { eyeIconPath, InfoTip, PathIcon } from './CopyIcons'
import { CompactPositionRow } from './CompactPositionRow'
import { MonthNav } from './CalendarCard'
import type { TraderMobileSection, TraderMobileView } from './copyState'
import { KeyValueList } from './KeyValueList'
import type { PerformanceCalendarModel } from './performanceCalendar'
import { RangeTabs } from './RangeTabs'
import { ReturnChart } from './ReturnChart'
import type { TraderDetailModel } from './traderDetailModel'
import type { TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'

const mobileViews: { view: TraderMobileView; label: string }[] = [
  { view: 'perf', label: 'Performance' },
  { view: 'cal', label: 'Calendar' },
]

const mobileSections: { section: TraderMobileSection; label: string }[] = [
  { section: 'pos', label: 'Positions' },
  { section: 'stats', label: 'Stats' },
  { section: 'about', label: 'About' },
]

const calendarWeekdayInitials = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function MobileNav({ row, detail, actions }: { row: TraderRowModel; detail: TraderDetailModel; actions: CopyActions }) {
  const traderId = row.trader.id
  return (
    <div className="cp-mnav">
      <button type="button" className="cp-mback" aria-label="Back" onClick={() => actions.toggleTraderOpen(traderId)}>
        <PathIcon size={22} path="m15 18-6-6 6-6" />
      </button>
      <span className="cp-mgap" />
      <button
        type="button"
        className="cp-mic"
        aria-label="Share this trader"
        onClick={() => actions.shareTrader(traderId)}
      >
        <PathIcon size={20} path="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" />
      </button>
      {!detail.isFollowing ? (
        <button
          type="button"
          className={`cp-mic ${detail.isWatched}`}
          aria-pressed={detail.isWatched ? 'true' : 'false'}
          aria-label={detail.isWatched ? 'Watching' : 'Watch'}
          onClick={() => actions.toggleWatch(traderId, detail.isWatched)}
        >
          <PathIcon size={20} path={eyeIconPath} />
        </button>
      ) : null}
    </div>
  )
}

function MobileCalendarGrid({ calendar, actions }: { calendar: PerformanceCalendarModel; actions: CopyActions }) {
  const selectedDayOfMonth = calendar.selectedDay ? calendar.selectedDay.dayOfMonth : null
  return (
    <div className="cpc" role="group" aria-label={calendar.title}>
      <div className="cpc-h" aria-hidden="true">
        {calendarWeekdayInitials.map((initial, weekday) => (
          <span key={weekday}>{initial}</span>
        ))}
      </div>
      <div className="cpc-g">
        {calendar.weeks
          .flatMap((week) => week.days)
          .map((day, index) => {
            const isPadding = day.kind === 'off'
            const isSelectable = !isPadding && day.kind !== 'none'
            const isSelected = isSelectable && selectedDayOfMonth === day.dayOfMonth
            const summary = day.pnl ? ', ' + day.pnl + ' USDC, ' + day.trades : day.kind === 'none' ? '' : ', no trades'
            return (
              <button
                key={index}
                type="button"
                className={day.className.replace('cp-d', 'cpc-d') + (isSelected ? ' is-sel' : '')}
                aria-label={isPadding ? '' : calendar.shortMonth + ' ' + day.dayOfMonth + summary}
                aria-pressed={isSelected ? 'true' : 'false'}
                aria-hidden={isPadding ? 'true' : 'false'}
                tabIndex={isPadding ? -1 : 0}
                disabled={!isSelectable}
                onClick={() => {
                  if (isSelectable) actions.toggleCalendarDay(selectedDayOfMonth, day.dayOfMonth)
                }}
              >
                {day.dayOfMonth}
              </button>
            )
          })}
      </div>
    </div>
  )
}

function YourCopySection({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  const yourCopy = detail.yourCopy!
  const emptyText =
    detail.status === 'stopped'
      ? 'Copying stopped, so nothing is mirrored.'
      : detail.status === 'paused'
        ? 'Copying is paused, so nothing is mirrored.'
        : 'Nothing mirrored right now.'
  return (
    <>
      <div className="cpd-yh">
        <div className="cpd-yl">
          <h3 className="cpd-h">
            Your Copy
            <span className="lev">{yourCopy.badge}</span>
          </h3>
          <small className="num">{yourCopy.sub}</small>
        </div>
        <div className="cpd-yr num">
          <b className={yourCopy.pnlClass}>{yourCopy.usd}</b>
          <small className={yourCopy.returnClass}>{yourCopy.returnText}</small>
        </div>
      </div>
      <div className="pc-list cpd-pos cpd-mypos">
        {detail.copiedPositions.map((position) => (
          <CompactPositionRow
            key={position.key}
            logo={position.logo}
            venueLogo={position.venueLogo}
            symbol={position.symbol}
            leverage={position.leverage}
            side={position.side}
            sideClass={position.sideClass}
            pnl={position.pnl}
            pnlClass={position.pnlClass}
            returnText={position.returnText}
            onOpen={() => actions.openPositionDetail({ lid: detail.trader.id, kind: 'mine', k: position.key })}
          />
        ))}
        {detail.copiedPositions.length === 0 ? <p className="cpd-none">{emptyText}</p> : null}
      </div>
    </>
  )
}

function LeaderPositionsSection({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  return (
    <>
      <div className="cpd-sub num">
        {detail.positionCountText}
        <InfoTip text="Your Size and Your PnL show what you would hold under your copy settings. Skipped and capped rows explain why a trade differs from the leader." />
      </div>
      <div className="pc-list cpd-pos">
        {detail.leaderPositions.map((position) => (
          <CompactPositionRow
            key={position.key}
            logo={position.logo}
            venueLogo={position.venue.logo}
            symbol={position.symbol}
            leverage={position.leverage}
            side={position.side}
            sideClass={position.sideClass}
            pnl={position.compactPnl}
            pnlClass={position.compactPnlClass}
            returnText={position.compactReturn}
            onOpen={() => actions.openPositionDetail({ lid: detail.trader.id, kind: 'lead', k: position.key })}
          />
        ))}
      </div>
    </>
  )
}

export function TraderAboutTags({ detail }: { detail: TraderDetailModel }) {
  const trader = detail.trader
  return (
    <div className="cpd-about">
      <p>{trader.bio}</p>
      <div className="cpd-tags">
        <span className="cpd-tag is-key">{trader.tag}</span>
        <span className="cpd-tag">
          {detail.venues.map((venue) => (
            <img key={venue.name} className="logo xxs" src={venue.logo} alt="" />
          ))}
          {detail.venueText}
        </span>
        <span className="cpd-tag">{detail.profitShareLabel}</span>
        <span className="cpd-tag num">{detail.copiersText}</span>
        <span className="cpd-tag num">{detail.ageText}</span>
      </div>
    </div>
  )
}

function TraderDetailSections({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  const section = usePlatformState().cpMS || 'pos'
  return (
    <div className="cpd-card">
      <div className="cpd-seg" role="tablist" aria-label="Trader details">
        {mobileSections.map((entry) => {
          const isActive = entry.section === section
          return (
            <button
              key={entry.section}
              type="button"
              role="tab"
              className={'cpd-sg' + (isActive ? ' is-on' : '')}
              aria-selected={isActive ? 'true' : 'false'}
              onClick={() => actions.selectMobileSection(entry.section)}
            >
              {entry.label}
            </button>
          )
        })}
      </div>
      {section === 'pos' ? <LeaderPositionsSection detail={detail} actions={actions} /> : null}
      {section === 'stats' ? (
        <div className="cpd-stats">
          <h4>Last 30 Days</h4>
          <KeyValueList className="cpd-kv num" entries={detail.kpis} />
          <h4>{detail.calendar.title}</h4>
          <KeyValueList className="cpd-kv num" entries={detail.calendar.kpis} />
        </div>
      ) : null}
      {section === 'about' ? <TraderAboutTags detail={detail} /> : null}
    </div>
  )
}

export function TraderMobileOverview({
  row,
  detail,
  actions,
}: {
  row: TraderRowModel
  detail: TraderDetailModel
  actions: CopyActions
}) {
  const view = usePlatformState().cpMV || 'perf'
  const calendar = detail.calendar
  const firstVenue = detail.venues[0]
  return (
    <>
      <MobileNav row={row} detail={detail} actions={actions} />
      <div className="cpd">
        <div className="cpd-head">
          <span className="cpd-pill">
            <img className={`cp-av ${row.ring}`} src={row.avatar} alt="" width="30" height="30" />
            <b>{row.trader.id}</b>
          </span>
          <span className="cpd-venue">
            <img className="logo xxs" src={firstVenue.logo} data-venue="1" alt="" />
            <span>{firstVenue.name}</span>
            {detail.venues.length > 1 ? <em>{'+' + (detail.venues.length - 1)}</em> : null}
          </span>
        </div>
        <p className="cpd-eq num">
          <span className="hm-cur">$</span>
          {detail.equityDollars}
          <span className="hm-cents">.{detail.equityCents}</span>
        </p>
        <p className="cpd-chg num">
          <span className={detail.rangeChangeClass}>{detail.rangeChange}</span>
          {' in the past '}
          {detail.rangeDays + ' days'}
        </p>
        <div className="cpd-tabs" role="tablist" aria-label="View">
          {mobileViews.map((entry) => {
            const isActive = entry.view === view
            return (
              <button
                key={entry.view}
                type="button"
                role="tab"
                className={'cpd-tab' + (isActive ? ' is-on' : '')}
                aria-selected={isActive ? 'true' : 'false'}
                onClick={() => actions.selectMobileView(entry.view)}
              >
                {entry.label}
              </button>
            )
          })}
        </div>
        <div className="cpd-bar">
          {view === 'perf' ? (
            <>
              <div className="cpd-rng" role="tablist" aria-label="Range">
                <RangeTabs rangeDays={detail.rangeDays} actions={actions} withIcons={false} />
              </div>
              <span className="cpd-cap">Return (%)</span>
            </>
          ) : null}
          {view === 'cal' ? (
            <>
              <MonthNav className="cpd-mnav" iconSize={16} calendar={calendar} actions={actions} />
              <div className="cpd-mval" aria-live="polite">
                <small>{calendar.selection.label}</small>
                <b className={`num ${calendar.selection.valueClass}`}>{calendar.selection.value}</b>
              </div>
            </>
          ) : null}
        </div>
        <div className="cpd-slot">
          {view === 'perf' ? (
            <div className="cpd-chart">
              {detail.chart ? <ReturnChart chart={detail.chart} actions={actions} /> : null}
            </div>
          ) : null}
          {view === 'cal' ? <MobileCalendarGrid calendar={calendar} actions={actions} /> : null}
        </div>
        {detail.isFollowing ? <YourCopySection detail={detail} actions={actions} /> : null}
        <TraderDetailSections detail={detail} actions={actions} />
      </div>
    </>
  )
}
