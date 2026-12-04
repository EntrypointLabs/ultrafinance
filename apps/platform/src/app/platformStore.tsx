import { createContext, useCallback, useContext, type ReactNode } from 'react'
import type { Market } from '../domain/markets/catalog'
import type { ActiveCatalog } from '../domain/trading/activeCatalog'
import type { MarketStats } from '../domain/trading/marketStats'
import type { LiveAccountSummary, PropAccountMetrics } from '../domain/trading/portfolioSummary'
import type { TradingContext } from '../domain/trading/tradingContext'
import { showToast } from './actions/toast'
import { normalizePlatformState, readViewport, type Viewport } from './normalizePlatformState'
import type { PlatformControllerInstance } from './platformController'
import type { PlatformState, SetPlatformState } from './platformState'
import { createRenderDerivations, type RenderDerivations } from './renderDerivations'

interface PlatformStoreSnapshot {
  controller: PlatformControllerInstance
  state: PlatformState
  viewport: Viewport
  derivations: RenderDerivations
}

const PlatformStoreContext = createContext<PlatformStoreSnapshot | null>(null)

/**
 * Publishes the controller's state to the tree. The app root re-renders on every state change, so a fresh snapshot
 * reaches every consumer in the same synchronous pass as the rest of the tree.
 */
export function PlatformStoreProvider({
  controller,
  children,
}: {
  controller: PlatformControllerInstance
  children: ReactNode
}) {
  const viewport = readViewport(controller.state)
  const state = normalizePlatformState(controller.state, viewport.width)
  const snapshot: PlatformStoreSnapshot = {
    controller,
    state,
    viewport,
    derivations: createRenderDerivations(state),
  }
  return <PlatformStoreContext.Provider value={snapshot}>{children}</PlatformStoreContext.Provider>
}

function usePlatformStoreSnapshot(): PlatformStoreSnapshot {
  const snapshot = useContext(PlatformStoreContext)
  if (!snapshot) throw new Error('Platform store hooks must be used inside <PlatformStoreProvider>.')
  return snapshot
}

/** Normalized state: what every screen should read (see `normalizePlatformState`). */
export function usePlatformState(): PlatformState {
  return usePlatformStoreSnapshot().state
}

export function useSetPlatformState(): SetPlatformState {
  const { controller } = usePlatformStoreSnapshot()
  return useCallback<SetPlatformState>((update) => controller.setState(update), [controller])
}

export function useViewport(): Viewport {
  return usePlatformStoreSnapshot().viewport
}

/** Only for the shared mutable fields typed on `PlatformControllerInstance`; read and write state through the hooks above. */
export function usePlatformController(): PlatformControllerInstance {
  return usePlatformStoreSnapshot().controller
}

export function useShowToast(): (text: string) => void {
  const { controller } = usePlatformStoreSnapshot()
  return useCallback((text: string) => showToast(controller, text), [controller])
}

export function useActiveCatalog(): ActiveCatalog {
  return usePlatformStoreSnapshot().derivations.catalog()
}

export function useTradingContext(): TradingContext {
  return usePlatformStoreSnapshot().derivations.tradingContext()
}

export function useLiveAccountSummary(): LiveAccountSummary {
  return usePlatformStoreSnapshot().derivations.liveAccount()
}

export function usePropAccountMetrics(): PropAccountMetrics {
  return usePlatformStoreSnapshot().derivations.propAccount()
}

/** Stats lookup memoised by symbol for the current render only. */
export function useMarketStats(): (market: Market) => MarketStats {
  return usePlatformStoreSnapshot().derivations.marketStats
}
