import { formatFixed } from '../formatting'
import { createParkMillerRandom } from '../../lib/seededRandom'

/** open, high, low, close, volume */
export type KitCandle = [open: number, high: number, low: number, close: number, volume: number]

export interface KitCandleChartOptions {
  h?: number
  /** Plot values as a 0–100 probability line instead of prices. */
  pct?: boolean
  vol?: boolean
  bare?: boolean
  times?: string[]
}

export interface KitOrderBookRows {
  /** Ask rows, best ask last. */
  a: string
  /** Bid rows, best bid first. */
  b: string
}

const CHART_WIDTH = 800

// Every chart needs a unique gradient id because several previews can share one document.
let kitChartGradientCount = 0

function generateKitCandles(seed: number, count: number, lastClose: number): KitCandle[] {
  const random = createParkMillerRandom(seed)
  let previousClose = 100
  const candles: KitCandle[] = []
  for (let index = 0; index < count; index++) {
    const volatility = 0.0026 + 0.0034 * Math.abs(Math.sin(index / 7 + seed))
    const trend = Math.sin((index / count) * 5.2 + seed * 0.7) * 0.0016 + 7e-4
    const open = previousClose
    const close = open * (1 + trend + (random() - 0.5) * 2 * volatility)
    const high = Math.max(open, close) * (1 + random() * volatility * 0.8)
    const low = Math.min(open, close) * (1 - random() * volatility * 0.8)
    candles.push([open, high, low, close, 0.25 + random() * (0.5 + (Math.abs(close - open) / open) * 90)])
    previousClose = close
  }
  const scale = lastClose / previousClose
  return candles.map(function (candle): KitCandle {
    return [candle[0] * scale, candle[1] * scale, candle[2] * scale, candle[3] * scale, candle[4]]
  })
}

export function renderKitCandleChart(
  seed: number,
  count: number,
  lastClose: number,
  fractionDigits?: number,
  options?: KitCandleChartOptions,
): string {
  const chartOptions = options || {}
  const height = chartOptions.h || 320
  let candles = generateKitCandles(seed, count, lastClose)
  let minValue = Infinity
  let maxValue = -Infinity
  let maxVolume = 0
  const gradientId = 'kg' + ++kitChartGradientCount
  if (chartOptions.pct) {
    candles = candles.map(function (candle) {
      return candle.map(function (value, field) {
        return field < 4 ? Math.max(3, Math.min(97, lastClose + (value - lastClose) * 5)) : value
      }) as KitCandle
    })
  }
  candles.forEach(function (candle) {
    minValue = Math.min(minValue, candle[2])
    maxValue = Math.max(maxValue, candle[1])
    maxVolume = Math.max(maxVolume, candle[4])
  })
  const padding = (maxValue - minValue) * 0.08
  minValue -= padding
  maxValue += padding
  if (chartOptions.pct) {
    minValue = Math.max(0, minValue - 6)
    maxValue = Math.min(100, maxValue + 6)
  }
  const volumeHeight = chartOptions.vol === false || chartOptions.bare ? 0 : height * 0.15
  const plotHeight = height - volumeHeight - 4
  const yFor = function (value: number) {
    return 4 + ((maxValue - value) / (maxValue - minValue)) * (plotHeight - 8)
  }
  const slotWidth = CHART_WIDTH / count
  let gridLines = ''
  let candleMarks = ''
  let volumeBars = ''
  let closeLine = ''
  let axisLabels = ''
  for (let gridIndex = 0; gridIndex < 5; gridIndex++) {
    const gridValue = maxValue - ((maxValue - minValue) * (gridIndex + 0.5)) / 5
    const gridY = yFor(gridValue)
    gridLines += '<path d="M0 ' + gridY.toFixed(1) + 'H' + CHART_WIDTH + '"></path>'
    axisLabels +=
      '<span style="top:' +
      ((gridY / height) * 100).toFixed(2) +
      '%">' +
      (chartOptions.pct ? gridValue.toFixed(0) + '%' : formatFixed(gridValue, fractionDigits)) +
      '</span>'
  }
  candles.forEach(function (candle, index) {
    const isUp = candle[3] >= candle[0]
    const slotX = index * slotWidth
    const bodyTop = Math.min(yFor(candle[0]), yFor(candle[3]))
    const bodyHeight = Math.max(1.2, Math.abs(yFor(candle[0]) - yFor(candle[3])))
    const direction = isUp ? 'u' : 'd'
    candleMarks +=
      '<g class="' +
      direction +
      '"><path d="M' +
      (slotX + slotWidth / 2).toFixed(1) +
      ' ' +
      yFor(candle[1]).toFixed(1) +
      'V' +
      yFor(candle[2]).toFixed(1) +
      '"></path><rect x="' +
      (slotX + slotWidth * 0.2).toFixed(1) +
      '" y="' +
      bodyTop.toFixed(1) +
      '" width="' +
      (slotWidth * 0.6).toFixed(1) +
      '" height="' +
      bodyHeight.toFixed(1) +
      '" rx="0.8"></rect></g>'
    if (volumeHeight) {
      const barHeight = (candle[4] / maxVolume) * volumeHeight
      volumeBars +=
        '<rect class="' +
        direction +
        '" x="' +
        (slotX + slotWidth * 0.2).toFixed(1) +
        '" y="' +
        (height - barHeight).toFixed(1) +
        '" width="' +
        (slotWidth * 0.6).toFixed(1) +
        '" height="' +
        barHeight.toFixed(1) +
        '"></rect>'
    }
    closeLine += (index ? 'L' : 'M') + (slotX + slotWidth / 2).toFixed(1) + ' ' + yFor(candle[3]).toFixed(1)
  })
  const lastValue = candles[count - 1][3]
  const lastValueTop = ((yFor(lastValue) / height) * 100).toFixed(2)
  const lastSlotCenter = ((count - 0.5) * slotWidth).toFixed(1)
  const svg =
    '<svg class="kt-svg" viewBox="0 0 ' +
    CHART_WIDTH +
    ' ' +
    height +
    '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' +
    gradientId +
    '" x1="0" y1="0" x2="0" y2="1"><stop class="s0" offset="0"></stop><stop class="s1" offset="1"></stop></linearGradient></defs><g class="kt-gr">' +
    gridLines +
    '</g><g class="kt-vl">' +
    volumeBars +
    '</g><g class="kt-cd">' +
    candleMarks +
    '</g><g class="kt-ln"><path class="a" fill="url(#' +
    gradientId +
    ')" d="' +
    closeLine +
    'L' +
    lastSlotCenter +
    ' ' +
    (height - volumeHeight) +
    'L' +
    (slotWidth / 2).toFixed(1) +
    ' ' +
    (height - volumeHeight) +
    'Z"></path><path class="l" d="' +
    closeLine +
    '"></path></g></svg>'
  if (chartOptions.bare) return '<div class="kt-cw bare"><div class="kt-ci">' + svg + '</div></div>'
  const timeLabels = (chartOptions.times || ['09:00', '12:00', '15:00', '18:00', '21:00', '00:00'])
    .map(function (time) {
      return '<span>' + time + '</span>'
    })
    .join('')
  return (
    '<div class="kt-cw' +
    (chartOptions.pct ? ' ln' : '') +
    '"><div class="kt-ci">' +
    svg +
    '<i class="kt-lp" style="top:' +
    lastValueTop +
    '%"></i></div><div class="kt-ax">' +
    axisLabels +
    '<b class="kt-lt" style="top:' +
    lastValueTop +
    '%">' +
    (chartOptions.pct ? lastValue.toFixed(0) + '%' : formatFixed(lastValue, fractionDigits)) +
    '</b></div><div class="kt-tx">' +
    timeLabels +
    '</div></div>'
  )
}

