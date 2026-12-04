import type { PlatformState, PropAccountState } from '../../app/platformState'
import type { Market } from '../markets/catalog'
import { buildVenueOrderBook } from '../orderBook'
import { perpAccountStartingBalance } from '../portfolio/perpAccount'
import type { Position, SpotHolding } from '../portfolio/types'
import { perpVenueById } from '../venues'
import { findPerpMarketBySymbol, spotMarketPrice } from './activeCatalog'

export function perpVenueMidPrice(symbol: string, venueId: string): number {
  const book = buildVenueOrderBook(findPerpMarketBySymbol(symbol)!, perpVenueById[venueId])
  return (book.asks[0].p + book.bids[0].p) / 2
}

export interface PositionsSummary {
  unrealizedPnl: number
  margin: number
}

export function summarizePositions(positions: Position[]): PositionsSummary {
  let unrealizedPnl = 0
  let margin = 0
  positions.forEach((position) => {
    unrealizedPnl +=
      (perpVenueMidPrice(position.sym, position.venue) - position.entry) *
      position.qty *
      (position.side === 'long' ? 1 : -1)
    margin += (position.entry * position.qty) / position.lev
  })
  return { unrealizedPnl, margin }
}

export interface LiveAccountSummary {
  perpPositions: PositionsSummary
  /** Starting balance plus spot cash movements. */
  cash: number
  /** Cash not locked as perp margin. */
  freeBalance: number
  spotHoldings: SpotHolding[]
  spotHoldingsValue: number
  spotHoldingsPnl: number
  /** Spot quantity held of the market currently on screen. */
  currentMarketHolding: number
  equity: number
}

export function summarizeLiveAccount(
  state: Pick<PlatformState, 'positions' | 'spotCash' | 'holdings'>,
  currentMarket: Market,
): LiveAccountSummary {
  const perpPositions = summarizePositions(state.positions)
  const cash = perpAccountStartingBalance + (state.spotCash || 0)
  const spotHoldings = (state.holdings || []).filter((holding) => holding.qty > 1e-12)
  const spotHoldingsValue = spotHoldings.reduce(
    (total, holding) => total + holding.qty * spotMarketPrice(holding.sym),
    0,
  )
  const spotHoldingsPnl = spotHoldings.reduce(
    (total, holding) => total + (spotMarketPrice(holding.sym) - holding.avg) * holding.qty,
    0,
  )
  const currentHolding = spotHoldings.find((holding) => holding.sym === currentMarket.sym)
  return {
    perpPositions,
    cash,
    freeBalance: cash - perpPositions.margin,
    spotHoldings,
    spotHoldingsValue,
    spotHoldingsPnl,
    currentMarketHolding: currentHolding ? currentHolding.qty : 0,
    equity: cash + spotHoldingsValue + perpPositions.unrealizedPnl,
  }
}

export interface ResolvedPropAccount extends PropAccountState {
  size: number
  realized: number
  dayStart: number | null
  days: number
}

export function resolvePropAccount(account: PropAccountState | undefined): ResolvedPropAccount {
  return Object.assign(
    { status: 'none', size: 25e3, realized: 0, dayStart: null, days: 0 },
    account || {},
  ) as ResolvedPropAccount
}

export interface PropAccountMetrics {
  account: ResolvedPropAccount
  accountSize: number
  /** Account size plus realised PnL. */
  balance: number
  dayStartEquity: number
  positions: PositionsSummary
  equity: number
  /** Loss still allowed today before the 3% daily limit is hit. */
  dailyLossRoom: number
  /** Loss still allowed before equity drops below the 94% drawdown floor. */
  maxLossRoom: number
}

export function measurePropAccount(state: Pick<PlatformState, 'pa' | 'propPositions'>): PropAccountMetrics {
  const account = resolvePropAccount(state.pa)
  const accountSize = account.size
  const balance = account.size + (account.realized || 0)
  const dayStartEquity = account.dayStart || account.size
  const positions = summarizePositions(state.propPositions || [])
  const equity = balance + positions.unrealizedPnl
  return {
    account,
    accountSize,
    balance,
    dayStartEquity,
    positions,
    equity,
    dailyLossRoom: Math.max(0, accountSize * 0.03 - Math.max(0, dayStartEquity - equity)),
    maxLossRoom: Math.max(0, equity - accountSize * 0.94),
  }
}
