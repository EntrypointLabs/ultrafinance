import { createSeededRandom, hashString } from '../lib/seededRandom'
import { findPerpMarket } from './markets/catalog'

export interface CopyTrader {
  id: string
  tag: string
  venues: string[]
  /** Current equity in USD; the simulated history is scaled to end here. */
  eq: number
  /** Mean daily return in percent on a trading day. */
  drift: number
  /** Daily return volatility in percent. */
  vol: number
  /** Average trades per day. */
  tpd: number
  /** Average holding time in hours. */
  hold: number
  /** Typical leverage. */
  lev: number
  maxLev: number
  /** Symbols the trader trades. */
  mk: string[]
  copiers: number
  /** Charges copiers a 10% profit share. */
  share: boolean
  /** Days active on the platform. */
  age: number
  bio: string
  /** Trades as actively on weekends as on weekdays. */
  wkend?: boolean
}

export interface TraderHistory {
  days: number
  /** Day number of the last day in the history. */
  dayNo: number
  /** Equity at the start of each day plus the closing equity (`days + 1` points). */
  eq: number[]
  /** PnL per day in USD. */
  pnl: number[]
  /** Trades per day. */
  tr: number[]
}

export interface TraderSummary {
  pnl: number
  /** Return in percent. */
  ret: number
  /** Maximum drawdown in percent. */
  mdd: number
  winRate: number
  /** Profit factor (gross profit / gross loss). */
  pf: number
  best: number
  trades: number
}

export interface TraderOpenPosition {
  sym: string
  venue: string
  /** 1 for long, -1 for short. */
  dir: 1 | -1
  lev: number
  /** Share of equity committed as margin. */
  mPct: number
  entry: number
  /** Minutes since the position was opened. */
  ago: number
  openedAt: number
}

export const copyTraderHistoryDays = 150
const copyTradingOpenedAt = Date.now()

