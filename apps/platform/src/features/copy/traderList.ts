import type { PlatformState } from '../../app/platformState'
import {
  buildTraderHistory,
  copyTraderById,
  copyTraderHistoryDays,
  copyTraders,
  summarizeTraderHistory,
  type CopyTrader,
  type TraderHistory,
} from '../../domain/copyTrading'
import { generateAvatar } from '../../domain/avatars'
import { formatChangeArrow, formatFixed } from '../../domain/formatting'
import { buildSparklinePath } from '../../domain/markets/priceSeries'
import { perpVenueById } from '../../domain/venues'
import { clamp, dayMs, formatSignedFixed, splitDollarsAndCents, trendClass } from './copyFormat'
import type { CopyFollow, CopyListSort, CopyListTab, TraderStyleFilter } from './copyState'
import { traderStyle } from './copySimulation'
import type { CopyBook } from './useCopyBook'

const historyDays = copyTraderHistoryDays

export const listTabs: { tab: CopyListTab; label: string; icon: string }[] = [
  { tab: 'following', label: 'Following', icon: 'M9 9h11v11H9zM5 15V5a1 1 0 0 1 1-1h10' },
  {
    tab: 'watching',
    label: 'Watching',
    icon: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  },
  { tab: 'discover', label: 'Discover', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z' },
]

export const columnTitles: Record<CopyListTab, string[]> = {
  following: ['Allocated (USDC)', 'Your PnL (USDC)', 'Your Return (%)', 'Open Positions'],
  watching: ['Since Added (%)', '30D Return (%)', '30D PnL (USDC)', 'Max Drawdown (%)'],
  discover: ['30D Return (%)', 'Win Rate (%)', 'Max Drawdown (%)', 'Copiers'],
}

const styleFilters: [TraderStyleFilter, string][] = [
  ['all', 'All'],
  ['Crypto', 'Crypto'],
  ['Stocks', 'Stocks'],
  ['Macro', 'Macro'],
]

export function withoutUnit(columnTitle: string): string {
  return columnTitle.replace(/ \(.*\)$/, '')
}

export interface VenueBadge {
  logo: string
  name: string
}

export function traderVenueBadges(trader: CopyTrader): VenueBadge[] {
  return trader.venues.map(function (venueId) {
    const venue = perpVenueById[venueId]
    return { logo: venue.logo, name: venue.name }
  })
}

export interface TraderCell {
  text: string
  className: string
}

export interface TraderRowModel {
  trader: CopyTrader
  avatar: string
  history: TraderHistory
  follow: CopyFollow | undefined
  /** Raw values of the four columns, for sorting. */
  sortValues: number[]
  cells: TraderCell[]
  sparkPath: string
  sparkColor: string
  status: string
  statusTone: string
  ring: 'up' | 'dn'
  isOpen: boolean
  isWatched: boolean
  balanceDollars: string
  balanceCents: string
  changeText: string
  changeDirection: 'up' | 'down'
  subtitle: string
  leverage: string
  venues: VenueBadge[]
  mainActionLabel: string
}

function sparkline(values: number[]): { path: string; color: string } {
  const points = values.length < 2 ? [0, 0] : values
  return {
    path: buildSparklinePath(points, 100, 32, 3).line,
    color: points[points.length - 1] >= points[0] ? 'var(--c-up)' : 'var(--c-dn)',
  }
}

function buildTraderRow(trader: CopyTrader, tab: CopyListTab, openTraderId: string | null, book: CopyBook) {
  const history = buildTraderHistory(trader, book.today)
  const follow = book.follows[trader.id]
  const summary = summarizeTraderHistory(history, 30)
  const isWatched = book.watches[trader.id] != null
  const currentEquity = history.eq[historyDays]
  let sortValues: number[]
  let texts: string[]
  let classNames: string[]
  let spark: { path: string; color: string }
  let status = ''
  let statusTone = ''
  let balance: number
  let change: number
  let subtitle: string
  let mainActionLabel = 'Copy'

  if (tab === 'following') {
    const result = book.copyResults[trader.id]
    const mirror = book.copyMirrors[trader.id]
    const returnPercent = result.alloc ? (result.pnl / result.alloc) * 100 : 0
    sortValues = [result.alloc, result.pnl, returnPercent, mirror.mirroredCount]
    texts = [
      formatFixed(result.alloc, 2),
      formatSignedFixed(result.pnl, 2),
      formatSignedFixed(returnPercent, 2),
      mirror.mirroredCount + ' of ' + mirror.totalCount,
    ]
    classNames = ['', trendClass(result.pnl), trendClass(returnPercent), '']
    spark = sparkline([0].concat(result.netCumulativePnl))
    status = result.stopped ? 'Auto-stopped' : follow!.paused ? 'Paused' : 'Active'
    statusTone = result.stopped ? 'warn' : follow!.paused ? 'mute' : 'ok'
    balance = result.alloc + result.pnl
    change = returnPercent
    subtitle = (status !== 'Active' ? status + ', ' : '') + '$' + formatFixed(result.alloc, 0) + ' allocated'
    mainActionLabel = result.stopped ? 'Review' : follow!.paused ? 'Resume' : 'Pause'
  } else if (tab === 'watching') {
    const watchedDays = clamp(Math.floor((book.now - book.watches[trader.id]) / dayMs), 1, historyDays - 1)
    const sinceAdded = (history.eq[historyDays] / history.eq[historyDays - watchedDays] - 1) * 100
    sortValues = [sinceAdded, summary.ret, summary.pnl, summary.mdd]
    texts = [
      formatSignedFixed(sinceAdded, 2),
      formatSignedFixed(summary.ret, 2),
      formatSignedFixed(summary.pnl, 2),
      summary.mdd.toFixed(1),
    ]
    classNames = [trendClass(sinceAdded), trendClass(summary.ret), trendClass(summary.pnl), '']
    spark = sparkline(history.eq.slice(historyDays - 30))
    const daysWatching = clamp(Math.floor((book.now - book.watches[trader.id]) / dayMs), 0, 999)
    balance = currentEquity
    change = sinceAdded
    subtitle =
      daysWatching < 1 ? 'Added today' : 'Watching for ' + daysWatching + (daysWatching === 1 ? ' day' : ' days')
  } else {
    sortValues = [summary.ret, summary.winRate, summary.mdd, trader.copiers]
    texts = [
      formatSignedFixed(summary.ret, 2),
      summary.winRate.toFixed(1),
      summary.mdd.toFixed(1),
      formatFixed(trader.copiers, 0),
    ]
    classNames = [trendClass(summary.ret), '', '', '']
    spark = sparkline(history.eq.slice(historyDays - 30))
    if (isWatched) {
      status = 'Watching'
      statusTone = 'mute'
    }
    balance = currentEquity
    change = summary.ret
    subtitle = formatFixed(trader.copiers, 0) + ' copiers'
  }

  const [balanceDollars, balanceCents] = splitDollarsAndCents(balance)
  const row: TraderRowModel = {
    trader,
    avatar: generateAvatar(trader.id),
    history,
    follow,
    sortValues,
    cells: texts.map((text, index) => ({ text, className: classNames[index] })),
    sparkPath: spark.path,
    sparkColor: spark.color,
    status,
    statusTone,
    ring: (tab === 'following' ? sortValues[1] : sortValues[0]) >= 0 ? 'up' : 'dn',
    isOpen: openTraderId === trader.id,
    isWatched,
    balanceDollars: '$' + balanceDollars,
    balanceCents: '.' + balanceCents,
    changeText: formatChangeArrow(change),
    changeDirection: change >= 0 ? 'up' : 'down',
    subtitle,
    leverage: Math.round(trader.lev * 10) / 10 + 'x',
    venues: traderVenueBadges(trader),
    mainActionLabel,
  }
  return row
}

export interface TabSummary {
  tab: CopyListTab
  label: string
  icon: string
  count: number
}

export interface StyleFilterOption {
  filter: TraderStyleFilter
  label: string
  count: number
}

export interface TraderListModel {
  tab: CopyListTab
  query: string
  normalizedQuery: string
  sort: Pick<CopyListSort, 'k' | 'd'>
  tabs: TabSummary[]
  styleFilter: TraderStyleFilter
  styleFilters: StyleFilterOption[]
  rows: TraderRowModel[]
  emptyTitle: string
  emptyHint: string
}

export function buildTraderList(state: PlatformState, book: CopyBook): TraderListModel {
  const tab = state.cpTab || 'following'
  const normalizedQuery = (state.cpQ || '').trim().toLowerCase()
  const openTraderId = state.cpOpen || null
  const allIds = copyTraders.map((trader) => trader.id)
  const watchingIds = allIds.filter((id) => book.watches[id] != null && !book.follows[id])
  const discoverIds = allIds.filter((id) => !book.follows[id])
  const sort = state.cpSort && state.cpSort.tab === tab ? state.cpSort : { k: tab === 'following' ? 1 : 0, d: -1 }
  const tabIds = tab === 'following' ? book.followedIds : tab === 'watching' ? watchingIds : discoverIds
  const tabTraders = tabIds.map((id) => copyTraderById[id])
  const styleFilter = state.cpCat || 'all'
  const counts: Record<CopyListTab, number> = {
    following: book.followedIds.length,
    watching: watchingIds.length,
    discover: discoverIds.length,
  }
  const rows = tabTraders
    .filter(
      (trader) =>
        (styleFilter === 'all' || traderStyle(trader) === styleFilter) &&
        (!normalizedQuery ||
          trader.id.toLowerCase().indexOf(normalizedQuery) >= 0 ||
          trader.tag.toLowerCase().indexOf(normalizedQuery) >= 0),
    )
    .map((trader) => buildTraderRow(trader, tab, openTraderId, book))
    .sort((first, second) => (first.sortValues[sort.k] - second.sortValues[sort.k]) * sort.d)

  return {
    tab,
    query: state.cpQ || '',
    normalizedQuery,
    sort,
    tabs: listTabs.map((entry) => Object.assign({}, entry, { count: counts[entry.tab] })),
    styleFilter,
    styleFilters: styleFilters
      .map(([filter, label]) => ({
        filter,
        label,
        count:
          filter === 'all' ? tabTraders.length : tabTraders.filter((trader) => traderStyle(trader) === filter).length,
      }))
      .filter((option) => option.filter === 'all' || option.count > 0 || styleFilter === option.filter),
    rows,
    emptyTitle: normalizedQuery
      ? 'No traders found'
      : tab === 'following'
        ? 'You are not copying anyone yet'
        : tab === 'watching'
          ? 'Your watchlist is empty'
          : 'No more traders to show',
    emptyHint: normalizedQuery
      ? 'Try another name or style.'
      : tab === 'following'
        ? 'Open Discover and copy a trader.'
        : tab === 'watching'
          ? 'Tap the eye on any trader to watch them.'
          : 'Everyone here is already in your lists.',
  }
}
