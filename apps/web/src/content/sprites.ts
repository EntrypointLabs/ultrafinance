export const NETWORK_SPRITES = {
  Arbitrum: 'n-arb',
  Base: 'n-base',
  Solana: 'n-sol',
  Ethereum: 'a-eth',
  'Hyperliquid L1': 'v-hyperliquid',
} as const

export type NetworkName = keyof typeof NETWORK_SPRITES

export const ASSET_SPRITES = {
  AAPL: 'a-stock',
  BTC: 'a-btc',
  US500: 'a-index',
  GOLD: 'a-gold',
  'EUR/USD': 'a-fx',
  ETH: 'a-eth',
  SOL: 'a-sol',
} as const

export type AssetSymbol = keyof typeof ASSET_SPRITES