export const copyTraders: CopyTrader[] = [
  {
    id: 'tardfi',
    tag: 'Majors momentum',
    venues: ['hyperliquid', 'lighter'],
    eq: 31800,
    drift: 0.3,
    vol: 1.4,
    tpd: 4,
    hold: 9.5,
    lev: 8,
    maxLev: 15,
    mk: ['BTC', 'ETH', 'SOL'],
    copiers: 1842,
    share: true,
    age: 412,
    bio: 'Rides BTC and ETH trend breaks and adds on pullbacks.',
  },
  {
    id: 'kaito',
    tag: 'Altcoin breakouts',
    venues: ['hyperliquid'],
    eq: 18400,
    drift: 0.4,
    vol: 2.6,
    tpd: 6,
    hold: 5.2,
    lev: 10,
    maxLev: 20,
    mk: ['SOL', 'SUI', 'HYPE', 'PEPE', 'DOGE'],
    copiers: 964,
    share: true,
    age: 268,
    bio: 'Hunts range breakouts in liquid altcoins with tight stops.',
  },
  {
    id: 'maven',
    tag: 'Macro and indices',
    venues: ['lighter', 'variational'],
    eq: 48900,
    drift: 0.18,
    vol: 0.9,
    tpd: 2,
    hold: 31,
    lev: 5,
    maxLev: 10,
    mk: ['US500', 'US100', 'XAU', 'WTI', 'EURUSD'],
    copiers: 2311,
    share: false,
    age: 590,
    bio: 'Trades rate decisions and index trends, holds for days.',
  },
  {
    id: 'perp.queen',
    tag: 'Funding carry',
    venues: ['hyperliquid', 'variational'],
    eq: 42300,
    drift: 0.14,
    vol: 0.5,
    tpd: 3,
    hold: 52,
    lev: 3,
    maxLev: 6,
    mk: ['BTC', 'ETH', 'SOL', 'XRP'],
    copiers: 3120,
    share: true,
    age: 701,
    bio: 'Collects funding with low leverage and strict risk limits.',
  },
  {
    id: 'deltaneutral',
    tag: 'Delta neutral basis',
    venues: ['lighter', 'hyperliquid'],
    eq: 27600,
    drift: 0.09,
    vol: 0.35,
    tpd: 2,
    hold: 70,
    lev: 2.5,
    maxLev: 4,
    mk: ['BTC', 'ETH'],
    copiers: 2704,
    share: false,
    age: 523,
    bio: 'Hedged basis trades across venues. Small, steady, patient.',
  },
  {
    id: 'nightowl',
    tag: 'Asia session scalper',
    venues: ['hyperliquid'],
    eq: 9200,
    drift: 0.52,
    vol: 3.1,
    tpd: 14,
    hold: 1.1,
    lev: 15,
    maxLev: 25,
    mk: ['BTC', 'ETH', 'SOL', 'HYPE'],
    copiers: 411,
    share: true,
    age: 143,
    bio: 'High frequency scalps through the Asia session.',
    wkend: true,
  },
  {
    id: 'satoshi.sol',
    tag: 'Solana ecosystem',
    venues: ['hyperliquid', 'lighter'],
    eq: 12700,
    drift: 0.34,
    vol: 2.2,
    tpd: 5,
    hold: 14,
    lev: 9,
    maxLev: 20,
    mk: ['SOL', 'SUI', 'HYPE'],
    copiers: 733,
    share: true,
    age: 215,
    bio: 'Focuses on SOL and its fastest growing neighbors.',
  },
  {
    id: 'basisbob',
    tag: 'Commodities and FX',
    venues: ['variational', 'lighter'],
    eq: 36100,
    drift: 0.12,
    vol: 0.8,
    tpd: 2,
    hold: 40,
    lev: 6,
    maxLev: 12,
    mk: ['XAU', 'WTI', 'EURUSD', 'GBPUSD', 'USDJPY'],
    copiers: 1290,
    share: false,
    age: 377,
    bio: 'Gold, oil and majors on swing setups with defined risk.',
  },
  {
    id: 'longgamma',
    tag: 'Index volatility',
    venues: ['lighter', 'variational'],
    eq: 22500,
    drift: 0.21,
    vol: 1.7,
    tpd: 3,
    hold: 18,
    lev: 7,
    maxLev: 15,
    mk: ['US500', 'US100', 'US30', 'NVDA'],
    copiers: 845,
    share: true,
    age: 301,
    bio: 'Plays index moves around data releases and open.',
  },
  {
    id: 'vol.smile',
    tag: 'Earnings and equities',
    venues: ['variational', 'lighter'],
    eq: 15300,
    drift: 0.26,
    vol: 2,
    tpd: 4,
    hold: 11,
    lev: 6,
    maxLev: 12,
    mk: ['NVDA', 'TSLA', 'AAPL', 'US100'],
    copiers: 598,
    share: true,
    age: 188,
    bio: 'Trades large cap equity perps around earnings.',
  },
  {
    id: 'sigma.trades',
    tag: 'Mean reversion',
    venues: ['hyperliquid', 'lighter'],
    eq: 19700,
    drift: 0.22,
    vol: 1.2,
    tpd: 8,
    hold: 3.4,
    lev: 5,
    maxLev: 10,
    mk: ['BTC', 'ETH', 'XRP', 'DOGE'],
    copiers: 1103,
    share: false,
    age: 334,
    bio: 'Fades stretched moves back to the mean, many small wins.',
  },
  {
    id: 'gigabrain',
    tag: 'High risk degen',
    venues: ['hyperliquid'],
    eq: 8100,
    drift: 0.46,
    vol: 4.2,
    tpd: 9,
    hold: 2.6,
    lev: 20,
    maxLev: 40,
    mk: ['PEPE', 'DOGE', 'HYPE', 'SOL'],
    copiers: 1560,
    share: true,
    age: 97,
    bio: 'Concentrated, high leverage bets. Large swings both ways.',
    wkend: true,
  },
]

export const copyTraderById: Record<string, CopyTrader> = {}
copyTraders.forEach(function (trader) {
  copyTraderById[trader.id] = trader
})

const traderHistoryCache: Record<string, TraderHistory> = {}
const traderPositionsCache: Record<string, TraderOpenPosition[]> = {}

/** Daily equity, PnL and trade counts for the `copyTraderHistoryDays` days ending on `lastDayNumber`. */
export function buildTraderHistory(trader: CopyTrader, lastDayNumber: number): TraderHistory {
  const cacheKey = trader.id + ':' + lastDayNumber
  if (traderHistoryCache[cacheKey]) return traderHistoryCache[cacheKey]
  const relativeEquity = [1]
  const tradesPerDay: number[] = []
  for (let dayIndex = 0; dayIndex < copyTraderHistoryDays; dayIndex++) {
    const dayNumber = lastDayNumber - (copyTraderHistoryDays - 1 - dayIndex)
    const random = createSeededRandom(hashString(trader.id + ':d:' + dayNumber))
    const approximatelyNormal = (random() + random() + random() + random() - 2) * 1.732
    const weekday = (dayNumber + 3) % 7
    const activity = trader.wkend ? 1 : weekday >= 5 ? 0.35 : 1
    const trades = Math.max(0, Math.round(trader.tpd * activity * (0.35 + 1.3 * random())))
    const returnPercent =
      trades === 0
        ? 0
        : (trader.drift + trader.vol * approximatelyNormal) * (0.6 + 0.4 * Math.min(1, trades / trader.tpd))
    tradesPerDay.push(trades)
    relativeEquity.push(relativeEquity[dayIndex] * (1 + returnPercent / 100))
  }
  const scale = trader.eq / relativeEquity[copyTraderHistoryDays]
  const equity = relativeEquity.map(function (value) {
    return value * scale
  })
  const dailyPnl: number[] = []
  for (let dayIndex = 0; dayIndex < copyTraderHistoryDays; dayIndex++)
    dailyPnl.push(equity[dayIndex + 1] - equity[dayIndex])
  return (traderHistoryCache[cacheKey] = {
    days: copyTraderHistoryDays,
    dayNo: lastDayNumber,
    eq: equity,
    pnl: dailyPnl,
    tr: tradesPerDay,
  })
}

