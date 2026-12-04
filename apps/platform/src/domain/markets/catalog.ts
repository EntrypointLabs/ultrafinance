import { createSeededRandom, hashString } from '../../lib/seededRandom'

export type MarketCategory = 'Crypto' | 'Stocks' | 'Indices' | 'Commodities' | 'Forex'

export interface Market {
  sym: string
  name: string
  /** Fallback mark shown when no logo exists for the symbol. */
  glyph?: string
  /** Live price; drifts around `base` as time passes. */
  price: number
  /** Live 24h change in percent, recomputed whenever `price` drifts. */
  chg: number
  /** 24h volume label, e.g. `$1.72B`. */
  vol: string
  /** Open interest label; spot markets reuse their volume label. */
  oi: string
  /** Maximum leverage (1 for spot). */
  max: number
  cat: MarketCategory
  /** Venue ids listing the market; absent means every venue lists it. */
  venues?: string[]
  /** Market capitalisation label (spot only). */
  cap?: string
  spot?: boolean
  /** Reference price the live drift oscillates around. */
  base: number
  /** 24h change at `base`, used to recompute `chg` after a drift. */
  chg0: number
}

type PerpListing = Omit<Market, 'base' | 'chg0' | 'spot'>
type SpotListing = Omit<Market, 'base' | 'chg0' | 'spot' | 'oi' | 'max'>

