import type { PlatformState } from '../../app/platformState'
import {
  copyTraderHistoryDays,
  summarizeTraderHistory,
  type CopyTrader,
  type TraderHistory,
} from '../../domain/copyTrading'
import { formatChangeArrow, formatFixed, formatPrice, formatSignedUsd } from '../../domain/formatting'
import { logos } from '../../domain/logos'
import { perpVenueById, type Venue } from '../../domain/venues'
import {
  dayMs,
  formatMinutesAgo,
  formatSignedFixed,
  formatSizeScale,
  parseNumberOr,
  splitDollarsAndCents,
  trendClass,
} from './copyFormat'
import type { CopyFollow, CopySettings } from './copyState'
import {
  mirrorTraderPositions,
  resolveCopySettings,
  type CopyResult,
  type MirroredPosition,
  type PositionMirror,
  type ResolvedCopySettings,
} from './copySimulation'
import { buildPerformanceCalendar, type KeyValue, type PerformanceCalendarModel } from './performanceCalendar'
import { buildReturnChart, type ReturnChartModel } from './returnChartModel'
import { traderVenueBadges, type VenueBadge } from './traderList'
import type { CopyBook } from './useCopyBook'

const historyDays = copyTraderHistoryDays

export type CopyStatus = 'draft' | 'active' | 'paused' | 'stopped'

export interface LeaderPositionRow {
  key: string
  mirror: MirroredPosition
  symbol: string
  logo: string
  side: 'Long' | 'Short'
  sideClass: 'long' | 'short'
  leverage: string
  openedAgo: string
  venue: Venue
  leaderSize: string
  leaderPnl: string
  leaderPnlClass: string
  yourSize: string
  scale: string
  entry: string
  mark: string
  yourPnl: string
  yourPnlClass: string
  status: string
  statusClass: string
  compactPnl: string
  compactPnlClass: 'up' | 'down'
  compactReturn: string
}

function positionKey(mirror: MirroredPosition): string {
  return mirror.position.sym + ':' + mirror.position.openedAt
}

function buildLeaderPositionRow(mirror: MirroredPosition, now: number): LeaderPositionRow {
  const position = mirror.position
  const isMirrored = mirror.yourMargin > 0
  const leaderMargin = mirror.leaderNotional / position.lev
  return {
    key: positionKey(mirror),
    mirror,
    symbol: position.sym,
    logo: logos[position.sym.toLowerCase()],
    side: position.dir > 0 ? 'Long' : 'Short',
    sideClass: position.dir > 0 ? 'long' : 'short',
    leverage: position.lev + 'x',
    openedAgo: formatMinutesAgo((now - position.openedAt) / 6e4),
    venue: perpVenueById[position.venue],
    leaderSize: formatFixed(mirror.leaderNotional, 2),
    leaderPnl: formatSignedFixed(mirror.leaderPnl, 2),
    leaderPnlClass: trendClass(mirror.leaderPnl),
    yourSize: isMirrored ? formatFixed(mirror.yourNotional, 2) : '-',
    scale: isMirrored ? formatSizeScale(mirror.yourNotional / mirror.leaderNotional) : '-',
    entry: formatPrice(position.entry),
    mark: formatPrice(mirror.markPrice),
    yourPnl: isMirrored ? formatSignedFixed(mirror.yourPnl, 2) : '-',
    yourPnlClass: isMirrored ? trendClass(mirror.yourPnl) : '',
    status: mirror.status,
    statusClass: 'cp-chip-s ' + mirror.statusTone,
    compactPnl: formatSignedUsd(mirror.leaderPnl),
    compactPnlClass: mirror.leaderPnl >= 0 ? 'up' : 'down',
    compactReturn: formatChangeArrow(leaderMargin ? (mirror.leaderPnl / leaderMargin) * 100 : 0),
  }
}

export interface CopiedPositionRow {
  key: string
  symbol: string
  logo: string
  venueLogo: string
  side: 'Long' | 'Short'
  sideClass: 'long' | 'short'
  leverage: string
  pnl: string
  pnlClass: 'up' | 'down'
  returnText: string
}

