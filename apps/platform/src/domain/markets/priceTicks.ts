import { findMarketForSymbol, type ActiveCatalog } from '../trading/activeCatalog'
import { driftMarketPrices, openingMarketPrices } from './catalog'

let pricesBeforeLastTick = openingMarketPrices

/** Drifts every market to its price at `now`, remembering the prices it moved from. */
export function advanceMarketPrices(now: number): void {
  pricesBeforeLastTick = driftMarketPrices(now)
}

export function priceBeforeLastTick(symbol: string): number | undefined {
  return pricesBeforeLastTick[symbol]
}

/**
 * `fl-up-a` / `fl-dn-b` style class when the price moved on the last tick, else `''`. The `-a`/`-b` suffix alternates
 * with `tick` so the CSS flash animation restarts on consecutive moves.
 */
export function priceFlashClass(catalog: ActiveCatalog, symbol: string, tick: number | undefined): string {
  const previousPrice = pricesBeforeLastTick[symbol]
  const market = findMarketForSymbol(catalog, symbol)
  if (!previousPrice || !market || previousPrice === market.price) return ''
  return (market.price > previousPrice ? 'fl-up' : 'fl-dn') + ((tick || 0) % 2 ? '-a' : '-b')
}
