import { createSeededRandom, hashString } from '../lib/seededRandom'
import type { Market } from './markets/catalog'
import type { Venue } from './venues'

export interface OrderBookLevel {
  /** Price. */
  p: number
  /** Resting size in USD. */
  usd: number
  /** Venue quoting the level. */
  v: Venue
}

export interface VenueOrderBook {
  mid: number
  asks: OrderBookLevel[]
  bids: OrderBookLevel[]
}

const levelsPerSide = 16

/**
 * Sixteen levels per side around the venue's mid price. Level spacing and base sizes are stable per market and
 * venue; the two best levels' sizes also flicker once per second.
 */
export function buildVenueOrderBook(market: Market, venue: Venue): VenueOrderBook {
  const shapeRandom = createSeededRandom(hashString(market.sym + venue.id))
  const mid = market.price * (1 + venue.off / 1e4)
  const halfSpreadBps = (venue.spr || 0.8) / 2
  const asks: OrderBookLevel[] = []
  const bids: OrderBookLevel[] = []
  let askPrice = mid * (1 + halfSpreadBps / 1e4)
  let bidPrice = mid * (1 - halfSpreadBps / 1e4)
  const flickerRandom = createSeededRandom(hashString(market.sym + venue.id + Math.floor(Date.now() / 1e3)))
  for (let depth = 0; depth < levelsPerSide; depth++) {
    asks.push({
      p: askPrice,
      usd:
        900 *
        venue.mul *
        (0.4 + shapeRandom() * 1.2) *
        (depth < 2 ? 0.55 + flickerRandom() * 0.9 : 0.8 + flickerRandom() * 0.4),
      v: venue,
    })
    bids.push({
      p: bidPrice,
      usd:
        900 *
        venue.mul *
        (0.4 + shapeRandom() * 1.2) *
        (depth < 2 ? 0.55 + flickerRandom() * 0.9 : 0.8 + flickerRandom() * 0.4),
      v: venue,
    })
    askPrice = askPrice * (1 + (0.5 + shapeRandom() * 0.7) / 1e4)
    bidPrice = bidPrice * (1 - (0.5 + shapeRandom() * 0.7) / 1e4)
  }
  return { mid, asks, bids }
}

export interface MarketFill {
  /** USD notional actually filled. */
  filled: number
  qty: number
  fees: number
  /** USD notional filled per venue id. */
  by: Record<string, number>
  partial: boolean
  /** Average price including fees. */
  avg: number
}

/** Walks `levels` best-first by fee-adjusted price until `notionalUsd` is filled or liquidity runs out. */
export function simulateMarketFill(levels: OrderBookLevel[], notionalUsd: number, isBuy: boolean): MarketFill {
  const ranked = levels.map(function (level) {
    return {
      level,
      effectivePrice: isBuy ? level.p * (1 + level.v.fee / 100) : level.p * (1 - level.v.fee / 100),
    }
  })
  ranked.sort(function (first, second) {
    return isBuy ? first.effectivePrice - second.effectivePrice : second.effectivePrice - first.effectivePrice
  })
  let remaining = notionalUsd
  let quantity = 0
  let fees = 0
  const filledByVenue: Record<string, number> = {}
  for (let index = 0; index < ranked.length && remaining > 0; index++) {
    const level = ranked[index].level
    const take = Math.min(remaining, level.usd)
    remaining -= take
    quantity += take / level.p
    fees += (take * level.v.fee) / 100
    filledByVenue[level.v.id] = (filledByVenue[level.v.id] || 0) + take
  }
  const filled = notionalUsd - remaining
  return {
    filled,
    qty: quantity,
    fees,
    by: filledByVenue,
    partial: remaining > 1e-4,
    avg: quantity ? (isBuy ? (filled + fees) / quantity : (filled - fees) / quantity) : 0,
  }
}