const perpListings: PerpListing[] = [
  {
    sym: 'BTC',
    name: 'Bitcoin',
    glyph: '₿',
    price: 86346.4,
    chg: 3.64,
    vol: '$1.72B',
    oi: '$812.4M',
    max: 50,
    cat: 'Crypto',
  },
  {
    sym: 'ETH',
    name: 'Ethereum',
    glyph: 'Ξ',
    price: 2012.28,
    chg: 1.02,
    vol: '$914.6M',
    oi: '$402.1M',
    max: 50,
    cat: 'Crypto',
  },
  {
    sym: 'SOL',
    name: 'Solana',
    glyph: 'S',
    price: 128.42,
    chg: 2.98,
    vol: '$288.3M',
    oi: '$97.5M',
    max: 20,
    cat: 'Crypto',
  },
  {
    sym: 'SUI',
    name: 'Sui',
    glyph: 'Su',
    price: 2.41,
    chg: 5.05,
    vol: '$64.8M',
    oi: '$21.9M',
    max: 20,
    cat: 'Crypto',
  },
  {
    sym: 'HYPE',
    name: 'Hyperliquid',
    glyph: 'H',
    price: 31.18,
    chg: 1.72,
    vol: '$58.2M',
    oi: '$18.4M',
    max: 20,
    cat: 'Crypto',
  },
  {
    sym: 'PEPE',
    name: 'Pepe',
    glyph: 'P',
    price: 712e-8,
    chg: 4.21,
    vol: '$41.7M',
    oi: '$12.3M',
    max: 10,
    cat: 'Crypto',
  },
  {
    sym: 'XRP',
    name: 'XRP',
    glyph: '✕',
    price: 2.06,
    chg: -1.38,
    vol: '$97.1M',
    oi: '$33.6M',
    max: 20,
    cat: 'Crypto',
  },
  {
    sym: 'DOGE',
    name: 'Dogecoin',
    glyph: 'Ð',
    price: 0.1621,
    chg: -0.84,
    vol: '$45.0M',
    oi: '$15.2M',
    max: 20,
    cat: 'Crypto',
  },
  {
    sym: 'US500',
    name: 'S&P 500',
    price: 6712.4,
    chg: 0.42,
    vol: '$1.12B',
    oi: '$640.0M',
    max: 20,
    cat: 'Indices',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'US100',
    name: 'Nasdaq 100',
    price: 24815.6,
    chg: 0.68,
    vol: '$890.4M',
    oi: '$512.3M',
    max: 20,
    cat: 'Indices',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'US30',
    name: 'Dow Jones 30',
    price: 46402,
    chg: -0.12,
    vol: '$214.7M',
    oi: '$140.9M',
    max: 20,
    cat: 'Indices',
    venues: ['hyperliquid', 'variational'],
  },
  {
    sym: 'XAU',
    name: 'Gold',
    price: 3862.1,
    chg: 0.35,
    vol: '$402.6M',
    oi: '$288.0M',
    max: 20,
    cat: 'Commodities',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'WTI',
    name: 'Crude oil',
    price: 62.14,
    chg: -1.21,
    vol: '$96.3M',
    oi: '$71.4M',
    max: 10,
    cat: 'Commodities',
    venues: ['hyperliquid', 'variational'],
  },
  {
    sym: 'NVDA',
    name: 'Nvidia',
    price: 182.4,
    chg: 1.84,
    vol: '$312.5M',
    oi: '$148.2M',
    max: 10,
    cat: 'Stocks',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'TSLA',
    name: 'Tesla',
    price: 438.2,
    chg: -2.1,
    vol: '$268.9M',
    oi: '$121.7M',
    max: 10,
    cat: 'Stocks',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'AAPL',
    name: 'Apple',
    price: 256.1,
    chg: 0.36,
    vol: '$140.3M',
    oi: '$66.8M',
    max: 10,
    cat: 'Stocks',
    venues: ['hyperliquid', 'variational'],
  },
  {
    sym: 'EURUSD',
    name: 'Euro / US dollar',
    price: 1.1712,
    chg: 0.12,
    vol: '$84.2M',
    oi: '$40.1M',
    max: 50,
    cat: 'Forex',
    venues: ['hyperliquid', 'variational', 'lighter'],
  },
  {
    sym: 'GBPUSD',
    name: 'British pound / US dollar',
    price: 1.3468,
    chg: -0.08,
    vol: '$51.6M',
    oi: '$22.9M',
    max: 50,
    cat: 'Forex',
    venues: ['variational', 'lighter'],
  },
  {
    sym: 'USDJPY',
    name: 'US dollar / Japanese yen',
    price: 147.62,
    chg: 0.21,
    vol: '$47.3M',
    oi: '$19.8M',
    max: 50,
    cat: 'Forex',
    venues: ['hyperliquid', 'variational'],
  },
]
const spotListings: SpotListing[] = [
  {
    sym: 'BTC',
    name: 'Bitcoin',
    price: 86346.4,
    chg: 3.64,
    vol: '$2.84B',
    cap: '$1.72T',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken', 'hyperliquid', 'uniswap'],
  },
  {
    sym: 'ETH',
    name: 'Ethereum',
    price: 2012.28,
    chg: 1.02,
    vol: '$1.31B',
    cap: '$243B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken', 'hyperliquid', 'uniswap'],
  },
  {
    sym: 'SOL',
    name: 'Solana',
    price: 128.42,
    chg: 2.98,
    vol: '$412.5M',
    cap: '$70.1B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken', 'jupiter'],
  },
  {
    sym: 'SUI',
    name: 'Sui',
    price: 2.41,
    chg: 5.05,
    vol: '$96.2M',
    cap: '$8.6B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken'],
  },
  {
    sym: 'HYPE',
    name: 'Hyperliquid',
    price: 31.18,
    chg: 1.72,
    vol: '$74.9M',
    cap: '$10.4B',
    cat: 'Crypto',
    venues: ['hyperliquid', 'kraken'],
  },
  {
    sym: 'PEPE',
    name: 'Pepe',
    price: 712e-8,
    chg: 4.21,
    vol: '$58.3M',
    cap: '$3.0B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'uniswap'],
  },
  {
    sym: 'XRP',
    name: 'XRP',
    price: 2.06,
    chg: -1.38,
    vol: '$188.4M',
    cap: '$123B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken'],
  },
  {
    sym: 'DOGE',
    name: 'Dogecoin',
    price: 0.1621,
    chg: -0.84,
    vol: '$92.7M',
    cap: '$24.4B',
    cat: 'Crypto',
    venues: ['binance', 'coinbase', 'kraken'],
  },
  {
    sym: 'NVDA',
    name: 'Nvidia',
    price: 182.4,
    chg: 1.84,
    vol: '$28.6M',
    cat: 'Stocks',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'TSLA',
    name: 'Tesla',
    price: 438.2,
    chg: -2.1,
    vol: '$24.1M',
    cat: 'Stocks',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'AAPL',
    name: 'Apple',
    price: 256.1,
    chg: 0.36,
    vol: '$9.8M',
    cat: 'Stocks',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'SPY',
    name: 'S&P 500 ETF',
    price: 671.3,
    chg: 0.42,
    vol: '$31.4M',
    cat: 'Indices',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'QQQ',
    name: 'Nasdaq 100 ETF',
    price: 604.8,
    chg: 0.68,
    vol: '$22.7M',
    cat: 'Indices',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'DIA',
    name: 'Dow Jones ETF',
    price: 464.1,
    chg: -0.12,
    vol: '$4.2M',
    cat: 'Indices',
    venues: ['kraken', 'jupiter'],
  },
  {
    sym: 'XAU',
    name: 'Gold',
    price: 3862.1,
    chg: 0.35,
    vol: '$118.6M',
    cat: 'Commodities',
    venues: ['binance', 'kraken', 'uniswap'],
  },
  {
    sym: 'EUR',
    name: 'Euro',
    price: 1.1712,
    chg: 0.12,
    vol: '$64.5M',
    cat: 'Forex',
    venues: ['coinbase', 'kraken', 'uniswap', 'jupiter'],
  },
  {
    sym: 'GBP',
    name: 'British pound',
    price: 1.3468,
    chg: -0.08,
    vol: '$12.3M',
    cat: 'Forex',
    venues: ['kraken', 'uniswap'],
  },
  {
    sym: 'JPY',
    name: 'Japanese yen',
    price: 0.006774,
    chg: -0.21,
    vol: '$8.1M',
    cat: 'Forex',
    venues: ['kraken', 'uniswap'],
  },
]

