import { perpMarkets, spotMarkets, type Market } from '../markets/catalog'
import { perpVenues, spotVenues, type Venue } from '../venues'

export interface ActiveCatalog {
  isSpot: boolean
  markets: Market[]
  venues: Venue[]
  /** Appended to a symbol in pair labels, e.g. `ETH-PERP` or `ETH/USDC`. */
  symbolSuffix: string
}

const perpCatalog: ActiveCatalog = {
  isSpot: false,
  markets: perpMarkets,
  venues: perpVenues,
  symbolSuffix: '-PERP',
}
const spotCatalog: ActiveCatalog = {
  isSpot: true,
  markets: spotMarkets,
  venues: spotVenues,
  symbolSuffix: '/USDC',
}

export function selectActiveCatalog(mode: string): ActiveCatalog {
  return mode === 'spot' ? spotCatalog : perpCatalog
}

export function findCatalogMarket(catalog: ActiveCatalog, symbol: string): Market | undefined {
  return catalog.markets.find((market) => market.sym === symbol)
}

export function findPerpMarketBySymbol(symbol: string): Market | undefined {
  return perpMarkets.find((market) => market.sym === symbol)
}

/** Falls back to the perp listing so symbols held in another product still resolve. */
export function findMarketForSymbol(catalog: ActiveCatalog, symbol: string): Market | undefined {
  return findCatalogMarket(catalog, symbol) || findPerpMarketBySymbol(symbol)
}

export function spotMarketPrice(symbol: string): number {
  const market = spotMarkets.find((candidate) => candidate.sym === symbol)
  return market ? market.price : 0
}

export function indexVenuesById(venues: Venue[]): Record<string, Venue> {
  const venueById: Record<string, Venue> = {}
  venues.forEach((venue) => {
    venueById[venue.id] = venue
  })
  return venueById
}

export function venuesListingMarket(venues: Venue[], market: Market): Venue[] {
  return venues.filter((venue) => !market.venues || market.venues.indexOf(venue.id) > -1)
}
