export type TradeSide = 'long' | 'short'

export interface Position {
  id: string
  sym: string
  venue: string
  side: TradeSide
  lev: number
  qty: number
  entry: number
}

export interface OpenOrder {
  id: string
  sym: string
  venue: string
  side: TradeSide
  type: string
  price: number
  qty: number
  /** Filled share in percent. */
  filled: number
  placed: string
}

export interface TradeHistoryEntry {
  time: string
  sym: string
  venue: string
  action: string
  side: TradeSide
  price: number
  qty: number
  fee: number
  /** Realised PnL; null for trades that opened a position. */
  pnl: number | null
}

export interface SpotHolding {
  sym: string
  qty: number
  /** Average entry price. */
  avg: number
}