export function renderKitSparkline(seed: number, isUp: boolean): string {
  const candles = generateKitCandles(seed, 20, 100)
  let minClose = 1e9
  let maxClose = -1e9
  let path = ''
  if (!isUp) candles.reverse()
  candles.forEach(function (candle) {
    minClose = Math.min(minClose, candle[3])
    maxClose = Math.max(maxClose, candle[3])
  })
  candles.forEach(function (candle, index) {
    path +=
      (index ? 'L' : 'M') +
      ((index * 80) / 19).toFixed(1) +
      ' ' +
      (22 - ((candle[3] - minClose) / (maxClose - minClose || 1)) * 20).toFixed(1)
  })
  return (
    '<svg class="kt-sp ' +
    (isUp ? 'u' : 'd') +
    '" viewBox="0 0 80 24" preserveAspectRatio="none" aria-hidden="true"><path d="' +
    path +
    '"></path></svg>'
  )
}

export function buildKitOrderBookRows(depth: number, midPrice: number, fractionDigits?: number): KitOrderBookRows {
  const random = createParkMillerRandom(77)
  let askRows = ''
  let bidRows = ''
  let askTotal = 0
  let bidTotal = 0
  const levels: [
    askPrice: number,
    askSize: number,
    askTotal: number,
    bidPrice: number,
    bidSize: number,
    bidTotal: number,
  ][] = []
  for (let level = 0; level < depth; level++) {
    const askSize = 0.05 + random() * 1.4
    const bidSize = 0.05 + random() * 1.4
    askTotal += askSize
    bidTotal += bidSize
    levels.push([
      midPrice * (1 + (level + 1) * 12e-5),
      askSize,
      askTotal,
      midPrice * (1 - (level + 1) * 12e-5),
      bidSize,
      bidTotal,
    ])
  }
  const largestTotal = Math.max(askTotal, bidTotal)
  for (let level = depth - 1; level >= 0; level--)
    askRows +=
      '<div class="kt-or a" style="--d:' +
      ((levels[level][2] / largestTotal) * 100).toFixed(0) +
      '%"><span class="kt-dn">' +
      formatFixed(levels[level][0], fractionDigits) +
      '</span><span>' +
      levels[level][1].toFixed(3) +
      '</span><span class="kt-dim">' +
      levels[level][2].toFixed(2) +
      '</span></div>'
  for (let level = 0; level < depth; level++)
    bidRows +=
      '<div class="kt-or b" style="--d:' +
      ((levels[level][5] / largestTotal) * 100).toFixed(0) +
      '%"><span class="kt-up">' +
      formatFixed(levels[level][3], fractionDigits) +
      '</span><span>' +
      levels[level][4].toFixed(3) +
      '</span><span class="kt-dim">' +
      levels[level][5].toFixed(2) +
      '</span></div>'
  return {
    a: askRows,
    b: bidRows,
  }
}
