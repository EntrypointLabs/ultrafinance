import type { NetworkName } from './sprites'

export interface NetworkBalance {
  network: NetworkName
  balance: string
  sharePercent: number
}

export const TREASURY_NETWORK_BALANCES: NetworkBalance[] = [
  { network: 'Arbitrum', balance: '18,400', sharePercent: 36.8 },
  { network: 'Hyperliquid L1', balance: '12,500', sharePercent: 25 },
  { network: 'Base', balance: '8,200', sharePercent: 16.4 },
  { network: 'Solana', balance: '6,100', sharePercent: 12.2 },
  { network: 'Ethereum', balance: '4,800', sharePercent: 9.6 },
]
