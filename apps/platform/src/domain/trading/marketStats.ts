import { createSeededRandom, hashString } from '../../lib/seededRandom'
import { parseCompactUsd } from '../formatting'
import type { Market } from '../markets/catalog'
import { buildVenueOrderBook, type VenueOrderBook } from '../orderBook'
import type { Venue } from '../venues'
import { venuesListingMarket, type ActiveCatalog } from './activeCatalog'

export interface MarketVenueAggregate {
  venues: Venue[]
  /** Sum of the listing venues' depth multipliers. */
  depthTotal: number
  volumeUsd: number
  /** Open interest; spot markets report 1.6% of volume instead. */
  openInterestUsd: number
  /** Depth-weighted funding rate in percent, damped when the market is down on the day. */
  fundingPercent: number
}

export function aggregateMarketAcrossVenues(market: Market, catalog: ActiveCatalog): MarketVenueAggregate {
  const venues = venuesListingMarket(catalog.venues, market)
  const depthTotal = venues.reduce((total, venue) => total + venue.mul, 0)
  const volumeUsd = parseCompactUsd(market.vol)
  const openInterestUsd = catalog.isSpot ? volumeUsd * 0.016 : parseCompactUsd(market.oi)
  const fundingPercent =
    (venues.reduce((total, venue) => total + venue.fund * venue.mul, 0) / depthTotal) * (market.chg >= 0 ? 1 : -0.6)
  return { venues, depthTotal, volumeUsd, openInterestUsd, fundingPercent }
}

/** A stable per market and venue funding estimate around the venue's quoted rate. */
export function estimateVenueFunding(market: Market, venue: Venue): number {
  const random = createSeededRandom(hashString(market.sym + venue.id + 'fund'))
  return venue.fund * (market.chg >= 0 ? 1 : -0.6) * (0.5 + random())
}

export interface VenueMarketSnapshot {
  venue: Venue
  book: VenueOrderBook
  midPrice: number
  /** The venue's share of total listing depth. */
  depthShare: number
  fundingPercent: number
}

export interface MarketStats {
  aggregate: MarketVenueAggregate
  venueSnapshots: VenueMarketSnapshot[]
  /** Depth-weighted average of venue mid prices. */
  weightedMidPrice: number
  /** Spread between the highest and lowest venue mid price, in basis points of `weightedMidPrice`. */
  venuePriceGapBps: number
  weightedFundingPercent: number
  fundingSpreadPercent: number
  open: number
  high: number
  low: number
  buyShare: number
  longLiquidationsUsd: number
  shortLiquidationsUsd: number
}

export function computeMarketStats(market: Market, catalog: ActiveCatalog): MarketStats {
  const aggregate = aggregateMarketAcrossVenues(market, catalog)
  const random = createSeededRandom(hashString(market.sym + 'stats'))
  const venueSnapshots = aggregate.venues.map((venue) => {
    const book = buildVenueOrderBook(market, venue)
    return {
      venue,
      book,
      midPrice: (book.asks[0].p + book.bids[0].p) / 2,
      depthShare: venue.mul / aggregate.depthTotal,
      fundingPercent: estimateVenueFunding(market, venue),
    }
  })
  const weightedMidPrice = venueSnapshots.reduce(
    (total, snapshot) => total + snapshot.midPrice * snapshot.depthShare,
    0,
  )
  const midPrices = venueSnapshots.map((snapshot) => snapshot.midPrice)
  const venuePriceGapBps =
    ((Math.max.apply(null, midPrices) - Math.min.apply(null, midPrices)) / weightedMidPrice) * 1e4
  const fundingRates = venueSnapshots.map((snapshot) => snapshot.fundingPercent)
  const weightedFundingPercent = venueSnapshots.reduce(
    (total, snapshot) => total + snapshot.fundingPercent * snapshot.depthShare,
    0,
  )
  const open = market.price / (1 + market.chg / 100)
  const high = Math.max(open, market.price) * (1 + 0.004 + random() * 0.01)
  const low = Math.min(open, market.price) * (1 - 0.004 - random() * 0.01)
  const buyShare = Math.max(0.32, Math.min(0.68, 0.5 + (market.chg / 100) * 2.2 + (random() - 0.5) * 0.08))
  const longLiquidationsUsd = aggregate.volumeUsd * 0.004 * (market.chg < 0 ? 1.7 : 0.6) * (0.6 + random())
  const shortLiquidationsUsd = aggregate.volumeUsd * 0.004 * (market.chg > 0 ? 1.7 : 0.6) * (0.6 + random())
  return {
    aggregate,
    venueSnapshots,
    weightedMidPrice,
    venuePriceGapBps,
    weightedFundingPercent,
    fundingSpreadPercent: Math.max.apply(null, fundingRates) - Math.min.apply(null, fundingRates),
    open,
    high,
    low,
    buyShare,
    longLiquidationsUsd,
    shortLiquidationsUsd,
  }
}

/**
 * Memoises `computeMarketStats` by symbol. Create one per render: order books flicker every second, so a longer-lived
 * cache would serve stale stats.
 */
export function createMarketStatsCache(catalog: ActiveCatalog): (market: Market) => MarketStats {
  const statsBySymbol: Record<string, MarketStats> = {}
  return (market) => statsBySymbol[market.sym] || (statsBySymbol[market.sym] = computeMarketStats(market, catalog))
}
