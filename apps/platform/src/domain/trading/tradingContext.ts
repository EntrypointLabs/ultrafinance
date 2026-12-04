import type { PlatformState } from '../../app/platformState'
import { parseCompactUsd } from '../formatting'
import type { Market } from '../markets/catalog'
import { chartTimeframes, type ChartTimeframe } from '../markets/timeframes'
import { buildVenueOrderBook, simulateMarketFill, type MarketFill, type VenueOrderBook } from '../orderBook'
import type { Venue } from '../venues'
import { findCatalogMarket, indexVenuesById, venuesListingMarket, type ActiveCatalog } from './activeCatalog'

export type TradingState = Pick<
  PlatformState,
  'sym' | 'tf' | 'lev' | 'side' | 'venue' | 'routing' | 'prefVenue' | 'size' | 'otype' | 'limit'
>

export interface VenueQuote {
  venue: Venue
  midPrice: number
  /** Best ask when buying, best bid when selling. */
  topPrice: number
  fill: MarketFill
  feePercent: number
  fundingPercent: number
  spreadBps: number
  /** The market's 24h volume attributed to this venue by its depth share. */
  volumeUsd: number
}

export interface CheaperVenueSuggestion {
  venue: Venue
  savingUsd: number
}

export interface OrderTicket {
  marginAmount: number
  notional: number
  fill: MarketFill
  hasCompleteFill: boolean
  /** Limit price, or the simulated average fill price, or the mid price. */
  entryPrice: number
  liquidationPrice: number
  /** Another venue that would fill this market order more than $0.05 cheaper; only while a venue is pinned. */
  cheaperVenue: CheaperVenueSuggestion | null
}

export interface TradingContext {
  market: Market
  timeframe: ChartTimeframe
  /** Requested leverage capped at the market maximum. */
  leverage: number
  isLong: boolean
  venueById: Record<string, Venue>
  /** Active-catalog venues listing the current market, in catalog order. */
  marketVenues: Venue[]
  /** True when the venue is picked by smart routing rather than pinned by the user. */
  isBestRouting: boolean
  orderBooks: Record<string, VenueOrderBook>
  /** Venue whose book fills the current order size at the best average price. */
  bestFillVenue: Venue
  activeVenue: Venue
  activeBook: VenueOrderBook
  midPrice: number
  /** Sum of depth multipliers of `marketVenues`, used to split market-wide volume across venues. */
  venueDepthTotal: number
  marketVolumeUsd: number
  marketOpenInterestUsd: number
  venueQuotes: VenueQuote[]
  /** Best average fill price among venues that can fill the comparison size completely; 0 when none can. */
  bestQuotedFillPrice: number
  order: OrderTicket
}

function bookMidPrice(book: VenueOrderBook): number {
  return (book.asks[0].p + book.bids[0].p) / 2
}

function resolveInitialVenue(state: TradingState, market: Market, marketVenues: Venue[]) {
  const pinnedVenueId = state.venue[market.sym]
  let venueId =
    pinnedVenueId && (!market.venues || market.venues.indexOf(pinnedVenueId) > -1) ? pinnedVenueId : marketVenues[0].id
  let isBestRouting = !pinnedVenueId || pinnedVenueId === 'best'
  if (isBestRouting) venueId = marketVenues[0].id
  if (
    state.routing === 'off' &&
    !pinnedVenueId &&
    state.prefVenue &&
    marketVenues.filter((venue) => venue.id === state.prefVenue).length
  ) {
    venueId = state.prefVenue
    isBestRouting = false
  }
  return { venueId, isBestRouting }
}

function findBestFillVenue(
  marketVenues: Venue[],
  orderBooks: Record<string, VenueOrderBook>,
  notional: number,
  isLong: boolean,
): Venue {
  return marketVenues.slice().sort((first, second) => {
    const firstFill = simulateMarketFill(
      isLong ? orderBooks[first.id].asks : orderBooks[first.id].bids,
      notional || 1,
      isLong,
    )
    const secondFill = simulateMarketFill(
      isLong ? orderBooks[second.id].asks : orderBooks[second.id].bids,
      notional || 1,
      isLong,
    )
    const firstPrice = firstFill.partial ? (isLong ? 1e18 : -1e18) : firstFill.avg
    const secondPrice = secondFill.partial ? (isLong ? 1e18 : -1e18) : secondFill.avg
    return isLong ? firstPrice - secondPrice : secondPrice - firstPrice
  })[0]
}

function quoteVenues(
  marketVenues: Venue[],
  orderBooks: Record<string, VenueOrderBook>,
  comparisonNotional: number,
  isLong: boolean,
  marketVolumeUsd: number,
  venueDepthTotal: number,
): VenueQuote[] {
  return marketVenues.map((venue) => {
    const book = orderBooks[venue.id]
    const midPrice = bookMidPrice(book)
    return {
      venue,
      midPrice,
      topPrice: isLong ? book.asks[0].p : book.bids[0].p,
      fill: simulateMarketFill(isLong ? book.asks : book.bids, comparisonNotional, isLong),
      feePercent: venue.fee,
      fundingPercent: venue.fund,
      spreadBps: ((book.asks[0].p - book.bids[0].p) / midPrice) * 1e4,
      volumeUsd: (marketVolumeUsd * venue.mul) / venueDepthTotal,
    }
  })
}

