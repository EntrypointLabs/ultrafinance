import { monthNames, padTwoDigits } from '../../lib/calendar'
import { createSeededRandom, hashString } from '../../lib/seededRandom'
import { perpMarkets, spotMarkets } from '../markets/catalog'
import { spotVenueById } from '../venues'
import type { TradeHistoryEntry, TradeSide } from './types'

const minuteMs = 6e4
const perpHistoryVenues = ['hyperliquid', 'binance', 'okx', 'lighter', 'dydx', 'variational']
const spotHistorySymbols = ['BTC', 'ETH', 'SOL', 'NVDA', 'XAU', 'SPY', 'EUR', 'HYPE', 'TSLA', 'XRP']

function roundQuantity(quantity: number): number {
  if (quantity >= 100) return Math.round(quantity)
  if (quantity >= 1) return Math.round(quantity * 100) / 100
  return Math.round(quantity * 1e4) / 1e4
}

function formatTradeTime(timestamp: number): string {
  const date = new Date(timestamp)
  return (
    monthNames[date.getUTCMonth()] +
    ' ' +
    date.getUTCDate() +
    ', ' +
    padTwoDigits(date.getUTCHours()) +
    ':' +
    padTwoDigits(date.getUTCMinutes())
  )
}

/**
 * `count` seeded perp fills walking backwards in time from `newestTime`, priced around the current market price.
 * Trades alternate between opening and closing a position per symbol so the history reads plausibly.
 */
export function generatePerpTradeHistory(
  seedKey: string,
  count: number,
  newestTime: number,
  symbols: string[],
): TradeHistoryEntry[] {
  const random = createSeededRandom(hashString(seedKey))
  const trades: TradeHistoryEntry[] = []
  let time = newestTime
  const openSideBySymbol: Record<string, TradeSide | null> = {}
  for (let index = 0; index < count; index++) {
    time -= (25 + Math.floor(random() * 520)) * minuteMs
    const symbol = symbols[Math.floor(random() * symbols.length)]
    const market = perpMarkets.filter(function (candidate) {
      return candidate.sym === symbol
    })[0]
    let venue = perpHistoryVenues[Math.floor(random() * perpHistoryVenues.length)]
    if (market.venues && market.venues.indexOf(venue) < 0) venue = market.venues[0]
    const price = market.price * (1 + (random() - 0.5) * 0.08)
    const notional = 800 + Math.floor(random() * 9e3)
    const quantity = roundQuantity(notional / price)
    const openSide = openSideBySymbol[symbol]
    const closesPosition = openSide && random() < 0.6
    let side: TradeSide
    let action: string
    let pnl: number | null = null
    if (closesPosition) {
      side = openSide === 'long' ? 'short' : 'long'
      action = 'Close ' + openSide
      pnl = Math.round((random() - 0.42) * notional * 0.06 * 100) / 100
      openSideBySymbol[symbol] = null
    } else {
      side = random() < 0.55 ? 'long' : 'short'
      action = 'Open ' + side
      openSideBySymbol[symbol] = side
    }
    trades.push({
      time: formatTradeTime(time),
      sym: symbol,
      venue,
      action,
      side,
      price,
      qty: quantity,
      fee: Math.round(notional * 35e-5 * 100) / 100,
      pnl,
    })
  }
  return trades
}

/** `count` seeded spot buys and sells walking backwards in time from `newestTime`. */
export function generateSpotTradeHistory(seedKey: string, count: number, newestTime: number): TradeHistoryEntry[] {
  const random = createSeededRandom(hashString(seedKey))
  const trades: TradeHistoryEntry[] = []
  let time = newestTime
  for (let index = 0; index < count; index++) {
    time -= (40 + Math.floor(random() * 700)) * minuteMs
    const symbol = spotHistorySymbols[Math.floor(random() * spotHistorySymbols.length)]
    const market = spotMarkets.filter(function (candidate) {
      return candidate.sym === symbol
    })[0]
    const venues = market.venues || []
    const venue = venues[Math.floor(random() * venues.length)]
    const isBuy = random() < 0.62
    const price = market.price * (1 + (random() - 0.5) * 0.07)
    const notional = 150 + Math.floor(random() * 2400)
    const quantity = roundQuantity(notional / price)
    const fee = Math.round(((notional * spotVenueById[venue].fee) / 100) * 100) / 100
    trades.push({
      time: formatTradeTime(time),
      sym: symbol,
      venue,
      action: isBuy ? 'Buy' : 'Sell',
      side: isBuy ? 'long' : 'short',
      price,
      qty: quantity,
      fee,
      pnl: isBuy ? null : Math.round((random() - 0.38) * notional * 0.08 * 100) / 100,
    })
  }
  return trades
}
