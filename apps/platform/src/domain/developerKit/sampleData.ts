export type KitSampleMarket = [
  symbol: string,
  name: string,
  price: number,
  changePercent: number,
  fractionDigits: number,
  category: string,
]
export type KitSampleTrader = [
  handle: string,
  returnPercent: number,
  copiers: number,
  maxDrawdownPercent: number,
  winRatePercent: number,
  focus: string,
]
export type KitSamplePrediction = [
  question: string,
  category: string,
  chancePercent: number,
  volume: string,
  endsOn: string,
  changePoints: number,
]

export const kitSampleMarkets: KitSampleMarket[] = [
  ['BTC', 'Bitcoin', 67412.5, 1.84, 1, 'Crypto'],
  ['ETH', 'Ethereum', 3521.4, -0.62, 1, 'Crypto'],
  ['SOL', 'Solana', 168.22, 3.41, 2, 'Crypto'],
  ['HYPE', 'Hyperliquid', 38.74, 5.12, 2, 'Crypto'],
  ['NVDA', 'Nvidia', 131.6, 0.94, 2, 'Stock'],
  ['TSLA', 'Tesla', 248.9, -1.37, 2, 'Stock'],
  ['AAPL', 'Apple', 226.4, 0.31, 2, 'Stock'],
  ['XAU', 'Gold', 2648.1, 0.12, 1, 'Commodity'],
  ['SUI', 'Sui', 3.82, -2.2, 3, 'Crypto'],
  ['XRP', 'XRP', 2.31, 0.8, 3, 'Crypto'],
  ['DOGE', 'Dogecoin', 0.1642, 2.9, 4, 'Crypto'],
  ['US500', 'S&P 500', 5912.4, 0.42, 1, 'Index'],
]
export const kitSampleTraders: KitSampleTrader[] = [
  ['northwind', 42.8, 318, 6.2, 64, 'Perps'],
  ['delta.nine', 31.4, 204, 9.8, 58, 'Perps'],
  ['ayo.fx', 27.9, 451, 4.1, 71, 'Spot'],
  ['lumen', 19.6, 127, 3.4, 67, 'Predictions'],
  ['saito', 16.2, 96, 7.7, 55, 'Perps'],
  ['quietcarry', 12.8, 388, 2.2, 74, 'Spot'],
]
export const kitSamplePredictions: KitSamplePrediction[] = [
  ['Fed cuts rates at the March meeting?', 'Macro', 62, '4.2M', 'Mar 19', 4],
  ['BTC above $100,000 by June 30?', 'Crypto', 38, '9.8M', 'Jun 30', -2],
  ['NVDA closes above $150 this quarter?', 'Stocks', 44, '1.6M', 'Mar 31', 6],
  ['US CPI below 3.0% in February?', 'Macro', 71, '2.9M', 'Mar 12', 1],
  ['Gold trades above $3,000 before July?', 'Commodities', 27, '860K', 'Jun 30', -3],
  ['ETH flips SOL in weekly DEX volume?', 'Crypto', 55, '1.1M', 'Sun', 9],
]