function withDriftReference<Listing extends { price: number; chg: number }>(listing: Listing) {
  return Object.assign(listing, { base: listing.price, chg0: listing.chg })
}

export const perpMarkets: Market[] = perpListings.map(withDriftReference)
export const spotMarkets: Market[] = spotListings.map((listing) =>
  withDriftReference(Object.assign(listing, { spot: true, max: 1, oi: listing.vol })),
)

const categoryVolatility: Record<string, number> = {
  Crypto: 1,
  Stocks: 0.55,
  Indices: 0.4,
  Commodities: 0.45,
  Forex: 0.18,
}

/**
 * Moves every market's price to where it sits at time `now` (a smooth, seeded oscillation around its base price)
 * and returns the prices each symbol had just before the move.
 */
export function driftMarketPrices(now: number): Record<string, number> {
  const previousPrices: Record<string, number> = {}
  perpMarkets.concat(spotMarkets).forEach(function (market) {
    if (!market.spot || previousPrices[market.sym] == null) previousPrices[market.sym] = market.price
    const symbolHash = hashString(market.sym)
    const slowPhase = (symbolHash % 628) / 100
    const mediumPhase = (symbolHash % 377) / 60
    const fastPhase = (symbolHash % 211) / 33
    const volatility =
      (categoryVolatility[market.cat] || 1) *
      (market.sym === 'PEPE' || market.sym === 'DOGE' || market.sym === 'SUI' ? 1.6 : 1)
    const perSecondJitter = createSeededRandom(hashString(market.sym + Math.floor(now / 1e3)))
    const offset =
      0.0016 * Math.sin(now / 47e3 + slowPhase) +
      8e-4 * Math.sin(now / 13e3 + mediumPhase) +
      3e-4 * Math.sin(now / 3700 + fastPhase) +
      (perSecondJitter() - 0.5) * 35e-5
    market.price = market.base * (1 + offset * volatility)
    const priceDayAgo = market.base / (1 + market.chg0 / 100)
    market.chg = (market.price / priceDayAgo - 1) * 100
  })
  return previousPrices
}

// Applied at load: the seeded trade history is priced off this opening tick.
export const openingMarketPrices = driftMarketPrices(Date.now())

export const marketCategoryFilters: [category: 'all' | MarketCategory, label: string][] = [
  ['all', 'All'],
  ['Crypto', 'Crypto'],
  ['Stocks', 'Stocks'],
  ['Indices', 'Indices'],
  ['Commodities', 'Commodities'],
  ['Forex', 'Forex'],
]

let perpMarketBySymbol: Record<string, Market> | null = null

export function findPerpMarket(symbol: string): Market | undefined {
  if (!perpMarketBySymbol) {
    const index: Record<string, Market> = {}
    perpMarkets.forEach(function (market) {
      index[market.sym] = market
    })
    perpMarketBySymbol = index
  }
  return perpMarketBySymbol[symbol]
}