function bestCompleteFillPrice(quotes: VenueQuote[], isLong: boolean): number {
  const completeFillPrices = quotes.filter((quote) => !quote.fill.partial).map((quote) => quote.fill.avg)
  if (!completeFillPrices.length) return 0
  return isLong ? Math.min.apply(null, completeFillPrices) : Math.max.apply(null, completeFillPrices)
}

function buildOrderTicket(
  state: TradingState,
  leverage: number,
  isLong: boolean,
  isBestRouting: boolean,
  marketVenues: Venue[],
  activeVenue: Venue,
  orderBooks: Record<string, VenueOrderBook>,
  midPrice: number,
): OrderTicket {
  const activeBook = orderBooks[activeVenue.id]
  const marginAmount = parseFloat(state.size) || 0
  const notional = marginAmount * leverage
  const fill = simulateMarketFill(isLong ? activeBook.asks : activeBook.bids, notional, isLong)
  const hasCompleteFill = notional > 0 && fill.qty > 0 && !fill.partial
  const entryPrice =
    state.otype === 'limit' ? parseFloat(state.limit) || midPrice : hasCompleteFill ? fill.avg : midPrice
  const liquidationPrice = isLong ? entryPrice * (1 - 0.9 / leverage) : entryPrice * (1 + 0.9 / leverage)
  let cheaperVenue: CheaperVenueSuggestion | null = null
  if (hasCompleteFill && state.otype === 'market' && !isBestRouting)
    marketVenues.forEach((venue) => {
      if (venue.id === activeVenue.id) return
      const alternativeFill = simulateMarketFill(
        isLong ? orderBooks[venue.id].asks : orderBooks[venue.id].bids,
        notional,
        isLong,
      )
      if (alternativeFill.partial || !alternativeFill.qty) return
      const savingUsd = (isLong ? fill.avg - alternativeFill.avg : alternativeFill.avg - fill.avg) * fill.qty
      if (savingUsd > 0.05 && (!cheaperVenue || savingUsd > cheaperVenue.savingUsd)) cheaperVenue = { venue, savingUsd }
    })
  return {
    marginAmount,
    notional,
    fill,
    hasCompleteFill,
    entryPrice,
    liquidationPrice,
    cheaperVenue,
  }
}

/**
 * Everything the trade ticket, order book and venue comparison derive from the selected market: venue routing,
 * per-venue books, mid price and the simulated fill of the current order. Expects normalized state, whose symbol is
 * always listed in `catalog`.
 */
export function buildTradingContext(state: TradingState, catalog: ActiveCatalog): TradingContext {
  const market = findCatalogMarket(catalog, state.sym)!
  const timeframe = chartTimeframes.filter((candidate) => candidate.id === state.tf)[0]
  const leverage = Math.min(state.lev, market.max)
  const isLong = state.side === 'long'
  const venueById = indexVenuesById(catalog.venues)
  const marketVenues = venuesListingMarket(catalog.venues, market)
  const initialVenue = resolveInitialVenue(state, market, marketVenues)
  const isBestRouting = initialVenue.isBestRouting

  const orderBooks: Record<string, VenueOrderBook> = {}
  catalog.venues.forEach((venue) => {
    orderBooks[venue.id] = buildVenueOrderBook(market, venue)
  })
  const routingNotional = (parseFloat(state.size) || 0) * Math.min(state.lev, market.max)
  const bestFillVenue = findBestFillVenue(marketVenues, orderBooks, routingNotional, isLong)
  const activeVenue = isBestRouting ? bestFillVenue : venueById[initialVenue.venueId]
  const activeBook = orderBooks[activeVenue.id]
  const midPrice = bookMidPrice(activeBook)

  const venueDepthTotal = marketVenues.reduce((total, venue) => total + venue.mul, 0)
  const marketVolumeUsd = parseCompactUsd(market.vol)
  const marketOpenInterestUsd = parseCompactUsd(market.oi)
  const venueQuotes = quoteVenues(
    marketVenues,
    orderBooks,
    routingNotional > 0 ? routingNotional : 1e3,
    isLong,
    marketVolumeUsd,
    venueDepthTotal,
  )

  return {
    market,
    timeframe,
    leverage,
    isLong,
    venueById,
    marketVenues,
    isBestRouting,
    orderBooks,
    bestFillVenue,
    activeVenue,
    activeBook,
    midPrice,
    venueDepthTotal,
    marketVolumeUsd,
    marketOpenInterestUsd,
    venueQuotes,
    bestQuotedFillPrice: bestCompleteFillPrice(venueQuotes, isLong),
    order: buildOrderTicket(state, leverage, isLong, isBestRouting, marketVenues, activeVenue, orderBooks, midPrice),
  }
}
