import type { KitPageOptions } from './catalog'
import { buildKitOrderBookRows, renderKitCandleChart, renderKitSparkline } from './charts'
import { kitIconPaths, renderKitChange, renderKitIcon, renderKitLogo } from './markup'
import { kitSampleMarkets, kitSamplePredictions, kitSampleTraders } from './sampleData'
import type { KitSamplePrediction, KitSampleTrader } from './sampleData'
import { formatFixed } from '../formatting'
export function renderKitOrderBook(depth: number): string {
  const rows = buildKitOrderBookRows(depth, 67412.5, 1)
  return (
    '<div class="kt-p kt-ob"><div class="kt-h"><span class="kt-tabs in"><span class="on">Order Book</span><span>Trades</span></span><span class="kt-mini">0.1' +
    renderKitIcon(kitIconPaths.chev, 12) +
    '</span></div><div class="kt-oh"><span>Price (USD)</span><span>Size (BTC)</span><span>Total</span></div><div class="kt-obl a">' +
    rows.a +
    '</div><div class="kt-mid"><b class="kt-up">67,412.5</b><span class="kt-dim">Spread 0.02%</span></div><div class="kt-obl">' +
    rows.b +
    '</div></div>'
  )
}
export function renderKitSizeSlider(percent: number): string {
  return (
    '<div class="kt-sl"><i><em style="width:' +
    percent +
    '%"></em><u style="left:' +
    percent +
    '%"></u></i><span><s>0%</s><s>25%</s><s>50%</s><s>75%</s><s>100%</s></span></div>'
  )
}
export function renderKitOrderTicket(product: string): string {
  const isPerps = product !== 'spot'
  return (
    '<div class="kt-p kt-tk">' +
    (isPerps
      ? '<div class="kt-mg"><span class="kt-mini">Cross' +
        renderKitIcon(kitIconPaths.chev, 12) +
        '</span><span class="kt-mini">10x' +
        renderKitIcon(kitIconPaths.chev, 12) +
        '</span></div>'
      : '') +
    '<div class="kt-sg"><span class="on">' +
    (isPerps ? 'Long' : 'Buy') +
    '</span><span>' +
    (isPerps ? 'Short' : 'Sell') +
    '</span></div><div class="kt-tabs"><span class="on">Limit</span><span>Market</span><span>Stop</span></div><div class="kt-sum"><span>Available</span><b>12,480.00 USDC</b></div><div class="kt-f"><small>Price</small><b>67,412.5 <em>USD</em></b></div><div class="kt-f"><small>Size</small><b>0.250 <em>BTC</em></b></div>' +
    renderKitSizeSlider(40) +
    (isPerps ? '<div class="kt-ck"><span><i></i>Reduce only</span><span><i></i>TP / SL</span></div>' : '') +
    '<div class="kt-sums"><div class="kt-sum"><span>Order value</span><b>16,853.13 USD</b></div>' +
    (isPerps
      ? '<div class="kt-sum"><span>Margin</span><b>1,685.31 USD</b></div><div class="kt-sum"><span>Est. liquidation</span><b>61,020.4</b></div>'
      : '') +
    '<div class="kt-sum"><span>Fee</span><b>5.90 USD</b></div></div><div class="kt-btn kt-buy">' +
    (isPerps ? 'Long BTC' : 'Buy BTC') +
    '</div><div class="kt-acct"><b>Account</b><div class="kt-sum"><span>Equity</span><b>37,872.00 USD</b></div><div class="kt-sum"><span>' +
    (isPerps ? 'Unrealized PnL' : 'In orders') +
    '</span><b' +
    (isPerps ? ' class="kt-up">+389.73' : '>500.00') +
    ' USD</b></div>' +
    (isPerps ? '<div class="kt-sum"><span>Margin ratio</span><b>18.0%</b></div><i><em></em></i>' : '') +
    '</div></div>'
  )
}
export function renderKitLiteTicket(product: string): string {
  const isPerps = product !== 'spot'
  return (
    '<div class="kt-p kt-lt2"><div class="kt-sg"><span class="on">' +
    (isPerps ? 'Up' : 'Buy') +
    '</span><span>' +
    (isPerps ? 'Down' : 'Sell') +
    '</span></div><div class="kt-amt"><small>Amount</small><b><em>$</em>500</b><small>You get about 0.00742 BTC</small></div><div class="kt-q4"><span>$50</span><span class="on">$500</span><span>$1,000</span><span>Max</span></div>' +
    (isPerps
      ? '<div class="kt-q4 lev"><span>1x</span><span>2x</span><span class="on">5x</span><span>10x</span></div>'
      : '') +
    '<div class="kt-sums"><div class="kt-sum"><span>Pay with</span><b class="kt-as">' +
    renderKitLogo('usdc', 'xs') +
    '12,480.00 USDC</b></div>' +
    (isPerps ? '<div class="kt-sum"><span>Closes automatically at</span><b>54,150.0</b></div>' : '') +
    '<div class="kt-sum"><span>Fee</span><b>0.18 USD</b></div></div><div class="kt-btn kt-buy">' +
    (isPerps ? 'Go Up on BTC' : 'Buy BTC') +
    '</div></div>'
  )
}
export function renderKitChartHeader(product: string, compact?: boolean): string {
  const isPerps = product !== 'spot'
  const stats: [label: string, valueHtml: string][] = isPerps
    ? [
        ['Mark', '67,414.2'],
        ['Funding / Countdown', '<i class="kt-up">0.0100%</i> 03:12:44'],
        ['24h Volume', '1.84B'],
        ['Open Interest', '912.4M'],
      ]
    : [
        ['24h High', '68,104.0'],
        ['24h Low', '65,870.5'],
        ['24h Volume', '412.6M'],
        ['Market Cap', '1.33T'],
      ]
  return (
    '<div class="kt-chh"><span class="kt-pair">' +
    renderKitLogo('btc') +
    '<b>' +
    (isPerps ? 'BTC-PERP' : 'BTC / USDC') +
    '</b>' +
    (compact ? '' : renderKitIcon(kitIconPaths.chev, 14)) +
    '</span><span class="kt-px"><b>67,412.5</b>' +
    renderKitChange(1.84) +
    '</span>' +
    (compact
      ? ''
      : stats
          .map(function (stat) {
            return '<span class="kt-st"><small>' + stat[0] + '</small><b>' + stat[1] + '</b></span>'
          })
          .join('')) +
    '</div>'
  )
}
export function renderKitPriceChart(product: string, candleCount?: number): string {
  return (
    '<div class="kt-p kt-ch">' +
    renderKitChartHeader(product) +
    '<div class="kt-tf"><span>5m</span><span>15m</span><span class="on">1h</span><span>4h</span><span>1D</span><span>1W</span><em></em><span class="ic">' +
    renderKitIcon('M4 19V9M9 19V5M14 19v-7M19 19V8', 14) +
    '</span><span class="ic">Indicators</span></div><div class="kt-cv">' +
    renderKitCandleChart(23, candleCount || 60, 67412.5, 1) +
    '</div></div>'
  )
}
export function renderKitPositions(product: string): string {
  if (product === 'spot') {
    const balances: [symbol: string, total: string, available: string, valueUsd: number, pnlPercent: number][] = [
      ['BTC', '0.2500', '0.2500', 16853.13, 4.2],
      ['SOL', '31.00', '31.00', 5214.82, 11.6],
      ['USDC', '12,480.00', '11,980.00', 12480, 0],
    ]
    return (
      '<div class="kt-p kt-pos"><div class="kt-h"><span class="kt-tabs in"><span class="on">Balances</span><span>Open Orders <em>2</em></span><span>History</span></span></div><div class="kt-tr kt-th kt-c5"><span>Asset</span><span>Total</span><span>Available</span><span>Value (USD)</span><span>PnL</span></div>' +
      balances
        .map(function (balance) {
          return (
            '<div class="kt-tr kt-c5"><span class="kt-as">' +
            renderKitLogo(balance[0]) +
            '<b>' +
            balance[0] +
            '</b></span><span>' +
            balance[1] +
            '</span><span>' +
            balance[2] +
            '</span><span>' +
            formatFixed(balance[3]) +
            '</span>' +
            (balance[4] ? renderKitChange(balance[4]) : '<span class="kt-dim">0.00%</span>') +
            '</div>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  const positions: [
    symbol: string,
    side: string,
    leverage: string,
    size: string,
    entry: string,
    mark: string,
    liquidation: string,
    pnlUsd: number,
  ][] = [
    ['BTC', 'Long', '10x', '0.250', '66,180.0', '67,412.5', '61,020.4', 308.13],
    ['NVDA', 'Long', '5x', '40', '128.40', '131.60', '104.10', 128],
    ['ETH', 'Short', '8x', '2.00', '3,498.2', '3,521.4', '3,902.6', -46.4],
  ]
  return (
    '<div class="kt-p kt-pos"><div class="kt-h"><span class="kt-tabs in"><span class="on">Positions <em>3</em></span><span>Open Orders <em>2</em></span><span>History</span></span></div><div class="kt-tr kt-th kt-c7"><span>Market</span><span>Size</span><span>Entry</span><span>Mark</span><span>Liq.</span><span>PnL (USD)</span><span></span></div>' +
    positions
      .map(function (position) {
        return (
          '<div class="kt-tr kt-c7"><span class="kt-as">' +
          renderKitLogo(position[0]) +
          '<b>' +
          position[0] +
          '</b><em class="kt-tag ' +
          (position[1] === 'Long' ? 'u' : 'd') +
          '">' +
          position[1] +
          ' ' +
          position[2] +
          '</em></span><span>' +
          position[3] +
          '</span><span>' +
          position[4] +
          '</span><span>' +
          position[5] +
          '</span><span class="kt-dim">' +
          position[6] +
          '</span><span class="' +
          (position[7] >= 0 ? 'kt-up' : 'kt-dn') +
          '">' +
          (position[7] >= 0 ? '+' : '') +
          formatFixed(position[7]) +
          '</span><span><span class="kt-mini">Close</span></span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}
export function renderKitMarketList(rowCount: number): string {
  return (
    '<div class="kt-p kt-mk"><div class="kt-h"><span>Markets</span>' +
    renderKitIcon(kitIconPaths.search, 15) +
    '</div><div class="kt-chips"><span class="kt-chip on">All</span><span class="kt-chip">Perps</span><span class="kt-chip">Spot</span></div>' +
    kitSampleMarkets
      .slice(0, rowCount)
      .map(function (market, index) {
        return (
          '<div class="kt-mr' +
          (index ? '' : ' on') +
          '"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<b>' +
          market[0] +
          '</b></span><span>' +
          formatFixed(market[2], market[4]) +
          '</span>' +
          renderKitChange(market[3]) +
          '</div>'
        )
      })
      .join('') +
    '</div>'
  )
}
export function renderKitSwap(): string {
  return (
    '<div class="kt-sw"><div class="kt-swb"><small>You pay</small><div><b>0.05</b><span class="kt-tok">' +
    renderKitLogo('btc') +
    'BTC' +
    renderKitIcon(kitIconPaths.chev, 12) +
    '</span></div><small>$3,370.63</small></div><span class="kt-flip">' +
    renderKitIcon(kitIconPaths.down, 15) +
    '</span><div class="kt-swb"><small>You receive</small><div><b>86.92</b><span class="kt-tok">' +
    renderKitLogo('hype') +
    'HYPE' +
    renderKitIcon(kitIconPaths.chev, 12) +
    '</span></div><small>$3,367.28</small></div><div class="kt-sums"><div class="kt-sum"><span>Rate</span><b>1 BTC = 1,738.4 HYPE</b></div><div class="kt-sum"><span>Route</span><b>Best price, 2 hops</b></div><div class="kt-sum"><span>Fee</span><b>3.35 USD</b></div></div><div class="kt-btn">Swap</div></div>'
  )
}
export function renderKitTraderCard(trader: KitSampleTrader, index: number): string {
  return (
    '<div class="kt-p kt-ld"><div class="kt-ldh"><i class="kt-av">' +
    trader[0].charAt(0).toUpperCase() +
    '</i><span><b>' +
    trader[0] +
    '</b><small>' +
    trader[2] +
    ' copiers</small></span><em class="kt-tag">' +
    trader[5] +
    '</em></div><div class="kt-ldr"><span><small>30d Return</small><b class="kt-up">+' +
    trader[1].toFixed(1) +
    '%</b></span>' +
    renderKitSparkline(31 + index * 7, true) +
    '</div><div class="kt-ldm"><span><small>Max Drawdown</small><b>' +
    trader[3].toFixed(1) +
    '%</b></span><span><small>Win Rate</small><b>' +
    trader[4] +
    '%</b></span></div><div class="kt-btn ghost">Copy</div></div>'
  )
}
export function renderKitPredictionCard(prediction: KitSamplePrediction, index: number, featured?: boolean): string {
  return (
    '<div class="kt-p kt-ev' +
    (featured ? ' big' : '') +
    (index === 0 && !featured ? ' on' : '') +
    '"><div class="kt-evh"><em class="kt-tag">' +
    prediction[1] +
    '</em><small>Ends ' +
    prediction[4] +
    '</small></div><b class="kt-evq">' +
    prediction[0] +
    '</b><div class="kt-evp"><b>' +
    prediction[2] +
    '%</b><small>chance</small><span class="' +
    (prediction[5] >= 0 ? 'kt-up' : 'kt-dn') +
    '">' +
    (prediction[5] >= 0 ? '+' : '') +
    prediction[5] +
    ' pts</span></div><i class="kt-bar"><em style="width:' +
    prediction[2] +
    '%"></em></i><div class="kt-yn"><span class="y">Yes ' +
    prediction[2] +
    '¢</span><span class="n">No ' +
    (100 - prediction[2]) +
    '¢</span></div><small class="kt-evv">' +
    prediction[3] +
    ' USD volume</small></div>'
  )
}
export function renderKitPredictionTicket(): string {
  return '<div class="kt-p kt-tk kt-evt"><div class="kt-sg yn"><span class="on">Yes 62¢</span><span>No 38¢</span></div><div class="kt-tabs"><span class="on">Market</span><span>Limit</span></div><div class="kt-sum"><span>Available</span><b>12,480.00 USDC</b></div><div class="kt-f"><small>Amount</small><b>250.00 <em>USD</em></b></div><div class="kt-q4"><span>$50</span><span class="on">$250</span><span>$1,000</span><span>Max</span></div><div class="kt-sums"><div class="kt-sum"><span>Shares</span><b>403.2</b></div><div class="kt-sum"><span>Average price</span><b>62¢</b></div><div class="kt-sum"><span>Pays out if Yes</span><b class="kt-up">403.20 USD</b></div></div><div class="kt-btn kt-buy">Buy Yes</div><div class="kt-rules"><b>Rules</b>Resolves Yes if the target range is lowered at the March meeting. Each Yes share then pays 1 USD. Otherwise it pays nothing.</div></div>'
}
export function renderKitBlock(options: KitPageOptions): string {
  const view = options.v
  const product = options.p
  return view === 'b-book'
    ? renderKitOrderBook(7)
    : view === 'b-ticket'
      ? renderKitOrderTicket(product)
      : view === 'b-lite'
        ? renderKitLiteTicket(product)
        : view === 'b-event'
          ? renderKitPredictionCard(kitSamplePredictions[0], 9, true)
          : view === 'b-chart'
            ? renderKitPriceChart(product, 60)
            : view === 'b-pos'
              ? renderKitPositions(product)
              : view === 'b-leader'
                ? renderKitTraderCard(kitSampleTraders[0], 0)
                : renderKitSwap()
}
