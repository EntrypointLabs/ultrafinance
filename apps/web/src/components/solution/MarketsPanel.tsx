import { useRef, useState } from 'react'
import { INITIAL_MARKETS, type Market } from '../../content/markets'
import { useInterval } from '../../hooks/useInterval'
import { useIsInView } from '../../hooks/useIsInView'
import { useVisibleTabInterval } from '../../hooks/useVisibleTabInterval'
import { classNames } from '../../lib/classNames'
import { formatMarketPrice, formatSignedPercent } from '../../lib/formatting'
import { PanelHeader, SegmentedToggle } from './PanelHeader'

const SPOT_PERPS_SWITCH_MS = 4200
const PRICE_TICK_MS = 700
const MAX_TICK_MOVE_RATIO = 0.0012
const UPWARD_BIAS = 0.48
const MIN_PRICE = 0.0001

interface PriceFlash {
  direction: 'up' | 'dn'
  serial: number
}

interface QuotedMarket extends Market {
  flash?: PriceFlash
}

interface PriceMove {
  marketIndex: number
  randomFactor: number
  serial: number
}

function applyPriceMove(markets: QuotedMarket[], { marketIndex, randomFactor, serial }: PriceMove): QuotedMarket[] {
  return markets.map((market, index) => {
    if (index !== marketIndex) return market
    const priceMove = (randomFactor - UPWARD_BIAS) * market.price * MAX_TICK_MOVE_RATIO
    const price = Math.max(MIN_PRICE, market.price + priceMove)
    return {
      ...market,
      price,
      changePercent: +(market.changePercent + (priceMove / price) * 100).toFixed(2),
      flash: { direction: priceMove >= 0 ? 'up' : 'dn', serial },
    }
  })
}

function MarketRow({ market, index }: { market: QuotedMarket; index: number }) {
  return (
    <div className="rw mk" data-k={index} style={{ cursor: 'default' }}>
      <svg className="alogo">
        <use href={`#${market.sprite}`} />
      </svg>
      <span>
        <b style={{ fontWeight: 500, color: 'var(--text)' }}>
          {market.symbol}
          <span className="perp">-PERP</span>
        </b>
        <small style={{ display: 'block', fontSize: 12, color: 'var(--text-3)' }}>
          {market.assetClass}
          <span className="lev">·&nbsp;{market.maxLeverage}x</span>
        </small>
      </span>
      <span key={market.flash?.serial} className={classNames('px', market.flash?.direction)}>
        {formatMarketPrice(market.price)}
      </span>
      <em className="ch" style={{ color: market.changePercent < 0 ? 'var(--down)' : 'var(--up)' }}>
        {formatSignedPercent(market.changePercent)}
      </em>
    </div>
  )
}

export function MarketsPanel() {
  const tickerRef = useRef<HTMLDivElement>(null)
  const isInView = useIsInView(tickerRef, 0.2)
  const [isPerps, setIsPerps] = useState(false)
  const [autoSwitchCycle, setAutoSwitchCycle] = useState(0)
  const [markets, setMarkets] = useState<QuotedMarket[]>(INITIAL_MARKETS)
  const tickSerial = useRef(0)

  useInterval(() => setIsPerps((current) => !current), SPOT_PERPS_SWITCH_MS, isInView, autoSwitchCycle)
  useVisibleTabInterval(() => {
    const move = {
      marketIndex: Math.floor(Math.random() * INITIAL_MARKETS.length),
      randomFactor: Math.random(),
      serial: ++tickSerial.current,
    }
    setMarkets((current) => applyPriceMove(current, move))
  }, PRICE_TICK_MS, isInView)

  function selectMarketKind(index: number) {
    setIsPerps(index === 1)
    setAutoSwitchCycle((cycle) => cycle + 1)
  }

  const rows = markets.map((market, index) => <MarketRow key={market.symbol} market={market} index={index} />)

  return (
    <div className="panel">
      <PanelHeader title="Markets">
        <SegmentedToggle id="mkind" options={['Spot', 'Perps']} selectedIndex={isPerps ? 1 : 0} onSelect={selectMarketKind} />
      </PanelHeader>
      <div ref={tickerRef} id="mkts" className={classNames(isPerps && 'perps', isInView && 'play')}>
        <div className="mq">
          {rows}
          {rows}
        </div>
      </div>
    </div>
  )
}