/** Performance over the last `windowDays` days of `history`. */
export function summarizeTraderHistory(history: TraderHistory, windowDays: number): TraderSummary {
  const firstDay = history.days - windowDays
  const startEquity = history.eq[firstDay]
  const endEquity = history.eq[history.days]
  let peakEquity = startEquity
  let maxDrawdown = 0
  let winningDays = 0
  let tradingDays = 0
  let grossProfit = 0
  let grossLoss = 0
  let bestDay = -Infinity
  let trades = 0
  for (let day = firstDay; day < history.days; day++) {
    const closingEquity = history.eq[day + 1]
    if (closingEquity > peakEquity) peakEquity = closingEquity
    const drawdown = ((peakEquity - closingEquity) / peakEquity) * 100
    if (drawdown > maxDrawdown) maxDrawdown = drawdown
    if (history.tr[day] > 0) {
      tradingDays++
      if (history.pnl[day] > 0) winningDays++
    }
    if (history.pnl[day] > 0) grossProfit += history.pnl[day]
    else grossLoss -= history.pnl[day]
    if (history.pnl[day] > bestDay) bestDay = history.pnl[day]
    trades += history.tr[day]
  }
  return {
    pnl: endEquity - startEquity,
    ret: (endEquity / startEquity - 1) * 100,
    mdd: maxDrawdown,
    winRate: tradingDays ? (winningDays / tradingDays) * 100 : 0,
    pf: grossLoss ? grossProfit / grossLoss : grossProfit ? 99 : 0,
    best: bestDay,
    trades,
  }
}

/** The trader's currently open positions: a seeded pick of 3–5 market/venue pairs from what they trade. */
export function buildTraderOpenPositions(trader: CopyTrader): TraderOpenPosition[] {
  if (traderPositionsCache[trader.id]) return traderPositionsCache[trader.id]
  const random = createSeededRandom(hashString(trader.id + ':pos'))
  const candidates: [symbol: string, venue: string][] = []
  trader.mk.forEach(function (symbol) {
    trader.venues.forEach(function (venue) {
      candidates.push([symbol, venue])
    })
  })
  for (let index = candidates.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1))
    const candidate = candidates[index]
    candidates[index] = candidates[swapIndex]
    candidates[swapIndex] = candidate
  }
  const positionCount = Math.min(candidates.length, 3 + Math.floor(random() * 3))
  const positions: TraderOpenPosition[] = []
  let totalMarginShare = 0
  for (let index = 0; index < positionCount; index++) {
    const market = findPerpMarket(candidates[index][0])
    if (!market) continue
    const direction = random() < 0.58 ? 1 : -1
    const leverage = Math.max(1, Math.min(trader.maxLev, Math.round(trader.lev * (0.6 + 0.9 * random()) * 2) / 2))
    const marginShare = 0.06 + 0.12 * random()
    const entryOffset = ((random() - 0.42) * 0.06) / Math.max(1, leverage / 4)
    const maxAgeMinutes = Math.max(120, trader.hold * 60 * 2.2)
    const ageMinutes = Math.floor(10 + random() * maxAgeMinutes)
    totalMarginShare += marginShare
    positions.push({
      sym: market.sym,
      venue: candidates[index][1],
      dir: direction,
      lev: leverage,
      mPct: marginShare,
      entry: market.price * (1 - direction * entryOffset),
      ago: ageMinutes,
      openedAt: copyTradingOpenedAt - ageMinutes * 6e4,
    })
  }
  if (totalMarginShare > 0.75)
    positions.forEach(function (position) {
      position.mPct = (position.mPct * 0.75) / totalMarginShare
    })
  positions.sort(function (first, second) {
    return second.ago - first.ago
  })
  return (traderPositionsCache[trader.id] = positions)
}
