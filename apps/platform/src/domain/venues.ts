import { logos } from './logos'

export interface Venue {
  id: string
  name: string
  /** Key into `logos` when it differs from `id`. */
  logoKey?: string
  logo: string
  /** Price offset from the market price, in basis points. */
  off: number
  /** Taker fee in percent. */
  fee: number
  /** Relative depth multiplier for the simulated order book. */
  mul: number
  /** Funding rate in percent (0 on spot venues). */
  fund: number
  /** Quoted spread in basis points. */
  spr: number
  spot?: boolean
}

type VenueListing = Omit<Venue, 'logo' | 'spot'>

const perpVenueListings: VenueListing[] = [
  {
    id: 'binance',
    name: 'Binance',
    off: 0.1,
    fee: 0.045,
    mul: 1.4,
    fund: 0.0084,
    spr: 0.4,
  },
  {
    id: 'okx',
    name: 'OKX',
    off: 0.25,
    fee: 0.05,
    mul: 1,
    fund: 0.01,
    spr: 0.6,
  },
  {
    id: 'hyperliquid',
    logoKey: 'hype',
    name: 'Hyperliquid',
    off: -0.2,
    fee: 0.035,
    mul: 1.1,
    fund: 0.0013,
    spr: 0.5,
  },
  {
    id: 'lighter',
    name: 'Lighter',
    off: 0.05,
    fee: 0,
    mul: 0.5,
    fund: 0.0021,
    spr: 0.9,
  },
  {
    id: 'variational',
    name: 'Variational',
    off: 0.3,
    fee: 0.02,
    mul: 0.45,
    fund: 0.0042,
    spr: 1.2,
  },
  {
    id: 'dydx',
    name: 'dYdX',
    off: 0.35,
    fee: 0.05,
    mul: 0.6,
    fund: 0.0035,
    spr: 0.8,
  },
]

const spotVenueListings: VenueListing[] = [
  {
    id: 'binance',
    name: 'Binance',
    off: 0.06,
    fee: 0.1,
    mul: 1.5,
    fund: 0,
    spr: 0.3,
  },
  {
    id: 'coinbase',
    name: 'Coinbase',
    off: 0.12,
    fee: 0.25,
    mul: 1,
    fund: 0,
    spr: 0.5,
  },
  {
    id: 'kraken',
    name: 'Kraken',
    off: 0.18,
    fee: 0.26,
    mul: 0.7,
    fund: 0,
    spr: 0.6,
  },
  {
    id: 'hyperliquid',
    logoKey: 'hype',
    name: 'Hyperliquid',
    off: -0.08,
    fee: 0.07,
    mul: 0.6,
    fund: 0,
    spr: 0.7,
  },
  {
    id: 'uniswap',
    name: 'Uniswap',
    off: 0.22,
    fee: 0.3,
    mul: 0.55,
    fund: 0,
    spr: 1,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    off: 0.14,
    fee: 0.1,
    mul: 0.5,
    fund: 0,
    spr: 0.9,
  },
]

export const perpVenues: Venue[] = perpVenueListings.map((listing) =>
  Object.assign(listing, { logo: logos[listing.logoKey || listing.id] }),
)
export const spotVenues: Venue[] = spotVenueListings.map((listing) =>
  Object.assign(listing, { logo: logos[listing.logoKey || listing.id], spot: true }),
)

function indexById(venues: Venue[]): Record<string, Venue> {
  const byId: Record<string, Venue> = {}
  venues.forEach(function (venue) {
    byId[venue.id] = venue
  })
  return byId
}

export const perpVenueById = indexById(perpVenues)
export const spotVenueById = indexById(spotVenues)

export const venueColors: Record<string, string> = {
  binance: 'var(--v1)',
  okx: 'var(--v2)',
  hyperliquid: 'var(--v3)',
  lighter: 'var(--v4)',
  variational: 'var(--v5)',
  dydx: 'var(--v6)',
  coinbase: 'var(--v2)',
  kraken: 'var(--v4)',
  uniswap: 'var(--v5)',
  jupiter: 'var(--v6)',
}
