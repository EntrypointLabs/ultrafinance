import { useState } from 'react'
import type { VenueId } from '../../content/venues'
import { useInterval } from '../../hooks/useInterval'
import { classNames } from '../../lib/classNames'
import { VenueLogo } from '../common/Sprite'
import { PanelHeader } from './PanelHeader'

const AAPL_QUOTES: Array<{ venue: VenueId; name: string; price: number }> = [
  { venue: 'variational', name: 'Variational', price: 231.04 },
  { venue: 'hyperliquid', name: 'Hyperliquid', price: 231.06 },
  { venue: 'okx', name: 'OKX', price: 231.07 },
  { venue: 'binance', name: 'Binance', price: 231.09 },
  { venue: 'lighter', name: 'Lighter', price: 231.08 },
  { venue: 'dydx', name: 'dYdX', price: 231.11 },
]
const REQUOTE_MS = 2600
const MAX_REQUOTE_DRIFT = 0.04
const NO_PINNED_VENUE = -1

interface RoutingState {
  prices: number[]
  pinnedIndex: number
  renderVersion: number
}

function bestVenueIndex({ prices, pinnedIndex }: RoutingState) {
  return pinnedIndex >= 0 ? pinnedIndex : prices.indexOf(Math.min(...prices))
}

function venuesByPrice(prices: number[], bestIndex: number) {
  return prices
    .map((_, index) => index)
    .sort((a, b) => (a === bestIndex ? -1 : b === bestIndex ? 1 : prices[a] - prices[b]))
}

function basisPointsAbove(price: number, bestPrice: number) {
  return '+' + (((price - bestPrice) / bestPrice) * 1e4).toFixed(1) + ' bps'
}

export function BestPricePanel() {
  const [routing, setRouting] = useState<RoutingState>({
    prices: AAPL_QUOTES.map((quote) => quote.price),
    pinnedIndex: NO_PINNED_VENUE,
    renderVersion: 0,
  })

  useInterval(() => {
    if (document.hidden) return
    const drifts = AAPL_QUOTES.map(() => (Math.random() - 0.5) * MAX_REQUOTE_DRIFT)
    setRouting((current) => ({
      prices: current.prices.map((price, index) => Math.round((price + drifts[index]) * 100) / 100),
      pinnedIndex: NO_PINNED_VENUE,
      renderVersion: current.renderVersion + 1,
    }))
  }, REQUOTE_MS)

  function pinVenue(venueIndex: number) {
    setRouting((current) => ({ ...current, pinnedIndex: venueIndex, renderVersion: current.renderVersion + 1 }))
  }

  const bestIndex = bestVenueIndex(routing)
  const bestPrice = routing.prices[bestIndex]

  return (
    <div className="panel">
      <PanelHeader title="Buy 20 AAPL">
        <span className="tag">Best price</span>
      </PanelHeader>
      <div id="routes">
        {venuesByPrice(routing.prices, bestIndex).map((venueIndex) => (
          // Rows are rebuilt on every requote so the best-price highlight swaps instantly instead of fading.
          <div
            key={`${routing.renderVersion}-${venueIndex}`}
            className={classNames('rw', venueIndex === bestIndex && 'on')}
            data-i={venueIndex}
            onClick={() => pinVenue(venueIndex)}
          >
            <VenueLogo venue={AAPL_QUOTES[venueIndex].venue} />
            {AAPL_QUOTES[venueIndex].name}
            <span className="px">{routing.prices[venueIndex].toFixed(2)}</span>
            <em>{venueIndex === bestIndex ? 'Best' : basisPointsAbove(routing.prices[venueIndex], bestPrice)}</em>
          </div>
        ))}
      </div>
    </div>
  )
}
