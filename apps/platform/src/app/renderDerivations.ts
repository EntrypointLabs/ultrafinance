import type { Market } from '../domain/markets/catalog'
import { selectActiveCatalog, type ActiveCatalog } from '../domain/trading/activeCatalog'
import { createMarketStatsCache, type MarketStats } from '../domain/trading/marketStats'
import {
  measurePropAccount,
  summarizeLiveAccount,
  type LiveAccountSummary,
  type PropAccountMetrics,
} from '../domain/trading/portfolioSummary'
import { buildTradingContext, type TradingContext } from '../domain/trading/tradingContext'
import type { PlatformState } from './platformState'

/** Derivations shared by many screens, computed at most once per render of the app root and only when asked for. */
export interface RenderDerivations {
  catalog(): ActiveCatalog
  tradingContext(): TradingContext
  liveAccount(): LiveAccountSummary
  propAccount(): PropAccountMetrics
  marketStats(market: Market): MarketStats
}

function once<Value>(compute: () => Value): () => Value {
  let computed = false
  let value: Value
  return () => {
    if (!computed) {
      value = compute()
      computed = true
    }
    return value
  }
}

export function createRenderDerivations(normalizedState: PlatformState): RenderDerivations {
  const catalog = once(() => selectActiveCatalog(normalizedState.mode))
  const tradingContext = once(() => buildTradingContext(normalizedState, catalog()))
  let marketStatsCache: ((market: Market) => MarketStats) | null = null
  return {
    catalog,
    tradingContext,
    liveAccount: once(() => summarizeLiveAccount(normalizedState, tradingContext().market)),
    propAccount: once(() => measurePropAccount(normalizedState)),
    marketStats(market) {
      if (!marketStatsCache) marketStatsCache = createMarketStatsCache(catalog())
      return marketStatsCache(market)
    },
  }
}