function copiedLeverage(mirror: MirroredPosition): string {
  return String(Math.round((mirror.yourNotional / mirror.yourMargin) * 10) / 10) + 'x'
}

function buildCopiedPositionRow(mirror: MirroredPosition): CopiedPositionRow {
  const position = mirror.position
  const returnPercent = mirror.yourMargin ? (mirror.yourPnl / mirror.yourMargin) * 100 : 0
  return {
    key: positionKey(mirror),
    symbol: position.sym,
    logo: logos[position.sym.toLowerCase()],
    venueLogo: perpVenueById[position.venue].logo,
    side: position.dir > 0 ? 'Long' : 'Short',
    sideClass: position.dir > 0 ? 'long' : 'short',
    leverage: copiedLeverage(mirror),
    pnl: formatSignedUsd(mirror.yourPnl),
    pnlClass: mirror.yourPnl >= 0 ? 'up' : 'down',
    returnText: formatChangeArrow(returnPercent),
  }
}

export interface PositionDetailModel {
  isMine: boolean
  symbol: string
  venueId: string
  positionKey: string
  title: string
  leverage: string
  side: 'Long' | 'Short'
  sideClass: 'long' | 'short'
  logo: string
  venueLogo: string
  venueName: string
  heroLabel: string
  hero: string
  heroSub: string
  heroClass: 'up' | 'down'
  rows: { k: string; v: string }[]
  closedPnl: number
}

function buildPositionDetail(mirror: MirroredPosition, isMine: boolean, now: number): PositionDetailModel {
  const position = mirror.position
  const venue = perpVenueById[position.venue]
  const pnl = isMine ? mirror.yourPnl : mirror.leaderPnl
  const margin = isMine ? mirror.yourMargin : mirror.leaderNotional / position.lev
  const returnOnMargin = margin ? (pnl / margin) * 100 : 0
  const isMirrored = mirror.yourMargin > 0
  const opened = formatMinutesAgo((now - position.openedAt) / 6e4)
  const rows: [string, string][] = isMine
    ? [
        ['Your Size (USD)', formatFixed(mirror.yourNotional, 2)],
        ['Your Margin (USDC)', formatFixed(mirror.yourMargin, 2)],
        ['Entry (USD)', formatPrice(position.entry)],
        ['Mark (USD)', formatPrice(mirror.markPrice)],
        ['Leader Size (USD)', formatFixed(mirror.leaderNotional, 2)],
        ['Scale (x)', formatSizeScale(mirror.yourNotional / mirror.leaderNotional)],
        ['Copy Status', mirror.status],
        ['Opened', opened],
      ]
    : [
        ['Leader Size (USD)', formatFixed(mirror.leaderNotional, 2)],
        ['Entry (USD)', formatPrice(position.entry)],
        ['Mark (USD)', formatPrice(mirror.markPrice)],
        ['Opened', opened],
        ['Your Size (USD)', isMirrored ? formatFixed(mirror.yourNotional, 2) : '-'],
        ['Your PnL (USDC)', isMirrored ? formatSignedFixed(mirror.yourPnl, 2) : '-'],
        ['Scale (x)', isMirrored ? formatSizeScale(mirror.yourNotional / mirror.leaderNotional) : '-'],
        ['Copy Status', mirror.status],
      ]
  return {
    isMine,
    symbol: position.sym,
    venueId: position.venue,
    positionKey: positionKey(mirror),
    title: position.sym + '-PERP',
    leverage: (isMine ? Math.round((mirror.yourNotional / mirror.yourMargin) * 10) / 10 : position.lev) + 'x',
    side: position.dir > 0 ? 'Long' : 'Short',
    sideClass: position.dir > 0 ? 'long' : 'short',
    logo: logos[position.sym.toLowerCase()],
    venueLogo: venue.logo,
    venueName: venue.name,
    heroLabel: isMine ? 'Your PnL' : 'Leader PnL',
    hero: formatSignedUsd(pnl),
    heroSub: (pnl >= 0 ? '+' : '') + returnOnMargin.toFixed(2) + '% on margin',
    heroClass: pnl >= 0 ? 'up' : 'down',
    rows: rows.map(([k, v]) => ({ k, v })),
    closedPnl: mirror.yourPnl,
  }
}

