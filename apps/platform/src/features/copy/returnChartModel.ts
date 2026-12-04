import { clamp, formatMonthDay, formatSignedFixed, trendClass } from './copyFormat'
import type { CopyChartHover } from './copyState'

const chartHeight = 200
const chartPadding = 16

export interface ReturnChartHoverPoint {
  /** Percent from the left edge, two decimals. */
  x: string
  /** Percent from the top edge, two decimals. */
  y: string
  /** Tooltip sits left of the line near the right edge. */
  tipSide: 'tip-l' | 'tip-r'
  date: string
  value: string
  valueClass: string
}

export interface ReturnChartModel {
  id: string
  pointCount: number
  className: string
  linePath: string
  areaPath: string
  zeroPath: string
  /** Percent from the top of the last point. */
  endY: string
  hover: ReturnChartHoverPoint | null
  firstDate: string
  lastDate: string
}

/** Line and area paths in a 1000×200 box with zero always in range; null for fewer than two points. */
export function buildReturnChart(
  id: string,
  values: number[],
  dateOfIndex: (index: number) => number,
  hover: CopyChartHover | null | undefined,
): ReturnChartModel | null {
  const pointCount = values.length
  if (pointCount < 2) return null
  const min = Math.min(0, Math.min.apply(null, values))
  const max = Math.max(0, Math.max.apply(null, values))
  const range = max - min || 1
  const yOf = (value: number) => chartPadding + (1 - (value - min) / range) * (chartHeight - 2 * chartPadding)
  const zeroY = yOf(0)
  const linePath =
    'M' +
    values.map((value, index) => ((index / (pointCount - 1)) * 1e3).toFixed(1) + ' ' + yOf(value).toFixed(1)).join(' L')
  const hoverIndex = hover && hover.id === id ? clamp(hover.i, 0, pointCount - 1) : -1
  const hoverX = hoverIndex < 0 ? 0 : (hoverIndex / (pointCount - 1)) * 100
  return {
    id,
    pointCount,
    className: 'cp-ch ' + (values[pointCount - 1] >= values[0] ? 'up' : 'dn'),
    linePath,
    areaPath: linePath + ' L1000 ' + zeroY.toFixed(1) + ' L0 ' + zeroY.toFixed(1) + ' Z',
    zeroPath: 'M0 ' + zeroY.toFixed(1) + ' L1000 ' + zeroY.toFixed(1),
    endY: ((yOf(values[pointCount - 1]) / chartHeight) * 100).toFixed(2),
    hover:
      hoverIndex < 0
        ? null
        : {
            x: hoverX.toFixed(2),
            y: ((yOf(values[hoverIndex]) / chartHeight) * 100).toFixed(2),
            tipSide: hoverX > 55 ? 'tip-l' : 'tip-r',
            date: formatMonthDay(dateOfIndex(hoverIndex)),
            value: formatSignedFixed(values[hoverIndex], 2),
            valueClass: trendClass(values[hoverIndex]),
          },
    firstDate: formatMonthDay(dateOfIndex(0)),
    lastDate: formatMonthDay(dateOfIndex(pointCount - 1)),
  }
}
