export interface Market {
  sprite: string
  symbol: string
  assetClass: string
  price: number
  changePercent: number
  maxLeverage: number
}

export const INITIAL_MARKETS: Market[] = [
  { sprite: 'a-btc', symbol: 'BTC', assetClass: 'Crypto', price: 86412.5, changePercent: 2.14, maxLeverage: 50 },
  { sprite: 'a-stock', symbol: 'AAPL', assetClass: 'Stock', price: 231.06, changePercent: 0.82, maxLeverage: 10 },
  { sprite: 'a-eth', symbol: 'ETH', assetClass: 'Crypto', price: 4218.4, changePercent: 1.32, maxLeverage: 50 },
  { sprite: 'a-index', symbol: 'US500', assetClass: 'Index', price: 6412.2, changePercent: 0.41, maxLeverage: 20 },
  { sprite: 'a-nvda', symbol: 'NVDA', assetClass: 'Stock', price: 182.44, changePercent: 1.95, maxLeverage: 10 },
  { sprite: 'a-gold', symbol: 'Gold', assetClass: 'Commodity', price: 2684.3, changePercent: 0.36, maxLeverage: 20 },
  { sprite: 'a-sol', symbol: 'SOL', assetClass: 'Crypto', price: 236.81, changePercent: 2.85, maxLeverage: 50 },
  { sprite: 'a-tsla', symbol: 'TSLA', assetClass: 'Stock', price: 412.7, changePercent: -2.03, maxLeverage: 10 },
  { sprite: 'a-us100', symbol: 'US100', assetClass: 'Index', price: 21840.5, changePercent: 0.78, maxLeverage: 20 },
  { sprite: 'a-wti', symbol: 'WTI', assetClass: 'Commodity', price: 71.42, changePercent: -1.21, maxLeverage: 20 },
  { sprite: 'a-fx', symbol: 'EUR/USD', assetClass: 'Forex', price: 1.0842, changePercent: 0.14, maxLeverage: 25 },
]