export interface SettingsErrors {
  alloc: string
  mult: string
  lev: string
  dd: string
}

function validateSettings(settings: CopySettings, budget: number): SettingsErrors {
  const alloc = parseNumberOr(settings.alloc, NaN)
  const mult = parseNumberOr(settings.mult, NaN)
  const lev = parseNumberOr(settings.lev, NaN)
  const dd = parseNumberOr(settings.dd, NaN)
  return {
    alloc:
      alloc >= 10
        ? alloc > budget + 1e-9
          ? 'Above your available balance of ' + formatFixed(budget, 2)
          : ''
        : 'Enter at least 10',
    mult: settings.mode === 'mult' && !(mult > 0 && mult <= 100) ? 'Enter a value from 0.01 to 100' : '',
    lev: lev >= 1 && lev <= 50 ? '' : 'Enter a value from 1 to 50',
    dd: dd >= 1 && dd <= 90 ? '' : 'Enter a value from 1 to 90',
  }
}

export interface YourCopySummary {
  usd: string
  badge: string
  sub: string
  pnlClass: string
  returnText: string
  returnClass: 'up' | 'down'
}

export interface TraderDetailModel {
  trader: CopyTrader
  history: TraderHistory
  follow: CopyFollow | undefined
  isFollowing: boolean
  status: CopyStatus
  /** Paused by the copier; can also be true after an auto-stop. */
  isPaused: boolean
  isWatched: boolean
  settings: CopySettings
  resolvedSettings: ResolvedCopySettings
  budget: number
  available: number
  errors: SettingsErrors
  hasErrors: boolean
  mirror: PositionMirror
  copyResult: CopyResult | null
  rangeDays: number
  chart: ReturnChartModel | null
  calendar: PerformanceCalendarModel
  leaderPositions: LeaderPositionRow[]
  copiedPositions: CopiedPositionRow[]
  positionDetail: PositionDetailModel | null
  kpis: KeyValue[]
  equityDollars: string
  equityCents: string
  rangeChange: string
  rangeChangeClass: 'up' | 'down'
  yourCopy: YourCopySummary | null
  positionCountText: string
  tipped: number
  venues: VenueBadge[]
  venueText: string
  profitShareLabel: string
  copiersText: string
  ageText: string
}

