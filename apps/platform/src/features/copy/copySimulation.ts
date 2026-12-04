import {
  buildTraderOpenPositions,
  copyTraderHistoryDays,
  type CopyTrader,
  type TraderHistory,
  type TraderOpenPosition,
} from '../../domain/copyTrading'
import { findPerpMarket } from '../../domain/markets/catalog'
import { clamp, dayMs, parseNumberOr } from './copyFormat'
import type { CopyFollow, CopySettings, CopySizingMode, TraderStyleFilter } from './copyState'

const historyDays = copyTraderHistoryDays

export function defaultFollows(today: number): Record<string, CopyFollow> {
  return {
    'perp.queen': {
      since: (today - 58) * dayMs,
      mode: 'prop',
      mult: '0.05',
      alloc: '300',
      lev: '5',
      dd: '15',
      open: true,
      base: 300,
    },
    kaito: {
      since: (today - 34) * dayMs,
      mode: 'mult',
      mult: '0.02',
      alloc: '250',
      lev: '8',
      dd: '25',
      open: false,
      base: 250,
    },
    nightowl: {
      since: (today - 17) * dayMs,
      mode: 'prop',
      mult: '0.05',
      alloc: '160',
      lev: '10',
      dd: '20',
      open: false,
      base: 160,
    },
  }
}

export function defaultWatches(today: number): Record<string, number> {
  return {
    maven: (today - 21) * dayMs,
    basisbob: (today - 44) * dayMs,
    deltaneutral: (today - 9) * dayMs,
    'vol.smile': (today - 3) * dayMs,
  }
}

export const defaultTips: Record<string, number> = {
  'perp.queen': 12,
  nightowl: 5,
}

export function newCopySettings(available: number): CopySettings {
  return {
    mode: 'prop',
    mult: '0.05',
    alloc: String(Math.floor(Math.min(250, available))),
    lev: '10',
    dd: '20',
    open: false,
    base: 0,
  }
}

export interface ResolvedCopySettings {
  mode: CopySizingMode
  alloc: number
  mult: number
  lev: number
  dd: number
  open: boolean
  since: number | undefined
  paused: boolean
  pausedAt: number | undefined
}

/** Parses the form values and clamps them to what the copy engine accepts. */
export function resolveCopySettings(settings: CopySettings, budget: number): ResolvedCopySettings {
  return {
    mode: settings.mode,
    alloc: clamp(parseNumberOr(settings.alloc, 0), 0, budget),
    mult: clamp(parseNumberOr(settings.mult, 0), 0, 100),
    lev: clamp(parseNumberOr(settings.lev, 1), 1, 50),
    dd: clamp(parseNumberOr(settings.dd, 20), 1, 90),
    open: !!settings.open,
    since: settings.since,
    paused: !!settings.paused,
    pausedAt: settings.pausedAt,
  }
}

export interface CopyResult {
  firstDayIndex: number
  /** Gross cumulative PnL at the end of each copied day. */
  cumulativePnl: number[]
  /** Cumulative PnL after profit share. */
  netCumulativePnl: number[]
  profitShareFee: number
  pnl: number
  stopped: boolean
  alloc: number
}

/** Replays the leader's daily PnL onto the copier's allocation since `follow.since`, honouring pause and drawdown stop. */
export function simulateCopyResult(
  trader: CopyTrader,
  history: TraderHistory,
  follow: CopyFollow,
  budget: number,
  today: number,
): CopyResult {
  const settings = resolveCopySettings(follow, budget)
  const firstDayIndex = clamp(historyDays - (today - Math.floor(follow.since / dayMs)), 0, historyDays)
  const leverageScale = Math.min(1, settings.lev / trader.lev)
  const pausedDay = follow.pausedAt ? Math.floor(follow.pausedAt / dayMs) : null
  let grossPnl = 0
  let peakEquity = settings.alloc
  let stoppedAtIndex = -1
  const cumulativePnl: number[] = []
  for (let dayIndex = firstDayIndex; dayIndex < historyDays; dayIndex++) {
    const dayNumber = today - (historyDays - 1 - dayIndex)
    const isPaused = pausedDay != null && dayNumber >= pausedDay
    if (stoppedAtIndex < 0 && !isPaused && settings.alloc > 0) {
      const sizeRatio =
        settings.mode === 'prop'
          ? settings.alloc / history.eq[dayIndex]
          : Math.min(settings.mult, settings.alloc / (0.45 * history.eq[dayIndex]))
      grossPnl += history.pnl[dayIndex] * sizeRatio * leverageScale
      const equity = settings.alloc + grossPnl
      if (equity > peakEquity) peakEquity = equity
      if (((peakEquity - equity) / peakEquity) * 100 >= settings.dd) stoppedAtIndex = dayIndex
    }
    cumulativePnl.push(grossPnl)
  }
  const profitShareRate = trader.share ? 0.1 : 0
  const profitShareFee = profitShareRate * Math.max(0, grossPnl)
  return {
    firstDayIndex,
    cumulativePnl,
    netCumulativePnl: cumulativePnl.map((pnl) => pnl - profitShareRate * Math.max(0, pnl)),
    profitShareFee,
    pnl: grossPnl - profitShareFee,
    stopped: stoppedAtIndex >= 0,
    alloc: settings.alloc,
  }
}

