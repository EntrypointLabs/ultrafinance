export type VenueId = 'binance' | 'okx' | 'hyperliquid' | 'lighter' | 'variational' | 'dydx'

export interface Venue {
  id: VenueId
  name: string
}

export const VENUES: Venue[] = [
  { id: 'binance', name: 'Binance' },
  { id: 'okx', name: 'OKX' },
  { id: 'hyperliquid', name: 'Hyperliquid' },
  { id: 'lighter', name: 'Lighter' },
  { id: 'variational', name: 'Variational' },
  { id: 'dydx', name: 'dYdX' },
]

export const VENUE_NAMES: Record<VenueId, string> = Object.fromEntries(VENUES.map((venue) => [venue.id, venue.name])) as Record<VenueId, string>