export function buildTraderDetail(
  trader: CopyTrader,
  history: TraderHistory,
  follow: CopyFollow | undefined,
  book: CopyBook,
  state: PlatformState,
): TraderDetailModel {
  const isFollowing = !!follow
  const settings = book.settingsFor(trader.id)
  const budget = book.budgetFor(trader.id)
  const resolvedSettings = resolveCopySettings(settings, budget)
  const copyResult = isFollowing ? book.copyResults[trader.id] : null
  const summary = summarizeTraderHistory(history, 30)
  const currentEquity = history.eq[historyDays]
  const mirror = isFollowing
    ? book.copyMirrors[trader.id]
    : mirrorTraderPositions(
        trader,
        history,
        Object.assign({}, settings, { since: book.now }),
        budget,
        (book.closedPositions || {})[trader.id],
        '',
      )
  const errors = validateSettings(settings, budget)
  const isPaused = isFollowing && !!follow!.paused
  const isStopped = isFollowing && copyResult!.stopped
  const status: CopyStatus = !isFollowing ? 'draft' : isStopped ? 'stopped' : isPaused ? 'paused' : 'active'

  const rangeDays = parseInt(state.cpR || '30', 10)
  const rangeReturns: number[] = []
  for (let offset = 0; offset <= rangeDays; offset++)
    rangeReturns.push((history.eq[historyDays - rangeDays + offset] / history.eq[historyDays - rangeDays] - 1) * 100)
  const chart = buildReturnChart(
    'L:' + trader.id,
    rangeReturns,
    (index) => (book.today - rangeDays + index) * dayMs,
    state.cpHov,
  )
  const calendar = buildPerformanceCalendar(
    trader,
    history,
    book.now,
    book.today,
    state.cpMonth || 0,
    state.cpCD == null ? null : String(state.cpCD),
  )

  const detailRef = state.cpPD && state.cpPD.lid === trader.id ? state.cpPD : null
  const detailMirror = detailRef ? mirror.rows.filter((row) => positionKey(row) === detailRef.k)[0] : undefined
  const positionDetail = detailMirror
    ? buildPositionDetail(detailMirror, detailRef!.kind === 'mine' && detailMirror.yourMargin > 0, book.now)
    : null

  const [equityDollars, equityCents] = splitDollarsAndCents(currentEquity)
  const rangeStartEquity = history.eq[historyDays - rangeDays]
  const rangeChangeUsd = currentEquity - rangeStartEquity
  const rangeChangePercent = (currentEquity / rangeStartEquity - 1) * 100
  const tipped = book.tips[trader.id] || 0

  let yourCopy: YourCopySummary | null = null
  if (copyResult) {
    const returnPercent = copyResult.alloc ? (copyResult.pnl / copyResult.alloc) * 100 : 0
    yourCopy = {
      usd: formatSignedUsd(copyResult.pnl),
      badge: isStopped ? 'Stopped' : isPaused ? 'Paused' : 'Active',
      sub:
        formatFixed(copyResult.alloc, 0) +
        ' USDC allocated, ' +
        mirror.mirroredCount +
        ' of ' +
        mirror.totalCount +
        ' mirrored',
      pnlClass: trendClass(copyResult.pnl),
      returnText: formatChangeArrow(returnPercent),
      returnClass: returnPercent >= 0 ? 'up' : 'down',
    }
  }

  return {
    trader,
    history,
    follow,
    isFollowing,
    status,
    isPaused,
    isWatched: book.watches[trader.id] != null,
    settings,
    resolvedSettings,
    budget,
    available: book.available,
    errors,
    hasErrors: !!(errors.alloc || errors.mult || errors.lev || errors.dd),
    mirror,
    copyResult,
    rangeDays,
    chart,
    calendar,
    leaderPositions: mirror.rows.map((row) => buildLeaderPositionRow(row, book.now)),
    copiedPositions: mirror.rows.filter((row) => row.yourMargin > 0).map(buildCopiedPositionRow),
    positionDetail,
    kpis: [
      { k: '30D Return (%)', v: formatSignedFixed(summary.ret, 2), cls: trendClass(summary.ret) },
      { k: '30D PnL (USDC)', v: formatSignedFixed(summary.pnl, 2), cls: trendClass(summary.pnl) },
      { k: 'Win Rate (%)', v: summary.winRate.toFixed(1), cls: '' },
      { k: 'Max Drawdown (%)', v: summary.mdd.toFixed(1), cls: '' },
      { k: 'Avg Leverage (x)', v: trader.lev.toFixed(1), cls: '' },
      { k: 'Equity (USDC)', v: formatFixed(currentEquity, 0), cls: '' },
    ],
    equityDollars,
    equityCents,
    rangeChange:
      (rangeChangeUsd >= 0 ? '▲ $' : '▼ $') +
      formatFixed(Math.abs(rangeChangeUsd), 2) +
      ' (' +
      Math.abs(rangeChangePercent).toFixed(2) +
      '%)',
    rangeChangeClass: currentEquity >= rangeStartEquity ? 'up' : 'down',
    yourCopy,
    positionCountText: mirror.totalCount + (mirror.totalCount === 1 ? ' open position' : ' open positions'),
    tipped,
    venues: traderVenueBadges(trader),
    venueText: trader.venues.map((venueId) => perpVenueById[venueId].name).join(', '),
    profitShareLabel: trader.share ? 'Profit share 10%' : 'No profit share',
    copiersText: formatFixed(trader.copiers, 0) + ' copiers',
    ageText: trader.age + ' days on OpenFutures',
  }
}
