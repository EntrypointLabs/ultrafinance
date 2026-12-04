import {
  renderKitChartHeader,
  renderKitLiteTicket,
  renderKitMarketList,
  renderKitOrderBook,
  renderKitOrderTicket,
  renderKitPositions,
  renderKitPredictionCard,
  renderKitPredictionTicket,
  renderKitPriceChart,
  renderKitSwap,
  renderKitTraderCard,
} from './blocks'
import { kitPageNavLabels, kitPages } from './catalog'
import type { KitPageOptions } from './catalog'
import { renderKitCandleChart, renderKitSparkline } from './charts'
import { kitIconPaths, renderKitChange, renderKitIcon, renderKitLogo } from './markup'
import { kitSampleMarkets, kitSamplePredictions, kitSampleTraders } from './sampleData'
import { formatFixed } from '../formatting'
function renderKitDesktopChrome(activePage: string | undefined): string {
  const pages = kitPages
  return (
    '<aside class="kt-rail"><i class="kt-mark"></i>' +
    pages
      .map(function (page) {
        return (
          '<span class="' +
          (page[0] === activePage ? 'on' : '') +
          '">' +
          renderKitIcon(kitIconPaths[page[0]], 19) +
          '</span>'
        )
      })
      .join('') +
    '</aside><header class="kt-top"><span class="kt-br"><i class="kt-mark"></i>Your App</span><nav class="kt-nav">' +
    pages
      .map(function (navPage) {
        return (
          '<span class="' + (navPage[0] === activePage ? 'on' : '') + '">' + kitPageNavLabels[navPage[0]] + '</span>'
        )
      })
      .join('') +
    '</nav><span class="kt-tick">' +
    kitSampleMarkets
      .slice(1, 5)
      .map(function (market) {
        return (
          '<span><b>' +
          market[0] +
          '</b>' +
          formatFixed(market[2], market[4]) +
          ' ' +
          renderKitChange(market[3]) +
          '</span>'
        )
      })
      .join('') +
    '</span><span class="kt-tr2"><span class="kt-srch">' +
    renderKitIcon(kitIconPaths.search, 14) +
    'Search</span><span class="kt-btn sm">Deposit</span><span class="kt-bell">' +
    renderKitIcon(kitIconPaths.bell, 16) +
    '</span><i class="kt-av">K</i></span></header>'
  )
}
function renderDesktopMarkets(isLite: boolean): string {
  return (
    '<div class="kt-p kt-full"><div class="kt-h lg"><span>Markets</span><span class="kt-chips in"><span class="kt-chip on">All</span><span class="kt-chip">Perps</span><span class="kt-chip">Spot</span><span class="kt-chip">Stocks</span><span class="kt-chip">Predictions</span></span></div><div class="kt-tr kt-th kt-m6"><span>Asset</span><span>Price (USD)</span><span>24h Change</span><span class="kt-pro">24h Volume (USD)</span><span>Last 7 Days</span><span></span></div>' +
    kitSampleMarkets
      .map(function (market, index) {
        return (
          '<div class="kt-tr kt-m6"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<b>' +
          market[0] +
          '</b><small>' +
          market[1] +
          '</small></span><span>' +
          formatFixed(market[2], market[4]) +
          '</span>' +
          renderKitChange(market[3]) +
          '<span class="kt-pro">' +
          (1840 / (index + 1)).toFixed(1) +
          'M</span>' +
          renderKitSparkline(5 + index * 3, market[3] >= 0) +
          '<span><span class="kt-mini">' +
          (isLite ? 'Buy' : 'Trade') +
          '</span></span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderDesktopPortfolio(): string {
  return (
    '<div class="kt-p kt-hero"><small>Total Balance (USD)</small><b class="kt-big">37,872.00</b><span class="kt-pill"><i class="kt-up">+482.93 (1.29%)</i> today</span><div class="kt-cv">' +
    renderKitCandleChart(9, 60, 37872, 0, {
      h: 220,
      vol: false,
    }) +
    '</div><div class="kt-tf"><span>1D</span><span class="on">1W</span><span>1M</span><span>3M</span><span>1Y</span><span>All</span></div></div><div class="kt-p kt-side"><div class="kt-h"><span>Allocation</span></div>' +
    [
      ['Perps margin', 41],
      ['Spot', 33],
      ['Predictions', 12],
      ['Cash', 14],
    ]
      .map(function (slice) {
        return (
          '<div class="kt-al"><span>' +
          slice[0] +
          '</span><b>' +
          slice[1] +
          '%</b><i><em style="width:' +
          slice[1] +
          '%"></em></i></div>'
        )
      })
      .join('') +
    '<div class="kt-row2"><span class="kt-btn">Deposit</span><span class="kt-btn ghost">Withdraw</span></div></div><div class="kt-p kt-hold"><div class="kt-h"><span class="kt-tabs in"><span class="on">Holdings</span><span>Positions <em>3</em></span><span>Predictions <em>2</em></span></span></div><div class="kt-tr kt-th kt-m5"><span>Asset</span><span>Price (USD)</span><span>24h Change</span><span>Holdings</span><span>Value (USD)</span></div>' +
    kitSampleMarkets
      .slice(0, 5)
      .map(function (market, index) {
        const holding = [0.25, 2.4, 31, 120, 40][index]
        return (
          '<div class="kt-tr kt-m5"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<b>' +
          market[0] +
          '</b><small>' +
          market[1] +
          '</small></span><span>' +
          formatFixed(market[2], market[4]) +
          '</span>' +
          renderKitChange(market[3]) +
          '<span>' +
          holding +
          '</span><span>' +
          formatFixed(holding * market[2]) +
          '</span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderDesktopSwap(): string {
  return (
    '<div class="kt-swc">' +
    renderKitSwap() +
    '</div><div class="kt-p kt-side"><div class="kt-h"><span>Recent Swaps</span></div>' +
    [
      ['BTC', 'HYPE', '0.05', '86.92'],
      ['USDC', 'SOL', '500', '2.97'],
      ['ETH', 'USDC', '0.8', '2,817.1'],
      ['USDC', 'NVDA', '1,000', '7.59'],
    ]
      .map(function (swap) {
        return (
          '<div class="kt-mr"><span class="kt-as">' +
          renderKitLogo(swap[0]) +
          renderKitLogo(swap[1]) +
          '<b>' +
          swap[0] +
          ' to ' +
          swap[1] +
          '</b></span><span>' +
          swap[2] +
          '</span><span class="kt-dim">' +
          swap[3] +
          '</span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderDesktopCopyTrading(): string {
  return (
    '<div class="kt-cph"><span><b class="kt-ttl">Top Traders</b><small>Follow a trader and their orders are placed from your own account.</small></span><span class="kt-chips in"><span class="kt-chip on">Top return</span><span class="kt-chip">Low drawdown</span><span class="kt-chip">Most copied</span></span></div>' +
    kitSampleTraders.map(renderKitTraderCard).join('')
  )
}

function renderDesktopLitePredictions(): string {
  return (
    '<div class="kt-cph"><span><b class="kt-ttl">Predictions</b><small>Pick a side. Each share pays 1 USD if you are right.</small></span><span class="kt-chips in"><span class="kt-chip on">Trending</span><span class="kt-chip">Macro</span><span class="kt-chip">Crypto</span><span class="kt-chip">Stocks</span></span></div>' +
    kitSamplePredictions
      .map(function (prediction, index) {
        return renderKitPredictionCard(prediction, index, true)
      })
      .join('')
  )
}

function renderDesktopProPredictions(): string {
  return (
    '<div class="kt-evl"><div class="kt-chips in"><span class="kt-chip on">Trending</span><span class="kt-chip">Macro</span><span class="kt-chip">Crypto</span></div>' +
    kitSamplePredictions
      .slice(0, 4)
      .map(function (prediction, index) {
        return renderKitPredictionCard(prediction, index)
      })
      .join('') +
    '</div><div class="kt-p kt-ch"><div class="kt-chh"><span class="kt-pair"><b>' +
    kitSamplePredictions[0][0] +
    '</b></span></div><div class="kt-chh sub"><span class="kt-px"><b>62%</b><span class="kt-up">+4 pts</span></span><span class="kt-st"><small>Volume</small><b>4.2M USD</b></span><span class="kt-st"><small>Ends</small><b>Mar 19</b></span><span class="kt-st"><small>Resolves by</small><b>Official statement</b></span></div><div class="kt-tf"><span>1D</span><span class="on">1W</span><span>1M</span><span>All</span></div><div class="kt-cv">' +
    renderKitCandleChart(41, 60, 62, 0, {
      pct: true,
      vol: false,
      times: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    }) +
    '</div></div>' +
    renderKitPredictionTicket() +
    '<div class="kt-p kt-pos"><div class="kt-h"><span class="kt-tabs in"><span class="on">Your Predictions <em>2</em></span><span>Open Orders</span><span>Resolved</span></span></div><div class="kt-tr kt-th kt-c5"><span>Market</span><span>Side</span><span>Shares</span><span>Average</span><span>Value (USD)</span></div><div class="kt-tr kt-c5"><span><b>Fed cuts rates at the March meeting?</b></span><span class="kt-up">Yes</span><span>403.2</span><span>58¢</span><span>249.98</span></div><div class="kt-tr kt-c5"><span><b>BTC above $100,000 by June 30?</b></span><span class="kt-dn">No</span><span>150.0</span><span>60¢</span><span>93.00</span></div></div>'
  )
}

function renderDesktopLiteTrade(product: string): string {
  return (
    '<div class="kt-p kt-ch kt-lch">' +
    renderKitChartHeader(product, true) +
    '<div class="kt-cv">' +
    renderKitCandleChart(23, 60, 67412.5, 1, {
      bare: true,
      h: 300,
    }) +
    '</div><div class="kt-tf"><span>1H</span><span class="on">1D</span><span>1W</span><span>1M</span><span>1Y</span><span>All</span></div><div class="kt-facts">' +
    [
      ['Your position', product === 'spot' ? '0.2500 BTC' : '0.250 BTC, 5x'],
      ['Value (USD)', '16,853.13'],
      ['Profit (USD)', '<i class="kt-up">+308.13</i>'],
      ['24h Volume (USD)', '1.84B'],
    ]
      .map(function (fact) {
        return '<span><small>' + fact[0] + '</small><b>' + fact[1] + '</b></span>'
      })
      .join('') +
    '</div></div><div class="kt-rc">' +
    renderKitLiteTicket(product) +
    '<div class="kt-p kt-act"><div class="kt-h"><span>Recent Activity</span></div>' +
    [
      ['btc', 'Bought BTC', 'Today, 14:02', '+0.00742 BTC'],
      ['usdc', 'Added money', 'Yesterday', '+1,000.00 USDC'],
      ['nvda', 'Sold NVDA', 'Mon', '-4.00 NVDA'],
    ]
      .map(function (activity) {
        return (
          '<div class="kt-mr"><span class="kt-as">' +
          renderKitLogo(activity[0]) +
          '<span><b>' +
          activity[1] +
          '</b><small>' +
          activity[2] +
          '</small></span></span><span></span><span>' +
          activity[3] +
          '</span></div>'
        )
      })
      .join('') +
    '</div></div><div class="kt-trend">' +
    kitSampleMarkets
      .slice(1, 5)
      .map(function (market) {
        return (
          '<div class="kt-p kt-tc"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<span><b>' +
          market[0] +
          '</b><small>' +
          market[1] +
          '</small></span></span><span class="kt-tcp"><b>' +
          formatFixed(market[2], market[4]) +
          '</b>' +
          renderKitChange(market[3]) +
          '</span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderDesktopProTrade(product: string): string {
  return (
    renderKitMarketList(10) +
    renderKitPriceChart(product) +
    renderKitOrderBook(14) +
    renderKitOrderTicket(product) +
    renderKitPositions(product)
  )
}

function renderDesktopBody(view: string | undefined, isLite: boolean, product: string): string {
  if (view === 'markets') return renderDesktopMarkets(isLite)
  if (view === 'portfolio') return renderDesktopPortfolio()
  if (view === 'swap') return renderDesktopSwap()
  if (view === 'copy') return renderDesktopCopyTrading()
  if (view === 'predict') return isLite ? renderDesktopLitePredictions() : renderDesktopProPredictions()
  return isLite ? renderDesktopLiteTrade(product) : renderDesktopProTrade(product)
}

export function renderKitDesktopPage(options: KitPageOptions): string {
  const view = options.v
  const isLite = options.x === 'lite'
  const body = renderDesktopBody(view, isLite, options.p)
  const hasLiteLayout = isLite && view !== 'markets' && view !== 'portfolio' && view !== 'swap' && view !== 'copy'
  const bodyClass = 'kt-v-' + view + (hasLiteLayout ? ' lite' : '')
  return renderKitDesktopChrome(view) + '<main class="kt-body ' + bodyClass + '">' + body + '</main>'
}
