import { renderKitPredictionCard, renderKitSizeSlider, renderKitSwap } from './blocks'
import { kitPageNavLabels, kitPages } from './catalog'
import { buildKitOrderBookRows, renderKitCandleChart, renderKitSparkline } from './charts'
import { kitIconPaths, renderKitChange, renderKitIcon, renderKitLogo } from './markup'
import { kitSampleMarkets, kitSamplePredictions, kitSampleTraders } from './sampleData'
import { formatFixed } from '../formatting'
import type { KitPageOptions } from './catalog'

function renderMobileTabBar(view: string | undefined): string {
  const tabPages = kitPages.filter(function (page) {
    return page[0] !== 'markets'
  })
  const activeTab = view === 'markets' ? 'trade' : view
  return (
    '<nav class="km-tab">' +
    tabPages
      .map(function (tabPage) {
        return (
          '<span class="' +
          (tabPage[0] === activeTab ? 'on' : '') +
          '">' +
          renderKitIcon(kitIconPaths[tabPage[0]], 20) +
          '<s>' +
          kitPageNavLabels[tabPage[0]] +
          '</s></span>'
        )
      })
      .join('') +
    '</nav>'
  )
}

function renderMobilePairHeader(isPerps: boolean): string {
  return (
    '<div class="km-hd"><span class="km-ib">' +
    renderKitIcon(kitIconPaths.back, 18) +
    '</span><span class="kt-pair">' +
    renderKitLogo('btc') +
    '<b>' +
    (isPerps ? 'BTC-PERP' : 'BTC / USDC') +
    '</b>' +
    renderKitIcon(kitIconPaths.chev, 14) +
    '</span><span class="km-ib">' +
    renderKitIcon(kitIconPaths.star, 17) +
    '</span></div>'
  )
}

function renderMobilePriceHeader(): string {
  return (
    '<div class="km-px"><b class="kt-big">67,412.5</b><span class="kt-pill">' +
    renderKitChange(1.84) +
    ' 24h</span></div>'
  )
}

