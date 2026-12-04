import { generateSpotTradeHistory } from './tradeHistoryGenerator'
import type { OpenOrder, SpotHolding } from './types'

export const spotSeedHoldings: SpotHolding[] = [
  {
    sym: 'BTC',
    qty: 0.0124,
    avg: 79810,
  },
  {
    sym: 'ETH',
    qty: 0.62,
    avg: 1884.5,
  },
  {
    sym: 'SOL',
    qty: 8.5,
    avg: 141.2,
  },
  {
    sym: 'NVDA',
    qty: 2,
    avg: 168.9,
  },
  {
    sym: 'XAU',
    qty: 0.05,
    avg: 3711,
  },
]
export const spotSeedOrders: OpenOrder[] = [
  {
    id: 'so1',
    sym: 'SOL',
    venue: 'coinbase',
    side: 'long',
    type: 'Limit',
    price: 121.5,
    qty: 4,
    filled: 0,
    placed: 'Oct 2, 09:31',
  },
  {
    id: 'so2',
    sym: 'XAU',
    venue: 'kraken',
    side: 'short',
    type: 'Limit',
    price: 3990,
    qty: 0.02,
    filled: 0,
    placed: 'Oct 1, 16:48',
  },
]
export const spotTradeHistory = generateSpotTradeHistory('spot-hist', 46, Date.UTC(2026, 9, 2, 6, 40))
