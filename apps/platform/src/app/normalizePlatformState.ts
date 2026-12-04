import { findCatalogMarket, selectActiveCatalog } from '../domain/trading/activeCatalog'
import type { PlatformState } from './platformState'

export const mobileViewportBreakpoint = 768

export interface Viewport {
  width: number
  height: number
  isMobile: boolean
}

export function readViewport(state: Pick<PlatformState, 'vw' | 'vh'>): Viewport {
  const width = state.vw || (typeof window < 'u' ? window.innerWidth : 1440)
  const height = state.vh || (typeof window < 'u' ? window.innerHeight : 900)
  return { width, height, isMobile: width < mobileViewportBreakpoint }
}

function withOverrides<State extends PlatformState>(state: State, overrides: Partial<PlatformState>): State {
  return Object.assign({}, state, overrides)
}

/**
 * The state as screens should read it: screens and tabs that do not exist for the current viewport or product
 * fall back to their nearest equivalent, and a symbol missing from the active catalog falls back to ETH (or the
 * first listed market). Returns the input object untouched when nothing needs adjusting.
 */
export function normalizePlatformState<State extends PlatformState>(state: State, viewportWidth: number): State {
  const isMobile = viewportWidth < mobileViewportBreakpoint
  let normalized = state
  if (!isMobile && normalized.screen === 'home') normalized = withOverrides(normalized, { screen: 'detail' })
  if (normalized.screen === 'prop' || normalized.screen === 'liquidity')
    normalized = withOverrides(normalized, {
      screen: isMobile ? 'home' : 'detail',
    })
  if (normalized.screen === 'developers' && isMobile) normalized = withOverrides(normalized, { screen: 'profile' })

  const catalog = selectActiveCatalog(normalized.mode)
  const isSpot = catalog.isSpot
  if (!findCatalogMarket(catalog, normalized.sym)) {
    const fallbackMarket = findCatalogMarket(catalog, 'ETH') || catalog.markets[0]
    normalized = withOverrides(normalized, { sym: fallbackMarket.sym })
  }
  const watchedSymbol = normalized.watchOpen
  if (watchedSymbol && !catalog.markets.some((market) => market.sym === watchedSymbol))
    normalized = withOverrides(normalized, { watchOpen: null })
  if (isSpot && (normalized.ptab === 'positions' || normalized.ptab === 'funding'))
    normalized = withOverrides(normalized, { ptab: 'holdings' })
  if (!isSpot && normalized.ptab === 'holdings') normalized = withOverrides(normalized, { ptab: 'positions' })
  if (isSpot && normalized.hmView === 'positions') normalized = withOverrides(normalized, { hmView: 'holdings' })
  if (!isSpot && normalized.hmView === 'holdings') normalized = withOverrides(normalized, { hmView: 'positions' })
  if (isSpot && normalized.wview === 'funding') normalized = withOverrides(normalized, { wview: 'markets' })
  return normalized
}