function renderMobileMarkets(): string {
  return (
    '<div class="km-hd"><b class="kt-ttl">Markets</b><span class="km-ib">' +
    renderKitIcon(kitIconPaths.star, 17) +
    '</span></div><div class="km-srch">' +
    renderKitIcon(kitIconPaths.search, 15) +
    'Search markets</div><div class="kt-chips"><span class="kt-chip on">All</span><span class="kt-chip">Perps</span><span class="kt-chip">Spot</span><span class="kt-chip">Stocks</span></div><div class="km-list">' +
    kitSampleMarkets
      .slice(0, 8)
      .map(function (market, index) {
        return (
          '<div class="km-row"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<span><b>' +
          market[0] +
          '</b><small>' +
          market[1] +
          '</small></span></span>' +
          renderKitSparkline(5 + index * 3, market[3] >= 0) +
          '<span class="km-r"><b>' +
          formatFixed(market[2], market[4]) +
          '</b><small>' +
          renderKitChange(market[3]) +
          '</small></span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderMobilePortfolio(): string {
  return (
    '<div class="km-hero"><div class="km-hd"><i class="kt-av">K</i><b>My Portfolio</b><span class="km-add">' +
    renderKitIcon(kitIconPaths.plus, 16) +
    '</span></div><b class="kt-big">37,872.00</b><span class="kt-pill"><i class="kt-up">+482.93 (1.29%)</i></span><div class="kt-cv">' +
    renderKitCandleChart(9, 40, 37872, 0, {
      bare: true,
      h: 130,
    }) +
    '</div><div class="kt-tf"><span>1D</span><span class="on">1W</span><span>1M</span><span>1Y</span><span>All</span></div></div><div class="km-sheet"><div class="kt-oh km-oh"><span>Asset</span><span>Price (USD)</span><span>Value (USD)</span></div>' +
    kitSampleMarkets
      .slice(0, 4)
      .map(function (market, index) {
        const holding = [0.25, 2.4, 31, 120][index]
        return (
          '<div class="km-row"><span class="kt-as">' +
          renderKitLogo(market[0]) +
          '<span><b>' +
          market[0] +
          '</b><small>' +
          market[1] +
          '</small></span></span><span class="km-r"><b>' +
          formatFixed(market[2], market[4]) +
          '</b><small>' +
          renderKitChange(market[3]) +
          '</small></span><span class="km-r"><b>' +
          formatFixed(holding * market[2]) +
          '</b><small>' +
          holding +
          ' ' +
          market[0] +
          '</small></span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderMobileSwap(): string {
  return (
    '<div class="km-hd"><b class="kt-ttl">Swap</b><span class="km-ib">' +
    renderKitIcon('M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 17) +
    '</span></div><div class="km-pad">' +
    renderKitSwap() +
    '</div>'
  )
}

function renderMobileCopyTrading(): string {
  return (
    '<div class="km-hd"><b class="kt-ttl">Top Traders</b></div><div class="kt-chips"><span class="kt-chip on">Top return</span><span class="kt-chip">Low drawdown</span><span class="kt-chip">Most copied</span></div><div class="km-list km-gap">' +
    kitSampleTraders
      .map(function (trader, index) {
        return (
          '<div class="kt-p km-ld"><i class="kt-av">' +
          trader[0].charAt(0).toUpperCase() +
          '</i><span class="km-ln"><b>' +
          trader[0] +
          '</b><small>' +
          trader[5] +
          ', ' +
          trader[2] +
          ' copiers</small></span>' +
          renderKitSparkline(31 + index * 7, true) +
          '<span class="km-r"><b class="kt-up">+' +
          trader[1].toFixed(1) +
          '%</b><small>30d</small></span></div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function renderMobilePredictions(isLite: boolean): string {
  return (
    '<div class="km-hd"><b class="kt-ttl">Predictions</b><span class="km-ib">' +
    renderKitIcon(kitIconPaths.search, 17) +
    '</span></div><div class="kt-chips"><span class="kt-chip on">Trending</span><span class="kt-chip">Macro</span><span class="kt-chip">Crypto</span><span class="kt-chip">Stocks</span></div><div class="km-list km-gap">' +
    kitSamplePredictions
      .slice(0, 3)
      .map(function (prediction) {
        return renderKitPredictionCard(prediction, 9, isLite)
      })
      .join('') +
    '</div>'
  )
}

function renderMobileLiteTrade(isPerps: boolean): string {
  const pairHeader = renderMobilePairHeader(isPerps)
  const priceHeader = renderMobilePriceHeader()
  return (
    pairHeader +
    priceHeader +
    '<div class="kt-cv tall">' +
    renderKitCandleChart(23, 40, 67412.5, 1, {
      bare: true,
      h: 230,
    }) +
    '</div><div class="kt-tf"><span>1H</span><span class="on">1D</span><span>1W</span><span>1M</span><span>1Y</span></div><div class="km-facts"><span><small>Your position</small><b>' +
    (isPerps ? '0.250 BTC, 5x' : '0.2500 BTC') +
    '</b></span><span><small>Profit (USD)</small><b class="kt-up">+308.13</b></span></div><div class="km-cta"><span class="kt-btn kt-buy">' +
    (isPerps ? 'Up' : 'Buy') +
    '</span><span class="kt-btn kt-sell">' +
    (isPerps ? 'Down' : 'Sell') +
    '</span></div>'
  )
}

function renderMobileMirrorTrade(isPerps: boolean): string {
  const pairHeader = renderMobilePairHeader(isPerps)
  const priceHeader = renderMobilePriceHeader()
  const mirrorBook = buildKitOrderBookRows(6, 67412.5, 1)
  return (
    pairHeader +
    '<div class="km-strip">' +
    priceHeader +
    '<div class="kt-cv">' +
    renderKitCandleChart(23, 30, 67412.5, 1, {
      bare: true,
      h: 60,
    }) +
    '</div></div><div class="km-split"><div class="km-tk">' +
    (isPerps ? '<div class="kt-mg"><span class="kt-mini">Cross</span><span class="kt-mini">10x</span></div>' : '') +
    '<div class="kt-sg"><span class="on">' +
    (isPerps ? 'Long' : 'Buy') +
    '</span><span>' +
    (isPerps ? 'Short' : 'Sell') +
    '</span></div><div class="kt-f"><small>Price</small><b>67,412.5</b></div><div class="kt-f"><small>Size</small><b>0.250</b></div>' +
    renderKitSizeSlider(40) +
    '<div class="kt-sum"><span>Available</span><b>12,480.00</b></div><div class="kt-sum"><span>Order value</span><b>16,853.13</b></div><div class="kt-btn kt-buy">' +
    (isPerps ? 'Long BTC' : 'Buy BTC') +
    '</div></div><div class="km-ob"><div class="kt-oh"><span>Price</span><span>Size</span></div>' +
    mirrorBook.a +
    '<div class="kt-mid"><b class="kt-up">67,412.5</b></div>' +
    mirrorBook.b +
    '</div></div><div class="km-posb"><span class="kt-tabs in"><span class="on">' +
    (isPerps ? 'Positions <em>3</em>' : 'Balances') +
    '</span><span>Orders <em>2</em></span></span></div>'
  )
}

function renderMobileWideTrade(isPerps: boolean): string {
  const pairHeader = renderMobilePairHeader(isPerps)
  const priceHeader = renderMobilePriceHeader()
  return (
    pairHeader +
    priceHeader +
    '<div class="kt-cv tall w">' +
    renderKitCandleChart(23, 40, 67412.5, 1, {
      h: 220,
    }) +
    '</div><div class="kt-tf"><span>15m</span><span class="on">1h</span><span>4h</span><span>1D</span><span>1W</span></div><div class="km-facts four">' +
    (isPerps
      ? [
          ['Mark', '67,414.2'],
          ['Funding', '0.0100%'],
          ['24h Volume', '1.84B'],
          ['Open Interest', '912.4M'],
        ]
      : [
          ['24h High', '68,104.0'],
          ['24h Low', '65,870.5'],
          ['24h Volume', '412.6M'],
          ['Market Cap', '1.33T'],
        ]
    )
      .map(function (fact) {
        return '<span><small>' + fact[0] + '</small><b>' + fact[1] + '</b></span>'
      })
      .join('') +
    '</div><div class="km-cta"><span class="kt-btn kt-buy">' +
    (isPerps ? 'Long' : 'Buy') +
    '</span><span class="kt-btn kt-sell">' +
    (isPerps ? 'Short' : 'Sell') +
    '</span></div>'
  )
}

function renderMobileClassicTrade(isPerps: boolean): string {
  const pairHeader = renderMobilePairHeader(isPerps)
  const priceHeader = renderMobilePriceHeader()
  const classicBook = buildKitOrderBookRows(6, 67412.5, 1)
  return (
    pairHeader +
    priceHeader +
    '<div class="kt-cv">' +
    renderKitCandleChart(23, 40, 67412.5, 1, {
      h: 170,
    }) +
    '</div><div class="kt-tf"><span>15m</span><span class="on">1h</span><span>4h</span><span>1D</span><span>1W</span></div><div class="km-bkh"><span class="kt-tabs in"><span class="on">Order Book</span><span>Trades</span><span>' +
    (isPerps ? 'Positions <em>3</em>' : 'Balances') +
    '</span></span></div><div class="km-bk"><div>' +
    classicBook.b +
    '</div><div>' +
    classicBook.a +
    '</div></div><div class="km-cta"><span class="kt-btn kt-buy">' +
    (isPerps ? 'Long' : 'Buy') +
    '</span><span class="kt-btn kt-sell">' +
    (isPerps ? 'Short' : 'Sell') +
    '</span></div>'
  )
}

function renderMobileBody(view: string | undefined, isLite: boolean, isPerps: boolean, layout: string): string {
  if (view === 'markets') return renderMobileMarkets()
  if (view === 'portfolio') return renderMobilePortfolio()
  if (view === 'swap') return renderMobileSwap()
  if (view === 'copy') return renderMobileCopyTrading()
  if (view === 'predict') return renderMobilePredictions(isLite)
  if (isLite) return renderMobileLiteTrade(isPerps)
  if (layout === 'mirror') return renderMobileMirrorTrade(isPerps)
  if (layout === 'wide') return renderMobileWideTrade(isPerps)
  return renderMobileClassicTrade(isPerps)
}

function mobileScreenModifier(view: string | undefined, isLite: boolean, layout: string): string {
  if (view === 'markets' || view === 'portfolio' || view === 'swap' || view === 'copy' || view === 'predict') return ''
  if (isLite) return ' lite'
  if (layout === 'mirror') return ' side'
  return ''
}

export function renderKitMobilePage(options: KitPageOptions): string {
  const view = options.v
  const isLite = options.x === 'lite'
  const isPerps = options.p !== 'spot'
  const layout = options.o || 'classic'
  const body = renderMobileBody(view, isLite, isPerps, layout)
  const screenClass = 'km-v-' + view + mobileScreenModifier(view, isLite, layout)
  const tabBar = renderMobileTabBar(view)
  return (
    '<div class="kt-ph"><div class="km-sb"><b>9:41</b><span><i></i><i></i><i></i><u></u></span></div><div class="km-v ' +
    screenClass +
    '">' +
    body +
    '</div>' +
    tabBar +
    '</div>'
  )
}