export interface MirroredPosition {
  position: TraderOpenPosition
  markPrice: number
  leaderNotional: number
  leaderPnl: number
  /** Copier margin; 0 when not mirrored. */
  yourMargin: number
  yourNotional: number
  yourPnl: number
  status: string
  /** `ok` mirrored as is, `warn` mirrored with changes, `mute` not mirrored. */
  statusTone: 'ok' | 'warn' | 'mute'
}

export interface PositionMirror {
  rows: MirroredPosition[]
  totalMargin: number
  mirroredCount: number
  totalCount: number
  openPnl: number
  /** Copier size relative to the leader's margin. */
  sizeRatio: number
}

/**
 * How each of the leader's open positions maps onto the copier's settings. `statusOverride` (e.g. `Paused`) marks
 * every row as not mirrored.
 */
export function mirrorTraderPositions(
  trader: CopyTrader,
  history: TraderHistory,
  settings: CopySettings,
  budget: number,
  closedByYou: Record<string, boolean> | undefined,
  statusOverride: string,
): PositionMirror {
  const resolved = resolveCopySettings(settings, budget)
  const leaderEquity = history.eq[historyDays]
  const sizeRatio = resolved.mode === 'prop' ? (leaderEquity ? resolved.alloc / leaderEquity : 0) : resolved.mult
  let remainingBudget = resolved.alloc
  let totalMargin = 0
  let mirroredCount = 0
  let openPnl = 0
  const rows: MirroredPosition[] = []
  buildTraderOpenPositions(trader).forEach(function (position) {
    const markPrice = findPerpMarket(position.sym)!.price
    const leaderMargin = position.mPct * leaderEquity
    const leaderNotional = leaderMargin * position.lev
    const row: MirroredPosition = {
      position,
      markPrice,
      leaderNotional,
      leaderPnl: ((position.dir * (markPrice - position.entry)) / position.entry) * leaderNotional,
      yourMargin: 0,
      yourNotional: 0,
      yourPnl: 0,
      status: '',
      statusTone: 'mute',
    }
    if (statusOverride) row.status = statusOverride
    else if ((closedByYou || {})[position.sym + ':' + position.openedAt]) row.status = 'Closed by you'
    else if (!resolved.open && position.openedAt < settings.since!) row.status = 'Not copied'
    else {
      let margin = leaderMargin * sizeRatio
      let status = 'Mirrored'
      const leverage = Math.min(position.lev, resolved.lev)
      if (margin > remainingBudget) {
        if (remainingBudget >= 5) {
          margin = remainingBudget
          status = 'Trimmed to budget'
        } else {
          margin = 0
          status = 'Skipped, budget used'
        }
      }
      let notional = margin * leverage
      if (margin > 0 && notional < 10) {
        margin = 0
        notional = 0
        status = 'Skipped, below minimum'
      }
      if (margin > 0 && status === 'Mirrored' && leverage < position.lev) status = 'Capped at ' + leverage + 'x'
      row.status = status
      row.yourMargin = margin
      row.yourNotional = notional
      if (margin > 0) {
        remainingBudget -= margin
        totalMargin += margin
        mirroredCount++
        row.yourPnl = ((position.dir * (markPrice - position.entry)) / position.entry) * notional
        openPnl += row.yourPnl
        row.statusTone = status === 'Mirrored' ? 'ok' : 'warn'
      }
    }
    rows.push(row)
  })
  return { rows, totalMargin, mirroredCount, totalCount: rows.length, openPnl, sizeRatio }
}

/** Crypto, Stocks or Macro, whichever most of the trader's markets belong to. */
export function traderStyle(trader: CopyTrader): Exclude<TraderStyleFilter, 'all'> {
  const counts: Partial<Record<Exclude<TraderStyleFilter, 'all'>, number>> = {}
  trader.mk.forEach(function (symbol) {
    const market = findPerpMarket(symbol)
    const style = !market || market.cat === 'Crypto' ? 'Crypto' : market.cat === 'Stocks' ? 'Stocks' : 'Macro'
    counts[style] = (counts[style] || 0) + 1
  })
  const styles = Object.keys(counts) as Exclude<TraderStyleFilter, 'all'>[]
  return styles.sort((first, second) => counts[second]! - counts[first]!)[0]
}
